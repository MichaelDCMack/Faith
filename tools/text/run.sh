#!/bin/sh
# Rebuilds js/data.js from the transcription in scan/pages/. Intermediate files go in tools/text/work/.
set -e
here=$(cd "$(dirname "$0")" && pwd)
work="$here/work"
mkdir -p "$work"
python3 -I "$here/assemble.py" "$here/scan/pages" "$work/print.json"
python3 -I "$here/build.py" "$work"
python3 -I "$here/gen.py" "$work" "$here/../../js/data.js"
python3 -I "$here/report.py" "$work" "$here/CORRECTIONS.md" "$here/../../corrections.html"
echo "Wrote js/data.js"
