# How the text was prepared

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

| Of the 26,109 words in the Discourse and its footnotes | |
|---|---|
| match both OCRs | 24,853 |
| match one of them | 612 |
| are close to an OCR reading, which has the accents wrong ("vydkarana" for "vyâkarana") | 518 |
| match neither | 126 |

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

- **Footnotes.** Suzuki's 153 footnotes (9,698 words) are not shown.
- **The Adoration.** The 4 short paragraphs of the Adoration (pp. 46–47), before
  the Discourse begins, are not included.
- **Headings.** Suzuki's 13 headings ("c. The Threefold Significance of the
  Mahâyâna Explained.") are used as node titles instead of appearing in the text. Nodes with no
  heading of his have titles added to divide long sections.
- **Paragraphs.** Some long paragraphs are divided between nodes, and the opening list of the
  five parts, the three divisions of the Explanation and the closing verses are set one item to
  a line.
- **Moved passages.** Two paragraphs on perfuming (p. 95, "Again the incessant perfuming…" and
  "The perfuming of the pure dharma…") are placed with "The Inter-perfuming of Four Powers"
  rather than where they are printed.
- **Misprints.** The 16 misprints below are corrected. Suzuki's Sanskrit and Chinese
  glosses, e.g. "suchness (*bhûtatathatâ*)", appear as printed (326 of them).

## Misprints corrected

| Printed | In the app | Page | Note |
|---|---|---|---|
| FOR the purpose | For the purpose | p. 48 | The first word of the chapter is set in capitals. |
| (samvaksambodhi) | (samyaksambodhi) | p. 47 | – |
| (çûnjatâ) | (çûnyatâ) | p. 60 | – |
| (acûnyatâ) | (açûnyatâ) | p. 69 | Printed elsewhere as açûnyatâ. |
| (âkâsa) | (âkâça) | p. 107 | Printed elsewhere as âkâça. |
| transscending | transcending | p. 64 | Printed "trans-/scending" across a line. |
| Boddhisattva | Bodhisattva | p. 136 | Printed "Bod-/dhisattva" across a line. |
| Prayekabuddhahood | Pratyekabuddhahood | p. 121 | – |
| desstined | destined | p. 124 | Printed "des-/stined" across a line. |
| excellant | excellent | p. 144 | – |
| osciliate | oscillate | p. 115 | – |
| transcient | transient | p. 74 | – |
| Dhamrakâya | Dharmakâya | p. 148 | – |
| (darmacakrapravartana) | (dharmacakrapravartana) | p. 123 | – |
| (vijâkarana) | (vyâkarana) | p. 147 | – |
| Bodhisattvas When | Bodhisattvas. When | p. 145 | A missing full stop. |

## Kept as printed

| Printed | Note |
|---|---|
| They have attended to the state of non-particularisation | p. 94. Perhaps "attained", as in the next clause, but "attended" reads as English and may be Suzuki's word. |
| Vaiçesika | p. 110–111. Printed "Vaiçeshika" on p. 53; both spellings are in use. |
| owing the principle of their existence to the mind | p. 77. "owing" without "to". |
