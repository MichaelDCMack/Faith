#!/bin/sh
# Rebuilds js/data.js from the OCR source. Intermediate files go in tools/text/work/.
set -e
here=$(cd "$(dirname "$0")" && pwd)
work="$here/work"
mkdir -p "$work"
python3 -I "$here/clean.py" "$here/source/avaghoshasdis00asva.txt" "$work/clean.txt"
python3 -I "$here/build.py" "$work"
python3 -I "$here/post.py" "$work"
python3 -I "$here/gen.py" "$work" "$here/../../js/data.js"
python3 -I "$here/report.py" "$here/source/avaghoshasdis00asva.txt" "$work/bodies.json" "$here/CORRECTIONS.md" "$here/../../corrections.html"
echo "Wrote js/data.js"
