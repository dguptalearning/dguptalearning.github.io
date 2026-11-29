# dguptalearning.github.io

Source for my portfolio site, served by GitHub Pages at https://dguptalearning.github.io.

## How the site is organised

```
index.html                     Page shell: meta tags and empty sections
assets/
  css/styles.css               All styling. Colours and fonts are the tokens at the top
  js/content.js                Every word on the home page
  js/site.js                   Turns content.js into the page (rarely needs editing)
  js/topology.js               The animated Kafka Streams diagram
  img/og-image.png             Picture shown when the link is shared (1200 x 630)
  img/favicon.svg              Browser tab icon
  docs/Dhruv_Gupta_Resume.pdf  The "Download resume" file
notes/
  globalktable-ktable-state-stores.html
.nojekyll                      Tells GitHub Pages to serve files as they are
```

## Common updates

| To change | Edit |
| --- | --- |
| Any text on the home page (role, numbers, case studies, jobs, skills, awards) | `assets/js/content.js` |
| The resume download | Upload a new PDF named `Dhruv_Gupta_Resume.pdf` into `assets/docs/` |
| Colours or fonts | The `:root` tokens at the top of `assets/css/styles.css` |
| The link preview picture | Replace `assets/img/og-image.png` (keep 1200 x 630) |

### Add a new job, case study or award

Open `assets/js/content.js`, find the list (for example `experience.items`), copy one `{ ... }` block, paste it where you want it with a comma between blocks, and change the text.

### Add a new note

1. Copy `notes/globalktable-ktable-state-stores.html`, give it a new name, and replace the title, description and article text.
2. In `assets/js/content.js`, add an entry to `notes.items` with the new file's `href`, a `meta` line, `title` and `summary`.

## Publishing a change

On GitHub, open the file, click the pencil icon, edit, and click **Commit changes**. To replace a file, use **Add file → Upload files** in the same folder. The live site updates within a minute or two; use a private window to skip the browser cache.
