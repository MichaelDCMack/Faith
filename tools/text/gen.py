"""Step 4. Holds the tree (ids, parents, labels, titles) and the Detailed-view
splits, and writes the app's data file.

    python3 gen.py WORK ../../js/data.js
"""
import json, sys
SP, OUT = sys.argv[1], sys.argv[2]
B = json.load(open(SP + '/bodies.json', encoding='utf-8'))
# (id, parent, label, title)
T = [
 ('treatise', None, 'Discourse', 'The Awakening of Faith in the Mahāyāna'),
 ('invocation', 'treatise', 'Opening', 'Purpose of the Discourse'),
 ('reasons', 'treatise', 'Part I', 'Introductory: The Eight Inducements'),
 ('outline', 'treatise', 'Part II', 'General Statement'),
 ('outline-principle', 'outline', None, 'What the Mahāyāna Is'),
 ('outline-significance', 'outline', None, 'The Triple Significance of the Mahāyāna'),
 ('interpretation', 'treatise', 'Part III', 'The Explanation'),
 ('true-meaning', 'interpretation', 'Section 1', 'The Revelation of the True Doctrine'),
 ('suchness', 'true-meaning', 'A', 'The Soul as Suchness'),
 ('suchness-empty', 'suchness', None, 'Trueness as Negation'),
 ('suchness-nonempty', 'suchness', None, 'Trueness as Affirmation'),
 ('phenomena', 'true-meaning', 'B', 'The Soul as Birth-and-Death'),
 ('enlightenment', 'phenomena', None, 'Enlightenment'),
 ('initial-enlightenment', 'enlightenment', None, 'Degrees of Enlightenment'),
 ('original-enlightenment', 'enlightenment', None, 'Pure Wisdom and Incomprehensible Activity'),
 ('four-mirrors', 'enlightenment', None, 'Like Space and a Bright Mirror'),
 ('non-enlightenment', 'phenomena', None, 'Non-enlightenment'),
 ('three-subtle', 'non-enlightenment', None, 'Three Aspects of Non-enlightenment'),
 ('six-coarse', 'non-enlightenment', None, 'The Six Phenomena'),
 ('same-different', 'phenomena', None, 'Identity and Non-identity'),
 ('causes', 'phenomena', None, 'Causation: the Ego and Consciousness'),
 ('five-mentations', 'causes', None, 'The Five Names of the Ego'),
 ('defiled-mind', 'causes', None, 'Ego-consciousness and the Defiled Mind'),
 ('arising-ceasing', 'phenomena', None, 'Two Phases of Birth-and-Death'),
 ('perfuming', 'phenomena', None, 'The Inter-perfuming of Four Powers'),
 ('perfuming-defiled', 'perfuming', None, 'How Defiled Things Are Produced'),
 ('perfuming-pure', 'perfuming', None, 'How Pure Things Are Produced'),
 ('essence-perfuming', 'perfuming-pure', None, 'Essence-Perfuming'),
 ('activity-perfuming', 'perfuming-pure', None, 'Activity-Perfuming'),
 ('unison', 'perfuming-pure', None, 'In Unison and Not Yet in Unison with Suchness'),
 ('essence-attributes', 'true-meaning', 'C', 'The Threefold Significance Explained'),
 ('activity', 'essence-attributes', None, 'The Activity of Suchness'),
 ('buddha-bodies', 'essence-attributes', None, 'The Body of Transformation and the Body of Bliss'),
 ('entering-suchness', 'true-meaning', None, 'From Birth-and-Death into Suchness'),
 ('correction', 'interpretation', 'Section 2', 'The Refutation of False Doctrines'),
 ('ordinary-views', 'correction', 'a', 'Five False Views from Belief in a Personal Ātman'),
 ('hinayana-views', 'correction', 'b', 'Belief in the Existence of Ātman in Things'),
 ('ultimate-detachment', 'correction', None, 'All Things Are Inexplicable'),
 ('aspiration', 'interpretation', 'Section 3', 'Ways of Practising the Right Path'),
 ('aspiration-faith', 'aspiration', None, 'Aspiration through the Perfection of Faith'),
 ('faith-who', 'aspiration-faith', None, 'How Faith Is Perfected'),
 ('faith-three-faculties', 'aspiration-faith', None, 'Three Faculties of the Soul'),
 ('faith-four-means', 'aspiration-faith', None, 'The Four Means'),
 ('faith-partial-insight', 'aspiration-faith', None, 'The Bodhisattva’s Partial Insight'),
 ('aspiration-understanding', 'aspiration', None, 'Aspiration through Knowledge and Practice'),
 ('aspiration-insight', 'aspiration', None, 'Aspiration through Intellectual Intuition'),
 ('insight-questions', 'aspiration-insight', None, 'Questions on Omniscience'),
 ('faith-practice', 'treatise', 'Part IV', 'The Practice of Faith'),
 ('four-faiths', 'faith-practice', None, 'Four Aspects of Faith'),
 ('five-practices', 'faith-practice', None, 'The Five Deeds'),
 ('generosity', 'five-practices', None, 'Charity'),
 ('morality', 'five-practices', None, 'Morality'),
 ('patience', 'five-practices', None, 'Patience'),
 ('zeal', 'five-practices', None, 'Energy'),
 ('cessation', 'five-practices', None, 'Cessation'),
 ('maras', 'cessation', None, 'Temptations of the Māras'),
 ('ten-benefits', 'cessation', None, 'Ten Benefits of This Samādhi'),
 ('observation', 'five-practices', None, 'Intellectual Insight'),
 ('both-together', 'five-practices', None, 'Practising Both Side by Side'),
 ('pure-land', 'faith-practice', None, 'Rebirth in the Buddha-Country'),
 ('encouragement', 'treatise', 'Part V', 'Benefits'),
 ('closing-verses', 'encouragement', None, 'Closing Verses'),
]
# Finer divisions shown only in the "Detailed" view. For each parent:
# (number of leading paragraphs kept as the parent's introduction, [(id, title, paragraph count), ...])
SPLITS = {
 'reasons': (0, [('reasons-list', 'The Eight Inducements', 9), ('reasons-why', 'Why a Discourse Is Needed', 4)]),
 'outline-significance': (1, [('greatness-quintessence', 'The Greatness of Quintessence', 1), ('greatness-attributes', 'The Greatness of Attributes', 1),
                              ('greatness-activity', 'The Greatness of Activity', 2)]),
 'initial-enlightenment': (1, [('enl-common', 'Common People', 1), ('enl-appearance', 'Enlightenment in Appearance', 1),
                               ('enl-approximate', 'Approximate Enlightenment', 1), ('enl-perfect', 'Perfect Enlightenment', 2),
                               ('enl-no-origin', 'No Origin of Consciousness', 4)]),
 'four-mirrors': (1, [('mirror-1', 'First: Trueness as Negation', 1), ('mirror-2', 'Second: Trueness as Affirmation', 1),
                      ('mirror-3', 'Third: Free from the Hindrances', 1), ('mirror-4', 'Fourth: Unfolding Itself', 1)]),
 'five-mentations': (1, [('ego-activity', 'Activity-Consciousness', 1), ('ego-evolving', 'Evolving-Consciousness', 1),
                         ('ego-representation', 'Representation-Consciousness', 1), ('ego-particularisation', 'Particularisation-Consciousness', 1),
                         ('ego-succession', 'Succession-Consciousness', 1), ('mind-only', 'The Three Domains Are Mind Only', 3)]),
 'defiled-mind': (1, [('defiled-comprehension', 'Who Can Comprehend It', 6), ('defiled-six-phases', 'The Six Phases of the Defiled Mind', 8),
                      ('defiled-interrelated', 'Interrelated and Non-interrelated', 2), ('defiled-hindrances', 'The Two Hindrances', 4)]),
 'perfuming-defiled': (2, [('pd-world', 'Perfuming by the External World', 1), ('pd-mind', 'Perfuming by the Subjective Mind', 1),
                           ('pd-ignorance', 'Perfuming by Ignorance', 1)]),
 'essence-perfuming': (2, [('ep-differ', 'Why Beings Differ', 3), ('ep-fire', 'Inner Cause and Outer Condition', 3),
                           ('ep-actualised', 'How Both Are Actualised', 3)]),
 'activity-perfuming': (1, [('individual-cause', 'The Individual Cause', 6), ('universal-cause', 'The Universal Cause', 1)]),
 'buddha-bodies': (0, [('body-transformation', 'The Body of Transformation', 2), ('body-bliss', 'The Body of Bliss', 3),
                       ('bodies-perceived', 'How Each Is Perceived', 4), ('bodies-forms', 'How the Formless Appears in Forms', 4)]),
 'ordinary-views': (1, [('view-1', 'First: The Dharmakaya Is Not Like Space', 3), ('view-2', 'Second: Suchness Is Not a Nothing', 2),
                        ('view-3', 'Third: No Matter and Mind in the Tathagata’s Womb', 2),
                        ('view-4', 'Fourth: Defilement Is Not Contained in the Tathagata’s Womb', 2),
                        ('view-5', 'Fifth: Birth-and-Death Has No Beginning', 3)]),
 'faith-four-means': (1, [('means-fundamental', 'Practising the Fundamental Truth', 1), ('means-abeyance', 'The Means of Abeyance', 1),
                          ('means-merit', 'Strengthening the Root of Merit', 1), ('means-vows', 'The Universal Means of Great Vows', 1)]),
 'aspiration-understanding': (1, [('par-charity', 'Perfection of Charity', 1), ('par-morality', 'Perfection of Morality', 1),
                                  ('par-patience', 'Perfection of Patience', 1), ('par-energy', 'Perfection of Energy', 1),
                                  ('par-tranquilisation', 'Perfection of Tranquilisation', 1), ('par-wisdom', 'Perfection of Wisdom', 1)]),
 'insight-questions': (0, [('q-omniscience', 'How Omniscience Is Possible', 2), ('q-seeing', 'Why Beings Cannot Always See Buddhas', 3)]),
 'four-faiths': (1, [('faith-fundamental', 'Faith in the Fundamental', 1), ('faith-buddha', 'Faith in the Buddha', 1),
                     ('faith-dharma', 'Faith in the Dharma', 1), ('faith-samgha', 'Faith in the Samgha', 1)]),
 'observation': (2, [('contemplations', 'The Contemplations', 7), ('great-vows', 'The Great Vows', 3)]),
}
DETAIL = set()
T2 = []
for t in T:
    T2.append(t)
    if t[0] in SPLITS:
        intro, kids = SPLITS[t[0]]
        paras = B[t[0]].split('\n\n')
        assert intro + sum(k[2] for k in kids) == len(paras), (t[0], len(paras))
        B[t[0]] = '\n\n'.join(paras[:intro])
        i = intro
        for kid, title, cnt in kids:
            B[kid] = '\n\n'.join(paras[i:i + cnt]); i += cnt
            T2.append((kid, t[0], None, title))
            DETAIL.add(kid)
T = T2
ids = [t[0] for t in T]
assert set(ids) == set(B), (set(ids) ^ set(B))
out = ['''// The text of the treatise as a list of nodes.
//
// Each node has:
//   id     – unique, URL-safe identifier (used in links: index.html#id)
//   parent – id of the parent node (omit for the single root node)
//   label  – optional small heading shown above the title (e.g. "Part I")
//   title  – the subject / title text of the node
//   body   – the text of the node; separate paragraphs with a blank line
//   detail – true for the finer divisions shown only in the "Detailed" view. In the
//            "Sections" view their text is shown inside their parent, after the
//            parent's own body, in the order listed here.
//
// Children are shown in the order they appear in this list.
//
// Text: Açvaghosha's Discourse on the Awakening of Faith in the Mahâyâna,
// translated by Teitaro Suzuki (Chicago: Open Court, 1900). Public domain.
// Transcribed from the page images of the Internet Archive scan
// (archive.org/details/avaghoshasdis00asva); see tools/text/scan/. Suzuki's
// footnotes are left out and a few misprints are corrected (corrections.html).
// _Underscores_ mark his italics. Node titles follow Suzuki's own headings where
// he gives them; the remaining titles were added to divide long sections.

window.FAITH_TEXT = {
  title: 'The Awakening of Faith in the Mahāyāna',
  source: 'Translated by D. T. Suzuki (1900). Public domain.',
  nodes: [''']
for i, (id_, parent, label, title) in enumerate(T):
    fields = [f'      id: {json.dumps(id_)}']
    if parent: fields.append(f'      parent: {json.dumps(parent)}')
    if id_ in DETAIL: fields.append('      detail: true')
    if label: fields.append(f'      label: {json.dumps(label, ensure_ascii=False)}')
    fields.append(f'      title: {json.dumps(title, ensure_ascii=False)}')
    fields.append(f'      body: {json.dumps(B[id_], ensure_ascii=False)}')
    out.append('    {\n' + ',\n'.join(fields) + '\n    }' + (',' if i < len(T) - 1 else ''))
out.append('  ]\n};\n')
open(OUT, 'w', encoding='utf-8').write('\n'.join(out))
print(len(T), 'nodes,', sum(len(v.split()) for v in B.values()), 'words')
