"""Baut die einzelne, eigenständige Datei Haus3D.html (three.js + Modell inline, offline lauffähig)."""
import glob, os, re

here = os.path.dirname(os.path.abspath(__file__))
tpl = open(os.path.join(here, 'template.html'), encoding='utf-8').read()
three = open(os.path.join(here, 'lib', 'three.min.js'), encoding='utf-8').read()
three = re.sub(r"^console\.warn\([^\n]*\);?\s*", '', three)  # Deprecation-Hinweis entfernen
app = '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(here, 'src', '*.js'))))
out = tpl.replace('/*THREE*/', three.replace('</script>', '<\\/script>')).replace('/*APP*/', app.replace('</script>', '<\\/script>'))
dst = os.path.join(here, '..', 'Haus3D.html')
open(dst, 'w', encoding='utf-8').write(out)
print('geschrieben:', os.path.abspath(dst), round(len(out) / 1024), 'KB')
