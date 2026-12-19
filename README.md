# Orbit Studio · 3D Portfolio Generator

Build a personal site with a draggable 3D sculpture, a short bio and a gallery of projects. Edit in the browser and download a single HTML page that works offline.

![Orbit Studio editor with a violet 3D knot and a live portfolio preview](preview.png)

## Quick start

Download or clone this repository. Open `index.html` in a modern browser. Keep both JavaScript files and the stylesheet beside it. No package installation, build, account or API key is required.

For consistent draft storage, serve the project directory locally with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows use `py -m http.server 8000 --bind 127.0.0.1`. Visit [localhost](http://127.0.0.1:8000) and press Ctrl+C in the terminal to stop the server.

## Build your portfolio

1. **Profile** — Replace Maya Chen's sample details. Separate skills with commas. Leave email or GitHub blank to hide that link.
2. **Projects** — Expand each example to edit or remove it. Add projects manually or enter a public GitHub username and select **Import public projects**. Use complete https:// links. A project without a valid HTTP or HTTPS link becomes a static card.
3. **Design** — Choose Knot, Halo or Bloom. Adjust the accent and rotation speed. Drag to rotate. Automatic motion starts paused for visitors who prefer reduced motion.
4. **Preview** — Check the page at full width and on a phone. Select **Edit** to return.
5. **Export HTML** — Save the downloaded page in a different folder so you keep the generator intact. Open it offline and check names, links and contact details before sharing.

## Publish with GitHub Pages

To publish the **generator**, commit this folder's contents at the root of a new public repository called `3d-portfolio-generator`. To publish **your portfolio**, put the exported file named `index.html` in a separate repository instead.

Open **Settings → Pages** in the target repository. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. Open the published URL shown by GitHub after deployment.

[GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Privacy and limits

- One draft is stored in this browser's local storage when available. File URLs, private browsing and clearing site data can affect persistence. The exported page is a snapshot and cannot be reimported as an editable draft.
- Import sends the entered username to the [GitHub REST API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user). It checks up to 100 public repositories ordered by latest push and appends up to six non-forks with new URLs. It also updates the profile's GitHub link. Existing examples remain until removed.
- If GitHub is offline or rate-limits requests, use manual entry. The editor and generated page load no external libraries, fonts or models.
- Published contact details are public. The email link opens a mail app.

## Contributing

| File | Purpose |
| --- | --- |
| index.html | Editor controls and preview frame |
| styles.css | Responsive editor styling |
| app.js | Drafts, GitHub import, portfolio template, styles and download |
| scene.js | Procedural mesh, perspective projection, shading and pointer controls |
| preview.png | README screenshot |

To add a sculpture, update the selector in index.html, the shape list in app.js and the path function in scene.js. Keep the renderer self-contained because export embeds it directly.

Before opening a pull request, try a narrow screen, reload a draft, check a missing GitHub user, rotate each shape and open an exported page with networking disabled. Include screenshots for visual changes.

## License

[MIT](LICENSE) © 2026 Orbit Studio contributors. The exported HTML includes the license notice for the embedded code.
