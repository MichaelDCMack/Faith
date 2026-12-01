"""Step 3. Final text fixes to WORK/bodies.json, made in place.

    python3 post.py WORK
"""
import json, sys, re
SP = sys.argv[1]
d = json.load(open(SP + '/bodies.json', encoding='utf-8'))
FIX = [
    (r'\od.t\\e', 'loathe'), ('ten virtues, loathe', 'ten virtues, loathe'),
    ('morality \\ (3)', 'morality; (3)'), ('charity \\ (2)', 'charity; (2)'), ('charity; (2) morality; (3)', 'charity; (2) morality; (3)'),
    ('\\_pravrtti-vijnana,', '[pravrtti-vijnana,'), ('vijnana\\ that', 'vijnana] that'), ('pratyaya\\.', 'pratyaya].'),
    ("[or attention, 7nanaska?-a'] it [tfianas']", '[or attention, manaskara] it [manas]'),
    ('[i. e., a I ay a- vij nana]', '[i. e., alaya-vijnana]'), ('conception of / and noi-I', 'conception of I and not-I'),
    ('prejudices7 Conversely', 'prejudices? Conversely'), ("subjectivity'*:", 'subjectivity":'), ("*'the perfuming", '"the perfuming'),
    ('suchness/ he', 'suchness, he'), ('Let US next', 'Let us next'), ('[or ideas, sa7njna]', '[or ideas, samjna]'),
    ('ttri butes', 'ttributes'), ('succession- consciousness', 'succession-consciousness'),
    ('ether;i ', 'ether; '), ('particularisation;i ', 'particularisation; '), ("Bodhisattvas.'-", 'Bodhisattvas.'),
    ("I'ishaya", 'vishaya'), ('Siitra', 'Sutra'), ('bhzltatathata', 'bhutatathata'), ('Vaiçe sika', 'Vaiçeshika'), ('Vaiçesika', 'Vaiçeshika'),
    ('updya-kauQalya', 'upaya-kauçalya'), ('updya-citta', 'upaya-citta'), ('updya', 'upaya'), ('explicabiiity', 'explicability'),
    ("''", '"'), ('energyiryapdra??ntd)', 'energy'), ('charity}', 'charity?'), ('patience}', 'patience?'), ('energy}', 'energy?'),
    ('gamatha]', 'çamatha]'), ('Cravakas', 'Çravakas'), ('people\\ the', 'people; the'), ('suchness\\ ', 'suchness; '), ('ignorance\\ ', 'ignorance; '),
]
def fix(s):
    for a, b in FIX:
        s = s.replace(a, b)
    # unclosed OCR'd glosses starting with "(" or "i" inside a sentence
    s = re.sub(r"\s*\((?:dndpdnasvirtiy|ddnapdramitd|apdyagati|samyaktva-rdi|samyaktvaniyata-rdi)'?[.,]?", lambda m: '.' if m.group(0).endswith('.') else (',' if m.group(0).endswith(',') else ''), s)
    s = re.sub(r"\s+i(?:dranyakd|citta|jakshana)'?\)", '', s)
    s = re.sub(r"\s*\[or (?:tranquilisation|cessation), (?:rafuatha|ga\?\?iatha)'?\]", ' [or tranquilisation, çamatha]', s)
    s = re.sub(r"\[or nothingness, \S+", '[or nothingness].', s)
    s = re.sub(r"\[or reality, or nonemptiness, [^\]\s]+\]", '[or reality, or nonemptiness]', s)
    s = s.replace(' \\ ', '; ').replace('evil creation He has', 'evil creation? He has').replace('[i. e,,', '[i. e.,').replace('from the Buddha, Even', 'from the Buddha. Even').replace('the mind. 2 All these', 'the mind. All these').replace('thoughts of others, 1 may', 'thoughts of others, may')
    s = re.sub(r'^b\. The Soul as Birth-and-Death\. ', '', s)
    s = re.sub(r'\s+([,.;:?])', r'\1', s)
    return s
d = {k: fix(v) for k, v in d.items()}
# Leftovers from glosses whose closing bracket or following comma was misread
s_fix = [
    ('birth-and-deathisdrd).', 'birth-and-death.'),
    ('evolving-consciousnessy they', 'evolving-consciousness, they'),
    ('compassiony to benefit', 'compassion, to benefit'),
    ("a priori'],", 'a priori],'),
    ("upaya-citta?']", 'upaya-citta?]'),
    ('all common people, (Çravakas,', 'all common people, Çravakas,'),
]
for k in d:
    for a, b in s_fix:
        d[k] = d[k].replace(a, b)
d['five-practices'] = d['five-practices'].replace('(2) morality (3) patience', '(2) morality; (3) patience')
d['defiled-mind'] = d['defiled-mind'].replace('totality of thingsy Bodhisattvas', 'totality of things, Bodhisattvas')
ff = d['four-faiths']
ff = ff.replace('There are four aspects of faith. [As to faith in general]:', 'There are four aspects of faith.\n\n[As to faith in general]:')
ff = ff.replace(' [As to particular faiths:] (2)', '\n\n[As to particular faiths:] (2)').replace(' (3) To believe', '\n\n(3) To believe').replace(' (4) To believe', '\n\n(4) To believe')
assert ff.count('\n\n') == 4, ff
d['four-faiths'] = ff
json.dump(d, open(SP + '/bodies.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
