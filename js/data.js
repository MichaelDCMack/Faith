// The text of the treatise as a list of nodes.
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
  nodes: [
    {
      id: "treatise",
      label: "Discourse",
      title: "The Awakening of Faith in the Mahāyāna",
      body: "The explanation consists of five parts:\n\nI. Introductory.\nII. General Statement of Principles.\nIII. The Explanation Itself.\nIV. The Practice of Faith.\nV. Benefits [derived therefrom]."
    },
    {
      id: "invocation",
      parent: "treatise",
      label: "Opening",
      title: "Purpose of the Discourse",
      body: "For the purpose of awakening in all beings a pure faith in the Mahâyâna, of destroying their doubts and attachment to false doctrines, and of affording them an uninterrupted inheritance of Buddha-seeds, I write this Discourse.\n\nThere is a principle whereby the root of faith in the Mahâyâna can be produced, and I shall explain it."
    },
    {
      id: "reasons",
      parent: "treatise",
      label: "Part I",
      title: "Introductory: The Eight Inducements",
      body: ""
    },
    {
      id: "reasons-list",
      parent: "reasons",
      detail: true,
      title: "The Eight Inducements",
      body: "There are eight inducements [to write this Discourse]:\n\n1. A general object, i. e., that the author might induce all beings to liberate themselves from misery and to enjoy blessing, and not that he might gain thereby some worldly advantages, etc.\n\n2. That he might unfold the fundamental truth of the Tathâgata and let all beings have a right comprehension of it.\n\n3. That he might enable those who have brought their root of merit (_kuçalamûla_) to maturity and obtained immovable faith, to have a philosophical grasp of the doctrine of the Mahâyâna.\n\n4. That he might enable those whose root of merit is weak and insignificant, to acquire faith and to advance to the stage of immovable firmness (_avaivartikatva_).\n\n5. That he might induce all beings to obliterate the previously acquired evils (_durgati_ or _karmâvarana_), to restrain their own thoughts, and to free themselves from the three venomous passions.\n\n6. That he might induce all beings to practise the orthodox method of cessation [or tranquilisation _çamatha_] and of intellectual insight (_vidarçana_), to be fortified against the commission of mental trespasses due to inferiority of mind.\n\n7. That he might induce all beings in the right way to ponder on the doctrine of the Mahâyâna, for thus they will be born in the presence of Buddhas, and acquire the absolutely immovable Mahâyâna-faith.\n\n8. That he might, by disclosing those benefits which are produced by joyfully believing in the Mahâyâna, let sentient beings become acquainted with the final aim of their efforts."
    },
    {
      id: "reasons-why",
      parent: "reasons",
      detail: true,
      title: "Why a Discourse Is Needed",
      body: "Though all these doctrines are sufficiently set forth in the Mahâyâna Sûtras, yet as the predispositions and inclinations of the people are not the same, and the conditions for obtaining enlightenment vary, I now write this Discourse.\n\nThere is another reason for doing so. At the time of the Tathâgata the people were unusually gifted, and the Buddha's presence, majestic both in mind and body, served to unfold the infinite significances of the Dharma with simplicity and yet in perfection. Accordingly there was no need for a philosophical discourse (_çâstra_).\n\nAfter the Nirvâna of the Buddha there were men who possessed in themselves the intellectual power to understand the many-sided meanings of the Sûtras, even if they read only a few of them. There were others who by their own intellectual powers could understand the meanings of the Sûtras only after an extensive reading of many of them. Still others lacking in intellectual powers of their own could understand the meanings of the Sûtras only through the assistance of elaborate commentaries. But there are some who, lacking in intellectual powers of their own, shun the perusal of elaborate commentaries and take delight in studying and cultivating enquiries which present the many-sidedness and universality of the doctrine in a concise form.\n\nFor the sake of the people of the last class I write this Discourse, in which the most excellent, the deepest, and the most inexhaustible Doctrine of the Tathâgata will be treated in comprehensive brevity."
    },
    {
      id: "outline",
      parent: "treatise",
      label: "Part II",
      title: "General Statement",
      body: "In what does the general statement consist?\n\nThe Mahâyâna can be briefly treated as to two aspects, namely, What it is, and What it signifies."
    },
    {
      id: "outline-principle",
      parent: "outline",
      title: "What the Mahāyāna Is",
      body: "What is the Mahâyâna? It is the soul of all sentient beings (_sarvasattva_), that constitutes all things in the world, phenomenal and supra-phenomenal; and through this soul we can disclose what the Mahâyâna signifies.\n\nBecause the soul in itself, involving the quintessence of the Mahâyâna, is suchness (_bhûtatathatâ_), but it becomes [in its relative or transitory aspect, through the law of causation] birth-and-death (_samsâra_) in which are revealed the quintessence, the attributes, and the activity of the Mahâyâna."
    },
    {
      id: "outline-significance",
      parent: "outline",
      title: "The Triple Significance of the Mahāyāna",
      body: "The Mahâyâna has a triple significance."
    },
    {
      id: "greatness-quintessence",
      parent: "outline-significance",
      detail: true,
      title: "The Greatness of Quintessence",
      body: "The first is the greatness of quintessence. Because the quintessence of the Mahâyâna as suchness exists in all things, remains unchanged in the pure as well as in the defiled, is always one and the same (_samatâ_), neither increases nor decreases, and is void of distinction."
    },
    {
      id: "greatness-attributes",
      parent: "outline-significance",
      detail: true,
      title: "The Greatness of Attributes",
      body: "The second is the greatness of attributes. Here we have the Tathâgata's womb (_tathâgatagarbha_) which in exuberance contains immeasurable and innumerable merits (_punya_) as its characteristics."
    },
    {
      id: "greatness-activity",
      parent: "outline-significance",
      detail: true,
      title: "The Greatness of Activity",
      body: "The third is the greatness of activity, for it [i. e., Mahâyâna] produces all kinds of good work in the world, phenomenal and supra-phenomenal. [Hence the name _Mahâ_yâna (great vehicle).]\n\n[Again this Dharma is called the Mahâ_yâna_;] because it is the vehicle (_yâna_) in which all Buddhas from the beginning have been riding, and Bodhisattvas when riding in it will enter into the state of Buddhahood."
    },
    {
      id: "interpretation",
      parent: "treatise",
      label: "Part III",
      title: "The Explanation",
      body: "In what does the explanation of the general statement consist?\n\nThis part consists of three subdivisions:\n\n1. The Revelation of the True Doctrine.\n2. The Refutation of False Doctrines.\n3. The Practice of the Right Path."
    },
    {
      id: "true-meaning",
      parent: "interpretation",
      label: "Section 1",
      title: "The Revelation of the True Doctrine",
      body: "In the one soul we may distinguish two aspects. The one is the Soul as suchness (_bhûtatathatâ_), the other is the soul as birth-and-death (_samsâra_). Each in itself constitutes all things, and both are so closely interrelated that one cannot be separated from the other."
    },
    {
      id: "suchness",
      parent: "true-meaning",
      label: "A",
      title: "The Soul as Suchness",
      body: "What is meant by the soul as suchness (_bhûtatathatâ_), is the oneness of the totality of things (_dharmadhâtu_), the great all-including whole, the quintessence of the Doctrine. For the essential nature of the soul is uncreate and eternal.\n\nAll things, simply on account of our confused subjectivity (_smrti_), appear under the forms of individuation. If we could overcome our confused subjectivity, the signs of individuation would disappear, and there would be no trace of a world of [individual and isolated] objects.\n\nTherefore all things in their fundamental nature are not namable or explicable. They cannot be adequately expressed in any form of language. They are without the range of apperception. [They are universals.] They [things in their fundamental nature] have no signs of distinction. [They are not particulars.] They possess absolute sameness (_samatâ_). [They are universals.] They are subject neither to transformation, nor to destruction. They are nothing but the one soul, for which suchness is another designation. Therefore they cannot be [fully] explained by words or exhausted by reasoning.\n\nWhile all words and expressions are nothing but representations and not realities, and their existence depends simply on our confused subjectivity, suchness has no attribute [of particularity] to speak of. But the term suchness is all that can be expressed in language, and through this term all other terms may be disposed of.\n\nIn the essence of suchness, there is neither anything which has to be excluded, nor anything which has to be added.\n\nNow the question arises: If that be so, how can all beings conform to and have an insight into [suchness]?\n\nThe answer is: As soon as you understand that when the totality of existence is spoken of, or thought of, there is neither that which speaks nor that which is spoken of, there is neither that which thinks nor that which is thought of; then you conform to suchness; and when your subjectivity is thus completely obliterated, it is said to have the insight.\n\nAgain there is a twofold aspect in suchness if viewed from the point of its explicability. The first is trueness as negation (_çûnyatâ_), in the sense that it is completely set apart from the attributes of all things unreal, that it is the real reality. The second is trueness as affirmation (_açûnyatâ_), in the sense that it contains infinite merits, that it is self-existent."
    },
    {
      id: "suchness-empty",
      parent: "suchness",
      title: "Trueness as Negation",
      body: "And again by trueness as negation we mean that in its [metaphysical] origin it has nothing to do with things defiled [i. e., conditional], that it is free from all signs of distinction existing among phenomenal objects, that it is independent of unreal, particularising consciousness.\n\nThus we understand that suchness (_bhûtatathatâ_) is neither that which is existence, nor that which is non-existence, nor that which is at once existence and non-existence, nor that which is not at once existence and non-existence; that it is neither that which is unity, nor that which is plurality, nor that which is at once unity and plurality, nor that which is not at once unity and plurality.\n\nIn a word, as suchness cannot be comprehended by the particularising consciousness of all beings, we call it the negation [or nothingness, _çûnyatâ_].\n\nThe truth is that subjectivity does not exist by itself, that the negation (_çûnyatâ_) is also void (_çûnya_) in its nature, that neither that which is negated [viz., the external world] nor that which negates [viz., the mind] is an independent entity."
    },
    {
      id: "suchness-nonempty",
      parent: "suchness",
      title: "Trueness as Affirmation",
      body: "By the so-called trueness as affirmation, we mean that [as soon as we understand] subjectivity is empty and unreal, we perceive the pure soul manifesting itself as eternal, permanent, immutable and completely comprising all things that are pure. On that account we call it affirmation [or reality, or nonemptiness, _açûnyatâ_]. Nevertheless, there is no trace of affirmation in it, because it is not the product of a confused subjectivity, because only by transcending subjectivity (_smrti_) can it be grasped."
    },
    {
      id: "phenomena",
      parent: "true-meaning",
      label: "B",
      title: "The Soul as Birth-and-Death",
      body: "The soul as birth-and-death (_samsâra_) comes forth [as the law of causation] from the Tathâgata's womb (_Tathâgatagarbha_). But the immortal [i. e., suchness] and the mortal [i. e., birth-and-death] coincide with each other. Though they are not identical, they are not a duality. [Thus when the absolute soul assumes a relative aspect by its self-affirmation] it is called the all-conserving mind (_âlaya-vijñâna_).\n\nThe same mind has a twofold significance as the organiser and the producer of all things.\n\nAgain it embraces two principles: (1) Enlightenment; (2) Non-enlightenment."
    },
    {
      id: "enlightenment",
      parent: "phenomena",
      title: "Enlightenment",
      body: "Enlightenment is the highest quality of the mind; it is free from all [the limiting] attributes of subjectivity (_smrti_). As it is free from all [limiting] attributes of subjectivity, it is like unto space (_âkâça_), penetrating everywhere, as the unity of all (_dharmadhâtu_). That is to say, it is the universal Dharmakâya of all Tathâgatas.\n\nOn account of this Dharmakâya, all Tathâgatas are spoken of as abiding in enlightenment _a priori_.\n\nEnlightenment _a priori_ is contrasted with enlightenment _a posteriori_. Through enlightenment _a posteriori_ is gained no more than enlightenment _a priori_.\n\nNow we speak of enlightenment _a posteriori_; because there is enlightenment _a priori_, there is non-enlightenment, and because there is non-enlightenment we can speak of enlightenment _a posteriori_."
    },
    {
      id: "initial-enlightenment",
      parent: "enlightenment",
      title: "Degrees of Enlightenment",
      body: "Again, when the mind is enlightened as to its own ultimate nature, it is called perfect enlightenment; when it is not enlightened as to its ultimate nature, it is not perfect enlightenment."
    },
    {
      id: "enl-common",
      parent: "initial-enlightenment",
      detail: true,
      title: "Common People",
      body: "Common people (_prthagjana_), who, becoming conscious of errors that occur in a succession of their mental states, abstain from making conclusions, may be spoken of as enlightened; but in reality theirs is non-enlightenment."
    },
    {
      id: "enl-appearance",
      parent: "initial-enlightenment",
      detail: true,
      title: "Enlightenment in Appearance",
      body: "Çrâvakas, Pratyekabuddhas, and those Bodhisattvas who have just entered their course, recognising the difference between subjectivity and the transcending of subjectivity both in essence and attributes, have become emancipated from the coarse form of particularisation. This is called enlightenment in appearance."
    },
    {
      id: "enl-approximate",
      parent: "initial-enlightenment",
      detail: true,
      title: "Approximate Enlightenment",
      body: "Bodhisattvas of the Dharmakâya, having recognised that subjectivity and the transcending of subjectivity have no reality of their own [i. e., are relative], have become emancipated from the intermediate form of particularisation. This is called approximate enlightenment."
    },
    {
      id: "enl-perfect",
      parent: "initial-enlightenment",
      detail: true,
      title: "Perfect Enlightenment",
      body: "Those who have transcended the stage of Bodhisattvahood and attained the ultimate goal, possess a consciousness which is consistent and harmonious; they have recognised the origin from which consciousness [or mentation] starts. This will truly be called enlightenment.\n\nHaving transcended the attributes of enlightenment and the subtlest form of particularisation, they [i. e., Buddhas] have gained a perfect and eternal insight into the very nature of the soul [i. e., suchness], because the latter now presents itself to them in its absolute and immutable form. Therefore they are called Tathâgatas, and theirs is perfect enlightenment; and therefore it is said in the Sûtra that those who have an insight into the non-reality of all subjectivity, attain to the wisdom of the Tathâgata."
    },
    {
      id: "enl-no-origin",
      parent: "initial-enlightenment",
      detail: true,
      title: "No Origin of Consciousness",
      body: "In the preceding statement we referred to the origin from which consciousness [or mentation] starts according to the popular expression. In truth there is no such thing as the origin of consciousness [or mentation]; for consciousness [being purely subjective] has no absolute [but only a phenomenal] existence. How can we then speak of its origin?\n\nThe multitude of people (_bahujana_) are said to be lacking in enlightenment, because ignorance (_avidya_) prevails there from all eternity, because there is a constant succession of confused subjective states (_smrti_) from which they have never been emancipated.\n\nBut when they transcend their subjectivity, they can then recognise that all states of mentation, viz., their appearance, presence, change, and disappearance [in the field of consciousness] have no [genuine] reality. They are neither in a temporal nor in a spatial relation with the one soul, for they are not self-existent.\n\nWhen you understand this, you also understand that enlightenment _a posteriori_ cannot be manufactured, for it is no other thing than enlightenment _a priori_ [which is uncreate and must be discovered]."
    },
    {
      id: "original-enlightenment",
      parent: "enlightenment",
      title: "Pure Wisdom and Incomprehensible Activity",
      body: "And again enlightenment _a priori_, when implicated in the domain of defilement [i. e., relativity], is differentiated into two kinds of attributes:\n\n(1) Pure wisdom (_prajñâ?_); (2) Incomprehensible activity (_karma?_).\n\nBy pure wisdom we understand that when one, by virtue of the perfuming power of the Dharma, disciplines himself truthfully [i. e., according to the Dharma], and accomplishes meritorious deeds, the mind [i. e., _âlaya-vijñâna_] which implicates itself with birth-and-death will be broken down, and the modes of the evolving-consciousness will be annulled; while the pure and genuine wisdom of the Dharmakâya manifests itself.\n\nThough all modes of consciousness and mentation are mere products of ignorance, ignorance in its ultimate nature is identical and not-identical with enlightenment _a priori_; and therefore ignorance in one sense is destructible, while in the other sense it is indestructible.\n\nThis may be illustrated by [the simile of] the water and the waves which are stirred up in the ocean. Here the water can be said to be identical [in one sense] and not-identical [in the other sense] with the waves. The waves are stirred up by the wind, but the water remains the same. When the wind ceases, the motion of the waves subsides; but the water remains the same.\n\nLikewise, when the mind of all creatures which in its own nature is pure and clean, is stirred up by the wind of ignorance (_avidya_), the waves of mentality (_vijñâna_) make their appearance. These three [i. e., the mind, ignorance, and mentality], however, have no [absolute] existence, and they are neither unity nor plurality.\n\nBut the mind though pure in its essence is the source of the awakened [or disturbed] mentality. When ignorance is annihilated, the awakened mentality is tranquilised, whilst the essence of the wisdom remains unmolested.\n\nIncomprehensible activity which we know proceeds from pure wisdom, uninterruptedly produces all excellent spiritual states. That is to say, the personality (_kâya_) of the Tathâgata, which in exuberance contains immeasurable and ever-growing merits, reveals itself to all beings according to their various predispositions [or characters], and accomplishes for them innumerable [spiritual] benefits."
    },
    {
      id: "four-mirrors",
      parent: "enlightenment",
      title: "Like Space and a Bright Mirror",
      body: "Further there is a fourfold significance in the nature of enlightenment whose purity may be likened unto space or a bright mirror."
    },
    {
      id: "mirror-1",
      parent: "four-mirrors",
      detail: true,
      title: "First: Trueness as Negation",
      body: "The first great significance which may be likened unto space and a bright mirror, is trueness as negation (_çûnyatâ_), in the sense that enlightenment is absolutely unobtainable by any modes of relativity or by any outward signs of enlightenment."
    },
    {
      id: "mirror-2",
      parent: "four-mirrors",
      detail: true,
      title: "Second: Trueness as Affirmation",
      body: "The second great significance which may be likened unto space and a bright mirror, is trueness as affirmation (_açûnyatâ_), in the sense that all things [in their ultimate nature] are perfect and complete, and not subject to destruction; in the sense that all events in the phenomenal world are reflected in enlightenment, so that they neither pass out of it, nor enter into it, and that they neither disappear nor are destroyed; that they are in one eternal and immutable soul which by none of the defiled things can be defiled and whose wisdom-essence enveloping immeasurable and innumerable merits, becomes the cause of perfuming the minds of all beings."
    },
    {
      id: "mirror-3",
      parent: "four-mirrors",
      detail: true,
      title: "Third: Free from the Hindrances",
      body: "The third great significance which may be likened unto space and a bright mirror, is the affirmation as free from the hindrances (_âvarana_), in the sense that enlightenment is forever cut off from the hindrances both affectional (_kleçâvarana_) and intellectual (_jñeyâvarana_), as well as from the mind [i. e., _âlaya-vijñâna_] which implicates itself with birth-and-death, since it is in its true nature clean, pure, eternal, calm, and immutable."
    },
    {
      id: "mirror-4",
      parent: "four-mirrors",
      detail: true,
      title: "Fourth: Unfolding Itself",
      body: "The fourth great significance which may be likened unto space and a bright mirror, is the affirmation as unfolding itself, in the sense that on account of a liberation from the hindrances, it transforms and unfolds itself, wherever conditions are favorable, in the form of a Tathâgata or in some other forms, in order that all beings might be induced thereby to bring their root of merit (_kuçalamûla_) to maturity."
    },
    {
      id: "non-enlightenment",
      parent: "phenomena",
      title: "Non-enlightenment",
      body: "By the so-called non-enlightenment, we mean that as the true Dharma [i. e., suchness] is from all eternity not truthfully recognised in its oneness, there issues forth an unenlightened mind and then subjectivity (_smrti_). But this subjectivity has no self-existence independent of enlightenment _a priori_.\n\nTo illustrate: a man who is lost goes astray because he is bent on pursuing a certain direction; and his confusion has no valid foundation other than that he is bent on a certain direction.\n\nIt is even the same with all beings. They become unenlightened, foster their subjectivity and go astray, because they are bent on enlightenment. But non-enlightenment has no existence of its own, aside from its relation with enlightenment _a priori_. And as enlightenment _a priori_ is spoken of only in contrast to non-enlightenment, and as non-enlightenment is a non-entity, true enlightenment in turn loses its significance too. [That is to say, they are simply relative.]"
    },
    {
      id: "three-subtle",
      parent: "non-enlightenment",
      title: "Three Aspects of Non-enlightenment",
      body: "In blindness there arose non-enlightenment of which three aspects are to be noted. These three are not independent.\n\nThe first aspect is ignorant action (_avidyakarma?_). A disturbance of the mind [i. e., _âlaya-vijñâna_] caused by non-enlightenment characterises the beginning of karma. When enlightened, the mind is no more disturbed. But by its disturbance misery (_duhkha_) is produced according to the law of causation.\n\nThe second aspect is that which perceives [i. e., the ego or subject]. In consequence of the disturbance of the mind there originates that which perceives an external world. When the mind is not disturbed, perception does not take place.\n\nThe third aspect is the external world. Through perception an unreal external world originates. Independent of that which perceives [i. e., the ego or subject], there is no surrounding world [or the object]."
    },
    {
      id: "six-coarse",
      parent: "non-enlightenment",
      title: "The Six Phenomena",
      body: "Conditioned by the unreal external world, six kinds of phenomena arise in succession.\n\nThe first phenomenon is intelligence [i. e., sensation]. Being affected by the external world the mind becomes conscious of the difference between the agreeable and the disagreeable.\n\nThe second phenomenon is succession [i. e., memory]. Following upon intelligence, memory retains the sensations agreeable as well as disagreeable in a continuous succession of subjective states.\n\nThe third phenomenon is clinging. Through the retention and succession of sensations agreeable as well as disagreeable, there arises the desire of clinging.\n\nThe fourth phenomenon is an attachment to names [or ideas, _samjñâ_], etc. By clinging the mind hypostasises all names whereby to give definitions to all things.\n\nThe fifth phenomenon is the performance of deeds (_karma_). On account of attachment to names, etc., there arise all the variations of deeds, productive of individuality.\n\nThe sixth phenomenon is the suffering due to the fetter of deeds. Through deeds suffering arises in which the mind finds itself entangled and curtailed of its freedom.\n\nBe it therefore known that all defiled things do not exist by themselves, for all of them have arisen from ignorance."
    },
    {
      id: "same-different",
      parent: "phenomena",
      title: "Identity and Non-identity",
      body: "Now there is a twofold relation between enlightenment and non-enlightenment: (1) identity; (2) non-identity.\n\nThe relation of identity may be illustrated by the simile of all kinds of pottery which though different are all made of the same clay. Likewise the undefiled (_anâçrava_) and ignorance (_avidya_) and their various transient forms come all from one and the same entity. Therefore Buddha teaches that all beings are from all eternity ever abiding in Nirvâna. In truth enlightenment cannot be manufactured, nor can it be created; it is absolutely intangible; it is no material existence that is an object of sensation.\n\nThe reason why enlightenment nevertheless assumes tangible material form is that it suffers defilement which is the source of all transient forms of manifestation. Wisdom itself has nothing to do with material phenomena whose characteristic feature is extension in space, and there are no attributes there by which wisdom can become tangible. This is the meaning of Buddha's brief statement just referred to.\n\nThe relation of non-identity may be illustrated by the difference that obtains among the various kinds of pottery. The relation among the undefiled and ignorance and their various transient forms of manifestation is similar to it."
    },
    {
      id: "causes",
      parent: "phenomena",
      title: "Causation: the Ego and Consciousness",
      body: "And again, by the law of causation (_hetupratyaya_) in the domain of birth-and-death (_samsâra_) we mean that depending on the mind [i. e., _âlaya-vijñâna_] an evolution of the ego (_manas_) and consciousness (_vijñâna_) takes place in all beings.\n\nWhat is meant by this?\n\nIn the all-conserving mind (_âlaya-vijñâna_) ignorance obtains; and from the non-enlightenment starts that which sees, that which represents, that which apprehends an objective world, and that which constantly particularises. This is called the ego (_manas_)."
    },
    {
      id: "five-mentations",
      parent: "causes",
      title: "The Five Names of the Ego",
      body: "Five different names are given to the ego [according to its different modes of operation]."
    },
    {
      id: "ego-activity",
      parent: "five-mentations",
      detail: true,
      title: "Activity-Consciousness",
      body: "The first name is activity-consciousness (_Karmavijñâna?_) in the sense that through the agency of ignorance an unenlightened mind begins to be disturbed [or awakened]."
    },
    {
      id: "ego-evolving",
      parent: "five-mentations",
      detail: true,
      title: "Evolving-Consciousness",
      body: "The second name is evolving-consciousness [_pravrtti-vijñâna_, i. e., the subject], in the sense that when the mind is disturbed, there evolves that which sees an external world."
    },
    {
      id: "ego-representation",
      parent: "five-mentations",
      detail: true,
      title: "Representation-Consciousness",
      body: "The third name is representation-consciousness, in the sense that the ego (_manas_) represents [or reflects] an external world. As a clean mirror reflects the images of all description, it is even so with the representation-consciousness. When it is confronted, for instance, with the five objects of sense, it represents them at once, instantaneously, and without any effort."
    },
    {
      id: "ego-particularisation",
      parent: "five-mentations",
      detail: true,
      title: "Particularisation-Consciousness",
      body: "The fourth name is particularisation-consciousness, in the sense that it discriminates between different things defiled as well as pure."
    },
    {
      id: "ego-succession",
      parent: "five-mentations",
      detail: true,
      title: "Succession-Consciousness",
      body: "The fifth name is succession-consciousness [i. e., memory], in the sense that continuously directed by the awakening consciousness [or attention, _manaskara_] it [_manas_] retains and never loses or suffers the destruction of any karma, good as well as evil, which had been sown in the past, and whose retribution, painful as well as agreeable, it never fails to mature, be it in the present or in the future; and also in the sense that it unconsciously recollects things gone by, and in imagination anticipates things to come."
    },
    {
      id: "mind-only",
      parent: "five-mentations",
      detail: true,
      title: "The Three Domains Are Mind Only",
      body: "Therefore the three domains (_triloka_) are nothing but the self-manifestation of the mind [i. e., _âlaya-vijñâna_ which is practically identical with suchness, _bhûtatathatâ_]. Separated from the mind, there would be no such things as the six objects of sense.\n\nWhy?\n\nSince all things, owing the principle of their existence to the mind (_âlaya-vijñâna_), are produced by subjectivity (_smrti_), all the modes of particularisation are the self-particularisation of the mind. The mind in itself [or the soul] being, however, free from all attributes, is not differentiated. Therefore we come to the conclusion that all things and conditions in the phenomenal world, hypostasised and established only through ignorance (_avidya_) and subjectivity (_smrti_) on the part of all beings, have no more reality than the images in a mirror. They evolve simply from the ideality of a particularising mind. When the mind is disturbed, the multiplicity of things is produced; but when the mind is quieted, the multiplicity of things disappears."
    },
    {
      id: "defiled-mind",
      parent: "causes",
      title: "Ego-consciousness and the Defiled Mind",
      body: "By ego-consciousness (_manovijñâna_) we mean that all ignorant minds through their succession-consciousness cling to the conception of _I_ and _not-I_ [i. e., a separate objective world] and misapprehend the nature of the six objects of sense. The ego-consciousness is also called separation-consciousness, or phenomena-particularising-consciousness, because it is nourished by the perfuming influence of the prejudices (_âçrava_), intellectual as well as affectional."
    },
    {
      id: "defiled-comprehension",
      parent: "defiled-mind",
      detail: true,
      title: "Who Can Comprehend It",
      body: "The mind [or consciousness, _vijñâna_] that starts from the perfuming influence of ignorance which has no beginning cannot be comprehended by the intellect of common people (_prthagjana_), Çrâvakas and Pratyekabuddhas.\n\nIt is partially comprehended by those Bodhisattvas at the stage of knowledge-and-practice, who discipline themselves, practise contemplation and become the Bodhisattvas of the Dharmakâya; while even those who have reached the highest stage of Bodhisattvahood cannot thoroughly comprehend it.\n\nThe only one who can have a clear and consummate knowledge of it is the Tathâgata.\n\nWhy?\n\nWhile the essence of the mind is eternally clean and pure, the influence of ignorance makes possible the existence of a defiled mind. But in spite of the defiled mind, the mind [itself] is eternal, clear, pure, and not subject to transformation.\n\nFurther as its original nature is free from particularisation, it knows in itself no change whatever, though it produces everywhere the various modes of existence."
    },
    {
      id: "defiled-six-phases",
      parent: "defiled-mind",
      detail: true,
      title: "The Six Phases of the Defiled Mind",
      body: "When the oneness of the totality of things (_dharmadhâtu_) is not recognised, then ignorance as well as particularisation arises, and all phases of the defiled mind are thus developed. But the significance of this doctrine is so extremely deep and unfathomable that it can be fully comprehended by Buddhas and by no others. Now there are six different phases of the defiled mind thus developed:\n\n1. Interrelated [or secondary] defilement by attachment, from which Çrâvakas, Pratyekabuddhas and those Bodhisattvas at the stage of faith-adaptation can be freed.\n\n2. Interrelated [or secondary] defilement by succession, from which Bodhisattvas with strenuous efforts at the stage of faith, can partially be freed, and at the stage of pure-heartedness, completely.\n\n3. Interrelated [or secondary] defilement by the particularising intelligence, from which Bodhisattvas are gradually freed during their advancement from the stage of morality to the stage of wisdom, while upon reaching the stage of spirituality, they are eternally freed from it.\n\n4. Non-interrelated [or primary] defilement by belief in an external world, which can be exterminated at the stage of matter-emancipation.\n\n5. Non-interrelated [or primary] defilement by belief in a perceiving mind, which can be exterminated at the stage of mind-emancipation.\n\n6. Non-interrelated [or primary] defilement by the fundamental activity, which can be exterminated in entering upon the stage of Tathâgatahood, passing through the highest stage of Bodhisattvahood.\n\nFrom not recognising the oneness of the totality of things (_dharmadhâtu_), Bodhisattvas can partially be liberated by passing first from the stage of faith and the stage of contemplation to the stage of pure-heartedness; while when they enter upon the stage of Tathâgatahood, they can once for all put an end [to the illusion]."
    },
    {
      id: "defiled-interrelated",
      parent: "defiled-mind",
      detail: true,
      title: "Interrelated and Non-interrelated",
      body: "By \"interrelated\" we mean that there is [in this case] a distinction [or consciousness of a duality] between the mind in itself and particularisation, that there is [here] a distinction [or consciousness of a duality] between the defiled and the pure, [and therefore] that there is [here] an interrelation between that which perceives and that which determines.\n\nBy \"non-interrelated\" we mean that the mind [in this case] is perfectly identified with non-enlightenment, so that there is no distinction [or consciousness of a duality] between these two, [and therefore] that there is no consciousness of interrelation between that which perceives and that which determines."
    },
    {
      id: "defiled-hindrances",
      parent: "defiled-mind",
      detail: true,
      title: "The Two Hindrances",
      body: "The defiled mind is called affectional hindrance (_kleçâvarana_), because it obscures the fundamental wisdom of suchness (_bhûtatathatâ_). Ignorance is called intellectual hindrance (_jñeyâvarana_), because it obscures the spontaneous exercise of wisdom from which evolve all modes of activity in the world.\n\nWhat is meant by this?\n\nOn account of the defiled mind attachment affirms itself in innumerable ways; and there arises a distinction [or consciousness] between that which apprehends and that which is apprehended. Thus believing in the external world produced by subjectivity, the mind becomes oblivious of the principle of sameness (_samatâ_) that underlies all things.\n\nThe essence of all things is one and the same, perfectly calm and tranquil, and shows no sign of becoming; ignorance, however, is in its blindness and delusion oblivious of enlightenment, and, on that account, cannot recognise truthfully all those conditions, differences, and activities which characterise the phenomena of the universe."
    },
    {
      id: "arising-ceasing",
      parent: "phenomena",
      title: "Two Phases of Birth-and-Death",
      body: "Further we distinguish two phases of the self-manifestation of the mind [i. e., _âlaya-vijñâna_, under the law of causation] as birth-and-death (_samsâra_). The first is the cruder phase, being the state of an interrelated mind; the second is the more refined phase, being the state of a non-interrelated mind. The crudest phase is the subjective condition of common people (_prthagjana_); the more refined of the crude or the cruder of the refined is the subjective state of a Bodhisattva. These two phases [of the _âlaya-vijñâna_ as the principle of birth-and-death] originate through the perfuming power of ignorance.\n\nThe birth-and-death (_samsâra_) has its _raison d'être_ (_hetu_) and its cause [or condition, _pratyaya_]. Non-enlightenment is the _raison d'être_, and the external world as produced by subjectivity is the condition. When the _raison d'être_ is annihilated, the condition is annihilated [i. e., loses its conditioning power]. When the condition is annihilated, the state of an interrelated mind is annihilated. When the _raison d'être_ is annihilated, the state of a non-interrelated mind [too] is annihilated.\n\nIt may be asked: If the mind be annihilated, how can there be mentation? If mentation really occurs, how can there be annihilation?\n\nIn reply we say that while the objection is well founded, we understand by the annihilation, not that of the mind itself, but of its modes [only].\n\nTo illustrate: the water shows the symptoms of disturbance when stirred up by the wind. Have the wind annihilated, and the symptoms of disturbance on the water will also be annihilated, the water itself remaining the same. Let the water itself, however, be annihilated, the symptoms of disturbance would no more be perceptible; because there is nothing there through which it can show itself. Only so long as the water is not annihilated, the symptoms of disturbance may continue.\n\nIt is even the same with all beings. Through ignorance their minds become disturbed. Let ignorance be annihilated, and the symptom of disturbance will also be annihilated, while the essence of the mind [i. e., suchness] remains the same. Only if the mind itself were annihilated, then all beings would cease to exist, because there would be nothing there by which they could manifest themselves. But so long as the mind be not annihilated, its disturbance may continue."
    },
    {
      id: "perfuming",
      parent: "phenomena",
      title: "The Inter-perfuming of Four Powers",
      body: "A constant production of things defiled and pure is taking place on account of the inter-perfuming of the four different powers which are as follows: the first is the pure dharma, that is, suchness (_bhûtatathatâ_); the second is the principle of defilement, that is, ignorance (_avidya_); the third is the subjective mind, that is, activity-consciousness (_karmavijñâna?_); the fourth is the external world (_vishaya_) of subjectivity, that is, the six objects of sense.\n\nBy \"perfuming\" we mean that while our worldly clothes [viz., those which we wear] have no odor of their own, neither offensive nor agreeable, they acquire one or the other according to the nature of the substance with which they are perfumed.\n\nNow suchness is a pure dharma free from defilement. It acquires, however, a quality of defilement owing to the perfuming power of ignorance. On the other hand, ignorance has nothing to do with purity. Nevertheless, we speak of its being able to do the work of purity, because it in its turn is perfumed by suchness.\n\nAgain the incessant perfuming of the defiled dharma [i. e., ignorance] from all eternity works on; but when one attains to Buddhahood, one at once puts an end to it.\n\nThe perfuming of the pure dharma [i. e., suchness] works on to eternity, and there is no interruption of it. Because by virtue of the perfuming of the Dharma, that is, suchness, subjectivity is on the one hand annihilated, and the Dharmakâya is on the other hand revealed, and the perfuming process of the activity [of suchness] thus originated forever goes on."
    },
    {
      id: "perfuming-defiled",
      parent: "perfuming",
      title: "How Defiled Things Are Produced",
      body: "How are defiled things continually produced by perfuming?\n\nDetermined by suchness [in its relative aspect], ignorance becomes the _raison d'être_ of all forms of defilement. And this ignorance perfumes suchness, and, by perfuming suchness, it produces subjectivity (_smrti_). This subjectivity in its turn perfumes ignorance. On account of this [reciprocal] perfuming, the truth is misunderstood. On account of its being misunderstood, an external world of subjectivity appears [viz., a conception of particulars as particulars]. Further, on account of the perfuming power of subjectivity, various modes of individuation are produced. And by clinging to them, various deeds are done, and we suffer as the result miseries, mentally as well as bodily."
    },
    {
      id: "pd-world",
      parent: "perfuming-defiled",
      detail: true,
      title: "Perfuming by the External World",
      body: "There are two senses in what we call \"the perfuming power of the external world of subjectivity\": (1) that which strengthens particularisation; (2) that which strengthens attachment."
    },
    {
      id: "pd-mind",
      parent: "perfuming-defiled",
      detail: true,
      title: "Perfuming by the Subjective Mind",
      body: "There are again two senses in what we call \"the perfuming power of the subjective mind\": (1) that which strengthens the fundamental activity-consciousness, whereby Arhats, Pratyekabuddhas and Bodhisattvas are subject to the miseries of birth and death; (2) that which strengthens the phenomena-particularising-consciousness, whereby all common people (_prthagjana_) are subject to the miseries of being fettered by prior deeds (_karma_)."
    },
    {
      id: "pd-ignorance",
      parent: "perfuming-defiled",
      detail: true,
      title: "Perfuming by Ignorance",
      body: "There are also two senses in what we call \"the perfuming power of ignorance\": (1) a fundamental perfuming, in the sense that the activity-consciousness is thereby actualised; (2) a perfuming of intellect and affection, in the sense that the phenomena-particularising-consciousness is thereby actualised."
    },
    {
      id: "perfuming-pure",
      parent: "perfuming",
      title: "How Pure Things Are Produced",
      body: "How are pure things constantly produced by perfuming?\n\nSuchness perfumes ignorance, and in consequence of this perfuming the mind involved in subjectivity is caused to loathe the misery of birth and death and to seek after the blessing of Nirvâna. This longing and loathing on the part of the subjective mind in turn perfumes suchness. On account of this perfuming influence we are enabled to believe that we are in possession within ourselves of suchness whose essential nature is pure and immaculate; and we also recognise that all phenomena in the world are nothing but the illusory manifestation of the mind (_âlaya-vijñâna_) and have no reality of their own. Since we thus rightly understand the truth, we can practise the means of liberation, can perform those actions which are in accordance [with the Dharma]. Neither do we particularise, nor cling to. By virtue of this discipline and habituation during the lapse of innumerable asamkhyeyakalpas, we have ignorance annihilated.\n\nAs ignorance is thus annihilated, the mind [i. e., _âlaya-vijñâna_] is no more disturbed so as to be subject to individuation. As the mind is no more disturbed, the particularisation of the surrounding world is annihilated. When in this wise the principle and the condition of defilement, their products, and the mental disturbances are all annihilated, it is said that we attain to Nirvâna and that various spontaneous displays of activity are accomplished.\n\nThere are two senses in what we call \"the perfuming of the subjective mind\": (1) the perfuming of the phenomena-particularising-consciousness, whereby all common people (_prthagjana_), Çrâvakas, and Pratyekabuddhas are induced to loathe the misery of birth and death, and, each according to his own capacity, to step towards the most excellent knowledge (_bodhiparinishpatti_); (2) the perfuming of the ego (_manas_), whereby courageously making up their minds, Bodhisattvas unhesitatingly step towards and enter into Nirvâna, that has no fixed abode.\n\nThere are also two senses in what we call \"the perfuming of suchness\": (1) essence-perfuming, and (2) activity-perfuming."
    },
    {
      id: "essence-perfuming",
      parent: "perfuming-pure",
      title: "Essence-Perfuming",
      body: "_The Essence-Perfuming._—Embracing in full from all eternity infinite spotless virtues (_anâçrava_) and incomprehensibly excellent spiritual states that can efficiently exercise an eternal and incessant influence upon all beings, suchness thereby perfumes the minds of all beings.\n\nIn consequence of this perfuming power, they are caused to loathe the misery of birth and death, and to long for the blessing of Nirvâna, and believing that they are in possession within themselves of the true, valid Dharma, to call forth their aspiration (_cittotpâda_) and to discipline themselves."
    },
    {
      id: "ep-differ",
      parent: "essence-perfuming",
      detail: true,
      title: "Why Beings Differ",
      body: "Here a question arises: If all beings are uniformly in possession of suchness and are therefore equally perfumed by it, how is it that there are some who do not believe in it, while others do; and that there are such immeasurable stages and inequalities among them, which divide the path from the first stage of aspiration up to the last stage of Nirvâna, while according to the Doctrine all these differences should be equalised?\n\nIn reply we say this: Though all beings are uniformly in possession of suchness, the intensity [of the influence] of ignorance, the principle of individuation, that works from all eternity, varies in such manifold grades as to outnumber the sands of the Ganges. And it is even so with such entangling prejudices (_kleça_ or _âçrava_) as the ego-conception, intellectual and affectional prejudices, etc. [whose perfuming efficiency varies according to the karma previously accumulated by each individual],—all these things being comprehended only by the Tathâgata. Hence such immeasurable degrees of difference as regards belief, etc.\n\nFurther, there is made in the doctrine of all Buddhas a distinction between _raison d'être_ (_hetu_) and cause (_pratyaya_). When both are fully satisfied, the final goal [of Buddhism] is attained and actualised."
    },
    {
      id: "ep-fire",
      parent: "essence-perfuming",
      detail: true,
      title: "Inner Cause and Outer Condition",
      body: "To illustrate: the combustible nature of the wood is the _raison d'être_ of a fire. But if a man is not acquainted with the fact, or, though acquainted with it, does not apply any method [whereby the potential principle can be actualised], how could he produce a fire and burn the wood?\n\nIt is even so with all beings. Although they are in possession of suchness as the perfuming _raison d'être_, yet how could they attain to Nirvâna, if they do not happen, as the cause, to see Buddhas or Bodhisattvas, or good sages, or even if they see them, do not practise good deeds (_caryâ_), do not exercise wisdom (_prajñâ_), do not destroy prejudices (_kleça_)?\n\nConversely, by the cause alone, i. e., by their mere happening to see all good sages, it is not sure for them that they will be induced to loathe the misery of birth and death and to long for the blessing of Nirvâna, unless indeed they were in possession within themselves of the intrinsic perfuming principle as the _raison d'être_. It is, therefore, only when both the _raison d'être_ and the cause are fully actualised that they can do so."
    },
    {
      id: "ep-actualised",
      parent: "essence-perfuming",
      detail: true,
      title: "How Both Are Actualised",
      body: "How are the _raison d'être_ and the cause to be fully actualised?\n\nNow, there is an inherent perfuming principle in one's own being, which, embraced and protected by the love (_maitrî_) and compassion (_karunâ_) of all Buddhas and Bodhisattvas, is caused to loathe the misery of birth and death, to believe in Nirvâna, to cultivate their root of merit (_kuçalamûla_), to habituate oneself to it, and to bring it to maturity.\n\nIn consequence of this, one is enabled to see all Buddhas and Bodhisattvas, and, receiving instructions from them, is benefited, gladdened, induced to practise good deeds, etc., till one attain to Buddhahood and enter into Nirvâna."
    },
    {
      id: "activity-perfuming",
      parent: "perfuming-pure",
      title: "Activity-Perfuming",
      body: "_The Activity-Perfuming._—By this is meant nothing else than the perfuming influence of the external cause over all beings. It asserts itself in innumerable ways. Briefly speaking we may distinguish two kinds of it: (1) individual; and (2) universal."
    },
    {
      id: "individual-cause",
      parent: "activity-perfuming",
      detail: true,
      title: "The Individual Cause",
      body: "_The Individual Cause._—All beings since their first aspiration (_cittotpâda_) till the attainment of Buddhahood are sheltered under the guardianship of all Buddhas and Bodhisattvas who, responding to the requirements of the occasion, transform themselves and assume the actual forms of personality.\n\nThus for the sake of all beings Buddhas and Bodhisattvas become sometimes their parents, sometimes their wives and children, sometimes their kinsmen, sometimes their servants, sometimes their friends, sometimes their enemies, sometimes reveal themselves as devas or in some other forms.\n\nAgain Buddhas and Bodhisattvas treat all beings sometimes with the four methods of entertainment, sometimes with the six pâramitâs, or with some other deeds, all of which are the inducement for them to make their knowledge (_bodhi_) perfect.\n\nThus embracing all beings with their deep compassion (_mahâkarunâ_), with their meek and tender heart, as well as their immense treasure of blissful wisdom, Buddhas convert them in such a way as to suit their [all beings'] needs and conditions; while all beings thereby are enabled to hear or to see Buddhas, and, thinking of Tathâgatas or some other personages, to increase their root of merit (_kuçalamûla_).\n\nThis individual cause is divided into two kinds: (1) that which takes effect immediately, enabling one without delay to attain to Buddhahood; (2) that which takes effect gradually, enabling one to attain to Buddhahood only after a long interval.\n\nEach of these two is further divided into two kinds: (1) that which increases one's root of merit; (2) that which induces one to enter into the path (_mârga_)."
    },
    {
      id: "universal-cause",
      parent: "activity-perfuming",
      detail: true,
      title: "The Universal Cause",
      body: "_The Universal Cause._—With universal wisdom (_samatâjñâna?_) and universal wishes (_samatâpranidhâna?_) all Buddhas and Bodhisattvas desire to achieve a universal emancipation of all beings. This desire is eternal and spontaneous on their part. And now as this wisdom and these wishes have the perfuming power over all beings, the latter are caused to think of or to recollect all Buddhas and Bodhisattvas, so that sometimes hearing them, sometimes seeing them, all beings thereby acquire [spiritual] benefits (_hitatâ_). That is, entering into the samâdhi of purity, they destroy hindrances wherever they are met with, and obtain all-penetrating insight, that enables one to become conscious of the absolute oneness (_samatâ_) of the universe (_sarvaloka_) and to see innumerable Buddhas and Bodhisattvas."
    },
    {
      id: "unison",
      parent: "perfuming-pure",
      title: "In Unison and Not Yet in Unison with Suchness",
      body: "Again, this perfuming of the essence and the activity may be divided into two categories: (1) that which is not yet in unison [with suchness]; (2) that which is already in unison [with suchness].\n\nBy that perfuming which is not yet in unison [with suchness] we understand the religious discipline of common people (_prthagjana_), Çrâvakas, Pratyekabuddhas, and novice Bodhisattvas. While their strength of faith (_çraddhâbala_) perfumed by the ego (_manas_) and the ego-consciousness (_manovijñâna_) enables them to continue their religious discipline, they have not yet attained to the state of non-particularisation, because their discipline is not yet in unison with the essence of suchness; nor have they yet attained to the spontaneity of action (_svayamkarma?_), because their discipline is not yet in unison with the activity of suchness.\n\nBy that perfuming which is already in unison [with suchness], we understand the religious discipline of Bodhisattvas of the Dharmakâya. They have attended to the state of non-particularisation, because their discipline is in unison with the self-essence of all Tathâgatas; they have attained to the spontaneity of action, because their discipline is in unison with the wisdom and activity of all Tathâgatas. Allowing themselves to be influenced only by the power of the Dharma, their discipline acquires a nature of spontaneity and thereby perfumes suchness and destroys ignorance."
    },
    {
      id: "essence-attributes",
      parent: "true-meaning",
      label: "C",
      title: "The Threefold Significance Explained",
      body: "Again the quintessence and the attributes of suchness (_bhûtatathatâ_) know no diminution or addition, but remain the same in common people (_prthagjana_), Çrâvakas, Pratyekabuddhas, Bodhisattvas, and Buddhas. It was not created in the past, nor is it to be annihilated in the future; it is eternal, permanent, absolute; and from all eternity it sufficingly embraces in its essence all possible merits (_punya_).\n\nThat is to say, suchness has such characteristics as follows: the effulgence of great wisdom; the universal illumination of the dharmadhâtu [universe]; the true and adequate knowledge; the mind pure and clean in its self-nature; the eternal, the blessed, the self-regulating and the pure; the tranquil, the immutable, and the free. And there is no heterogeneity in all those Buddha-dharmas which, outnumbering the sands of the Ganges, can be neither identical (_ekârtha_) nor not-identical (_nânârtha_) [with the essence of suchness], and which therefore are out of the range of our comprehension. Accordingly suchness is called the Tathâgata's womb (_tathâgatagarbha_) or the Dharmakâya.\n\nIt may be questioned: While it was stated before that suchness is devoid of all characteristics (_lakshana_), how can it now be said without contradiction that it embraces in full all such merits?\n\nIn reply it would be said that though suchness in truth abundantly embraces all merits, yet it is free in its nature from all forms of distinction; because all objects in the world are of one and the same taste, are of one reality, have nothing to do with the modes of particularisation, and are not of dualistic character. Depending on the principle of birth-and-death, such as the activity-consciousness (_karmavijñâna?_), etc., however, all signs of difference and individuation appear.\n\nHow are those qualifications to be assigned to suchness?\n\nThough all things in their [metaphysical] origin come from the soul alone and in truth free from particularisation, yet on account of non-enlightenment there originates a subjective mind [i. e., _âlaya-vijñâna_] that becomes conscious of an external world (_vishaya_). This we call ignorance (_avidya_). Nevertheless the essence of the mind [or the soul] is perfectly pure, and there is no awakening of ignorance in it. Thence we assign to suchness this quality, the effulgence of great wisdom.\n\nIf the mind being awakened perceive an external world, then there will be something that cannot be perceived by it. But the essence of the mind has nothing to do with perception [which presupposes the dual existence of a perceiving subject and an object perceived]; so there is nothing that cannot be perceived by it, [that is, the world of relativity is submerged in the oneness of suchness]. Thence we assign to suchness this quality, the universal illumination of the universe (_dharmadhâtu_).\n\nWhen the mind is disturbed, it fails to be a true and adequate knowledge; it fails to be a pure, clean essence; it fails to be eternal, blissful, self-regulating, and pure; it fails to be tranquil, etc. On the contrary, it will become transient, changeable, unfree, and therefore the source of falsity and defilement, while its modifications outnumber the sands of the Ganges. But when there is no disturbance in the essence of the mind, we speak of suchness as being the true, adequate knowledge, etc., and as possessing pure and clean merits that outnumber the sands of the Ganges.\n\nWhen the mind is disturbed it will strive to become conscious of the existence of an external world and will thus betray the imperfection of its inner condition. But as all infinite merits in fact constitute the one mind which, perfect in itself, has no need of seeking after any external things other than itself, so suchness never fails to actualise all those Buddha-dharmas, that, outnumbering the sands of the Ganges, can be said to be neither identical nor non-identical with the essence of the mind, and that therefore are utterly out of the range of our comprehension. On that account suchness is designated the Tathâgata's womb (_tathâgatagarbha_) or the Tathâgata's Dharmakâya."
    },
    {
      id: "activity",
      parent: "essence-attributes",
      title: "The Activity of Suchness",
      body: "What is meant by the activity of suchness is this: all Buddhas, while at the stage of discipline, feel a deep compassion (_mahâkarunâ_) [for all beings], practise all pâramitâs, the four methods of entertainment (_catvâri-sangrahavastûni_), and many other meritorious deeds; treat others as their own self, wish to work out a universal salvation of mankind in ages to come, through limitless numbers of kalpas; recognise truthfully and adequately the principle of equality (_samatâ_) among people; and do not cling to the individual existence of a sentient being.\n\nBy virtue of such a great wisdom that works means of emancipation (_upâyajñâ?_), they annihilate ignorance that knows no beginning; recognise the Dharmakâya in its original purity; spontaneously perform incomprehensible karma as well as various unfettered moral activities; manifest themselves throughout the universe (_dharmadhâtu_), identify themselves with suchness, and leave no traces of compulsion.\n\nAnd how is this?\n\nBecause all Tathâgatas are the Dharmakâya itself, are the highest truth (_paramârthasatya_) itself, and have nothing to do with conditionality (_samvrttisatya_) and compulsory actions; whereas the seeing, hearing, etc. [i. e., the particularising senses] of the sentient being diversify [on its own account] the activity of Tathâgatas."
    },
    {
      id: "buddha-bodies",
      parent: "essence-attributes",
      title: "The Body of Transformation and the Body of Bliss",
      body: ""
    },
    {
      id: "body-transformation",
      parent: "buddha-bodies",
      detail: true,
      title: "The Body of Transformation",
      body: "Now this activity [in another word, the Dharmakâya] has a twofold aspect. The first one depends on the phenomena-particularising-consciousness, by means of which the activity is conceived by the minds of common people (_prthagjana_), Çrâvakas, and Pratyekabuddhas. This aspect is called the Body of Transformation (_nirmânakâya_).\n\nBut as the beings of this class do not know that the Body of Transformation is merely the shadow [or reflection] of their own evolving-consciousness (_pravrtti-vijñâna_), they imagine that it comes from some external sources, and so they give it a corporeal limitation. But the Body of Transformation [or what amounts to the same thing, the Dharmakâya] has nothing to do with limitation and measurement."
    },
    {
      id: "body-bliss",
      parent: "buddha-bodies",
      detail: true,
      title: "The Body of Bliss",
      body: "The second aspect [of the Dharmakâya] depends on the activity-consciousness (_karmavijñâna_) by means of which the activity is conceived by the minds of Bodhisattvas while passing from their first aspiration (_cittotpâda_) stage up to the height of Bodhisattvahood. This is called the Body of Bliss (_sambhogakâya_).\n\nThe body has infinite forms. The form has infinite attributes. The attribute has infinite excellencies. And the accompanying rewards of Bodhisattvas, that is, the region where they are predestined to be born [by their previous karma], also has infinite merits and ornamentations. Manifesting itself everywhere, the Body of Bliss is infinite, boundless, limitless, unintermittent [in its action], directly coming forth from the mind.\n\nAll these merits being actualised through the perfuming of such spotless deeds as the pâramitâs, etc., as well as through the incomprehensible perfuming power [of enlightenment _a priori_], the Sambhogakâya embraces infinite attributes of bliss and merit. Therefore it is also called the Body of Reward."
    },
    {
      id: "bodies-perceived",
      parent: "buddha-bodies",
      detail: true,
      title: "How Each Is Perceived",
      body: "What is recognised by common people (_prthagjana_), etc., is the coarsest form of the activity of the Dharmakâya. There is a variety of it according to the six different states of creation. It has no attributes of infinite merits and blessings.\n\nWhat is recognised by Bodhisattvas at the first stage is a finer form of the activity of the Dharmakâya. As they firmly believe in suchness, they can have a partial insight into it, and understand that the Body of the Tathâgata is not departing, is not coming, is free from arrest [i. e., the Tathâgata's work is eternal and constant], that every thing is but a reflected shadow of the mind, not independent of suchness. But these Bodhisattvas have not yet freed themselves from the finest form of particularisation, because they have not yet entered into the order of the Dharmakâya.\n\nBodhisattvas at the stage of pure-heartedness are able to recognise the finer form of the activity [of the Dharmakâya]. Their insight is more penetrating than the former. When they reach the height of Bodhisattvahood their insight becomes perfect.\n\nBy the finer form of the activity we understand the Body of Bliss (_sambhogakâya_). As long as they are possessed by the activity-consciousness, they would conceive the Body of Bliss. But when they are liberated from it, all traces of individuation would become obliterated. Because all Tathâgatas come from [one and the same] Dharmakâya, have no distinction of this-ness and that-ness, have no corporeal forms that are characterised by reciprocal limitation."
    },
    {
      id: "bodies-forms",
      parent: "buddha-bodies",
      detail: true,
      title: "How the Formless Appears in Forms",
      body: "A question arises here: If the Dharmakâya of Buddhas is devoid of variously differentiated corporeal forms, how is it that it can manifest itself in various corporeal forms at all?\n\nIn reply we say: The Dharmakâya can manifest itself in various corporeal forms just because it is the real essence of them. Matter (_rûpa_) and mind (_citta_) from the very beginning are not a duality. So we speak of [the universe as] a system of rationality (_prajñakâya_), seeing that the real nature of matter just constitutes the norm of mind. Again we speak of [the universe as] a system of materiality (_dharmakâya_), seeing that the true nature of mind just constitutes the norm of matter.\n\nNow depending on the Dharmakâya, all Tathâgatas manifest themselves in bodily forms and are incessantly present at all points of space. And Bodhisattvas in the ten quarters, according to their capabilities and wishes, are able to manifest infinite Bodies of Bliss and infinite lands of ornamentation, each one of which, though stamped with the marks of individuality, does not hinder the others from being fused into it, and this [mutual fusion] has no interruption.\n\nBut the manifestation of the Dharmakâya in [infinite] bodily forms is not comprehensible to the thought and understanding of common people; because it is the free and subtlest activity of suchness."
    },
    {
      id: "entering-suchness",
      parent: "true-meaning",
      title: "From Birth-and-Death into Suchness",
      body: "Again, in order that all beings might be induced to step forward from the gate of birth-and-death to that of suchness, we endeavor to let them understand that those modes of existence such as matter (_rûpa_), etc. [i. e., the five skandhas] are imperfect.\n\nWhy are they imperfect?\n\nWhen we divide some gross [or composite] matter, we can reduce it to atoms (_anu_). But as the atom will also be subject to further division, all forms of material existence, whether gross or fine, are nothing but the shadow of particularisation produced by a subjective mind, and we cannot ascribe any degree of [absolute, or independent] reality to them.\n\nLet us next go over to and examine the other skandhas [that have temporal existence]. We find there too that we can gradually reduce them to kshanas [i. e., infinitesimal divisions of time], whose nature, however closely scrutinised, does not give any sign of [indivisible] oneness.\n\nIt is even the same with the objects of non-aggregate (_asamskrta-dharma_). They cannot have their own existence independent of the universe (_dharmadhâtu_). Be it therefore understood that the same may be said in regard to all objects without exception in the ten quarters of space.\n\nAs a lost man who takes the east for the west, while the quarter is not changed on account of his confusion, so all beings, because of their misleading ignorance, imagine that the mind is being disturbed, while in reality it is not.\n\nBut when they understand that the disturbance of the mind [i. e., birth-and-death] is [at the same time] immortality [viz., suchness], they would then enter into the gate of suchness."
    },
    {
      id: "correction",
      parent: "interpretation",
      label: "Section 2",
      title: "The Refutation of False Doctrines",
      body: "All false doctrines invariably come out of the âtman-conception. If we were liberated from it, the existence of false doctrines would be impossible.\n\nThere are two kinds of the âtman-conception: (1) Belief in the existence of a personal âtman [or ego-soul]; (2) Belief in the existence of âtman in things [or things-in-themselves]."
    },
    {
      id: "ordinary-views",
      parent: "correction",
      label: "a",
      title: "Five False Views from Belief in a Personal Ātman",
      body: "There are five different views springing from it [belief in the ego], which are held by common people (_prthagjana_)."
    },
    {
      id: "view-1",
      parent: "ordinary-views",
      detail: true,
      title: "First: The Dharmakaya Is Not Like Space",
      body: "First, hearing that it is said in the Sûtra that the Dharmakâya of the Tathâgata is perfectly tranquil and may be likened unto space (_âkâça_), yet not understanding its purport, ignorant people cling to the view that the nature of the Tathâgata is eternal and omnipresent in the same sense as space is.\n\nIn order that this clinging to the false doctrine may be eliminated, be it clearly understood that space is nothing but a mode of particularisation and that it has no real existence of its own. Where there is a perception of space, there is side by side a perception of a variety of things, in contradistinction to which space is spoken of as if existing independently. Space therefore exists only in relation to our particularising consciousness.\n\nFurther since matter (_rûpa_) as stated before, is merely a particularisation of the confused mind, it is clear enough that space cannot have any independent existence. In a word all modes of relative existence, our phenomenal world as a whole, are created simply by the particularisation of the confused mind. If we become dissociated from the latter, then all modes of relative existence vanish away by themselves; while the soul alone, in its truth and suchness, pervades the whole universe. The soul, therefore, that constitutes the essential nature of the Tathâgata, cannot be compared with space, though the latter may be said to be in a certain limited sense eternal and real."
    },
    {
      id: "view-2",
      parent: "ordinary-views",
      detail: true,
      title: "Second: Suchness Is Not a Nothing",
      body: "Secondly, hearing that it is said in the Sûtras that all things in the world without exception are perfect emptiness (_atyantaçûnyatâ_), that even Nirvâna or suchness is also perfect emptiness, is devoid in its true nature of all characteristics (_lakshanâ_), yet not understanding its purport, ignorant people cling to the view that Nirvâna or suchness is a nothing, devoid of contents.\n\nIn order that this clinging may be eliminated, be it clearly understood that suchness or Dharmakâya in its self-nature (_svabhâva_) is not a nothing (_çûnyatâ_) but envelopes in full immeasurable merits (_guna_) which make up its true nature."
    },
    {
      id: "view-3",
      parent: "ordinary-views",
      detail: true,
      title: "Third: No Matter and Mind in the Tathagata’s Womb",
      body: "Thirdly, hearing that it is said in the Sûtras that the Tathâgata's womb (_tathâgatagarbha_) envelopes in full all kinds of merits which constituting its true nature do neither suffer augmentation nor diminution, yet not understanding its purport, ignorant people cling to the view that there is in the Tathâgata's womb itself an inherent and fundamental distinction between the two objects, matter (_rûpa_) and mind (_citta_).\n\nIn order that this clinging may be eliminated, be it clearly understood that suchness (_bhûtatathatâ_) has nothing to do with any form of distinction produced by defilement, and that even in case we speak of its possessing innumerable meritorious characteristics, they are free from the traces of defilement."
    },
    {
      id: "view-4",
      parent: "ordinary-views",
      detail: true,
      title: "Fourth: Defilement Is Not Contained in the Tathagata’s Womb",
      body: "Fourthly, hearing that it is said in the Sûtras that even all impure and defiled things in the world are produced through the Tathâgata's womb (_tathâgatagarbha_), and that all things in the world are not at variance with suchness, yet not understanding its purport, ignorant people imagine that the Tathâgata's womb all-containingly envelopes all objects of defilement in the world.\n\nIn order that this clinging may be eliminated, be it clearly understood that the Tathâgata's womb all-containingly envelopes pure and spotless merits (_guna_) which, outnumbering the sands of the Ganges, are not at variance with suchness; that the prejudices (_âçrava_ or _kleça_) and defiled objects, which also outnumber the sands of the Ganges are nothing but non-entity, have from the first no self-existence (_svabhâva_), have never been in correspondence with the Tathâgata's womb; that there is no reason to suppose that the Tathâgata's womb had been corresponding with defiled objects, but has now by virtue of intellectual intuition been freed from falsity and defilement."
    },
    {
      id: "view-5",
      parent: "ordinary-views",
      detail: true,
      title: "Fifth: Birth-and-Death Has No Beginning",
      body: "Fifthly, hearing that it is said in the Sûtras that depending on the Tathâgata's womb, there is birth-and-death (_samsâra_) as well as the attainment of Nirvâna, yet not understanding its purport, ignorant people imagine that depending on the Tathâgata's womb there is a beginning for birth-and-death, and that since there is the beginning, Nirvâna is in turn subject to extinction.\n\nIn order that this clinging may be eliminated, be it clearly understood that as the Tathâgata's womb has no beginning, ignorance and birth-and-death depending on it have also no beginning; that it is a view held by the tîrthaka [i. e., the followers of the Vaiçesika] and not taught by the Buddha, to say that there are outside of the three worlds (_triloka_) some other beings coming into existence; that the Tathâgata's womb has no future [i. e., time of extinction]; and that those who have an insight into it, will eternally destroy the seeds of birth-and-death and attain to Nirvâna which has also no future [i. e., time of extinction].\n\nThese four erroneous views have thus arisen from the conception of a personal âtman, and so we have laid down the four refutations as above mentioned."
    },
    {
      id: "hinayana-views",
      parent: "correction",
      label: "b",
      title: "Belief in the Existence of Ātman in Things",
      body: "As the World-honored One (_Bhagavat_), considering the inferior intellectual calibre of Çrâvakas and Pratyekabuddhas, taught them only the doctrine of non-personal âtman, [and did not make any further demonstration of the doctrine], the people have in the meantime formed a fixed idea on the transitoriness of the five skandhas, and, being terrified at the thought of birth and death, have fanatically craved for Nirvâna.\n\nIn order that this clinging may be eliminated, be it clearly understood that the essence of the five skandhas is uncreate, there is no annihilation of them; that since there is no annihilation of them, they are in their [metaphysical] origin Nirvâna itself; that if one be absolutely freed from particularisation and attachment, one will understand that all things both pure and defiled have only relative existence."
    },
    {
      id: "ultimate-detachment",
      parent: "correction",
      title: "All Things Are Inexplicable",
      body: "Be it therefore known that all things in the world from the beginning are neither matter (_rûpa_), nor mind (_citta_), nor intelligence (_prajñâ_), nor consciousness (_vijñâna_), nor non-being (_abhâva_), nor being (_bhâva_); they are after all inexplicable. The reason why the Tathâgata nevertheless endeavors to instruct by means of words and definitions is through his good and excellent skilfulness [or expediency, _upâya-kauçalya_]. He only provisionally makes use of words and definitions to lead all beings, while his real object is to make them abandon symbolism and directly enter into the real reality (_tattva_). Because if they indulge themselves in reasonings, attach themselves to sophistry, and thus foster their subjective particularisation, how could they have the true wisdom (_tattvajñâna_) and attain to Nirvâna?"
    },
    {
      id: "aspiration",
      parent: "interpretation",
      label: "Section 3",
      title: "Ways of Practising the Right Path",
      body: "By this we mean that all Bodhisattvas, by their aspiration (_cittotpâda_) and discipline (_caryâcarana_), will be able to attain to the reason that made all Tathâgatas perceive the path (_mârga_).\n\nBriefly stated, there are three kinds of aspiration: (1) Aspiration through the perfection of faith; (2) Aspiration through knowledge and practice; (3) Aspiration through intellectual intuition."
    },
    {
      id: "aspiration-faith",
      parent: "aspiration",
      title: "Aspiration through the Perfection of Faith",
      body: "By whom, and by which deeds, can faith (_çraddhâ_) be perfected and can the aspiration be awakened?"
    },
    {
      id: "faith-who",
      parent: "aspiration-faith",
      title: "How Faith Is Perfected",
      body: "Now the people who belong to the group of inconstancy (_aniyatarâçi_), by virtue of their root of merit (_kuçalamûla_), which has a perfuming power, firmly believe in the retribution of karma, practise the ten virtues (_daçakuçalâni_), loathe the sufferings of birth and death, seek after the most excellent enlightenment (_Samyaksambodhi_), and seeing Buddhas and Bodhisattvas they wait on them, make offerings to them, discipline themselves in many [meritorious] deeds; and after the lapse of ten thousand kalpas (eons), their faith will finally be perfected.\n\nSince then either by virtue of the instruction received from Buddhas and Bodhisattvas, or on account of their deep compassion (_mahâkarunâ_), or from their desire to preserve the right doctrine (_saddharma_) against its corruption, their aspiration [to the highest truth] will be awakened.\n\nAfter having awakened the aspiration they will enter into the group of constant truth (_samyaktvaniyata-râçi_) and never relapse, always abiding in the essence of the Buddha-seed and identifying themselves with its excellent principle.\n\nThere is, however, a certain class of people whose root of merit (_kuçalamûla_) from time immemorial is poor, and whose prejudices (_kleça_ or _âçrava_) are intense, deeply veiling their minds. Such people, even if they see Buddhas and Bodhisattvas, wait on them, and make offerings to them, will sow merely the seeds of men (_manushya_) and gods (_deva_) [i. e., they will be born in the future as men or gods], or the seeds of the enlightenment of Çrâvakas and Pratyekabuddhas [i. e., their attainment would not be higher than that of Çrâvakas or Pratyekabuddhas].\n\nSome of them may even aspire to seek after the Mahâbodhi, but owing to the instability of their character, they will ever oscillate between progress and retrogression.\n\nSome of them, happening to see Buddhas and Bodhisattvas, may make offerings to them, wait on them, practise many [meritorious] deeds, and, while ten thousand mahâkalpas (æons) are not yet elapsed, may meantime come into some favorable circumstances and thereby awake aspiration. What are those favorable circumstances? For instance, they may witness the personal figure of a Buddha, or may make some offerings to the congregation of priests (_samgha_), or may be instructed by Çrâvakas or Pratyekabuddhas, or may be moved by seeing others aspire [to the highest truth].\n\nBut this kind of aspiration as a rule is not constant. In case they come into unfavorable circumstances, they may happen to fall down to the stage of Çrâvakahood or Pratyekabuddhahood."
    },
    {
      id: "faith-three-faculties",
      parent: "aspiration-faith",
      title: "Three Faculties of the Soul",
      body: "Now, briefly speaking, three faculties of the soul will be awakened by the perfection of faith: (1) rightness of comprehension [lit., right, straight mind], for it truthfully and intuitively contemplates suchness (_bhûtatathatâ_); (2) profundity of virtue [lit., deep, heavy mind], for it rejoices in accumulating all good deeds; (3) greatness of compassion (_mahâkarunâ_), for it desires to uproot the miseries (_duhkha_) of all beings.\n\nIt may be asked whether there is ever any need for one to discipline oneself in all good deeds and to try to save mankind, since all sentient beings (_sarvasattva_) as well as all things (_sarvadharma_) in the world, abiding in the oneness of the universe (_dharmadhâtu_) that has no second, will, as can be logically inferred, have nothing to do but calmly to contemplate suchness.\n\nIn reply we say, yes. Because the mind may be likened unto a precious jewel which is pure and bright in its essence but buried in a gross veinstone. Now there is no reason to suppose that one can make it clean and pure only by contemplating it, and without applying any means [of purification] or a degree of workmanship.\n\nIt is even the same with suchness. Though it is pure and bright in its essence and sufficiently envelopes all merits (_guna_), yet it is deeply buried in infinite external defilements. And there is no reason to suppose that a man can make it pure and clean only by earnest contemplation on it, and without trying any means [of emancipation] or of discipline.\n\nIt is therefore an urgent necessity that all good deeds should be accumulated, that all beings should be delivered, that those infinite external defilements and impurities should be cast off, that the true doctrine should be revealed."
    },
    {
      id: "faith-four-means",
      parent: "aspiration-faith",
      title: "The Four Means",
      body: "With regard to \"means\" [or \"skilfulness,\" _upâya_] there are, briefly stated, four kinds."
    },
    {
      id: "means-fundamental",
      parent: "faith-four-means",
      detail: true,
      title: "Practising the Fundamental Truth",
      body: "The first one is called the means of practising the fundamental [truth, _mûla_]. That is to say, by contemplating the true essence of all dharmas, which, being uncreate and free from imagination, is not concerned with the metempsychosis of birth and death, and by contemplating the truth that all things originate from the co-operation of the principle (_hetu_) and the causes (_pratyaya_), and that the retribution of karma is irrevocable, one will evoke deep compassion, discipline oneself in all good deeds, embrace and convert all beings, and not dwell in Nirvâna, since suchness [in its absolute aspect] has nothing to do with Nirvâna or with birth-and-death. As this attitude [towards all objects] is in accord [with the nature of suchness], it is called the means of practising the [fundamental] truth."
    },
    {
      id: "means-abeyance",
      parent: "faith-four-means",
      detail: true,
      title: "The Means of Abeyance",
      body: "The second one is called the means of abeyance. That is, by feeling shame and remorse, one may put an end to all evils and not let them grow, since suchness is free from all marks of imperfection. Thus to be in accord with suchness and to put an end to all evils is called the means of abeyance."
    },
    {
      id: "means-merit",
      parent: "faith-four-means",
      detail: true,
      title: "Strengthening the Root of Merit",
      body: "The third one is called the means of strengthening the root of merits (_kuçalamûla_). By raising reverential feelings toward the Triple Treasure (_triratna_), one will revere, make offerings to, pay homage to, praise, rejoice in, and beseech the Triple Treasure; and thereupon one's orthodox faith being strengthened, one will at last awake a desire for the most excellent knowledge (_bodhiparinishpatti_). Through the protection of the majestic power of the Buddha, Dharma, and Samgha, one's karma-hindrances (_karmâvarana_) will now get purified and one's root of merit firmly established; because suchness is free from all hindrances and envelopes all merits. Thus to be in accord with suchness and to practise good deeds is called the means of strengthening the root of merits."
    },
    {
      id: "means-vows",
      parent: "faith-four-means",
      detail: true,
      title: "The Universal Means of Great Vows",
      body: "The fourth one is called the universal means of great vows (_mahâpranidhâna_). That is, one may make the vow that in ages to come all beings should universally be delivered and take refuge at ease in the Anupadhiçesa Nirvâna, because the true nature of all objects is free from relativity, is one and the same, making no distinction between this and that, and is absolutely calm and tranquil. Thus to be in accord with the three attributes [i. e., non-relativity, sameness, tranquillity] of suchness and to make such a great vow is called the universal means of great vows."
    },
    {
      id: "faith-partial-insight",
      parent: "aspiration-faith",
      title: "The Bodhisattva’s Partial Insight",
      body: "[Now to return to the former subject], when the Bodhisattva thus aspires to the highest truth, he is able to have a partial insight into the Dharmakâya of the Buddha; and according to the power of the vow (_pranidhânavaça_), he performs eight things, to wit, his descent from the palace in the Tushita heaven [to this world], his entrance into the human womb, his stay therein, his birth, his renunciation, his attainment of Buddhahood, his revolution of the Dharma-wheel (_dharmacakra_), and lastly his Parinirvâna.\n\nHe is not, however, as yet to be called absolute Dharmakâya, for he has not yet completely destroyed the impure karma that has been accumulated during his numberless existences in the past; perchance by the influence of the evil karma he may suffer a little amount of misery. But he suffers it only for a short time, and this not because of his being fettered by the evil karma, but because of his own vow-power (_pranidhânavaça_) [which he made for the universal emancipation of mankind].\n\nIt is sometimes said in the Sûtra that even those Bodhisattvas who aspired [to the highest truth] through the perfection of their faith might relapse and fall down to the evil creation (_apâyagati_). But this was only said to encourage those novices who are apt to give themselves up to indulgence and so may fail to enter into the right order [i. e., _samyaktvaniyata_], though they may not really fall down [into the evil path].\n\nFurther the Bodhisattva has since his first aspiration disciplined himself in those deeds which are beneficial both to himself and others, and thereby his heart has become free from timidity, inasmuch as he would not shudder even at the thought of falling down to the stage of Çrâvakahood or Pratyekabuddhahood, any more than to the evil creation (_apâyagati_).\n\nIf he learn that he is able to attain to Buddhahood only after an assiduous observance of various rules of austerity and mortification during immeasurable asamkheya-kalpas, he will never be frightened nor will he falter. How then could he ever raise such thoughts as cherished by Çrâvakas or Pratyekabuddhas? How then could he fall down to the evil creation (_apâyagati_)? He has a firm faith in the truth that all things (_sarvadharma_) from the beginning are in their nature Nirvâna itself."
    },
    {
      id: "aspiration-understanding",
      parent: "aspiration",
      title: "Aspiration through Knowledge and Practice",
      body: "This sort of aspiration (_cittotpâda_) is more excellent than the former, because the first asamkheyakalpa of Bodhisattvas of this class is approaching to an end, because they have attained a thorough knowledge of suchness, because all their acts are performed without any stain of attachment."
    },
    {
      id: "par-charity",
      parent: "aspiration-understanding",
      detail: true,
      title: "Perfection of Charity",
      body: "As they know that the nature of the Dharma, being free from the trace of covetousness, is the perfection of pure and stainless charity (_dânapâramitâ_), they in conformity to it practise charity (_dânapâramitâ_)."
    },
    {
      id: "par-morality",
      parent: "aspiration-understanding",
      detail: true,
      title: "Perfection of Morality",
      body: "As they know that the nature of the Dharma, being free from the influence of the five sensual passions, and, having nothing to do with immorality, is the perfection of pure and stainless morality (_çîlapâramitâ_), they in conformity to it practise morality (_çîlapâramitâ_)."
    },
    {
      id: "par-patience",
      parent: "aspiration-understanding",
      detail: true,
      title: "Perfection of Patience",
      body: "As they know that the nature of the Dharma, having nothing to do with grievance and being free from malice, is the perfection of pure and stainless patience (_kshântipâramitâ_), they in conformity to it practise patience (_kshântipâramitâ_)."
    },
    {
      id: "par-energy",
      parent: "aspiration-understanding",
      detail: true,
      title: "Perfection of Energy",
      body: "As they know that the nature of the Dharma, being free from physical and mental limitations and having nothing to do with indolence, is the perfection of pure and stainless energy (_vîryapâramitâ_), they in conformity to it practise energy (_vîryapâramitâ_)."
    },
    {
      id: "par-tranquilisation",
      parent: "aspiration-understanding",
      detail: true,
      title: "Perfection of Tranquilisation",
      body: "As they know that the nature of the Dharma, having nothing to do with disturbance or confusion, is the perfection of pure and stainless tranquilisation (_dhyânapâramitâ_), they in conformity to it practise tranquilisation (_dhyânapâramitâ_)."
    },
    {
      id: "par-wisdom",
      parent: "aspiration-understanding",
      detail: true,
      title: "Perfection of Wisdom",
      body: "As they know that the nature of the Dharma, being free from the darkness of ignorance, is the perfection of pure and stainless wisdom (_prajñâpâramitâ_), they in conformity to it practise wisdom (_prajñâpâramitâ_)."
    },
    {
      id: "aspiration-insight",
      parent: "aspiration",
      title: "Aspiration through Intellectual Intuition",
      body: "What is the object of which the Bodhisattva from the stage of pure-heartedness up to the height of Bodhisattvahood has attained an intellectual intuition? The object is no less than suchness itself. We call it an object on account of the evolving-consciousness (_pravrtti-vijñâna_). But in truth there is no object in perfect intellectual intuition, neither is there a subject in it; because the Bodhisattva by means of his wisdom of non-particularisation intuitively perceives suchness (_bhûtatathatâ_) or Dharmakâya, which is beyond the range of demonstration and argumentation.\n\nThus he is able in a moment to go over all the worlds in the ten quarters and to make offerings to all Buddhas and to beseech them to revolve the Wheel of the Dharma (_dharmacakrapravartana_). His sole desire being to benefit all beings, he does not care for any melodious sounds or words [which he can enjoy in his heavenly abode]. In order to encourage weak-hearted people, he shows great energy and attains to perfect enlightenment (_anuttarasamyaksambodhi_), all at once annihilating the lapse of immeasurable asamkheyakalpas. Or in order to instigate indolent people, he sometimes attains to Buddhahood only after long discipline and mortification through the period of immeasurable asamkheyakalpas. The reason why he achieves in this wise infinite methods (_upâya_) [of salvation] is that he wishes thereby to benefit all beings.\n\nBut in fact the intrinsic nature, the faculties, the aspiration, and the intellectual attainment of all Bodhisattvas are equal [in value] and there is not any scale of gradation in them. Because they will all equally and assuredly attain to the most perfect enlightenment, only after the elapsing of three asamkheyakalpas. Yet as there are differences in various states of existence regarding their objects of seeing, hearing, etc., as well as regarding their faculties, their desires, and their character; so there are correspondingly many different forms of religious discipline [destined to] them.\n\nThree different operations of the mind are revealed in this aspiration by means of intellectual intuition: (1) Pure consciousness originating in the mind as it becomes free from particularisation; (2) moral consciousness [lit., _upâya-citta?_] originating in the mind as it spontaneously performs those deeds which are beneficent to others; (3) unconscious activity (_karmavijñânacitta_) originating in the mind as it achieves a most hidden mode of activity.\n\nAgain the Bodhisattva, having attained to the perfection of bliss and wisdom, which are his two marks of adornment, has in reaching the height of evolution (_akanishtha_) also obtained the most venerable and excellent body in the whole universe. By means of that knowledge which intuitively identifies itself [with enlightenment _a priori_], he has all at once uprooted ignorance; and thus obtaining omniscience (_sarvâkârajñâna_), he spontaneously achieves incomprehensible [or divine] deeds (_acintyakarma_), reveals himself in immeasurable worlds in the ten quarters, and works out the universal emancipation of mankind."
    },
    {
      id: "insight-questions",
      parent: "aspiration-insight",
      title: "Questions on Omniscience",
      body: ""
    },
    {
      id: "q-omniscience",
      parent: "insight-questions",
      detail: true,
      title: "How Omniscience Is Possible",
      body: "A question arises here. As space is infinite, worlds are infinite. As worlds are infinite, beings are infinite. As beings are infinite, the modes of mentation are also infinitely diversified. And as all these objects and conditions (_vishaya_) have no limits, they can hardly be known or understood [in all their multitudinousness]. If, now, ignorance being destroyed, all modes of mentation are entirely annihilated as well, how can the Bodhisattva understand all things and complete his omniscience (_sarvâkârajñâna_)?\n\nIn reply we say: All so-called illusory phenomena are in truth from the beginning what they are; and their essence is nothing but the one soul [or mind]. Though ignorant minds that cling to illusory objects cannot understand that all things are in their nature the highest reality (_paramârtha_), all Buddha-Tathâgatas being free from clinging [or particularising] are able to have an insight into the true nature of things. And by virtue of their great wisdom they illuminate all distinctions between the defiled and the pure; through their immeasurable and inexhaustible sources of expediency (_upâyakauçalya_), which is good and excellent, they benefit and gladden all beings according to the latters' various necessities and capabilities. Therefore the mind that is saturated with subjectivity is annihilated, while all things are understood and omniscience (_sarvâkârajñâna_) is attained."
    },
    {
      id: "q-seeing",
      parent: "insight-questions",
      detail: true,
      title: "Why Beings Cannot Always See Buddhas",
      body: "Another question presents itself here: If all Buddhas who are in possession of infinite expediencies (_upâya_) can spontaneously benefit all beings in the ten quarters, why is it that the latter cannot always see Buddhas in person, or witness their divine transformations, or hear their instructions in the Doctrine?\n\nThe reply is: Tathâgatas are really in possession of those expediencies, and they are only waiting to reveal themselves to all beings as soon as the latter can purify their own minds.\n\nWhen a mirror is covered with dust, it cannot reflect images. It can do so only when it is free from stain. It is even the same with all beings. If their minds are not clear of stain, the Dharmakâya cannot reveal itself in them. But if they be freed from stain, then it will reveal itself."
    },
    {
      id: "faith-practice",
      parent: "treatise",
      label: "Part IV",
      title: "The Practice of Faith",
      body: "In what does the practice of faith (_çraddhâ_) consist?\n\nThis part of the Discourse is intended for those beings who have not yet entered into the order of constant truth (_samyaktvaniyata-râçi_).\n\nWhat is meant by faith? How should one practise faith?"
    },
    {
      id: "four-faiths",
      parent: "faith-practice",
      title: "Four Aspects of Faith",
      body: "There are four aspects of faith."
    },
    {
      id: "faith-fundamental",
      parent: "four-faiths",
      detail: true,
      title: "Faith in the Fundamental",
      body: "[As to faith in general]: (1) To believe in the fundamental [truth], that is, to think joyfully of suchness (_bhûtatathatâ_)."
    },
    {
      id: "faith-buddha",
      parent: "four-faiths",
      detail: true,
      title: "Faith in the Buddha",
      body: "[As to particular faiths:] (2) To believe in the Buddha as sufficingly enveloping infinite merits, that is, to rejoice in worshipping him, in paying homage to him, in making offerings to him, in hearing the good doctrine (_saddharma_), in disciplining oneself according to the doctrine, and in aspiring after omniscience (_sarvajñâna_)."
    },
    {
      id: "faith-dharma",
      parent: "four-faiths",
      detail: true,
      title: "Faith in the Dharma",
      body: "(3) To believe in the Dharma as having great benefits, that is, to rejoice always in practising all pâramitâs."
    },
    {
      id: "faith-samgha",
      parent: "four-faiths",
      detail: true,
      title: "Faith in the Samgha",
      body: "(4) To believe in the Samgha as observing true morality, that is, to be ready to make offerings to the congregation of Bodhisattvas, and to practise truthfully all those deeds which are beneficial at once to oneself and others."
    },
    {
      id: "five-practices",
      parent: "faith-practice",
      title: "The Five Deeds",
      body: "Faith will be perfected by practising the following five deeds: (1) charity (_dâna_); (2) morality (_çîla_); (3) patience (_kshânti_); (4) energy (_vîrya_); (5) cessation [or tranquilisation, _çamatha_] and intellectual insight (_vidarçana_ or _vipaçyana_)."
    },
    {
      id: "generosity",
      parent: "five-practices",
      title: "Charity",
      body: "How should people practise charity (_dâna_)?\n\n(1) If persons come and ask them for something, they should, as far as their means allow, supply it ungrudgingly and make them rejoice in it. (2) If they see people threatened with danger, they should try every means of rescuing them and impart to them a feeling of fearlessness (_vaiçâradya_). (3) If they have people who come to them desiring instruction in the Doctrine, they should, so far as they are acquainted with it, and, according to their own discretion, deliver speeches on religious discipline.\n\nAnd when they are performing those three acts of charity, let them not cherish any desire for fame or advantages, nor covet any worldly rewards. Only thinking of those benefits and blessings that are at once for themselves and others, let them aspire to the most excellent, most perfect knowledge (_anuttarasamyaksambodhi_)."
    },
    {
      id: "morality",
      parent: "five-practices",
      title: "Morality",
      body: "How should they practise morality (_çîla_)?\n\nThose Bodhisattvas who have families [i. e., lay members of Buddhism] should abstain from killing, stealing, adultery, lying, duplicity, slander, frivolous talk, covetousness, malice, currying favor, and false doctrines.\n\nIn the case of Çramanas, they should, in order to vanquish all prejudices (_kleça_ or _âçrava_), retire from the boisterousness of worldly life, and, abiding in solitude (_aranya_), should practise those deeds which lead to moderation and contentment as well as those of the Dhûtaguna. Even at the violation of minor rules (_çîla_) they should deeply feel fear, shame, and remorse. Strictly observing all those precepts given by the Tathâgata, they should not call forth the blame or disgust of the outsider, but they should endeavor to induce all beings to abandon the evil and to practise the good."
    },
    {
      id: "patience",
      parent: "five-practices",
      title: "Patience",
      body: "How should they practise patience (_kshânti_)?\n\nIf they meet with the ills of life they should not shun them. If they suffer sufferings, they should not feel afflicted. But they should always rejoice in contemplating the deepest significance of the Dharma."
    },
    {
      id: "zeal",
      parent: "five-practices",
      title: "Energy",
      body: "How should they practise energy (_vîrya_)?\n\nPractising all good deeds, they should never indulge in indolence (_kausîdya_). They should think of all their great mental and physical sufferings, which they are now vainly suffering on account of their having coveted worldly objects during their existences in innumerable former ages (_kalpa_), and which do not give the least nourishment to their spiritual life. They should, therefore, in order to be emancipated from those sufferings in the future, be indefatigably energetic, and never raise the thought of indolence, but endeavor, out of deep compassion (_mahâkaruna_), to benefit all beings.\n\nThough disciplining themselves in faith, all novice Bodhisattvas, on account of the hindrances of their evil karma (_karmâvarana_) produced by the violation of many important precepts in their previous existences, may sometimes be annoyed by evil Mâras, sometimes entangled in worldly engagements, sometimes threatened by various diseases. As these things will severally disturb their religious course and make them neglect practising good deeds, they should dauntlessly, energetically, unintermittently, all six watches, day and night, pay homage to all Buddhas, make offerings (_pûjâ_) to them, praise them, repent and confess (_kshamâ_) to them, aspire to the most excellent knowledge (_samyaksambodhi_), make great vows (_mahâpranidhâna_); and thereby annihilate the hindrances of evils and increase the root of merit (_kuçalamûla_)."
    },
    {
      id: "cessation",
      parent: "five-practices",
      title: "Cessation",
      body: "How should they practise cessation [or tranquilisation, _çamatha_] and intellectual insight (_vidarçana_ or _vipaçyana_)?\n\nTo bring all mental states that produce frivolous sophistries to a stand is called cessation. To understand adequately the law of causality and transformation is called intellectual insight. Each of them should be practised separately by the beginner. But when by degrees he obtains facility and finally attains to perfection, the two will naturally become harmonised.\n\nThose who practise cessation should dwell in solitude (_âranyaka_) and, sitting cross-legged, rectify the attitude and pacify the mind. Do not fix the thoughts on the breath (_ânâpânasmrti_); do not fix the thoughts on the forms (_samjña_) and colors; do not fix the thoughts on space (_âkâça_); do not fix the thoughts on earth, water, fire, and ether; do not fix the thoughts on what you see, hear, learn, or memorise (_vijñânakrtsnâyatana_). All particularisations, imaginations and recollections should be excluded from consciousness, even the idea of exclusion being excluded; because [the suchness of] all things is uncreate, eternal, and devoid of all attributes (_alakshana_).\n\n[Now in the constant flux of thoughts,] that which precedes [i. e., a sensation] has been awakened by an external object; so the next [step to be taken by the practiser] is to abandon the idea of an external world. Then that which succeeds [in that constant flux of thoughts] is elaborated in his own mind; so he should in turn abandon reflexion [or thought]. In short, as his attention is distracted by the external world [outer _vishaya_], he is warned to turn it to inner consciousness [inner _citta_]; while as his retrospection in turn calls forth a succession of thoughts [or ideal associations], he is again warned not to attach himself to the latter; because, independent of suchness, they [thoughts] have no existence of their own.\n\nAt all times, while moving, standing, sitting, or lying, the practiser should constantly discipline himself as above stated. Gradually entering the samâdhi of suchness, he will finally vanquish all prejudices (_kleça_ or _âçrava_), be strengthened in faith (_çraddhâ_), and immediately attain to the state of never-returning (_avaivartikatva_). But those who are sceptical, sacrilegious, destitute of faith, encumbered with the hindrances (_âvarana_) of karma, arrogant, or indolent, are not entitled to enter therein.\n\nAnd again when the practiser by virtue of his samâdhi attains an immediate insight into the nature of the universe (_dharmadhâtu_), he will recognise that the Dharmakâya of all Tathâgatas and the body of all beings are one and the same (_samatâ_), are consubstantial (_ekalakshana_). On that account it is also called the samâdhi of oneness (_ekalakshanasamâdhi_). By disciplining oneself in this samâdhi, one can obtain infinite samâdhis, because suchness is the source of all samâdhis."
    },
    {
      id: "maras",
      parent: "cessation",
      title: "Temptations of the Māras",
      body: "Some people scantily supplied with the root of merit (_kuçalamûla_) may yield to the temptation of Mâras, tîrthakas, or evil spirits. [For instance] those evil ones sometimes assuming horrible forms may frighten the practiser; sometimes manifesting themselves in beautiful figures, they may fascinate him; sometimes appearing in form of a deva, or of a Bodhisattva, or even of a Buddha with all his excellent and magnified features, they may speak about dhârani or the pâramitâ, or may give instructions about various means of emancipation (_mukti_), declaring that there is no hatred, no friendship, no causation, no retribution, or declaring that all things in the world are absolute nothingness (_atyantaçûnyatâ_), that they are in their essence Nirvâna itself. Or they may reveal to the practiser his own past and future states of existence, they may teach him to read the thoughts of others, may grant him incomparable power of eloquence, may induce him to crave covetously for worldly fame and advantages.\n\nFurther, through the influence of those evil ones the practiser may sometimes be inordinately susceptible to dissatisfaction or delight; he may sometimes be too misanthropic or too philanthropic; he may sometimes be inclined to enjoy drowsiness; he may sometimes not sleep for a long time; he may sometimes be affected by diseases; he may sometimes remain discouraged and indolent; he may sometimes rise all on a sudden with full energy, but only to sink down again into languor; he may sometimes, being over-sceptical, not believe in anything; he may sometimes, abandoning the excellent religious observance, enjoy himself in frivolous occupations, indulge in worldly affairs, gratify his desires and inclinations; he may sometimes attain to the samâdhi of heretics [i. e., tîrthaka] and, remaining in a state of trance a day or two, or even seven, and being supplied imaginarily with some palatable food and drink, and feeling very comfortable mentally and physically, he may have no sensation of hunger or thirst; he may sometimes be induced to enjoy female fascinations; he may sometimes be very irregular in taking meals, either too much or too little; he may sometimes look either very handsome or very ugly in appearance.\n\nIf the practiser get enraptured by those visions and prejudices (_kleça_), he will lose his root of merit (_kuçalamûla_) accumulated in his previous existences. Therefore he should exercise a deep and thorough contemplation, thinking that all those [heretical states of samâdhi] are the temptations of Mâras or evil spirits that take advantage of his deficiency in merits and his intensity of karma-hindrances (_karmâvarana_).\n\nAfter this thought he should make another thought, viz., that all these are nothing but mental hallucinations. When he makes these thoughts, the visions and imaginations will instantly disappear, and, becoming free from all attributes [of limitation], he will enter into the true samâdhi. He has then not only liberated himself from all modes of subjectivity, he has also effaced the idea of suchness. Even when he rises up from a deep meditation, no visionary images, no prejudices will take possession of in his mind, since he has destroyed the root of illusion through the power of the samâdhi. On the contrary, all the excellent and virtuous deeds which are in conformity with suchness will be constantly performed by him, while all hindrances without exception will be removed by him, who now exhibiting great spiritual energy will never become exhausted.\n\nThose who do not practise this kind of samâdhi will not be able to enter into the essence of the Tathâgata, for all other samâdhis practised in common with the tîrthakas have invariably some attributes [of imperfection] and do not enable one to come into the presence of Buddhas and Bodhisattvas. Therefore let Bodhisattvas [who aspire to the highest knowledge] assiduously apply themselves to the discipline and attain to the perfection of this samâdhi."
    },
    {
      id: "ten-benefits",
      parent: "cessation",
      title: "Ten Benefits of This Samādhi",
      body: "Those who practise this samâdhi will procure in their present life ten beneficial results:\n\n1. They will always be remembered and guarded by all Buddhas and Bodhisattvas in all quarters.\n\n2. They will not be molested by Mâras or evil spirits.\n\n3. They will not be led astray by false doctrines.\n\n4. They will be free from disparaging the deepest Doctrine (_gambhîradharma_). Their serious misdemeanors as well as their karma-hindrances will be attenuated.\n\n5. They will destroy all doubts, sinful recollections, and contemplations.\n\n6. They will be strengthened in their belief in the spiritual state of Tathâgata.\n\n7. They will be liberated from gloomy remorse; they will be courageous and unflinching in the face of birth and death.\n\n8. Being free from arrogance and presumptuousness, they will be meek and patient and will be revered by all the world.\n\n9. If not practising deep meditation, those prejudices (_âçrava_) which are now getting weaker, will not assert themselves in them.\n\n10. While practising meditation, they will not be disturbed by any external objects, such as voices, sounds, etc."
    },
    {
      id: "observation",
      parent: "five-practices",
      title: "Intellectual Insight",
      body: "But mind: when the practiser is trained only in cessation (_çamatha_), his mind will sink down into stupidity, and acquiring a habit of indolence, cannot rejoice in doing good acts, as he will estrange himself from deep compassion (_mahâkaruna_). Accordingly he should discipline himself in intellectual insight (_vidarçana_) as well.\n\nIn what does this discipline consist?"
    },
    {
      id: "contemplations",
      parent: "observation",
      detail: true,
      title: "The Contemplations",
      body: "The practiser should contemplate that all things in the world are subject to a constant transformation, that since they are transient they are misery, that since they are misery they are not things-in-themselves [i. e., âtman].\n\nHe should contemplate that all things in the past are like a dream, those in the present are like the lightning, those in the future are like clouds that spontaneously come into existence.\n\nHe should contemplate that all that has a body is impure, being a lodging place of obnoxious vermin and the intermixture of prejudices (_âçrava_).\n\nContemplate that ignorant minds, on account of their groundless imagination, take the unreal as they see it, for reality.\n\nContemplate that all objects which come into existence by a combination of various causes (_pratyaya_) are like a chimera, having [only a transitory existence and] no [genuine] realness at all.\n\nContemplate that the highest truth (_paramârthasatya_) is not a production of mind [or subjectivity], cannot be [fully] illustrated by analogy, cannot be [exhaustively] treated by reasoning.\n\nContemplate that on account of the perfuming power of ignorance (_avidya_) all beings from eternity suffer great mental and physical sufferings in immeasurable ways; that those immeasurable and innumerable sufferings are suffered in the present and will be suffered in the future; that while it is extremely difficult to disentangle, to emancipate themselves from those sufferings, all beings always abiding in the midst of them are not conscious of the fact, and this makes them the more pitiable."
    },
    {
      id: "great-vows",
      parent: "observation",
      detail: true,
      title: "The Great Vows",
      body: "After these contemplations the practiser should awake positive knowledge [or unerring understanding], feel the highest and deepest compassion (_karuna_) for all suffering beings, rouse dauntless energy, and make great vows (_mahâpranidhâna_) as follows:\n\n\"May my mind be freed from all contradictions; may I abandon particularisation; may I personally attend on all Buddhas and Bodhisattvas, whom I shall pay homage to, make offerings to, revere and praise, and to whose instructions in the good Doctrine (_saddharma_) I shall listen; may I truthfully discipline myself according to their teachings, and to the end of the future never be negligent in self-discipline; may I with innumerable expediencies (_upâya_) [of salvation] deliver all beings who are drowned in the sea of misery, and bring them to the highest bliss of Nirvâna.\"\n\nAfter these vows the practiser should at all times, so far as his energy permits, practise those deeds which are beneficial both to himself and others. While moving, standing, sitting, or lying, he should assiduously meditate what should be done and what should be avoided. This is called the practising of intellectual insight (_vidarçana_ or _vipaçyana_)."
    },
    {
      id: "both-together",
      parent: "five-practices",
      title: "Practising Both Side by Side",
      body: "And again when the practiser disciplines himself only in intellectual insight his mind may lack tranquilisation, and becoming too susceptible to scepticism, may not be in accord with the highest truth, may not attain to the wisdom of non-particularisation. Therefore cessation and intellectual insight should be practised side by side. He should consider that nothing is self-existent (_svabhâva_), and things [in their essence] are uncreate, eternally tranquil, and Nirvâna itself. But at the same time let him not forget to reflect that karma and its retribution, both good and evil, being produced by a co-operation of principle and conditions, will neither be lost nor destroyed. He should thus ponder on the law of causation, both in its good and evil karma and retribution, but at the same time let him not forget to perceive that all things, though in their essence uncreate, have no self-existence, etc., they are Nirvâna.\n\nBy practising cessation, common people (_prthagjana_) will be cured of finding pleasures in worldliness, while Çrâvakas and Pratyekabuddhas will be cured of feeling intimidation at the thought of birth and death.\n\nBy practising intellectual insight common people will be cured of not cultivating their root of merit (_kuçalamûla_), while Çrâvakas and Pratyekabuddhas will be cured of narrow-mindedness whereby they cannot raise deep compassion [for mankind].\n\nTherefore, cessation and intellectual insight are supplementary to, not independent of, each other. If one of the two is wanting, the practiser will surely be unable to attain to the most excellent knowledge (_bodhiparinishpatti_)."
    },
    {
      id: "pure-land",
      parent: "faith-practice",
      title: "Rebirth in the Buddha-Country",
      body: "And again when those novice Bodhisattvas who are living in this present life [_sahâlokadhâtu_, i. e., the enduring world of actual existence], may sometimes suffer misfortunes that are caused by climate, weather, unforeseen famine, or what not; and when they witness those people who are immoral, fearful, infatuated with the three venomous passions (_akuçalamûla_), cling to false and self-contradictory doctrines, desert the good law and acquire evil habits; they [that is, novice Bodhisattvas], living in the midst of them, may feel so discouraged that they may come to doubt whether they can see Buddhas and Bodhisattvas, whether they can actualise their pure and spotless faith (_çraddhâ_).\n\nTherefore, it is advisable for those novices to cherish this thought: All Buddhas and Bodhisattvas in the ten quarters having great, unimpeded supernatural powers (_abhijñâ_), are able to emancipate all suffering beings by means of various expediencies that are good and excellent (_upâyakauçalya_).\n\nAfter this reflexion, they should make great vows (_mahâpranidhâna_), and with full concentration of spiritual powers think of Buddhas and Bodhisattvas. When they have such a firm conviction, free from all doubts, they will assuredly be able to be born in the Buddha-country beyond (_buddha-kshetra_), when they pass away from this present life, and seeing there Buddhas and Bodhisattvas, to complete their faith and to eternally escape from all evil creations (_apâya_).\n\nTherefore, it is said in the Sûtra that if devoted men and women would be filled with concentration of thought, think of Amitâbha Buddha in the world of highest happiness (_sukhâvatî_) in the Western region, and direct (_parinâma_) all the root of their good work toward being born there, they would assuredly be born there.\n\nThus always seeing Buddhas there, their faith will be strengthened, and they will never relapse therefrom. Receiving instruction in the doctrine, and recognising the Dharmakâya of the Buddha, they will by gradual discipline be able to enter upon the state of truth [i. e., Buddhahood] (_samyaktva-râçi_)."
    },
    {
      id: "encouragement",
      parent: "treatise",
      label: "Part V",
      title: "Benefits",
      body: "In what does this part [treating] of the benefits consist?\n\nSuch as above presented is the spiritual significance of the Mahâyâna, and I have finished elucidating it.\n\nThose who, desiring to produce pure and spotless faith in, and knowledge of, the deepest spiritual condition and the greatest Dharma of the Tathâgata, so that they have no hindrances in entering upon the Mahâyâna path (_mârga_), will diligently pursue this brief discourse, contemplate it, discipline themselves in it, and thus they can surely and unhesitatingly attain to the knowledge of all forms and manifestations (_sarvâkârajñâna_).\n\nAnd if they do not awake a feeling of fear in hearing this Doctrine, they will surely be qualified to inherit the Buddha-seeds and immediately receive the prophecy (_vyâkarana_) from the Buddha. Even if there be a person who could convert all beings in three thousand great chiliocosms (_trisâhasramahâsâhasra_), and could induce them to observe the ten precepts of morality (_daçakuçalamârga_), his merits will not be superior to those of the person who will truthfully comprehend this Doctrine even for a second; because the merits of the latter immeasurably and infinitely surpass those of the former.\n\nIf one practise this doctrine as it is instructed for one whole day and night, the merits thereby produced will be so immeasurable, infinite, inconceivable that all Buddhas in the ten quarters could not exhaust them, even if each of them continued to praise them for innumerable asamkheyakalpas. As the merits of suchness have no limits, so the merits of the discipline are also without limit.\n\nThose who slander this doctrine, on the other hand, commit immeasurable faults and suffer great sufferings for asamkheyakalpas. Accordingly all beings should cherish a firm faith in the Doctrine and never slander it, for this will lead to the destruction of oneself as well as others, nay, even to the destruction of the seeds of the Triple Treasure (_triratna_).\n\nBy practising this Doctrine all Buddhas have attained the most excellent knowledge (_anuttarajñânâ_). By practising this Doctrine all Bodhisattvas have obtained an insight into the Dharmakâya of the Tathâgata.\n\nBy practising this Doctrine Bodhisattvas in the past consummated, Bodhisattvas in the future will consummate, pure and spotless faith (_çraddhâ_) in the Mahâyâna. Therefore those who desire to practise those excellent virtues that are beneficial at once to themselves and others should diligently study this Discourse."
    },
    {
      id: "closing-verses",
      parent: "encouragement",
      title: "Closing Verses",
      body: "I have now finished elucidating\nThe deepest and greatest significance [of the Dharma].\nMay its merit be distributed among all creatures,\nAnd make them understand the Doctrine of Suchness."
    }
  ]
};
