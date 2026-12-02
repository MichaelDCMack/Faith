"""Step 2. Divides the transcription into the app's nodes and paragraphs, and
corrects the printer's errors. Writes WORK/bodies.json.

    python3 build.py WORK

layout.json lists, for every node, the opening words of each of its
paragraphs. Each runs from its opening words to the next one's, wherever that
is, so a paragraph may begin in the middle of a printed one; a printed paragraph
break inside that stretch is kept.
Headings and footnotes are left out; Suzuki's headings are the node titles.
"""
import json, re, sys, unicodedata

SP = sys.argv[1]
HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__))
src = json.load(open(SP + '/print.json', encoding='utf-8'))
layout = json.load(open(HERE + '/layout.json', encoding='utf-8'))

sys.path.insert(0, HERE)
from errata import ERRATA


def norm(word):
    w = unicodedata.normalize('NFKD', word)
    w = ''.join(c for c in w if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9]', '', w.lower())


# ── The printed text as a stream of words ─────────────────────
# Each word: (normalized, paragraph index, start, end). Words inside Sanskrit
# glosses, "(_bhûtatathatâ_)", are kept in the text but not used to find
# paragraphs, since the opening words in layout.json come from a text without them.
paras = [p for p in src['paras'] if p['kind'] in ('p', 'verse')]
stream = []
for pi, p in enumerate(paras):
    text = p['text']
    glosses = [m.span() for m in re.finditer(r'\(_[^()]*?_\)', text)]
    for m in re.finditer(r'[^\s—]+', text):
        if any(a <= m.start() < b for a, b in glosses):
            continue
        n = norm(re.sub(r'\[\^[\d.]+\]', '', m.group()))
        if n:
            stream.append((n, pi, m.start(), m.end()))
words = [s[0] for s in stream]


def find(opening, after):
    """Index in `stream` where a paragraph with these opening words begins."""
    toks = [norm(w) for w in re.split(r'[\s—]+', opening.replace(' …', ''))]
    toks = [t for t in toks if t]
    for k in range(min(3, len(toks)), len(toks) + 1):
        hits = [i for i in range(len(words) - k + 1) if words[i:i + k] == toks[:k]]
        if len(hits) == 1:
            return hits[0]
    hits = [i for i in range(len(words) - len(toks) + 1) if words[i:i + len(toks)] == toks]
    later = [i for i in hits if i > after]
    if later:
        return later[0]
    if hits:
        return hits[0]
    raise SystemExit(f'Cannot find a paragraph opening "{opening}"')


starts, pos = [], -1        # (stream index, node, paragraph number, line-by-line?)
for node, entries in layout.items():
    for j, opening in enumerate(entries):
        lines = opening.startswith('lines: ')
        pos = find(opening[7:] if lines else opening, pos)
        starts.append((pos, node, j, lines))
order = sorted(starts)
assert len({s[0] for s in order}) == len(order), 'two paragraphs open at the same place'


def span(a, b, lines):
    """Text from stream word a up to stream word b (exclusive; None = to the end)."""
    _, pa, ca, _ = stream[a]
    if b is None:
        pb, cb = len(paras) - 1, len(paras[-1]['text'])
    else:
        _, pb, cb, _ = stream[b]
    parts = []
    for pi in range(pa, pb + 1):
        t = paras[pi]['text']
        parts.append(t[ca if pi == pa else 0: cb if pi == pb else len(t)].strip())
    return ('\n' if lines else '\n\n').join(p for p in parts if p)


bodies = {node: [None] * len(entries) for node, entries in layout.items()}
for k, (a, node, j, lines) in enumerate(order):
    b = order[k + 1][0] if k + 1 < len(order) else None
    bodies[node][j] = span(a, b, lines)


def clean(s):
    for a, b, _ in ERRATA:
        s = s.replace(a, b)
    s = re.sub(r'\[\^[\d.]+\]', '', s)           # footnote markers
    return re.sub(r'[ \t]+', ' ', s).strip()


out = {node: '\n\n'.join(clean(p) for p in ps) for node, ps in bodies.items()}
json.dump(out, open(SP + '/bodies.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'{sum(v.count(chr(10) * 2) + 1 for v in out.values())} paragraphs in {len(out)} nodes, '
      f'starting at p. {paras[stream[order[0][0]][1]]["page"]}')
