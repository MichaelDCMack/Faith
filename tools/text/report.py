"""Writes CORRECTIONS.md, and with a third argument the app's corrections.html:
how the app's text was made and every way it differs from the printed book.

    python3 report.py WORK CORRECTIONS.md [corrections.html]
"""
import html
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, 'scan'))
from errata import ERRATA, KEPT
import compare

work, out_path = sys.argv[1], sys.argv[2]
html_path = sys.argv[3] if len(sys.argv) > 3 else None
src = json.load(open(os.path.join(work, 'print.json'), encoding='utf-8'))
bodies = json.load(open(os.path.join(work, 'bodies.json'), encoding='utf-8'))
paras = src['paras']
notes = src['notes']
app_text = '\n'.join(bodies.values())


def plain(s):
    """Text as shown in the app: italics marks and footnote markers taken out."""
    return re.sub(r'\[\^[\d.]+\]', '', s).replace('_', '')


PAGE_TEXT = {}
for name in sorted(os.listdir(os.path.join(HERE, 'scan', 'pages'))):
    PAGE_TEXT[int(name[:3])] = open(os.path.join(HERE, 'scan', 'pages', name), encoding='utf-8').read().split('--- notes')[0]


def pages_of(printed):
    """Pages where a printed string is, or begins when it runs over a page."""
    found = sorted(p for p, t in PAGE_TEXT.items() if printed in re.sub(r'\[\^\d+\]', '', t))
    if not found:
        found = sorted({p['page'] for p in paras if printed in p['text']})
    return found


def page_list(pages):
    return ', '.join(f'p. {p}' for p in pages)


# ── Facts for the report ──────────────────────────────────────
for a, b, _ in ERRATA:
    assert pages_of(a), f'erratum not in the transcription: {a}'
    assert b in app_text, f'erratum not applied: {a}'
for a, _ in KEPT:
    assert a in app_text, f'kept reading not in the app: {a}'

left_out = [p for p in paras if p['kind'] == 'p' and p['page'] < 48]     # the Adoration
headings = [p for p in paras if p['kind'] == 'h' and p['page'] >= 48 and p['text'] != 'DISCOURSE.']
note_words = sum(len(plain(n).split()) for n in notes.values())
glosses = len(re.findall(r'\(_[^()]*?_\)', app_text))

# The transcription checked against the two OCRs (see scan/compare.py).
mine = compare.page_tokens(0, 999)
ocr_p = compare.ocr_tokens(os.path.join(HERE, 'source', 'avaghoshasdis00asva.txt'))
ocr_w = compare.ocr_tokens(os.path.join(HERE, 'scan', 'wellesley_djvu.txt'))
sp, sw = compare.supported(mine, ocr_p), compare.supported(mine, ocr_w)
n_words = len(mine)
n_both = sum(1 for i in range(n_words) if sp[i] == 1 and sw[i] == 1)
n_one = sum(1 for i in range(n_words) if (sp[i] == 1) != (sw[i] == 1))
n_close = sum(1 for i in range(n_words) if sp[i] < 1 and sw[i] < 1 and max(sp[i], sw[i]) >= compare.CLOSE)
n_rest = n_words - n_both - n_one - n_close


def cell(s):
    return s.replace('|', '\\|').replace('\n', ' ') or '–'


def show(s):
    return plain(s)


errata_rows = '\n'.join(
    f'| {cell(show(a))} | {cell(show(b))} | {page_list(pages_of(a))} | {cell(note)} |' for a, b, note in ERRATA)
kept_rows = '\n'.join(f'| {cell(a)} | {cell(note)} |' for a, note in KEPT)

md = f"""# How the text was prepared

The text in Faith is D. T. Suzuki's translation, *Açvaghosha's Discourse on the Awakening of
Faith in the Mahâyâna* (Open Court, 1900), now in the public domain. It was transcribed page by
page from the images of the Internet Archive's scan of the Princeton Theological Seminary copy
([avaghoshasdis00asva](https://archive.org/details/avaghoshasdis00asva)). The transcription
keeps the book as printed, with Suzuki's footnotes, italics and accents, and his misprints. The
app's text is made from it by `tools/text/run.sh`, and this page by `tools/text/report.py`.

## Checking the transcription

The transcription was read from the page images by Claude, an AI model, in December 2026, and
then compared word by word with two machine readings (OCR) made by the Internet Archive in 2008:
one of the same Princeton copy, and one of a Wellesley College copy of the same printing.

| Of the {n_words:,} words in the Discourse and its footnotes | |
|---|---|
| match both OCRs | {n_both:,} |
| match one of them | {n_one:,} |
| are close to an OCR reading, which has the accents wrong ("vydkarana" for "vyâkarana") | {n_close:,} |
| match neither | {n_rest:,} |

Words that match neither are mostly italic Sanskrit, Chinese, and words broken across a page,
which the OCRs garble or split. Doubtful readings were looked at again in enlarged images. The check caught two
misprints that had been typed as the correct word, "transscending" and "Boddhisattva", and
both are now copied as printed. The full list of words that match neither OCR is in
`tools/text/scan/disagreements.txt`.

The text Faith used before was made by correcting the 2008 OCR. Apart from the Sanskrit and
Chinese glosses, which that text left out, it agrees with the new transcription word for word
except in one place. On page 62 the book reads "Now we speak of enlightenment *a posteriori*",
where the old text had "a priori".

## How the app differs from the book

- **Footnotes.** Suzuki's {len(notes)} footnotes ({note_words:,} words) are not shown.
- **The Adoration.** The {len(left_out)} short paragraphs of the Adoration (pp. 46–47), before
  the Discourse begins, are not included.
- **Headings.** Suzuki's {len(headings)} headings ("c. The Threefold Significance of the
  Mahâyâna Explained.") are used as node titles instead of appearing in the text. Nodes with no
  heading of his have titles added to divide long sections.
- **Paragraphs.** Some long paragraphs are divided between nodes, and the opening list of the
  five parts, the three divisions of the Explanation and the closing verses are set one item to
  a line.
- **Moved passages.** Two paragraphs on perfuming (p. 95, "Again the incessant perfuming…" and
  "The perfuming of the pure dharma…") are placed with "The Inter-perfuming of Four Powers"
  rather than where they are printed.
- **Misprints.** The {len(ERRATA)} misprints below are corrected. Suzuki's Sanskrit and Chinese
  glosses, e.g. "suchness (*bhûtatathatâ*)", appear as printed ({glosses} of them).

## Misprints corrected

| Printed | In the app | Page | Note |
|---|---|---|---|
{errata_rows}

## Kept as printed

| Printed | Note |
|---|---|
{kept_rows}
"""
open(out_path, 'w', encoding='utf-8').write(md)


# ── The same report as a web page ────────────────────────────
def inline(text):
    text = html.escape(text, quote=False)
    codes = []
    def keep(m):
        codes.append('<code>' + m.group(1) + '</code>')
        return '\x00%d\x00' % (len(codes) - 1)
    text = re.sub(r'`([^`]*)`', keep, text)
    text = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', text)
    text = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<em>\1</em>', text)
    text = re.sub(r'\[([^\]]+)\]\((https?://[^)\s]+)\)', r'<a href="\2">\1</a>', text)
    return re.sub(r'\x00(\d+)\x00', lambda m: codes[int(m.group(1))], text)

def cells(row):
    parts = re.split(r'(?<!\\)\|', row.strip())[1:-1]
    return [inline(c.strip().replace('\\|', '|')) for c in parts]

def to_html(md):
    out, lines, i = [], md.split('\n'), 0
    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1
        elif line.startswith('#'):
            level = len(line) - len(line.lstrip('#'))
            text = line[level:].strip()
            slug = re.sub(r'[^a-z]+', '-', text.lower()).strip('-')
            out.append(f'<h{level} id="{slug}">{inline(text)}</h{level}>')
            i += 1
        elif line.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                rows.append(lines[i]); i += 1
            grid = [cells(r) for r in rows[2:]]
            # Numbers are right-aligned; short columns ("p. 107") don't wrap.
            cls = []
            for j in range(len(cells(rows[0]))):
                col = [r[j] for r in grid]
                cls.append(' class="num"' if all(re.fullmatch(r'[\d,]+', c) for c in col)
                           else ' class="short"' if all(len(c) <= 14 for c in col) else '')
            head = ''.join(f'<th{k}>{c}</th>' for k, c in zip(cls, cells(rows[0])))
            body = '\n'.join('<tr>' + ''.join(f'<td{k}>{c}</td>' for k, c in zip(cls, r)) + '</tr>' for r in grid)
            out.append(f'<div class="table-wrap"><table>\n<thead><tr>{head}</tr></thead>\n<tbody>\n{body}\n</tbody>\n</table></div>')
        elif line.startswith('- '):
            items = []
            while i < len(lines) and (lines[i].startswith('- ') or lines[i].startswith('  ')):
                if lines[i].startswith('- '):
                    items.append(lines[i][2:].strip())
                else:
                    items[-1] += ' ' + lines[i].strip()
                i += 1
            out.append('<ul>\n' + '\n'.join(f'<li>{inline(t)}</li>' for t in items) + '\n</ul>')
        else:
            para = []
            while i < len(lines) and lines[i].strip() and not lines[i].startswith(('#', '|', '- ')):
                para.append(lines[i].strip()); i += 1
            out.append(f'<p>{inline(" ".join(para))}</p>')
    return '\n'.join(out)

if html_path:
    contents = ''.join(
        f'<li><a href="#{re.sub(r"[^a-z]+", "-", h.lower()).strip("-")}">{html.escape(h)}</a></li>'
        for h in re.findall(r'^## (.+)$', md, re.M))
    page = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="darkreader-lock">
  <title>How the text was prepared — Faith</title>
  <link rel="stylesheet" href="css/report.css">
</head>
<body>
  <!-- Generated by tools/text/report.py; edit that script, not this file. -->
  <header class="bar">
    <a class="back" href="index.html">← Back to the map</a>
    <span class="app">Faith</span>
  </header>
  <main>
{to_html(md).replace('</h1>', f'</h1>\n<nav class="contents" aria-label="Contents"><ul>{contents}</ul></nav>', 1)}
  </main>
</body>
</html>
"""
    open(html_path, 'w', encoding='utf-8').write(page)
    print(f'Wrote {html_path}')
print(f'Wrote {out_path}')
