# Vibin Dave D’s portfolio

The homepage is static HTML, CSS and plain JavaScript. It uses local fonts and Blender renders. There are no package installations, CDN dependencies, tracking scripts, backend services or account keys.

## Update the site without writing code

1. Visit [the editor](https://vibindave.github.io/edit.html) or open edit.html beside the vdd folder on your computer. The online version reads the latest index.html. When working offline, use Load index.html to load your last saved copy.
2. Edit the profile, skills, projects, roles, awards or links. Move the most relevant projects up. Keep the current role first. The company line comes from that role. Choose the Project details option for new projects. The Interactive property demo option is reserved for one item.
3. Use Preview and Phone width. Check mobile fit if you lengthen the two headline fields. The résumé PDF updates from the same content. Use Latin characters for the built-in PDF fonts. The PDF highlights the first three projects other than the simulator.
4. Download index.html. On GitHub, use [Upload files](https://github.com/vibindave/vibindave.github.io/upload/main) to replace the root index.html and commit. If your browser numbered the file, rename it to index.html first. Check GitHub Pages after its build finishes.

Edits stay in your browser until you commit. Never put secrets or client documents into the page. The editor stores a draft in browser storage when available. Restoring a previous draft replaces the current form. The editor can embed JPG, PNG or WebP images under 1 MB. For many photos, put them in vdd/ and enter the relative path instead.

## Develop locally

Use any static web server, or open index.html directly. To change templates, edit _portfolio/render.cjs or _portfolio/editor-template.html. Use Node.js 20+ to run `node _portfolio/build.cjs` from the root. It reads the embedded portfolio-data JSON in index.html and regenerates both pages. You can also give the command a JSON file as a single argument. The generated index.html is the authoritative content record.

Assets are isolated under vdd/ so previous links such as /GameZone/ and /TalesOfLife/ remain available. The hero uses an interactive 360-degree turntable, using 60 camera views of an original Blender scene. desk.webp is the default view. The rest are requested on interaction. Render sources are in _portfolio/art/. The premium worksheet uses made-up data, thresholds and rates for illustration only.

The DM Sans and Plus Jakarta Sans font files are distributed under their respective SIL Open Font Licenses in vdd/fonts/.
