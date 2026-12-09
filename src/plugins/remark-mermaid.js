import { visit } from "unist-util-visit";

const escapeHtml = (s) =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* Turn ```mermaid code blocks into <pre class="mermaid"> (rendered client-side) before expressive-code sees them */
export function remarkMermaid() {
	return (tree) => {
		visit(tree, "code", (node, index, parent) => {
			if (node.lang !== "mermaid" || !parent || index === undefined) return;
			parent.children[index] = {
				type: "html",
				value: `<pre class="mermaid">${escapeHtml(node.value)}</pre>`,
			};
		});
	};
}
