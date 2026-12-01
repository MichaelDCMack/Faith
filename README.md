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
- `tools/text/` – scripts that build `js/data.js` from the scanned book (see below)

To change the text, edit `js/data.js`. Each node names its `parent`, and children appear in the order they're listed. Separate paragraphs in `body` with a blank line.

The text is D. T. Suzuki's public-domain translation (*Açvaghosha's Discourse on the Awakening of Faith in the Mahâyâna*, Open Court, 1900), prepared from the [Internet Archive scan](https://archive.org/details/avaghoshasdis00asva). Suzuki's footnotes and his Sanskrit/Chinese glosses in parentheses were removed, and OCR errors were corrected; [`tools/text/CORRECTIONS.md`](tools/text/CORRECTIONS.md) lists every change. Node titles follow Suzuki's own headings where he gives them.

## Rebuilding the text

`js/data.js` is generated from the Internet Archive's OCR text, kept in `tools/text/source/`. To rebuild it:

```bash
tools/text/run.sh
```

It runs five steps, with intermediate files in `tools/text/work/`:

1. `clean.py` takes out the Discourse, removes footnotes and page furniture, and numbers the paragraphs.
2. `build.py` assigns paragraphs to nodes, corrects OCR errors and removes glosses.
3. `post.py` makes final text fixes.
4. `gen.py` holds the tree (ids, parents, labels, titles) and the Detailed-view splits, and writes `js/data.js`.
5. `report.py` compares the result with the scan and writes a list of every correction, both as [`tools/text/CORRECTIONS.md`](tools/text/CORRECTIONS.md) and as the app's `corrections.html` page.

Running it overwrites `js/data.js`, so make lasting text corrections in these scripts rather than by hand.

## Running

Open `index.html` in a browser; no build step or server is needed. Or serve the folder:

```bash
python3 serve.py
```

and open http://localhost:8000/. `serve.py` tells the browser not to cache files, so a normal reload shows your latest edits.
