"""Build a slim, self-hosted copy of Font Awesome Free 7.2.0 for this site.
Usage: python3 -I build.py <downloaded dir> <output dir>
Keeps every icon class from all.min.css, but ships two small font files that contain only
the glyphs listed below: the icons the site uses plus common UI, brand and academic icons.
To add an icon later: add its name here and run the script again."""
import os, re, subprocess, sys

src, out = sys.argv[1], sys.argv[2]
css = open(os.path.join(src, "all.min.css"), encoding="utf-8").read()

USED = ["circle-info", "clipboard", "clipboard-check", "envelope", "hashtag", "laptop", "location-dot",
        "magnifying-glass", "moon", "sun", "tag", "thumbtack", "linkedin"]
EXTRA = """bars xmark check copy arrow-up arrow-right arrow-left arrow-up-right-from-square chevron-right
chevron-left chevron-down plus minus star heart link house user users file-pdf file-lines file quote-left
code download search bell calendar phone rss square-rss share flag book graduation-cap award briefcase pen
images image video play circle circle-check circle-xmark arrows-rotate ellipsis list trash-can pencil eye
lightbulb clock map folder building newspaper comments comment flask chart-line microscope robot brain
shield lock key gear code-branch gitlab paper-plane angles-up angle-up caret-down arrow-down expand
circle-question circle-exclamation triangle-exclamation thumbs-up bookmark trophy medal rocket wrench
sitemap cubes puzzle-piece bolt leaf seedling money-bill coins receipt cart-shopping truck globe language
mobile tablet desktop keyboard microphone camera save upload inbox archive box crown handshake anchor info
user-graduate id-card address-card school book-open scroll file-contract certificate stethoscope heart-pulse
github google-scholar twitter x-twitter orcid researchgate mastodon bluesky instagram facebook
youtube medium stack-overflow docker python aws apple figma slack discord telegram npm html5 node-js""".split()

names, missing = [], []
for n in dict.fromkeys(USED + EXTRA):
    # an icon rule may list aliases in one selector: .fa-circle-info,.fa-info-circle{--fa:"\f05a"}
    m = re.search(r"(?:\.fa-[a-z0-9-]+,)*\.fa-" + re.escape(n) + r"(?:,\.fa-[a-z0-9-]+)*\{--fa:\"\\((?:[0-9a-f]{4})?[^0-9a-f]?)\"\}", css)
    # a few glyphs are plain characters written as an escape (\#, \+), the rest are four hex digits
    cp = ("%x" % ord(m.group(1))) if (m and len(m.group(1)) != 4) else (m.group(1) if m else None)
    (names if m else missing).append((n, cp))
unicodes = ",".join("U+%s" % cp for _, cp in names)
print("icons:", len(names), "not found:", [n for n, _ in missing])

os.makedirs(out, exist_ok=True)
for fam in ("fa-solid-900", "fa-brands-400"):
    res = subprocess.run(["uvx", "--from", "fonttools[woff]", "pyftsubset", os.path.join(src, fam + ".woff2"),
                          "--unicodes=" + unicodes, "--flavor=woff2", "--no-hinting", "--desubroutinize",
                          "--output-file=" + os.path.join(out, fam + ".subset.woff2")], capture_output=True, text=True)
    print(fam, "rc", res.returncode, res.stderr.strip()[-300:])

body = re.sub(r"@font-face\{[^}]*\}", "", css)
face = ('@font-face{font-family:"Font Awesome 7 Free";font-style:normal;font-weight:900;font-display:block;'
        'src:url(fa-solid-900.subset.woff2) format("woff2")}'
        '@font-face{font-family:"Font Awesome 7 Brands";font-style:normal;font-weight:400;font-display:block;'
        'src:url(fa-brands-400.subset.woff2) format("woff2")}')
header = ("/* Font Awesome Free 7.2.0, slim self-hosted build for this site: every icon class is kept, the two font\n"
          "   files hold only the glyphs chosen in build-fontawesome.py (%d icons). An icon outside that list renders blank:\n"
          "   add its name to that script and rebuild. - \n"
          "   Fonts licensed CC BY 4.0, Icons licensed CC BY 4.0, Code licensed MIT (fontawesome.com/free/license). */\n" % len(names))
open(os.path.join(out, "al-icons.min.css"), "w", encoding="utf-8").write(header + face + body)
for f in sorted(os.listdir(out)):
    print(f, os.path.getsize(os.path.join(out, f)), "bytes")
