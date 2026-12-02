"""Step 1. Joins the page-by-page transcription in scan/pages/ into one text.

Paragraphs that run over a page are joined, and words broken at the foot of a
page are put back together. Footnotes are collected separately and keep their
place in the text as markers like [^52.1] (page 52, note 1).

    python3 assemble.py PAGES_DIR WORK/print.json

Writes {"paras": [{"page", "kind", "text"}], "notes": {"52.1": "..."}}, where
kind is "p" (paragraph), "h" (heading) or "verse".
"""
import glob, json, os, re, sys

pages_dir, out = sys.argv[1], sys.argv[2]
paras, notes = [], {}
last_note = None


def join(a, b):
    """Join text continued from one page to the next."""
    if a.endswith('--'):            # a real hyphen at the page break ("non--")
        return a[:-1] + b
    if a.endswith('-'):             # a word broken at the page break
        return a[:-1] + b
    return a + ' ' + b


for path in sorted(glob.glob(os.path.join(pages_dir, '*.txt'))):
    page = int(os.path.basename(path)[:3])
    text = open(path, encoding='utf-8').read()
    body, _, note_part = text.partition('\n--- notes\n')
    cont, verse = False, False
    first = True
    for line in body.split('\n'):
        line = line.rstrip()
        if line.startswith('@page'):
            continue
        if line == '@cont':
            cont = True
            continue
        if line == '@verse':
            verse = True
            paras.append({'page': page, 'kind': 'verse', 'text': ''})
            continue
        if not line:
            continue
        line = re.sub(r'\[\^(\d+)\]', lambda m: f'[^{page}.{m.group(1)}]', line)
        if verse:
            p = paras[-1]
            p['text'] = (p['text'] + '\n' + line) if p['text'] else line
        elif line.startswith('## '):
            paras.append({'page': page, 'kind': 'h', 'text': line[3:]})
        elif first and cont:
            paras[-1]['text'] = join(paras[-1]['text'], line)
        else:
            paras.append({'page': page, 'kind': 'p', 'text': line})
        first = False
    for line in note_part.split('\n'):
        line = line.strip()
        if not line:
            continue
        m = re.match(r'\[\^(\w+)\]\s*(.*)', line)
        label, txt = m.group(1), m.group(2)
        txt = re.sub(r'\[\^(\d+)\]', lambda m: f'[^{page}.{m.group(1)}]', txt)
        if label == 'cont':
            notes[last_note] = join(notes[last_note], txt)
        else:
            last_note = f'{page}.{label}'
            notes[last_note] = txt

json.dump({'paras': paras, 'notes': notes}, open(out, 'w', encoding='utf-8'),
          ensure_ascii=False, indent=1)
print(len(paras), 'paragraphs and headings;', len(notes), 'footnotes')
