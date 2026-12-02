#!/usr/bin/env python3
"""Check the hand transcription in pages/ against the two archive.org OCRs.

Each word of the transcription is matched against the Princeton OCR (the scan
it was read from) and the Wellesley OCR (another copy of the same printing).
Words neither OCR supports are listed with their page, for a second look at
the image.

    python3 compare.py [first_page last_page]  > disagreements.txt
"""
import difflib, glob, os, re, sys, unicodedata

CLOSE = 0.75   # similarity above which an OCR reading is taken as support
HERE = os.path.dirname(os.path.abspath(__file__))


def norm(word):
    """Fold a word to plain lower-case letters and digits, for comparison."""
    w = unicodedata.normalize('NFKD', word)
    w = ''.join(c for c in w if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9]', '', w.lower())


def ocr_tokens(path):
    text = open(path, encoding='utf-8', errors='replace').read()
    start = text.find('ADORATION')
    end = text.rfind('GLOSSARY')
    text = text[start:end]
    text = re.sub(r'-\s*\n\s*', '', text)       # join words split at line ends
    return [t for t in (norm(w) for w in text.split()) if t]


def page_tokens(first, last):
    """(normalized word, page, original word) for every word transcribed."""
    pages = []          # [page, body words, note words]
    files = sorted(glob.glob(os.path.join(HERE, 'pages', '*.txt')))
    for f in files:
        page = int(os.path.basename(f)[:3])
        if not first <= page <= last:
            continue
        body, notes = [], []
        part = body
        for line in open(f, encoding='utf-8'):
            line = line.strip()
            if line == '--- notes':
                part = notes
                continue
            if not line or line.startswith('@'):
                continue
            line = re.sub(r'^\[\^\w+\]\s*', '', line)       # note labels
            line = re.sub(r'\[\^\d+\]', ' ', line)          # note markers
            line = line.lstrip('#').replace('_', '')
            part.extend(line.split())
        # A word broken at the foot of the previous page ("prin-" / "ciple").
        if pages and pages[-1][1] and pages[-1][1][-1].endswith('-') and body:
            pages[-1][1][-1] = pages[-1][1][-1][:-1] + body.pop(0)
        if pages and pages[-1][2] and pages[-1][2][-1].endswith('-') and notes:
            pages[-1][2][-1] = pages[-1][2][-1][:-1] + notes.pop(0)
        pages.append([page, body, notes])
    return [(norm(w), page, w) for page, body, notes in pages
            for w in body + notes if norm(w)]


def supported(mine, ocr):
    """For each index into `mine`: 1.0 if the OCR has the same word there,
    else how close the OCR's aligned text comes (0 when it has nothing)."""
    sm = difflib.SequenceMatcher(None, [m[0] for m in mine], ocr, autojunk=False)
    score = {}
    for op, a1, a2, b1, b2 in sm.get_opcodes():
        for i in range(a1, a2):
            if op == 'equal':
                score[i] = 1.0
            elif op == 'replace':
                cands = ocr[b1:b2]
                joined = ''.join(cands)
                score[i] = max([difflib.SequenceMatcher(None, mine[i][0], c).ratio()
                                for c in cands] +
                               [0.0 if len(mine[i][0]) < 4 or mine[i][0] not in joined else 0.9])
            else:
                score[i] = 0.0
    return score


def main():
    first, last = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv) > 2 else (0, 999)
    mine = page_tokens(first, last)
    p = ocr_tokens(os.path.join(HERE, '..', 'source', 'avaghoshasdis00asva.txt'))
    w = ocr_tokens(os.path.join(HERE, 'wellesley_djvu.txt'))
    sp, sw = supported(mine, p), supported(mine, w)
    both = sum(1 for i in range(len(mine)) if sp[i] == 1 and sw[i] == 1)
    one = sum(1 for i in range(len(mine)) if (sp[i] == 1) != (sw[i] == 1))
    near = [i for i in range(len(mine)) if sp[i] < 1 and sw[i] < 1
            and max(sp[i], sw[i]) >= CLOSE]
    none = [i for i in range(len(mine)) if max(sp[i], sw[i]) < CLOSE]
    print(f'{len(mine)} words: {both} match both OCRs, {one} match one, '
          f'{len(near)} are close to an OCR reading (accents, garbled letters), '
          f'{len(none)} differ from both:\n')
    for i in none:
        ctx = ' '.join(m[2] for m in mine[max(0, i - 4):i + 5])
        print(f'p.{mine[i][1]:>3}  {mine[i][2]:<20} …{ctx}…')


if __name__ == '__main__':
    main()
