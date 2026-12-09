import { type CollectionEntry, getCollection } from "astro:content";
import { getCategoryUrl, getTagKey, getTagUrl, url } from "@utils/url-utils.ts";
import type { Page } from "astro";

// // Retrieve posts and sort them by publication date
async function getRawSortedPosts() {
	const allBlogPosts = await getCollection("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});

	const sorted = allBlogPosts.sort((a, b) => {
		const dateA = new Date(a.data.published);
		const dateB = new Date(b.data.published);
		return dateA > dateB ? -1 : 1;
	});
	return sorted;
}

export async function getSortedPosts() {
	const sorted = await getRawSortedPosts();

	for (let i = 1; i < sorted.length; i++) {
		sorted[i].data.nextSlug = sorted[i - 1].slug;
		sorted[i].data.nextTitle = sorted[i - 1].data.title;
	}
	for (let i = 0; i < sorted.length - 1; i++) {
		sorted[i].data.prevSlug = sorted[i + 1].slug;
		sorted[i].data.prevTitle = sorted[i + 1].data.title;
	}

	return sorted;
}
export type PostForList = {
	slug: string;
	data: CollectionEntry<"posts">["data"];
};
export async function getSortedPostsList(): Promise<PostForList[]> {
	const sortedFullPosts = await getRawSortedPosts();

	// delete post.body
	const sortedPostsList = sortedFullPosts.map((post) => ({
		slug: post.slug,
		data: post.data,
	}));

	return sortedPostsList;
}

/** Directory-style order: Latin before Hangul, case-insensitive */
const byName = (a: { name: string }, b: { name: string }) =>
	a.name.localeCompare(b.name, "en", { sensitivity: "base" });

export type Tag = {
	key: string;
	name: string;
	count: number;
	url: string;
};

/** Tags grouped case-insensitively; the first spelling met (newest post) is displayed. */
export async function getTagList(): Promise<Tag[]> {
	const posts = await getRawSortedPosts();
	const tags = new Map<string, Tag>();
	for (const post of posts) {
		for (const name of post.data.tags) {
			const key = getTagKey(name);
			const tag = tags.get(key);
			if (tag) tag.count++;
			else
				tags.set(key, {
					key,
					name: name.trim(),
					count: 1,
					url: getTagUrl(name),
				});
		}
	}
	return [...tags.values()].sort(byName);
}

export type CategoryNode = {
	name: string;
	/** [대주제] or [대주제, 소주제] */
	path: string[];
	count: number;
	url: string;
	children: CategoryNode[];
};

/** 대주제 → 소주제 tree, both levels sorted by name. */
export async function getCategoryTree(): Promise<CategoryNode[]> {
	const posts = await getRawSortedPosts();
	const tops = new Map<string, CategoryNode>();
	for (const post of posts) {
		const [topName, subName] = post.data.category;
		let top = tops.get(topName);
		if (!top) {
			top = {
				name: topName,
				path: [topName],
				count: 0,
				url: getCategoryUrl([topName]),
				children: [],
			};
			tops.set(topName, top);
		}
		top.count++;
		let sub = top.children.find((c) => c.name === subName);
		if (!sub) {
			sub = {
				name: subName,
				path: [topName, subName],
				count: 0,
				url: getCategoryUrl([topName, subName]),
				children: [],
			};
			top.children.push(sub);
		}
		sub.count++;
	}
	const tree = [...tops.values()].sort(byName);
	for (const top of tree) top.children.sort(byName);
	return tree;
}

export type PostListRoute<T> = {
	params: { path: string };
	props: { page: Page<T> };
};

/**
 * Static routes for a paginated post list served by a `[...path].astro` page.
 * Page 1 lives at `basePath`, page n at `basePath + n/`; `basePath` is site-relative
 * (as returned by getCategoryPath/getTagPath) and its part after `routePrefix` becomes `params.path`.
 */
export function paginatePostList<T>(
	items: readonly T[],
	basePath: string,
	routePrefix: string,
	pageSize: number,
): PostListRoute<T>[] {
	const pathParam = basePath.slice(routePrefix.length).replace(/\/$/, "");
	const lastPage = Math.max(1, Math.ceil(items.length / pageSize));
	const pageUrl = (n: number) => url(n === 1 ? basePath : `${basePath}${n}/`);
	const routes: PostListRoute<T>[] = [];
	for (let n = 1; n <= lastPage; n++) {
		const start = (n - 1) * pageSize;
		const end = Math.min(start + pageSize, items.length);
		routes.push({
			params: { path: n === 1 ? pathParam : `${pathParam}/${n}` },
			props: {
				page: {
					data: items.slice(start, end),
					start,
					end: end - 1,
					total: items.length,
					currentPage: n,
					size: pageSize,
					lastPage,
					url: {
						current: pageUrl(n),
						prev: n > 1 ? pageUrl(n - 1) : undefined,
						next: n < lastPage ? pageUrl(n + 1) : undefined,
						first: n > 1 ? pageUrl(1) : undefined,
						last: n < lastPage ? pageUrl(lastPage) : undefined,
					},
				},
			},
		});
	}
	return routes;
}
