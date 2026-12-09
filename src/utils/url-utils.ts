export function pathsEqual(path1: string, path2: string) {
	const normalizedPath1 = path1.replace(/^\/|\/$/g, "").toLowerCase();
	const normalizedPath2 = path2.replace(/^\/|\/$/g, "").toLowerCase();
	return normalizedPath1 === normalizedPath2;
}

function joinUrl(...parts: string[]): string {
	const joined = parts.join("/");
	return joined.replace(/\/+/g, "/");
}

export function getPostUrlBySlug(slug: string): string {
	return url(`/posts/${slug}/`);
}

/** URL path segment for a category or tag name: whitespace and "/" become "-". */
export function toPathSegment(name: string): string {
	return name.trim().replace(/[\s/]+/g, "-");
}

/** Tags are grouped case-insensitively ("UIKit" and "uikit" are one tag). */
export function getTagKey(tag: string): string {
	return toPathSegment(tag).toLowerCase();
}

/** Site-relative path (without base) of a tag's post list. */
export function getTagPath(tag: string): string {
	return `/tags/${getTagKey(tag)}/`;
}

export function getTagUrl(tag: string): string {
	return url(getTagPath(tag));
}

/** Site-relative path (without base) of a category's post list; `path` is [대주제] or [대주제, 소주제]. */
export function getCategoryPath(path: readonly string[]): string {
	return `/categories/${path.map(toPathSegment).join("/")}/`;
}

export function getCategoryUrl(path: readonly string[]): string {
	return url(getCategoryPath(path));
}

export function getDir(path: string): string {
	const lastSlashIndex = path.lastIndexOf("/");
	if (lastSlashIndex < 0) {
		return "/";
	}
	return path.substring(0, lastSlashIndex + 1);
}

export function url(path: string) {
	return joinUrl("", import.meta.env.BASE_URL, path);
}
