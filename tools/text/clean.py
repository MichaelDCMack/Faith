"""Step 1. Takes the Discourse out of the Internet Archive OCR text, removes
footnotes and page furniture, and writes numbered paragraphs.

    python3 clean.py SOURCE.txt WORK/clean.txt
"""
import re, sys, statistics
src, out = sys.argv[1], sys.argv[2]
lines = open(src, encoding='utf-8').read().split('\n')
start = next(i for i,l in enumerate(lines) if l.strip() == 'DISCOURSE.') + 1
end = next(i for i,l in enumerate(lines) if l.strip() == 'GLOSSARY.')
body = [re.sub(r'\s+', ' ', l).strip() for l in lines[start:end]]
hdr = re.compile(r'^(THE AWAKENING OF FAITH|\S{0,3}\d*\s*A\S{0,2}VAGHOSHA|\d+\s+A\S{0,2}VAGHOSHA)', re.I)
body = ['' if hdr.match(l) or re.fullmatch(r'[\dIl ]{1,4}', l) else l for l in body]
# blocks
blocks, cur = [], []
for l in body:
    if l: cur.append(l)
    elif cur: blocks.append(cur); cur = []
if cur: blocks.append(cur)
marker = re.compile(r'^(\^|"\^|\'\^|\d{1,2}\s*[A-Z"(\[]|\*|§|t\s)')
def is_note(b):
    avg = statistics.mean(len(l) for l in b)
    if marker.match(b[0]) and not re.match(r'^\d+\.\s', b[0]) and (avg > 54 or len(b) == 1 and len(b[0]) > 40):
        return True
    return len(b) >= 2 and avg > 60
kept, notes = [], []
for b in blocks:
    (notes if is_note(b) else kept).append(b)
# merge blocks split by page breaks
paras = []
for b in kept:
    text = b
    if paras and not re.search(r'[.:?!"\]\)]$', paras[-1][-1]):
        paras[-1].extend(text)
    else:
        paras.append(list(text))
def join(ls):
    s = ''
    for l in ls:
        if s.endswith('-') and not s.endswith(' -'):
            s = s[:-1] + l
        else:
            s = (s + ' ' + l) if s else l
    return s
res = []
for p in paras:
    s = join(p)
    s = s.replace('3^', 'y')
    s = re.sub(r'(?<=[\w,.;:)\]])[\^]+', '', s)
    s = re.sub(r'(?<=[,.;:)\]])[\'*§]+(?=\s)', '', s)
    s = re.sub(r'\s+([,.;:?])', r'\1', s)
    res.append(s)
open(out, 'w', encoding='utf-8').write('\n\n'.join(f'[{i}] {p}' for i,p in enumerate(res)))
open(out + '.notes', 'w', encoding='utf-8').write('\n\n'.join(' / '.join(b) for b in notes))
print(len(res), 'paragraphs;', len(notes), 'note blocks removed')
