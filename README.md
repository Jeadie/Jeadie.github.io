# Jeadie.github.io

Personal site at [jeadie.xyz](https://jeadie.xyz). Built with [Astro](https://astro.build), deployed to GitHub Pages by `.github/workflows/deploy.yml`.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check and build to dist/
```

## Layout

```
src/content/
  note/    -> /note/<file>
  ideas/   -> /ideas/<permalink or file>
  blog/    -> /blog/<permalink or file>
  pages/   -> /<file> (index, cv, now, note, blog, ideas)
public/    -> copied as is (CNAME, images, downloads)
```

A Markdown file needs no front matter. If `title` is not set, the first `# Heading` is the title. `$...$` and `$$...$$` render with KaTeX.
