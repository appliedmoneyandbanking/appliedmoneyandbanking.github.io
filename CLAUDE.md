# Guide for Claude: Applied Money and Banking (Colin Adams)

The online textbook for Colin's Money and Banking class at Georgia College & State University (GCSU). Live at
https://appliedmoneyandbanking.com (the github.io address redirects there). It was moved here on
Dec 28, 2026 from colinpadams.com/money-and-banking/ (repo `Colin-P-Adams/Colin-P-Adams.github.io`). The chapters were copied word
for word. The old copy is hidden, not deleted: its files stay in the personal site's repository, but that site skips them, so no URL opens them.
Colin doesn't want the book mentioned or linked on his personal site for now.

## Colin's rules (always follow)

0. **Keep this file up to date** in the same commit as any significant change.
1. **Writing style:** no em dashes anywhere. Concise, direct, confident. No filler, no redundancy between sections.
2. **Show before changing the look.** For any visual change, send screenshots first and publish once Colin says yes.
3. **It must look good and be easy to use on every screen** (computer, tablet, phone, phone held sideways), with nothing cut off or lost.
4. **Balance and symmetry matter to him.** Keep few font styles and sizes.
5. **Accessibility may never change how the page looks.** Every figure needs descriptive alt text.

## Design (approved Dec 28, 2026)

- Colors: Campus Green #245C4F, dark green #1D3C34, gold #B0AA7E, ink #05161d, navy #003765 (footer only). No GCSU logo.
  Fonts: Libre Franklin (headings, menus), Source Serif 4 (text).
- **Browser tab:** always "Applied M&B | " then a short name: Home, Contents, Author, Prologue, Ch1 to Ch15, Key Terms, Practice. Chapters are
  automatic; other pages set `tab:` in their front matter. Link previews keep the full title.
- **Favicon:** an open book holding up a bank whose middle pillar is a gold $, on a transparent background. `images/favicon.svg` switches to slightly lighter
  colors in dark mode; `favicon.ico` (one middle green) is the fallback, and `images/apple-touch-icon.png` has a white background.
- **Homepage:** the favicon art large above a centered title (`images/cover-icon.svg`), name (links to colinpadams.com, underlined only on hover), one sentence, three links, green sweep. No footer.
- **Computer (1180px and wider):** no header. Green chapter panel on the left edge with the book title on ONE line, text at most 820px wide,
  "On this page" panel on the right edge. Subsections pop out to the left on hover. Previous/Next boxes end each page.
  The icon sits before the book title in white and gold (`images/sidebar-icon.svg`); never shrink the title to make room for it.
- **Link previews** (texts, Teams, social media) show `images/link-preview.png`, a card that looks like the cover.
- **Phone and tablet:** no header. Bottom bar: previous, Menu, next. The menu opens upward; + shows a section's subsections.
- **Phone held sideways:** slim top bar in place of the bottom bar; Previous/Next boxes show.
- **Contents:** each chapter unfolds its sections on computers; a plain list on phones. No "On this page" panel (Colin, Dec 29, 2026).

## How the site is built

GitHub Pages builds it with Jekyll from `main`. No theme.

| What | Where |
|---|---|
| Chapters and other pages | `_pages/*.md` (Contents is `contents.html`, homepage is `index.html`) |
| Order of the book, chapter numbers, menus, Contents, Previous/Next | `_data/book.yml` (the only list to edit; `soon: true` shows "Coming soon") |
| Layout | `_layouts/book.html`, `_includes/head.html`, `_includes/nav.html`, `_includes/neighbors` |
| Styles | `assets/css/book.css` |
| Menus and section highlighting | `assets/js/book.js` |
| Equations on narrow screens | `assets/js/equations.js` (redraws an equation that is wider than its column with more line breaks; the TeX in the chapters is untouched) |
| Key terms, practice problems | `_includes/key-terms/<slug>.md`, `_includes/problems/<slug>.md` |
| Figures | TikZ in `_figures/<folder>/`, built into `images/<chapter>/` |
| Phone versions of wide figures | `images/<chapter>/<name>-phone.svg` from `python3 _tools/phone_figures.py`, used through `<picture>` |

- **New chapter:** add it to `_data/book.yml`, create `_pages/<slug>.md` with `title` and `permalink: /<slug>/`, start it with
  `{% include toc %}`, and add its sections to `key-terms.md` and `practice-problems.md`. For 13 to 15, also remove `soon: true`.
- **Figures:** `cd _figures/<folder> && sh ../build.sh ../../images/<chapter>`, then `python3 _tools/phone_figures.py` if the figure has a
  phone version. Use `scale=0.01` with coordinates under about 575. Classes: `keyed` (graph with a key beside it), `wide` (full width),
  `map`. A new wide figure needs a phone version: add it to `_tools/phone_figures.py` and wrap the image in `<picture>`.
- **Search engines:** `search_engines` in `_config.yml` (on since Dec 28, 2026, when the old copy was hidden). `jekyll-sitemap` makes `/sitemap.xml` and `/robots.txt`.
- **Analytics:** Google Analytics, the same property as colinpadams.com (`google_analytics` in `_config.yml`). It loads only on the live site.
  To see only the book in reports, filter by hostname.
- **Preview:** `bundle exec jekyll build -d /tmp/amb` (set `LANG=C.UTF-8`), then screenshot at 390, 844x390, 820, 1280 and 1600 wide.
- **Domain:** appliedmoneyandbanking.com, registered at Porkbun (Dec 28, 2026), connected by the `CNAME` file (never delete it) and `url` in `_config.yml`.
  DNS at Porkbun: four A records to GitHub (185.199.108.153 to 185.199.111.153) and `www` CNAME to `appliedmoneyandbanking.github.io`.
- Liquid treats `{{` and `{%` as code; avoid them in chapter text. MathJax doesn't know `\Bar`; `equations.js` defines it.

## Textbook content rules

- **Use only terms from Colin's lecture notes.** Don't introduce new jargon. Where the notes have a mistake, fix it
  and tell Colin.
- **The book is shorter than the lecture notes.** The notes hold everything Colin might say in class. In the book,
  keep the 2 or 3 best examples in any list, not all of them.
- **Use different numbers than the lecture notes and the practice problems** in every worked example (dollar amounts, rates and years, including ones that give the same answer), so students see a new example.
  Real-world facts and rules stay as they are (e.g., Kalshi's 0.07 fee, Polymarket's $750 bond, real cases).
- **Future-proof.** Prefer generic wording ("the next presidential election", "the Chair of the Fed"). A fact that
  can change gets "as of 2027", written in the present tense ("As of 2027, 39 states allow…"). Historical events keep their real dates (e.g., "confirmed in May 2026").
- **Drop unneeded "The"** in titles and headings (e.g., "Basics", "Yield Curve", "Federal Funds Market").
- **Notation:** in Prediction Markets, the price is $$p$$ and a trader's belief is $$b$$ (not $$q$$).
- **P\*:** $$P^*$$ is the current market price, not only the equilibrium price, so surplus and shortage graphs use $$P^*$$ too.
  Labor market graphs use $$W^*$$ for the wage actually paid; the solid line labeled $$MW$$ is the minimum wage. When it
  binds, $$W^* = MW$$.
  Graphs that illustrate a worked example show its numbers on the labels (e.g., $$P^* = \$80$$).
- **Trades:** Prediction Markets lists all four trades (buy Yes, sell Yes, buy No, sell No) in Pricing Contracts.
  Colin dropped the "from here on we only talk about buying" rule (Dec 11, 2026); the chapter no longer says it.
  The original practice problems use buy-only wording (now in the LaTeX master itself, Dec 21, 2026). Five problems
  added Dec 21, 2026 deliberately use selling Yes (2, 6, 7) and selling No (4, 8), mixed in with the buying
  problems; keep their selling wording. Colin was given the full updated Prediction Markets section to paste into Overleaf (Dec 21, 2026).
- **Chapter numbers are automatic** (like LaTeX). They come from the order of entries marked `chapter: true` in
  `_data/book.yml`. To add, remove or reorder chapters, edit only that list (and the
  chapter order in `key-terms.md` and `practice-problems.md` if needed). Page `title:` is the plain name
  ("Prediction Markets"); the page heading, browser tab, sidebar, Table of Contents, All Practice Problems headings,
  section numbers (N.1) and chapter links all add the number. Helpers: `_includes/chapter-number`
  (sets `chapter_number`); the layout adds it to the heading and browser tab.
  A hidden chapter (commented out in the navigation) gets no number.
- **Chapter references:** never type "Chapter N" anywhere. Use
  `{% include chapter page="<slug>" %}` for a link, add `title=true` for "Chapter N: Title" and
  `plain=true` for no link. A slug that isn't a numbered chapter prints "Chapter ??".
- **Math inside raw HTML** (footnotes, `<li>`): kramdown doesn't touch it, so `$$...$$` becomes display math. Use `\(...\)` there.
- **Equations** that stand alone go on their own line as a display block (`$$` on its own lines, blank line before).
  Kramdown turns `$$...$$` inside a sentence into inline math. Write `1{,}000` inside math so commas don't add space.
- **Key terms live in `_includes/key-terms/<slug>.md`** (edit them there). Each chapter's
  `## Key Terms` section and the All Key Terms page (`/key-terms/`) both include that file. When a new
  chapter gets key terms, add its section to `_pages/key-terms.md`. The sidebar's last group is
  "Practice" (All Key Terms, All Practice Problems).
- **Link colors:** every link is Campus Green, visited or not.
- **Key terms** (section at the end of each chapter): alphabetical, `**Term**: definition`, Title Case, no final
  period. Bold each key term once, where the chapter first discusses it at length (not a passing first mention). The chapter's opening paragraph is a preview and does
  not count: bold the first mention after it. A bold list label counts as that
  bolding (don't bold the same term twice in a row). Don't define key terms in the text (the Key Terms list does that). Use the term and describe it informally in a
  sentence ("**Derivatives** are contracts whose value comes from something else"). Never "**Term**: formal definition."
  Open issue: a key term that is also a section heading is bold in the paragraph right after the heading (e.g.,
  Aggregate Demand). Colin wants to solve this later; leave it for now.
- **Bold only key terms.** No bold or italics for emphasis in the text. Bold labels that start a list item or a
  short example paragraph (e.g., **Primary market**:, **The Maduro raid.**) are allowed.
- **Section numbers:** the book layout sets the chapter number automatically (see above). CSS numbers every `##` section
  N.1, N.2, ... in the heading and the "On This Page" box. Subsections, Footnotes, Key Terms and Practice Problems
  are not numbered. Never type numbers into headings.
- **Footnotes:** in the text, `<sup class="fn-ref" id="fnref-N"><a href="#fn-N" aria-label="Footnote N">N</a></sup>`
  right after the punctuation. A `## Footnotes` section sits after the chapter content and before `## Key Terms`, as
  `<ol class="footnotes-list">` with `<li id="fn-N">text <a href="#fnref-N" class="fn-back" aria-label="Back to text">&#8617;&#xFE0E;</a></li>`.
  `scroll-margin-top` in `book.css` leaves room above the target.
- **Some lecture material is left out of the book on purpose.** Don't add back an example Colin removed, or new material from
  his lecture notes to a finished chapter, without asking him.
- **Section names:** the Classical and Keynesian chapters both open with a section called Model Setup, with a subsection for
  each curve. Keynesian sections: Model Setup, Recessionary Gaps, Full Employment, Criticisms, Classical vs Keynesian Economics.
- **Shared examples and terms:** the coin flip bets appear in Keynesian Economics (risk aversion, why counter-cyclical policy
  smooths the economy; added Dec 22, 2026) and Time Value of Money (risk), with different numbers. Monetary Policy refers back to
  Chapter 3 instead of repeating them. Classical Economics' Long-Run Equilibrium section has the random walk and the RGDP graph
  (`rgdp.tikz`, from `_tools/fred_graphs.py`). Systematic and idiosyncratic risk are defined only in Time Value of Money; Active vs
  Passive Investing uses them without redefining them (not bold, no key terms).
- **Classical Economics SRAS/AD/LRAS style** is approved: an h3 heading, then the bold full name and definition.

- **Prologue:** approved wording (Dec 28, 2026), with no "On this page" panel. Don't reword it without asking.

## Practice problems

- Each chapter's problems live **once** in `_includes/problems/<chapter>.md` and are included on
  the chapter page (under `## Practice Problems`, no intro line) and on the All Practice Problems page.
- Format: `<div class="problem">`, bold number, parts as a list with `{: .parts}` (shown as (a), (b)…), and one
  "Show answer" toggle per whole question (`<details class="answer-toggle">`).
- **Source:** Colin's master LaTeX doc `Money_and_Banking_Practice_Problems.tex` (Overleaf). Chapters 3-12 were
  generated with `python3 _tools/convert_problems.py <path to .tex>`, which also writes the figures' TikZ files.
  Running it again reproduces the current includes exactly; `postprocess()` in that script re-applies website-only
  edits (b instead of q, upright fee formula, buying only, "As of 2027" answers). Add any new website-only edit there too.
  Classical Economics is **not** regenerated (edited by hand). Money and Markets problems were written for the website
  (Dec 21, 2026) and are not in the LaTeX master or the PDF.
- **Never link a PDF of the practice problems from this site** (Colin, Dec 28, 2026). A PDF exists on his personal site's Teaching page
  ("Materials"); it still uses q and the older Fed chair and budget answers.

## Chapter notes

- **Chapters:** Part I Macroeconomics (1-6), Part II Financial Markets (7-11), Part III Applications (12 Prediction
  Markets, 13 Cryptocurrencies, 14 Insurance, 15 Foreign Exchange; Colin renamed it from New Topics Dec 23, 2026, since these chapters apply
  Parts I and II; 13-15 are "coming soon" placeholders for now; a 2008 financial crisis chapter may come later). Written so far: 1 Money and Markets (finished Dec 21, 2026; Colin wants exactly two
  numbered sections, Origins of Money (only subsection: Functions of Money) and Three Key Markets, and more early currencies than his notes have), 2 Classical Economics,
  3 Keynesian Economics (first draft finished Dec 21, 2026, reviewed by Colin; its figures are in
  `_figures/keynesian-economics-chapter/`, built into `images/keynesian-economics/`)), 4 Money and the Federal Reserve (slug `money-and-the-federal-reserve`; first draft Dec 22, 2026, reviewed by Colin; combines notes sections 5 and 6
  in a new order Colin chose: Value of the Financial System, How Banks Create Money, What Is Money, Federal Reserve (subsection
  Dual Mandate); keep most of the Value of the Financial System list; never mention the Phillips curve; figures in
  `_figures/money-and-the-federal-reserve-chapter/`), 5 Monetary Policy (first draft finished Dec 22, 2026, reviewed by Colin; follows the plan under Yearly updates; reuses Chapter 3's
  AD graphs, Chapter 1's loanable funds supply-increase graph and Chapter 4's `ch-rates.svg`; no figures of its own yet), 6 Federal Funds Market (first draft finished Dec 22, 2026, reviewed by Colin, who may revise it later; follows notes section 9 in order: Setup,
  Surplus and Shortage (which also covers concurrent shifts; Colin didn't want its own section), Increasing and Decreasing the Money Supply (graphs only, the words are in Chapter 5),
  Federal Funds Rate Drives All Rates; figures in `_figures/federal-funds-market-chapter/`), 7 Time Value of Money (first draft finished Dec 21, 2026, approved by Colin as is; sections Future Value, Present Value,
  Fisher Equation (subsection Inflation and Interest Rates), Risk; figures in `_figures/time-value-of-money-chapter/`), 8 Bonds (first draft Dec 22, 2026; reviewed by Colin; sections
  Characteristics, Types (one subsection per bond type), Bond Market (subsections Supply Shifters and Demand Shifters); the notes'
  Bond Market Practice is left out since it is in the practice problems; the Bond Market section shows the loanable funds and goods
  market versions side by side, with a translation table, then uses the goods version; "discount rate" for bonds is the prevailing
  interest rate, flagged in the text as different from the Fed's discount rate; figures from `_figures/bonds-chapter/make.py`, except `ch-coupon-price.tikz` (coupon bond price over time), written by hand; Consol shows a table of present values approaching the limit before the formula), 9 Yield Curve (first draft Dec 23, 2026, reviewed by Colin; from notes section 12; sections
  Interest Rate Drivers, Expectations Hypothesis, Term-Structure Premiums, Yield Curve (subsections Yield Curve and Expectations,
  Yield Curve as an Economic Indicator), Quantitative Easing; notation $$i_{n,t}$$, $$i_{1,t+1}$$ (future-proof, no years; the practice
  problems still use 2100, 2101...); Colin's track record numbers stay: last 8 recessions preceded by an inversion, 3 false positives
  (2022 to 2024 is one); 2020 (COVID) is the correlation-not-causation example; no random-dates probability (Colin says his 3% is
  inflated), but keep the point that the link could be chance that gained power once people believed it; bank runs/SVB/FDIC left out; short-term YIELDS are more volatile but long-term PRICES are (corrected Dec 28, 2026; the lecture notes, section 12, have prices backwards);
  graphs from `_figures/yield-curve-chapter/make.py`; the spread chart is interactive with recession shading), 10 Stocks (first draft Dec 23, 2026, not yet reviewed by Colin; from notes section 13;
  an untitled opening on what a stock is (residual claimants, limited liability, IPO, debt vs equity financing), then sections
  Stock Market Indexes (subsections Price-Weighted, Value-Weighted), Value of Stocks, Dividend Discount Model, Stocks and Risk;
  i* is the risk-free rate; Stocks and Risk says every earlier price assumed risk neutrality, so it is the most anyone would pay,
  and reuses the Dividend Discount Model example with a risk premium; index example uses hypothetical Companies A and B; reviewed by Colin;
  Dow footnote cites John Prestbo (CBS News, NPR Planet Money) since no Dow or Jones quote exists), 11 Active vs Passive Investing (first draft Dec 23, 2026,
  not yet reviewed by Colin; from notes section 14; an untitled part on active vs passive investing, then sections Why Active Investors Struggle (ends with arrogance and diversification paragraphs),
  Efficient Market Hypothesis; intro links chapters 5-7 of Brent Evans's freefinancebook.com, which much of it is based on; SPIVA footnote;
  figures from `_figures/active-vs-passive-investing-chapter/make.py`), and
  12 Prediction Markets; the rest say "coming soon" but already
  show their practice problems.
- **Interactive charts:** `assets/js/time-chart.js` draws a line chart with 2/5/10/25-year/All buttons and a slider
  (`<div class="time-chart" data-src="...json" data-label="..." data-divide="1000" data-prefix="$">` with a static
  `<figure>` fallback inside, then `<script src="/assets/js/time-chart.js"></script>`). Styles in `assets/css/book.css`.
  An optional second series (`data-src2`, `data-label2`, `data-suffix2`, `data-name`/`data-name2`) adds toggle buttons.
  `data-shade` (JSON list of ["YYYY-MM", "YYYY-MM"]) draws gray recession bands; `data-period="month"` labels the slider by month.
  Used for the 10-year minus 3-month spread in Yield Curve (`spread.json`, `recessions.json` in `images/yield-curve/`).
  Used for RGDP in Classical Economics: level (`rgdp.json`) and quarterly growth rate, annualized (`rgdp-growth.json`, FRED
  A191RL1Q225SBEA), both in `images/classical-economics/` from `_tools/fred_graphs.py`. RGDP is only quarterly.
- **Numbered lists** in chapter text sit flush with the paragraphs (no indent, `list-style-position: inside`) with paragraph
  spacing between items and no extra space above the list (`assets/css/book.css`, approved Dec 23, 2026). Practice problem parts and footnotes keep their own layout.
  Write them as `1. **Label.** text`, never `**1. Label.**`.
- **Small tables:** add `{: .narrow}` on the line right after a two-column table with short entries, so it is only as wide as its contents and centered.

## Yearly updates

- **Keynesian Economics, Debt section:** Colin keeps the budget table (narrow) and the full-width deficit line graph (`ch-deficits.tikz`, data from FRED series FYFSD) and updates both each year. Final numbers come out in
  early November in CBO's "Monthly Budget Review: Summary for Fiscal Year". "Other" is total spending minus the
  listed categories. Update the table, add the new year to the graph, update footnote 2 and its link, and
  "As of 2027, the last surplus was in 2001". Military is DoD only.

- **FRED graphs:** `python3 _tools/fred_graphs.py` downloads FRED data and rewrites Classical Economics' `rgdp.tikz`
  (update its footnote 1) and
  `ch-money-supply.tikz` (M1, M2) and `ch-rates.tikz` (unemployment, CPI inflation, 30-year mortgage); then rebuild the figures
  and update the "as of" month in footnote 2 and the M1/M2 totals in the text. `ch-rates.svg` (built into the same images folder) is
  for the Monetary Policy chapter, where Colin wants it (with a FRED source footnote); it is not used in Chapter 4.
  It also writes Yield Curve's `spread.json`, `recessions.json` and static fallback `ch-spread.tikz` (T10Y3MM from 1982, GS10 minus
  TB3MS before; USREC); rebuild that folder and update footnote 1's month. Update "As of 2027, no recession has followed" (2022 inversion).

- **Monetary Policy chapter plan (agreed Dec 22, 2026):** combines notes sections 7 and 8. Sections: Goal of Monetary Policy
  (same goal as counter-cyclical fiscal policy, refer to Chapter 3; AD graphs for increasing and decreasing the money supply;
  the rates graph `ch-rates.svg`); Fed's Tools (the Fed decides, the Treasury prints; what each of the five tools is, no
  directions); Increasing the Money Supply and Decreasing the Money Supply (the tools that work in that direction, each step by
  step, ending with why the remaining tool doesn't work; the summary table ends Decreasing); Monetary vs Fiscal Policy (the five criticisms from
  Chapter 3 in order). Say "full employment", never "inflationary gap" (Keynesian view). Keep the federal funds rate short;
  ceiling, floor and targeting go in Federal Funds Market.

## Still to do

- Three Keynesian problem graphs (a6c, a7d, a8d) were corrected on the website Dec 21, 2026 so CPI' sits where AD' crosses AS.
  Colin was given the LaTeX; until it is in Overleaf, rerunning `convert_problems.py` brings the error back.
- Keynesian problems 3(c), 3(d) and 4(d) (Keynesian multiplier) were added on the website Dec 21, 2026. Colin was given the LaTeX;
  until it is in Overleaf, rerunning `convert_problems.py` drops them.
- Time Value of Money problem graphs 9(a) and 10(a) were swapped on the website (Dec 21, 2026) to match the PDF; the TikZ files
  had them backwards. Check the LaTeX master; if it has them backwards too, rerunning `convert_problems.py` swaps them back.
- Write the remaining chapters (one at a time, from the lecture notes, following the rules above).
- Possibly shorten Prediction Markets further (Polymarket dispute steps, legal background, hedging math).
- Solve the heading + bold key term duplication.
- Early 2027: recheck the sports betting map (Wisconsin online betting not yet live; Nebraska pushing online betting).
- Colin may send the lecture notes `.tex` so figures can match his originals exactly.
