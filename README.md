# Faith

An HTML5 reader for *The Awakening of Faith in the Mahāyāna* that shows the treatise as a map of nodes.

- The map can be drawn top-down or left-right; switch with the **Top-down / Left-right** buttons in the toolbar.
- Sections can be collapsed to hide what's inside them. Clicking a node opens its text and expands it; the **+ / −** button on a node expands or collapses it without opening it. **Expand all** and **Collapse all** do the whole tree. On a first visit only the parts of the treatise are expanded. The direction, level of detail and which sections are collapsed are remembered in the browser.
- **Sections / Detailed** switches the level of detail. In **Detailed**, 16 long sections are divided into their parts (59 extra nodes, drawn with dashed outlines). In **Sections**, those parts are read as one passage inside their parent, with markers showing where each part begins. The text is identical in both views.
- Clicking a node zooms to it and opens its text in the reading panel, with links to its parent, previous and next siblings, children, and all siblings.
- **−** zooms out one level each time you press it; **Whole text** shows everything.
- **Corrections** in the toolbar opens a page listing every change made to the scanned text.
- Every node has its own link (`index.html#node-id`), and the browser's Back and Forward buttons work.

## Controls

| Action | Mouse / touch | Keyboard |
|---|---|---|
| Pan | drag | – |
| Zoom | scroll wheel / pinch, `+` `−` buttons | `+` / `-` |
| Whole text | **Whole text** button | `0` |
| Go to parent / first child | links in the panel | `↑` / `↓` (top-down), `←` / `→` (left-right) |
| Previous / next sibling | links in the panel | `←` / `→` (top-down), `↑` / `↓` (left-right) |
| Expand / collapse | click a node, or its **+ / −** button | – |
| Close the panel | × | `Esc` |

## Files

- `index.html` – page structure
- `css/style.css` – styles (follows the system's light or dark mode)
- `js/data.js` – **the text**: a flat list of nodes (`id`, `parent`, `label`, `title`, `body`, and `detail: true` for parts shown only in the Detailed view)
- `js/main.js` – tree layout, map rendering, pan and zoom, navigation
- `corrections.html`, `css/report.css` – the Corrections page, opened from the toolbar (generated; see below)
- `serve.py` – local development server that turns off browser caching
- `tools/text/` – the transcription of the book and the scripts that build `js/data.js` from it (see below)

The text is generated: edit the transcription or the scripts in `tools/text/` and rebuild, rather than editing `js/data.js` by hand. In a node's `body`, paragraphs are separated by a blank line, a single line break is kept (lists, verse), and `_underscores_` mark italics.

The text is D. T. Suzuki's public-domain translation (*Açvaghosha's Discourse on the Awakening of Faith in the Mahâyâna*, Open Court, 1900), transcribed from the page images of the [Internet Archive scan](https://archive.org/details/avaghoshasdis00asva). It keeps Suzuki's Sanskrit and Chinese glosses, italics and accents; his footnotes are left out and a few misprints corrected. [`tools/text/CORRECTIONS.md`](tools/text/CORRECTIONS.md) (the app's Corrections page) lists every difference from the book. Node titles follow Suzuki's own headings where he gives them.

## Rebuilding the text

`tools/text/scan/pages/` holds the transcription of the Discourse (pp. 46–149), one file per printed page, read from the scan images and copied as printed: footnotes, italics, accents and misprints included. [`tools/text/scan/README.md`](tools/text/scan/README.md) describes the format. `tools/text/scan/compare.py` checks it word by word against two OCRs of the book (the Princeton copy's in `tools/text/source/`, a Wellesley copy's in `tools/text/scan/`), and [`CHECK.md`](tools/text/scan/CHECK.md) lists readings re-checked at full resolution.

To rebuild `js/data.js`:

```bash
tools/text/run.sh
```

It runs four steps, with intermediate files in `tools/text/work/`:

1. `assemble.py` joins the pages into one text, rejoining paragraphs and words split across pages and setting the footnotes aside.
2. `build.py` divides the text into nodes and paragraphs, as listed in `layout.json` (each paragraph by its opening words), and corrects the misprints listed in `errata.py`.
3. `gen.py` holds the tree (ids, parents, labels, titles) and the Detailed-view splits, and writes `js/data.js`.
4. `report.py` writes [`tools/text/CORRECTIONS.md`](tools/text/CORRECTIONS.md) and the app's `corrections.html`.

## Running

Open `index.html` in a browser; no build step or server is needed. Or serve the folder:

```bash
python3 serve.py
```

and open http://localhost:8000/. `serve.py` tells the browser not to cache files, so a normal reload shows your latest edits.
