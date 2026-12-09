#!/usr/bin/env node
/**
 * velog 공개글 → src/content/posts/<slug>/index.md
 *
 *   node scripts/import-velog.mjs
 *
 * - 대상: velog GraphQL을 비로그인으로 호출해 받은 글(= 공개글)만.
 * - slug·카테고리는 scripts/velog-map.json (velog url_slug → { slug, category }) 에서 가져온다.
 *   매핑이 없는 글은 쓰지 않고 마지막에 목록을 출력한 뒤 exit 1 → map에 추가하고 다시 실행.
 * - 이미지는 글 폴더로 내려받아 webp로 변환(gif/svg는 그대로). 이미 있는 파일은 다시 받지 않는다.
 * - 재실행하면 index.md는 덮어쓴다.
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const USERNAME = "palrang22";
const API = "https://v2.velog.io/graphql";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POSTS_DIR = path.join(ROOT, "src/content/posts");
const MAP_FILE = path.join(ROOT, "scripts/velog-map.json");
const CONCURRENCY = 6;
const MAX_IMAGE_WIDTH = 1600;

const IMAGE_HOST =
	/^https?:\/\/(?:[\w-]+\.)*(?:velcdn\.com|velog\.io|vlpt\.us)\//;
const OWN_POST_LINK = new RegExp(
	`https?://velog\\.io/@${USERNAME}/([^\\s)"'<>\\]#?]+)/?(#[^\\s)"'<>\\]]*)?`,
	"g",
);
/* Tags kept as raw HTML; any other <word> outside code is escaped so it stays visible text (e.g. Array<Int>). */
const HTML_TAGS = new Set(
	"a abbr b big blockquote br center code del details dfn div em figcaption figure font h1 h2 h3 h4 h5 h6 hr i iframe img ins kbd li mark ol p pre s small source span strike strong sub summary sup table tbody td tfoot th thead tr u ul video".split(
		" ",
	),
);

const report = {
	written: 0,
	unmapped: [],
	unresolvedLinks: [],
	failedImages: [],
	escapedColons: 0,
	escapedDollars: 0,
	escapedTags: new Map(),
};

// ---------- velog API ----------

async function gql(query, variables) {
	for (let attempt = 1; ; attempt++) {
		try {
			const res = await fetch(API, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ query, variables }),
			});
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			// velog sends raw control characters inside strings; the response is compact JSON, so escaping all of them is safe
			const text = (await res.text()).trim().replace(
				// biome-ignore lint/suspicious/noControlCharactersInRegex: matching control characters is the point
				/[\u0000-\u001f]/g,
				(c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`,
			);
			const json = JSON.parse(text);
			if (json.errors) throw new Error(JSON.stringify(json.errors));
			return json.data;
		} catch (e) {
			if (attempt >= 3) throw e;
			await new Promise((r) => setTimeout(r, 1000 * attempt));
		}
	}
}

async function listPosts() {
	const all = [];
	let cursor = null;
	for (;;) {
		const { posts } = await gql(
			"query($u:String,$c:ID){posts(username:$u,cursor:$c,limit:50){id url_slug is_private}}",
			{ u: USERNAME, c: cursor },
		);
		all.push(...posts);
		if (posts.length < 50) break;
		cursor = posts.at(-1).id;
	}
	return all.filter((p) => !p.is_private);
}

const getPost = (urlSlug) =>
	gql(
		"query($u:String,$s:String){post(username:$u,url_slug:$s){title body tags short_description released_at thumbnail url_slug is_private series{name}}}",
		{ u: USERNAME, s: urlSlug },
	).then((d) => d.post);

// ---------- images ----------

async function saveImage(url, dir) {
	const ext = path.extname(new URL(url).pathname).toLowerCase();
	const keepAsIs = ext === ".gif" || ext === ".svg";
	const name = `${createHash("sha1").update(url).digest("hex").slice(0, 12)}${keepAsIs ? ext : ".webp"}`;
	const file = path.join(dir, name);
	if (existsSync(file)) return name;
	let lastError;
	for (let attempt = 1; attempt <= 3; attempt++) {
		try {
			const res = await fetch(url);
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			const buf = Buffer.from(await res.arrayBuffer());
			const out = keepAsIs
				? buf
				: await sharp(buf)
						.rotate()
						.resize({ width: MAX_IMAGE_WIDTH, withoutEnlargement: true })
						.webp({ quality: 85 })
						.toBuffer();
			await writeFile(file, out);
			return name;
		} catch (e) {
			lastError = e;
		}
	}
	throw lastError;
}

// ---------- markdown ----------

/** Split a markdown line into code spans (kept) and the rest (transformed). */
function mapOutsideInlineCode(line, fn) {
	let out = "";
	let i = 0;
	const span = /(`+)[\s\S]*?[^`]\1(?!`)|(`+)\2/g;
	for (let m = span.exec(line); m; m = span.exec(line)) {
		out += fn(line.slice(i, m.index)) + m[0];
		i = m.index + m[0].length;
	}
	return out + fn(line.slice(i));
}

/** Apply fn to every line that is not inside a fenced code block; fence languages are lowercased (Shiki ids: ```C → ```c). */
function mapOutsideFences(body, fn) {
	let fence = null;
	return body
		.split("\n")
		.map((line) => {
			const m = line.match(/^\s*(`{3,}|~{3,})/);
			if (fence) {
				if (
					m &&
					m[1][0] === fence[0] &&
					m[1].length >= fence.length &&
					line.trim() === m[1]
				)
					fence = null;
				return line;
			}
			if (m) {
				fence = m[1];
				return line.replace(
					/^(\s*(?:`{3,}|~{3,})\s*)(\S+)/,
					(_, open, lang) => open + lang.toLowerCase(),
				);
			}
			return fn(line);
		})
		.join("\n");
}

/** Keep raw HTML tags we allow and link destinations as-is; escape what Fuwari's markdown would swallow. */
function escapeText(text) {
	const pieces = text.split(/(<\/?[A-Za-z][^<>]*>|\]\([^)]*\))/);
	return pieces
		.map((piece, idx) => {
			if (idx % 2 === 1) {
				if (piece.startsWith("]")) return piece;
				const name = piece.match(/^<\/?([A-Za-z][\w-]*)/)[1];
				// autolinks <https://...> and <a@b.c>
				if (
					/^<[A-Za-z][\w+.-]*:/.test(piece) ||
					/^<[^\s>]+@[^\s>]+>$/.test(piece)
				)
					return piece;
				if (HTML_TAGS.has(name.toLowerCase())) return piece;
				report.escapedTags.set(name, (report.escapedTags.get(name) ?? 0) + 1);
				return `&lt;${piece.slice(1)}`;
			}
			return piece
				.replace(/(?<![\\:])(:+)(?=[A-Za-z])/g, (colons) => {
					// remark-directive: `:name` / `::name` would become a directive and vanish
					report.escapedColons++;
					return "\\:".repeat(colons.length);
				})
				.replace(/(?<!\\)\$/g, () => {
					// remark-math: `$0, $1` (Swift closure args) would become inline math
					report.escapedDollars++;
					return "\\$";
				});
		})
		.join("");
}

async function convertBody(body, dir, slugMap, velogSlug) {
	const imageUrls = new Set();
	mapOutsideFences(body, (line) => {
		for (const m of line.matchAll(/!\[[^\]]*\]\((\S+?)(?:\s+"[^"]*")?\)/g))
			imageUrls.add(m[1]);
		for (const m of line.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/g))
			imageUrls.add(m[1]);
		return line;
	});

	const localName = new Map();
	for (const url of imageUrls) {
		if (!IMAGE_HOST.test(url)) continue;
		try {
			localName.set(url, `./${await saveImage(url, dir)}`);
		} catch (e) {
			report.failedImages.push(`${velogSlug}: ${url} (${e.message})`);
		}
	}

	return mapOutsideFences(body, (line) => {
		let out = line;
		for (const [url, local] of localName) out = out.split(url).join(local);
		out = out.replace(OWN_POST_LINK, (whole, encodedSlug, hash = "") => {
			const target = resolveVelogSlug(decodeURIComponent(encodedSlug), slugMap);
			if (!target) {
				report.unresolvedLinks.push(`${velogSlug}: ${whole}`);
				return whole;
			}
			return `/posts/${target.slug}/${hash}`;
		});
		return mapOutsideInlineCode(out, escapeText);
	});
}

/** Exact url_slug, or the one velog renamed by appending `-xxxxxxxx` (old links keep the bare slug). */
function resolveVelogSlug(urlSlug, slugMap) {
	if (slugMap[urlSlug]) return slugMap[urlSlug];
	const renamed = Object.keys(slugMap).filter(
		(key) =>
			key.startsWith(urlSlug) &&
			/^-[a-z0-9]{8}$/.test(key.slice(urlSlug.length)),
	);
	return renamed.length === 1 ? slugMap[renamed[0]] : undefined;
}

// ---------- main ----------

const yaml = (s) => JSON.stringify(s);

async function importPost(urlSlug, slugMap) {
	const mapped = slugMap[urlSlug];
	if (!mapped) {
		report.unmapped.push(urlSlug);
		return;
	}
	const post = await getPost(urlSlug);
	if (!post || post.is_private) return;

	const dir = path.join(POSTS_DIR, mapped.slug);
	await mkdir(dir, { recursive: true });

	const body = await convertBody(post.body, dir, slugMap, urlSlug);
	let cover = "";
	if (post.thumbnail) {
		try {
			cover = `./${await saveImage(post.thumbnail, dir)}`;
		} catch (e) {
			report.failedImages.push(
				`${urlSlug}: thumbnail ${post.thumbnail} (${e.message})`,
			);
		}
	}

	const description = (post.short_description ?? "")
		.replace(/\s+/g, " ")
		.trim();
	const frontmatter = [
		"---",
		`title: ${yaml(post.title.trim())}`,
		`published: ${post.released_at}`,
		`description: ${yaml(description)}`,
		...(cover ? [`image: ${yaml(cover)}`] : []),
		`tags: ${yaml(post.tags)}`,
		`category: ${yaml(mapped.category)}`,
		...(post.series?.name ? [`series: ${yaml(post.series.name)}`] : []),
		`source: ${yaml(`https://velog.io/@${USERNAME}/${post.url_slug}`)}`,
		"lineBreaks: true",
		"draft: false",
		"---",
		"",
	].join("\n");
	await writeFile(path.join(dir, "index.md"), `${frontmatter}${body.trim()}\n`);
	report.written++;
}

async function main() {
	const slugMap = JSON.parse(await readFile(MAP_FILE, "utf8"));
	const list = await listPosts();
	console.log(`velog 공개글 ${list.length}개`);

	let next = 0;
	let done = 0;
	const worker = async () => {
		while (next < list.length) {
			const { url_slug } = list[next++];
			await importPost(url_slug, slugMap);
			if (++done % 25 === 0) console.log(`  ${done}/${list.length}`);
		}
	};
	await Promise.all(Array.from({ length: CONCURRENCY }, worker));

	console.log(`\n작성 ${report.written}개`);
	console.log(
		`\`:\` 이스케이프 ${report.escapedColons}곳, \`$\` 이스케이프 ${report.escapedDollars}곳`,
	);
	console.log(
		`꺾쇠 이스케이프: ${[...report.escapedTags].map(([t, n]) => `<${t}>×${n}`).join(", ") || "없음"}`,
	);
	const section = (title, items) => {
		if (items.length === 0) return;
		console.log(`\n${title} (${items.length})`);
		for (const s of items) console.log(`  ${s}`);
	};
	section(
		"변환 못 한 velog 내부 링크 (비공개/삭제된 글, 시리즈 페이지 등)",
		report.unresolvedLinks,
	);
	section("이미지 실패", report.failedImages);
	section("velog-map.json에 없는 글 → 매핑 추가 후 재실행", report.unmapped);
	if (report.unmapped.length > 0 || report.failedImages.length > 0)
		process.exit(1);
}

await main();
