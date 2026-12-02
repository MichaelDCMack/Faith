# A fresh transcription of the scan

Page images of the Princeton copy (archive.org item `avaghoshasdis00asva`), read
page by page and typed out by hand (by Claude), to replace the 2008 OCR.

- `img/nNNN.jpg` — page images from archive.org (gitignored). Printed page P is `n{P+23}`.
- `read/` — cropped greyscale copies used for reading (gitignored).
- `pages/PPP.txt` — one file per printed page.

## Format of pages/PPP.txt

```
@page 47
@cont                      <- only if the page starts mid-paragraph (no indent)
body text, one paragraph per line, line-end hyphens removed when they only
break a word ("prin-ciple" -> "principle"); a word broken at the foot of
the page ends the last line with "-" and is joined to the next page.

next paragraph ...[^1]
## HEADING TEXT            <- headings, as printed
--- notes
[^1] footnote text, one note per line
[^cont] continuation of a note begun on the previous page
```

- Italics are written `_like this_`.
- Printed accents are kept as printed: â î û ç ñ, Greek as Greek. The italic type has no
  capital Ç, so italic words print it as C (_Camatha_, _Crîmâlâ_); these are copied as C.
- `[?word]` marks a reading I am unsure of; `{sic}` is never added — misprints are
  copied as printed.
- Footnote markers in the body are `[^n]` with the printed number.
- A word broken at a real hyphen at the foot of a page ends with `--` ("non--" + "enlightenment"
  = "non-enlightenment").
- `@verse` starts lines of verse, one printed line per line (p. 149).
