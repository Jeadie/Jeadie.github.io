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

## Design rotation

The seven designs live in `src/designs/` and use the same Markdown in `src/content/`.
The production build includes all seven. A browser picks one at random and keeps it
for ten minutes. The next page load after expiry makes a fresh pick. Thermal Receipt
is the default when JavaScript is disabled.

Run `npm run build && npm run preview` to try the rotation locally. To work on one
design in the dev server, run a command such as `SITE_DESIGN=blueprint npm run dev`.
