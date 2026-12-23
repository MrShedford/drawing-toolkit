# Drawing Toolkit

Six drawing lessons done with pen and paper, and two 3D practice tools to draw from.

- **Lessons**: lines and ellipses, boxes, light on simple forms, people in action, building a head, light on the head. Each has a short reading page, a homework page with a set number of pages, and exercises with illustrated steps, common mistakes and an example page. A 50-head challenge follows.
- **Faces**: twelve heads to turn, light and simplify to planes or a few values.
- **Objects**: seventeen forms and small set-ups under the same movable light.

Pages you tick off are kept in your browser with `localStorage`. There is no account and nothing is sent anywhere.

## Run it

It's plain HTML, CSS and JavaScript with no build step. It loads its models with `fetch`, so open it through a local server:

```bash
npx serve        # or: python -m http.server
```

## Hosting

GitHub Pages, from the root of `main`: **Settings → Pages → Deploy from a branch → main, / (root)**. Every push to `main` updates the site.

## Where things are

| Path | What it is |
| --- | --- |
| `js/lessons.js` | All lesson text. Edit this to change or add exercises |
| `js/app.js` | Pages, routing and ticks |
| `js/studio.js` | The 3D tools, used by Faces and Objects |
| `css/style.css` | Styles |
| `pic/`, `img/` | Lesson pictures and tool thumbnails |
| `heads/` | Head shapes: shared triangles in `topology.json`, one file per head |
| `tools/` | Scripts that draw the pictures, see `tools/make_pictures.py` |
| `CLAUDE.md` | Notes for working on this with Claude |

An exercise with id `nine` uses `pic/nine-1.webp` and so on for its steps, `pic/nine-m1.webp` for its mistakes and `pic/nine-page.webp` for its example page.

## Credits

- The way lessons are laid out, and the set page counts and warm-ups, come from [Drawabox](https://drawabox.com). The writing and pictures here are original. The Aimed lines and Planes exercises are close relatives of its Ghosted Lines and Ghosted Planes.
- The courses and books each lesson draws on are listed at the foot of the home page and of each lesson, from `src` in `js/lessons.js`. The ball and jaw method is Andrew Loomis’s, and drawing the head as planes follows John Asaro’s model.
- Heads are blended from the [MakeHuman](http://www.makehumancommunity.org) base mesh (CC0).
- [three.js](https://threejs.org) r160, MIT licence.
- [Open Sans](https://fonts.google.com/specimen/Open+Sans) typeface, SIL Open Font License.
