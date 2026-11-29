"""Step 2. Assigns the cleaned paragraphs to node ids, corrects OCR errors and
removes Suzuki's glosses. Writes WORK/bodies.json.

    python3 build.py WORK
"""
import re, json, sys
SP = sys.argv[1]
raw = open(SP + '/clean.txt', encoding='utf-8').read().split('\n\n')
P = {}
for b in raw:
    m = re.match(r'\[(\d+)\] (.*)', b, re.S)
    P[int(m.group(1))] = m.group(2).strip()

def cut(i, start=None, end=None):
    """Text of paragraph i from the first occurrence of `start` up to (not including) `end`."""
    s = P[i]
    a = s.index(start) if start else 0
    e = s.index(end, a) if end else len(s)
    return s[a:e].strip()

def drop(i, frm, to=None):
    """Paragraph i with the span from `frm` up to `to` (exclusive) removed (to end if to is None)."""
    s = P[i]
    a = s.index(frm)
    e = s.index(to, a) if to else len(s)
    return (s[:a].rstrip() + ' ' + s[e:].lstrip()).strip()

def joined(*parts):  # join fragments split across a page/footnote
    out = ''
    for p in parts:
        if out.endswith('-'):
            out = out[:-1] + p
        elif out and re.match(r'^[a-z]', p) and not re.search(r'[.:;?!"]$', out):
            # word broken across the cut (e.g. "quintes" + "sence")
            out = out + ('' if re.search(r'[a-z]$', out) and re.match(r'^[a-z]+\b', p) and broken(out, p) else ' ') + p
        else:
            out = (out + ' ' + p) if out else p
    return out

BROKEN = {('quintes', 'sence'), ('such', 'ness'), ('dis', 'turbed'), ('na', 'ture'), ('be', 'lief'), ('con', 'dition'), ('su', 'perior'), ('Vaiçe', 'sika')}
def broken(a, b):
    wa = re.search(r'(\S+)$', a).group(1)
    wb = re.match(r'(\S+)', b).group(1)
    return any(wa.endswith(x) and wb.startswith(y) for x, y in BROKEN)

R = range
def paras(*ids):
    return [P[i] for i in ids]

nodes = {}
nodes['treatise'] = paras(2) + ['I. Introductory.\nII. General Statement of Principles.\nIII. The Explanation Itself.\nIV. The Practice of Faith.\nV. Benefits [derived therefrom].']
nodes['invocation'] = paras(0, 1)
nodes['reasons'] = paras(7, *R(8, 11)) + [
    cut(11, None, '5. That'), cut(11, '5. That', '6. That'), cut(11, '6. That'),
    ] + paras(12, 13) + [
    joined(cut(14, None, ' 1 They are'), P[16]), P[17],
    joined(cut(18, None, ' ^ The view'), P[19]), P[20]]
nodes['outline'] = [cut(22, None, 'What is the Mahayana?')]
nodes['outline-principle'] = [cut(22, 'What is the Mahayana?'), P[23]]
nodes['outline-significance'] = [cut(24, None, 'The first is'), joined(cut(24, 'The first is', ' ^ This is'), P[25]), P[26], P[27], P[28]]
nodes['interpretation'] = paras(30, 31) + ['1. The Revelation of the True Doctrine.\n2. The Refutation of False Doctrines.\n3. The Practice of the Right Path.']
nodes['true-meaning'] = [P[36]]
nodes['suchness'] = [joined(cut(38, None, ' Literally, one who'), P[39]),
                     joined(cut(40, None, ' subjectivity, or the perception'), P[42]),
                     P[43], P[44], P[45],
                     joined(cut(46, None, " in the sense that unrepresentable"), 'in the sense that ' + P[47])]
nodes['suchness-empty'] = [P[48], P[49], cut(50, None, 'By the so-called')]
nodes['suchness-nonempty'] = [cut(50, 'By the so-called')]
nodes['phenomena'] = [joined(cut(51, None, 'plurality {7idndrtha)'), P[53]), P[54]]
nodes['enlightenment'] = [joined(cut(55, None, ' Cf. the Bhagavadg'), P[56]), P[57], P[58], P[59]]
nodes['initial-enlightenment'] = paras(60, 61, 62, 63) + [joined(cut(64, None, ' * Those who'), P[65]), P[66], P[67],
                     joined(cut(68, None, ' ^Consciousness'), P[70]), P[71], cut(72, None, 'And again enlightenment')]
nodes['original-enlightenment'] = [cut(72, 'And again enlightenment'), P[73], P[74], cut(77, None, 'Incomprehensible activity'), cut(77, 'Incomprehensible activity')]
nodes['four-mirrors'] = [joined(cut(78, None, ' That is, they are one'), P[81]), P[82], P[83], P[84], cut(85, None, ' ^ By the so-called')]
nodes['non-enlightenment'] = [cut(85, 'By the so-called'), P[86], P[87]]
nodes['three-subtle'] = [P[88], joined(cut(89, None, ' Rather "carelessness'), P[90]), P[91], cut(92, None, 'Conditioned by')]
nodes['six-coarse'] = [cut(92, 'Conditioned by'), P[93], P[94], P[95], joined(cut(96, None, ' ^ This is the idealistic'), P[97]), P[98], P[99], P[100]]
nodes['same-different'] = [P[101], P[102], joined(cut(103, None, ' ^ Observe that'), P[104]), P[105]]
nodes['causes'] = [P[106], P[107], P[108]]
nodes['five-mentations'] = paras(109, 110, 111, 112, 113, 114, 115, 116) + [joined(cut(117, None, ' ^ They are: (i) Domain'), P[119])]
nodes['defiled-mind'] = paras(120, 121, 122) + [cut(123, None, " * The term"), P[124], P[125], P[126], P[127], P[128], P[129], P[130],
                     joined(cut(131, None, 'ing that there is no'), P[132]), P[133], P[134], P[135], P[136], P[137], P[138], P[139], P[140], P[141]]
nodes['arising-ceasing'] = paras(142, 143, 144, 145) + [joined(cut(146, None, ' ^ The older translation'), P[147]), P[148]]
nodes['perfuming'] = paras(149, 150, 151, 182, 183)
nodes['perfuming-defiled'] = paras(152, 153, 154, 155, 156)
nodes['perfuming-pure'] = [P[157], P[158], cut(159, None, 'There are two senses'), cut(159, 'There are two senses'), P[160]]
nodes['essence-perfuming'] = paras(161, 162, 163, 164, 165, 166, 167, 168)
nodes['activity-perfuming'] = paras(169, 170, 171, 172, 173, 174, 176) + [cut(177, None, 'Again, this perfuming')]
nodes['unison'] = [cut(177, 'Again, this perfuming'), joined(cut(178, None, ' ^ Literally'), P[180]), P[181]]
nodes['essence-attributes'] = [P[185], cut(186, None, 'It may be questioned'), cut(186, 'It may be questioned'), P[187], P[190], P[191], P[192], P[193], P[194]]
nodes['activity'] = [joined(P[195], P[196]), joined(cut(197, None, ' ^Cf. the second'), P[198])]
nodes['buddha-bodies'] = [P[199], cut(200, None, ' ^ The second aspect'), joined(cut(200, 'The second aspect', ' name of Tathagata?'), P[201]),
                     joined(cut(202, None, ' ^ Buddhists distinguish'), P[203]), P[204], P[205], P[206],
                     joined(cut(207, None, " 'The six states"), P[209]), P[210], P[211], cut(212, None, 'Again, in order')]
nodes['entering-suchness'] = [cut(212, 'Again, in order'), P[213], P[214], P[216], cut(217, None, ' ^ As a lost man'), cut(217, 'As a lost man') + ' ' + P[218]]
nodes['correction'] = [P[220], cut(221, None, ' a. Five False')]
nodes['ordinary-views'] = [P[222], joined(cut(223, None, " ' This denial"), P[225])] + paras(226, 227, 228, 229, 230, 231, 232, 233, 234) + [
                     joined(cut(235, None, ' These are not also'), P[236]), cut(237, None, ' b. Belief')]
nodes['hinayana-views'] = [joined(cut(238, None, ' see Dr. Enryo'), P[240]), P[241]]
nodes['ultimate-detachment'] = [joined(cut(242, None, ' ^ See p. 104'), P[244])]
nodes['aspiration'] = [P[246], P[247]]
nodes['aspiration-faith'] = [P[248]]
nodes['faith-who'] = paras(249, 250, 251, 252, 253, 254, 255)
nodes['faith-three-faculties'] = paras(256, 257, 258, 259, 260)
nodes['faith-four-means'] = paras(261, 262, 263, 264) + [cut(265, None, '[Now to return')]
nodes['faith-partial-insight'] = [cut(265, '[Now to return'), P[266], joined(cut(267, None, ' But this was three gods'), 'But this was ' + cut(268, 'only said to encourage')), P[269], cut(270, None, " {ndraka); ghost")]
nodes['aspiration-understanding'] = paras(272, 273, 274, 275, 276, 277, 278)
nodes['aspiration-insight'] = [P[279], joined(cut(280, None, ' ^ In the older'), P[281]), joined(cut(282, None, " ' The older translation"), P[283]), P[284]]
nodes['insight-questions'] = [P[285], cut(286, None, 'Another question'), cut(286, 'Another question'), P[287]]
nodes['faith-practice'] = [P[289], P[290], P[292]]
nodes['four-faiths'] = [P[293]]
nodes['five-practices'] = [P[294]]
nodes['generosity'] = [P[295], P[296]]
nodes['morality'] = [P[297], joined(cut(298, None, ' Even at the violation'), 'Even at the violation of minor ' + cut(299, 'rules', 'How should they practise patience'))]
nodes['patience'] = [cut(299, 'How should they practise patience', 'How should they practise energy')]
nodes['zeal'] = [cut(299, 'How should they practise energy'), cut(300, None, 'Though disciplining'), cut(300, 'Though disciplining')]
nodes['cessation'] = [P[301], cut(302, None, 'Those who practise cessation'),
                     joined(cut(302, 'Those who practise cessation', ' sidered to be the best'), cut(303, 'thoughts on space')),
                     P[304], P[305], joined(cut(306, None, 'inabove-stated'), 'in' + P[307])]
nodes['maras'] = [joined(cut(308, None, ' ^ The older translation'), P[309]), P[310], P[311], joined(cut(312, None, " ' This apparently"), P[313])]
nodes['ten-benefits'] = paras(314, 315, 316) + [cut(317, None, ' 4. They'), cut(317, '4. They')] + paras(318, 319, 320, 321, 322, 323)
nodes['observation'] = paras(325, 326, 327, 328, 329) + [joined(cut(330, None, ' The idea is'), P[331])] + [cut(332, None, 'Contemplate that on account'), cut(332, 'Contemplate that on account')] + paras(333, 334, 335)
nodes['both-together'] = paras(336, 337, 338, 339)
nodes['pure-land'] = paras(340, 341, 342, 343)
nodes['encouragement'] = [P[345], P[346],
                     'Those who, desiring to produce pure and spotless faith in, and knowledge of, the deepest spiritual con' + P[347]] + paras(348, 349, 350, 351, 352)
nodes['closing-verses'] = ['I have now finished elucidating\nThe deepest and greatest significance [of the Dharma].\nMay its merit be distributed among all creatures,\nAnd make them understand the Doctrine of Suchness.']

# ── global cleanup ──
FIX = [
    ('T7OR the purpose', 'For the purpose'), (' -■- ', ' '), ('Maha5ana', 'Mahayana'), ('Mahayanafaith', 'Mahayana-faith'),
    ('[Again this Dharma is called the Mahaj\'*^;;;]', '[Again this Dharma is called the Mahayana]'),
    ('[Hence the name MahdydTidi (great vehicle).]', '[Hence the name Mahayana (great vehicle).]'),
    ('the at. tributes', 'the attributes'), ('souP', 'soul'), ('phenomenal; 2 and', 'phenomenal; and'),
    ('enlightenment rt: /^j\'/^r/^r/;', 'enlightenment a priori;'), ('transscending', 'transcending'),
    ('perfumini power', 'perfuming power'), ('the one soul,"-^ for', 'the one soul, for'),
    ('[i. e, relativity]', '[i. e., relativity]'), ('b}\'the', 'by the'), ('particularisation-consclousness', 'particularisation-consciousness'),
    ('have no more reality than the. images', 'have no more reality than the images'),
    ('the Tathagata.\'^', 'the Tathagata.'), ('raison deti-e', "raison d'etre"), ('raison detre', "raison d'etre"),
    ('That is to sa}^,', 'That is to say,'), ('v/omb', 'womb'), ('feehng', 'feeling'), ('wuth', 'with'),
    ('Anupadhi9esa', 'Anupadhiçesa'), ('Dharmawheel', 'Dharma-wheel'), ('Prayekabuddhahood', 'Pratyekabuddhahood'),
    ('Buddha - hood', 'Buddhahood'), ('desstined', 'destined'), ('Spontaneously', 'spontaneously'), ('Boddhisattva', 'Bodhisattva'),
    ('his ovjn past', 'his own past'), ('•nsight', 'insight'), ('excellant', 'excellent'), ('cessation and\' intellectual', 'cessation and intellectual'),
    ('Dhamrakaya', 'Dharmakaya'), ('attended to the state', 'attained to the state'), ('pureheartedness', 'pure-heartedness'),
    ('selfmanifestation', 'self-manifestation'), ('selfexistence', 'self-existence'), ('egosoul', 'ego-soul'), ('allcontainingly', 'all-containingly'),
    ('birthand-death', 'birth-and-death'), ('birth- and-death', 'birth-and-death'), ('Birth-and- Death', 'Birth-and-Death'),
    ('perfeet', 'perfect'), ('no mind', 'nor mind'), ('^n their', 'in their'), ('osciliate', 'oscillate'), ('straiglit', 'straight'),
    ('understand ing]', 'understanding]'), ('attenu ated', 'attenuated'), ('Vai9e', 'Vaiçe'), ('transcient', 'transient'),
    ('the}\' can', 'they can'), ('in unison', 'in unison'), ('nonenlightenment', 'non-enlightenment'), ('Nonenlightenment', 'Non-enlightenment'),
    ('Ujiiversal', 'Universal'), ('Tlweefold', 'Threefold'), ('Mahdydna', 'Mahayana'), ('J. Ways of', '3. Ways of'), ('g. If not', '9. If not'),
    ('anything which has to be added', 'anything which has to be added'), ('an}\' need', 'any need'), ('the}^ ma}^', 'they may'),
    ('activit}^', 'activity'), ('Bod}^', 'Body'), ('deepl}^', 'deeply'), ('energ}^', 'energy'), ('the}\'', 'they'),
    ('134 AgVAGKOSHA\'S ', ''), ('Qravaka', 'Çravaka'), ('(Jravaka', 'Çravaka'), ('^ravaka', 'Çravaka'), ('^^^^akas', 'Çravakas'),
    ('^ramanas', 'Çramanas'), ('Afvaghosha', 'Açvaghosha'), ('podhiparinishpatti', 'bodhiparinishpatti'),
    ('dhar7nadhdtu) ^ he', 'dharmadhatu), he'), ('[outer vishaya\\,', '[outer vishaya],'), ('[inner citta\\ \\ while', '[inner citta]; while'),
    ('\\sahdlokadhdiu i. e.,', '[sahalokadhatu, i. e.,'), ('(yku<;alamula)', ''), ('imahapranidhdnd)', ''),
]

FIX2 = [
    ('{Tat hdgat agar bha.', '(Tathagatagarbha).'), ('{da(;akugaldni, \\od.t\\\\e', 'loathe'), ('{\\ (3)', '(3)'), ('charity \\ (2)', 'charity; (2)'),
    ('\\_pravrtti-vijndfia,', '[pravrtti-vijnana,'), ('vijndna\\ that', 'vijnana] that'), ('pratyaya\\.', 'pratyaya].'),
    ('[or attention, 7nanaska?-a\'] it [tfianas\']', '[or attention, manaskara] it [manas]'),
    ('[i. e., a I ay a- vij nana]', '[i. e., alaya-vijnana]'), ('conception of / and noi-I', 'conception of I and not-I'),
    ('prejudices7 Conversely', 'prejudices? Conversely'), ("subjectivity'*:", 'subjectivity":'), ("*'the perfuming", '"the perfuming'),
    ('suchness/ he', 'suchness, he'), ('Let US next', 'Let us next'), ('[or ideas, sa7njna]', '[or ideas, samjna]'),
    ('{ak(t(^d)', ''), ('ttri butes', 'ttributes'), ('succession- consciousness', 'succession-consciousness'),
]
def clean(s):
    for a, b in FIX2 + FIX:
        s = s.replace(a, b)
    s = re.sub(r'\((i)\)', '(1)', s)
    s = re.sub(r'\{i\)', '(1)', s)
    # Sanskrit/Chinese glosses mangled by OCR: {...), {...}, (...) with no ordinary words
    s = re.sub(r'\s*\{[^{}()\[\]]*[}\)\]]', '', s)
    s = re.sub(r'\s*\[[^\[\]\s]*\)', '', s)
    s = re.sub(r'\s*\{\S*', lambda m: re.search(r'[.,;:]?$', m.group(0)).group(0) if not m.group(0).endswith(')') else '', s)
    s = re.sub(r'(?<=\w)\\(?= )', ';', s)
    SK = [('dlaya', 'alaya'), ('vijndna', 'vijnana'), ('vijiidna', 'vijnana'), ('vijndfia', 'vijnana'), ('alayavijnana', 'alaya-vijnana'),
          ('sa7}isdra', 'samsara'), ('samsdra', 'samsara'), ('bhutataihata', 'bhutatathata'), ('Tathclgata', 'Tathagata')]
    for a, b in SK:
        s = s.replace(a, b)
    def gloss(m):
        inner = m.group(1)
        if re.fullmatch(r'\d+', inner):
            return m.group(0)
        words = set(re.findall(r'[a-z]+', inner.lower()))
        if words & {'the', 'of', 'and', 'that', 'is', 'in', 'great', 'vehicle', 'eons', 'aeons', 'gods', 'demons', 'men', 'i'} and not re.search(r'[\^?<;*]', inner):
            return m.group(0)
        if len(inner) > 45:
            return m.group(0)
        return ''
    s = re.sub(r'\s*\(([^()]*)\)', gloss, s)
    s = re.sub(r"(?<=[A-Za-z.,;:\]])['\"]?\^+['\"]?", '', s)
    s = s.replace('^', '')
    s = re.sub(r'(?<=[a-z][.,;:])\d(?=\s|$)', '', s)
    s = re.sub(r"(?<=[a-z]),'(?=\s)", ',', s)
    s = re.sub(r'\s+([,.;:?])', r'\1', s)
    s = re.sub(r'[ \t]+', ' ', s)
    s = s.replace(' ,', ',').replace('[ ', '[').replace(' ]', ']')
    return s.strip()

out = {k: '\n\n'.join(clean(p) for p in v) for k, v in nodes.items()}
json.dump(out, open(SP + '/bodies.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for k, v in out.items():
    print(f'=== {k} ({len(v.split())} words)')
