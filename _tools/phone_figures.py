"""Phone versions of the wide figures (images/<chapter>/<name>-phone.svg).

Run after rebuilding any figure listed here:  python3 _tools/phone_figures.py
The chapters use them through <picture>, so phones get the -phone file and everything else gets the original.
  SPLIT  two graphs side by side become one above the other (same drawing, nothing redrawn)
  SQUEEZE  line graphs and timelines are redrawn from the same TikZ source, narrower, so the text is larger
Needs pdflatex and pdftocairo."""
import os, re, subprocess, tempfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# name: x position (in the SVG's own units) of the empty gap between the two graphs
SPLIT = {"bonds/ch-two-versions": 231.4, "bonds/ch-government-borrowing": 221.3, "yield-curve/ch-expectations-markets": 227.1,
         "yield-curve/ch-short-long": 227.2, "yield-curve/ch-qe-signal": 226.3}
# name: (source folder, old xscale, new xscale)
SQUEEZE = {"keynesian-economics/ch-deficits": ("keynesian-economics-chapter", "0.022", "0.0135"),
           "money-and-the-federal-reserve/ch-rates": ("money-and-the-federal-reserve-chapter", "0.022", "0.0145"),
           "money-and-the-federal-reserve/ch-money-supply": ("money-and-the-federal-reserve-chapter", "0.022", "0.0145"),
           "money-and-the-federal-reserve/ch-board-terms": ("money-and-the-federal-reserve-chapter", "0.026", "0.0150"),
           "yield-curve/ch-spread": ("yield-curve-chapter", "0.022", "0.0145"),
           "classical-economics/rgdp": ("classical-economics", "0.022", "0.0145"),
           "bonds/ch-coupon-price": ("bonds-chapter", "0.016", "0.0112")}
LIQUIDITY = r"""\begin{tikzpicture}[scale=0.02]
\draw[thick,<->] (0,0) -- (0,-300);
\foreach \y/\t in {30/\$20 bill,90/Savings account,150/Stocks,210/Car,270/House} {
  \draw[thick] (-6,-\y) -- (6,-\y);
  \node[right] at (10,-\y) {\t};
}
\node[left,font=\bfseries] at (-10,-30) {Pure money};
\node[left,font=\bfseries] at (-10,-270) {Not money};
\node[left,align=right] at (-10,-150) {Less liquid $\downarrow$};
\end{tikzpicture}
"""

def tikz(src, out):
    with tempfile.TemporaryDirectory() as d:
        open(d + "/f.tex", "w").write("\\documentclass[tikz,border=6pt]{standalone}\n\\usepackage{amsmath,amssymb}\n"
            "\\usetikzlibrary{positioning,trees}\n\\begin{document}\n" + src + "\n\\end{document}\n")
        subprocess.run(["pdflatex", "-interaction=nonstopmode", "-halt-on-error", "f.tex"], cwd=d, check=True, stdout=subprocess.DEVNULL)
        subprocess.run(["pdftocairo", "-svg", d + "/f.pdf", d + "/f.svg"], check=True)
        s = open(d + "/f.svg").read()
    open(out, "w").write(re.sub(r"(\d+\.\d{2})\d+", r"\1", s))

def split(name, gap):
    s = open(f"{R}/images/{name}.svg").read()
    head, inner = re.search(r"(<svg[^>]*>)(.*)</svg>", s, re.S).groups()
    w, h = map(float, re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', head).groups())
    col = max(gap, w - gap)
    def part(x0, x1, y):   # center each half in the column
        return (f'<svg x="{(col - (x1 - x0)) / 2:.2f}" y="{y:.2f}" width="{x1 - x0:.2f}" height="{h}" '
                f'viewBox="{x0:.2f} 0 {x1 - x0:.2f} {h}"><use xlink:href="#both"/></svg>')
    H = 2 * h + 14
    out = (f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{col:.2f}" '
           f'height="{H:.2f}" viewBox="0 0 {col:.2f} {H:.2f}"><defs><g id="both">{inner}</g></defs>'
           + part(0, gap, 0) + part(gap, w, h + 14) + "</svg>")
    open(f"{R}/images/{name}-phone.svg", "w").write(out)

def betting_map():
    s = open(f"{R}/images/prediction-markets/ch-sports-betting-map.svg").read()
    s = s.replace('viewBox="0 0 975 712"', 'viewBox="0 0 975 800"').replace('font-size="26"', 'font-size="44"').replace('y="32"', 'y="40"')
    pos = iter([(90, 690), (90, 750), (560, 690), (560, 750)])
    def key(m):
        x, y = next(pos)
        return (f'<rect x="{x}" y="{y}" width="36" height="36" fill="{m[1]}" stroke="#999" stroke-width="0.5"/>'
                f'<text x="{x + 50}" y="{y + 31}" font-size="38" fill="#333">{m[2]}</text>')
    s = re.sub(r'<rect [^>]*fill="(#\w+)"[^>]*/><text [^>]*>([^<]*)</text>', key, s)
    open(f"{R}/images/prediction-markets/ch-sports-betting-map-phone.svg", "w").write(s)

if __name__ == "__main__":
    for n, g in SPLIT.items(): split(n, g)
    for n, (folder, old, new) in SQUEEZE.items():
        src = open(f"{R}/_figures/{folder}/{n.split('/')[1]}.tikz").read()
        assert f"xscale={old}" in src, n
        tikz(src.replace(f"xscale={old}", f"xscale={new}", 1), f"{R}/images/{n}-phone.svg")
    tikz(LIQUIDITY, f"{R}/images/money-and-the-federal-reserve/ch-liquidity-phone.svg")
    betting_map()
