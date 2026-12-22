# Print page count, page sizes and the first characters of each page's text layer. Needs pypdf (env PYPDF_PATH = folder with pypdf).
# python -I tools/pdf_text.py <file.pdf> [...]
import os, sys
sys.path.insert(0, os.environ.get('PYPDF_PATH', ''))
import pypdf
for f in sys.argv[1:]:
    r = pypdf.PdfReader(f)
    print(f, 'pages', len(r.pages), 'sizes', sorted({(round(float(p.mediabox.width)), round(float(p.mediabox.height))) for p in r.pages}))
    for i, p in enumerate(r.pages):
        t = (p.extract_text() or '').replace('\n', ' ').strip()
        print('  p%d: %s' % (i + 1, t[:120] if t else '<no text>'))
