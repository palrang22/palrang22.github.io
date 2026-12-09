import remarkBreaks from "remark-breaks";

const newlineToBreak = remarkBreaks();

/* `lineBreaks: true` in frontmatter: every newline inside a paragraph becomes <br>, like velog renders it */
export function remarkLineBreaks() {
	return (tree, file) => {
		if (file.data.astro?.frontmatter?.lineBreaks === true) newlineToBreak(tree);
	};
}
