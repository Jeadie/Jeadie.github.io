// Notes without front matter use a leading `# Heading` as their title. The
// layout renders the title itself, so drop that heading from the body. If
// front matter already has a title, drop the heading only when it repeats it.
export default function remarkDedupeTitle() {
  return (tree, file) => {
    const first = tree.children[0];
    if (first?.type !== 'heading' || first.depth !== 1) return;
    const text = first.children.map((c) => c.value ?? '').join('').trim();
    const frontmatter = file.data.astro?.frontmatter ?? {};
    if (frontmatter.title && frontmatter.title.trim() !== text) return;
    tree.children.shift();
  };
}
