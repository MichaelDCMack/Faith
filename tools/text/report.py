"""Writes CORRECTIONS.md: a list of every change between the scanned text and
the text the app shows. It compares the two word by word, so it reports what
actually changed, whichever rule in the pipeline made the change.

    python3 report.py SOURCE.txt WORK/bodies.json CORRECTIONS.md [corrections.html]

With a fourth argument it also writes the report as a web page for the app.
"""
import collections
import html
import difflib
import json
import re
import sys

src, bodies_path, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
html_path = sys.argv[4] if len(sys.argv) > 4 else None

# ── The two texts, as words ──────────────────────────────────
lines = open(src, encoding='utf-8').read().split('\n')
start = next(i for i, l in enumerate(lines) if l.strip() == 'DISCOURSE.') + 1
end = next(i for i, l in enumerate(lines) if l.strip() == 'GLOSSARY.')
scan = ''
for l in lines[start:end]:
    l = re.sub(r'\s+', ' ', l).strip()
    if not l:
        scan += ' '
    elif scan.rstrip().endswith('-') and not scan.rstrip().endswith(' -'):
        scan = scan.rstrip()[:-1] + l          # a word hyphenated across a line break
    else:
        scan += ' ' + l
A = scan.split()
bodies = json.load(open(bodies_path, encoding='utf-8'))
B = ' '.join(bodies.values()).split()

try:
    DICT = {w.strip().lower() for w in open('/usr/share/dict/words', encoding='utf-8')}
except OSError:
    DICT = None

# ── Helpers ──────────────────────────────────────────────────
# A gloss: "(word)", "{word)", "[word)" with a few words inside; a brace the OCR
# never closed ("{apdyagati."); or one whose "(" was read as "i" ("ijakshana)").
# Suzuki's own square brackets are text and are kept.
GLOSS = re.compile(r"\s*(?:[{(][^\s{}()\[\]]*(?:\s[^\s{}()\[\]]+){0,5}\s*[})\]]"
                   r"|\[[^\s{}()\[\]]*(?:\s[^\s{}()\[\]]+){0,2}\s*[})]"
                   r"|\{[^{}()\[\]]*?(?:[.,;:?](?=\s|$)|[})\]])"
                   r"|[{(][^\s{}()\[\]]*(?=[.,;:?]?(?:\s|$))"
                   r"|\s(?=i[a-z]{4,}'?\))i[a-z]{4,}'?\))")
COMMON = {'the', 'of', 'and', 'that', 'is', 'in', 'a', 'to', 'lit', 'great', 'vehicle'}
KEPT = {'vishaya', "i'ishaya"}            # glosses the app keeps
HEADER = re.compile(r"\s*(?:THE AWAKENING OF FAITH\.?|\d*\s*A\S{0,2}VAGHOSHA'S)\s*(?:[\dIl]\s?){0,3}\d?\s*")
HEADING = re.compile(r"\s*\b[IVX]+\. [A-Z]{3,}[A-Z ]*\.")
ENGLISH = {'explicability', 'particularisation', 'consciousness', 'memorise'}

def is_gloss(m):
    text = m.group(0).strip()
    inner = re.sub(r'[{}()\[\]]', ' ', text).strip().strip('.,;:?')
    if re.fullmatch(r'[\divx]+', inner) or inner.lower() in KEPT:
        return False
    words = [w for w in re.findall(r'[A-Za-z]+', inner.lower()) if len(w) > 1]
    if any(w in COMMON for w in words):
        return False
    if '{' in text or re.search(r'[\^?<;*~/]', inner):
        return True                        # Suzuki never uses braces; these marks are OCR damage
    if DICT is None or not words:
        return True
    known = sum(w in DICT for w in words if w != 'or')
    return known * 2 < len(words)          # mostly not English words

def strip_glosses(s):
    n = 0
    def repl(m):
        nonlocal n
        if not is_gloss(m):
            if re.match(r'\s*\{\S*\s', m.group(0)):
                # an unclosed brace ran on into ordinary words: drop only the gloss word
                n += 1
                return re.sub(r'^\s*\{\S*', '', m.group(0))
            return m.group(0)
        n += 1
        text = m.group(0)
        # an unclosed gloss can end with the sentence's punctuation: keep it
        return '' if re.search(r'[})\]]$', text) else re.search(r'[.,;:?]?$', text).group(0)
    return GLOSS.sub(repl, s), n

def mechanical(s):
    """The scanned text with page heads, footnote markers, glosses and stray spacing taken out."""
    s = HEADER.sub('', s)
    s = HEADING.sub('', s)
    s = s.replace('3^', 'y').replace('(i)', '(1)').replace('{i)', '(1)')
    # Keep OCR damage that is part of a word, so it is listed as a correction rather than
    # removed as a marker or gloss: "no^" (nor), "^ravakas" and "(Jravakas" (Çravakas).
    s = re.sub(r'\{(\S*?)\}(\S*?\))', r'{\1\2', s)  # "{sa7}isdrd)": a } misread inside a gloss
    s = re.sub(r'\bno\^(?=\s)', 'no\x00', s)
    s = re.sub(r'(?:(?<=\s)|^)\^(?=n\s)', '\x00', s)   # "^n" for "in"
    s = re.sub(r'\^+(?=r?a[vm]a|akas)', lambda m: '\x00' * len(m.group(0)), s)
    s = re.sub(r'\((?=J\^?ra)', '\x01', s)
    s = re.sub(r"['\"]?\^+['\"]?", '', s)
    s, _ = strip_glosses(s)
    s = s.replace('\x00', '^').replace('\x01', '(')
    s = re.sub(r"(?<=[\w.,;:)\]])[*§]+", '', s)
    s = re.sub(r'(?<=[a-z][.,;:])\d(?=\s|$)', '', s)
    s = re.sub(r'\s+([,.;:?])', r'\1', s)
    return re.sub(r'\s+', ' ', s).strip()

def letters(s):
    return re.sub(r'[^A-Za-zçÇ]', '', s)

def is_sanskrit(s):
    if re.search(r'[çÇ]', s):
        return True
    if DICT is None:
        return False
    words = re.findall(r'[A-Za-z]+', s)
    return any(w.lower() not in DICT and w.lower().rstrip('s') not in DICT and w.lower() not in ENGLISH
               for w in words)

def cell(s):
    return s.replace('|', '\\|').replace('\n', ' ') or '–'

# ── Compare ──────────────────────────────────────────────────
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
corrections = collections.OrderedDict()   # (scan, final) -> count, per category
cats = {k: collections.Counter() for k in ('letters', 'sanskrit', 'hyphen', 'punct')}
counts = collections.Counter()
footnote_words = 0

# Join changes separated by only a word or two, so repeated words ("nor ... nor")
# are not paired with the wrong neighbour.
def opcodes():
    """The differences, with passages the app shows in a different place matched up.

    A moved passage first appears as a long deletion in one place and a long insertion
    in another. Each such pair is compared on its own, so corrections inside it are
    still found."""
    ops = sm.get_opcodes()
    dels = [o for o in ops if o[0] in ('delete', 'replace') and o[2] - o[1] > 200]
    inss = [o for o in ops if o[0] in ('insert', 'replace') and o[4] - o[3] > 200]
    moved = set()
    for d in dels:
        for ins in inss:
            if ins in moved or ins == d:
                continue
            m = difflib.SequenceMatcher(None, A[d[1]:d[2]], B[ins[3]:ins[4]], autojunk=False)
            if m.quick_ratio() > 0.5 and m.ratio() > 0.3:
                moved.update([d, ins])
                for t, x1, x2, y1, y2 in m.get_opcodes():
                    yield t, d[1] + x1, d[1] + x2, ins[3] + y1, ins[3] + y2
                break
    for o in ops:
        if o not in moved:
            yield o

chunks = []
for tag, i1, i2, j1, j2 in sorted(opcodes(), key=lambda o: (o[1], o[3])):
    if tag == 'equal':
        continue
    if chunks and i1 - chunks[-1][2] <= 2 and j1 - chunks[-1][4] <= 2 \
            and (i2 - i1) <= 8 and (j2 - j1) <= 8 and chunks[-1][2] - chunks[-1][1] <= 8:
        c = chunks[-1]
        chunks[-1] = ('replace', c[1], i2, c[3], j2)
    else:
        chunks.append((tag, i1, i2, j1, j2))

for tag, i1, i2, j1, j2 in chunks:
    a, b = ' '.join(A[i1:i2]), ' '.join(B[j1:j2])
    if i2 - i1 > 25 or j2 - j1 > 25:
        # Long runs: footnotes, page headers, headings now used as node titles,
        # and passages that moved. These are summarised in prose, not listed.
        footnote_words += max(0, (i2 - i1) - (j2 - j1))
        continue
    _, g = strip_glosses(a)
    counts['glosses'] += g
    counts['markers'] += len(re.findall(r'\^+', a)) + len(re.findall(r"(?<=[\w.,;:)\]])[*§]+", a))
    if re.search(r'\s[,.;:?]', a):
        counts['spacing'] += len(re.findall(r'\s[,.;:?]', a))
    m = mechanical(a)
    if m == b or not b:
        continue
    # Compare word by word, so a correction is shown with just the words that changed.
    ma, mb = m.split(), b.split()
    sub = difflib.SequenceMatcher(None, ma, mb, autojunk=False)
    for t2, x1, x2, y1, y2 in sub.get_opcodes():
        if t2 == 'equal':
            continue
        wa, wb = ' '.join(ma[x1:x2]), ' '.join(mb[y1:y2])
        if not wa or not wb:
            continue
        if len(wa.split()) - len(wb.split()) > 4:
            footnote_words += len(wa.split()) - len(wb.split())   # a short footnote
            continue
        if re.search(r'[{(\[]', wa) and letters(wa).startswith(letters(wb)):
            counts['glosses'] += 1         # a gloss too damaged for the pattern above
            continue
        if letters(wa) == letters(wb) and re.sub(r'[\s-]', '', wa) != re.sub(r'[\s-]', '', wb):
            cat = 'punct'
        elif re.sub(r'[\s-]', '', wa) == re.sub(r'[\s-]', '', wb):
            cat = 'hyphen'
        elif is_sanskrit(wb):
            cat = 'sanskrit'
        else:
            cat = 'letters'
        # Show the scan as printed (with its OCR noise), trimmed to the changed words.
        cats[cat][(wa, wb)] += 1

# ── Write the report ─────────────────────────────────────────
total = {k: sum(v.values()) for k, v in cats.items()}

def table(cat):
    rows = sorted(cats[cat].items(), key=lambda kv: (kv[0][1].lower(), kv[0][0]))
    out = ['| Scan (after removing glosses and markers) | Now | Times |', '|---|---|---|']
    for (a, b), n in rows:
        out.append(f'| `{cell(a)}` | {cell(b)} | {n} |')
    return '\n'.join(out)

md = f"""# Corrections to the scanned text

The text in Faith comes from the Internet Archive's OCR of D. T. Suzuki's translation
(*Açvaghosha's Discourse on the Awakening of Faith in the Mahâyâna*, Open Court, 1900;
[scan](https://archive.org/details/avaghoshasdis00asva)). This page lists how the app's text
differs from that OCR. It was produced by `tools/text/report.py`, which compares the two
word by word, and is regenerated by `tools/text/run.sh`.

OCR (optical character recognition) is the software that turned the scanned page images into
text. It misreads some characters ("Qravaka" for "Çravaka", "}}" for "y") and runs Suzuki's
footnotes into the main text; those are the errors corrected here.

The scan has {len(A):,} words between the start of the Discourse and the Glossary; the app has
{len(B):,}. Almost all of the difference is Suzuki's footnotes.

## Summary

| Kind of change | Count |
|---|---|
| Misread letters and misspellings corrected | {total['letters']} |
| Sanskrit terms: OCR damage repaired | {total['sanskrit']} |
| Hyphens and word breaks | {total['hyphen']} |
| Punctuation misread by the OCR | {total['punct']} |
| Sanskrit/Chinese glosses removed, e.g. "suchness (bhutatathata)" | about {counts['glosses']} |
| Footnote markers removed (^, *, superscript numbers) | about {counts['markers']} |
| Spaces before punctuation removed ("mind ;" → "mind;") | {counts['spacing']} |

Counts are of places in the text. "About" means the count comes from pattern matching on
the damaged OCR and may be off by a few.

## What was removed

- **Suzuki's footnotes.** The OCR runs footnotes into the body text, sometimes in the middle
  of a word split across a page ("quintes- [footnote] sence"). All of them were removed and
  the split words rejoined: roughly {footnote_words:,} words.
- **Glosses.** Suzuki follows many English terms with the Sanskrit or Chinese original in
  parentheses, e.g. "suchness (bhutatathata)", "evolving-consciousness (pravrtti-vijnana)".
  The OCR mangles most of these ("{{bh2ltatathata~)"), so they were removed. Glosses inside
  square brackets, which are part of Suzuki's sentences ("[or attention, manaskara]"), were
  kept and repaired.
- **Page furniture.** Running heads ("THE AWAKENING OF FAITH", "AÇVAGHOSHA'S DISCOURSE"),
  page numbers and footnote markers.
- **Headings.** Suzuki's section headings ("c. The Threefold Significance of the Mahayana
  Explained.") are used as the node titles instead of appearing in the body text.

## Editorial changes

These are not OCR repairs:

- **Accents.** The OCR renders Suzuki's ç as 9, Q, (J, ^ or g ("A9vaghosha",
  "Qravaka"). These are restored as ç ("Açvaghosha", "Çravaka"). Other diacritics (â, ñ) are
  written without accents, as most of the OCR has them.
- **Numbered lists.** "(i)" is printed for "(1)" throughout the OCR and was changed to "(1)".
- **Added text.** The opening node lists the five parts of the treatise, and the
  Interpretation node lists its three divisions, taken from Suzuki's headings. The closing
  verses are set as four lines.
- **Paragraphs.** "The Four Aspects of Faith" was one paragraph; it is now one per faith.
- **Moved passages.** Two paragraphs on perfuming appear with their section rather than
  where the page layout put them.
- **Capitals.** "Spontaneously" in mid-sentence and "Let US" were lowered to
  "spontaneously" and "Let us"; both are listed in the first table below.

## Misread letters and misspellings

{table('letters')}

## Sanskrit terms

{table('sanskrit')}

## Hyphens and word breaks

{table('hyphen')}

## Punctuation

{table('punct')}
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
            head = ''.join(f'<th>{c}</th>' for c in cells(rows[0]))
            body = '\n'.join('<tr>' + ''.join(f'<td>{c}</td>' for c in cells(r)) + '</tr>' for r in rows[2:])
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
  <title>Corrections to the scanned text — Faith</title>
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
print(f'Wrote {out_path}: ' + ', '.join(f'{k} {v}' for k, v in total.items()))
