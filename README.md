# How many papers contain an error?

**The question:** If each reported number has a small chance of being wrong, how many papers contain at least one error?

## What you see
Five cards, two charts and a paper-by-paper picture. The cards give the share of papers with at least one error, the expected number of errors per paper, the share with a conclusion-changing error, how many papers in a volume are error-free, and how many errors a checker would catch. The line shows how the share of papers with an error climbs as a paper reports more results. The bars show how those errors are spread across papers, and the squares are the volume itself, one square per paper. The "aha": a small per-number error rate becomes a large per-paper error rate, because all k numbers must be right for a paper to be clean — and if the errors cluster, fewer papers are affected but each carries more.

## The model
Computed exactly, nothing is simulated.
- e = chance a single result is wrong (slider %, divided by 100); k = results per paper; papers = papers in the volume.
- Papers with at least one error = 1 - (1 - e)^k
- Expected errors per paper = e × k
- Error-free papers in the volume = papers × (1 - e)^k, rounded
- Chart: the first formula for k = 1 to 100 at the chosen e.
- Assumes every result has the same error chance, independently, and every paper reports the same k.

## The evidence
- Nuijten, M. B., Hartgerink, C. H. J., van Assen, M. A. L. M., Epskamp, S., & Wicherts, J. M. (2016). The prevalence of statistical reporting errors in psychology (1985-2013). *Behavior Research Methods*, 48(4), 1205-1226. https://doi.org/10.3758/s13428-015-0664-2 — Using statcheck on over 250,000 p-values, they found that half of the psychology papers using NHST contained at least one p-value inconsistent with its test statistic and degrees of freedom (confirmed in the PubMed abstract). The 2% default on this page is illustrative, NOT their measured per-result rate.

## Number check (try these settings; the page must show this)
| Settings | Card / chart | Must show |
|---|---|---|
| e = 2, k = 30, papers = 100 (start values) | Papers with at least one error | 45.5% |
| e = 2, k = 30, papers = 100 | Expected errors per paper / error-free papers | 0.6 / about 55 of 100 |
| e = 2, k = 1 | Papers with at least one error | 2.0% |
| e = 0.5 (Careful field) | Papers with at least one error | 14.0% |
| e = 5 (Sloppy) | Papers with at least one error | 78.5% |
| e = 2, k = 100, papers = 500 | Papers with at least one error / error-free | 86.7% / about 66 of 500 |

(Independent check) Python without the page code: 1 - 0.98^30 = 0.4545 (45.5%), 0.02 × 30 = 0.6, 100 × 0.98^30 = 54.5 (about 55), 1 - 0.995^30 = 0.1396 (14.0%), 1 - 0.95^30 = 0.7854 (78.5%), 1 - 0.98^100 = 0.8674 (86.7%). All match the page.

## Extend it (pick one; each is one prompt for the AI)
1. Easy: "Add a slider 'share of errors that change a conclusion' (0-50%, start 12.5%) and a fourth card 'Papers with at least one decision error' using 1 - (1 - e × share)^k. Update the takeaway to mention it." Why: Nuijten et al. separate all inconsistencies from gross ones that could change a conclusion.
2. Medium: "Add a second line to the chart for a paper where a co-author double-checks every number, so each error is caught with probability c (new slider 0-100%, start 50%). Use an effective error rate e × (1 - c)." Why: shows how much checking is worth.
3. Harder: "Replace the identical error rate with two kinds of results: a share of 'hard' results (new slider) with error rate 3 × e and the rest with e. Compute the share of papers with at least one error for a paper with k results, and add a simulation of 2,000 papers with makeRng(5) to show the spread of errors per paper." Why: real error rates are not equal across results.

## Limits of this simulation
- One error rate for every result; real errors also differ between results, authors and fields. The clustering slider
  now allows a few papers to be much more error-prone than the rest, but the strength of that clustering is chosen by
  the reader, not measured.
- The default error rate is illustrative; the page does not claim statcheck's per-result rate and the "about half" finding is a different quantity (papers with an inconsistent p-value).
- "Error" here is any wrong result; it does not say whether an error changes a conclusion.

## My extension

The page was rebuilt so the same arithmetic can be seen from several angles at once. The original three
rows of the Number check above still match exactly; nothing in the original model changed.

What is new:

- **Two more sliders.** `Errors that change a conclusion` (0-50%, start 12.5%) splits consequential from
  cosmetic errors, giving 1 - (1 - e·s)^k. `Numbers a co-author double-checks` (0-100%, start 0%) replaces
  e with e × (1 - c), so checking can be dialled in and out.
- **A third slider for clustering** (`How much errors cluster across papers`, 0-100%, start 0%). At 0% every
  paper is equally error-prone. Above 0% each paper draws its own error propensity from a Beta distribution
  with the same mean, so a few papers collect most of the errors while the average stays e × k. The affected
  share then falls below the independence figure — and those papers carry more errors each.
- **Two more cards:** papers with a conclusion-changing error, and errors a checker would catch in the volume.
- **A second line on the main chart** (dashed: without checking, or what independence would give), so the
  comparison is visible rather than implied.
- **A bar chart of how errors are spread across papers** — binomial, or beta-binomial once errors cluster —
  so "45% of papers" can be read next to "most papers have none".
- **A paper-by-paper picture:** one square per paper, affected or clean, shuffled deterministically so it
  reads as a volume rather than a block of colour.
- **A live arithmetic panel** showing each formula with the current numbers substituted.
- **Tooltips** on every slider, card and chart point; keyboard focus works; the settings are saved in the
  address (copy-link button), so a particular setting can be shared or reloaded.
- Each preset now names where its values come from, and "Half checked" demonstrates the checking slider.

### Number check for the new parts

| Settings | Card / chart | Must show |
|---|---|---|
| Half checked (check = 50) | At least one error / conclusion-changing / caught | 26.0% / 3.7% / 30 |
| gross = 0 | Papers with a conclusion-changing error | 0.0% |
| check = 100 | At least one error / errors caught | 0.0% / 60 |
| k = 1 | Papers with a conclusion-changing error | 0.3% |
| Sloppy (e = 5) | Conclusion-changing / errors caught | 17.1% / 0 |
| e = 10, k = 100, papers = 500, check = 50 | All five cards | 99.4% / 5 / 46.6% / about 3 of 500 / 2500 |
| cluster = 20 | At least one error / conclusion-changing / per affected paper | 38.0% / 7.0% / 1.6 |
| cluster = 60 ("Clustered errors") | At least one error / conclusion-changing / per affected paper | 11.0% / 4.5% / 5.5 |
| cluster = 100 | At least one error / conclusion-changing / per affected paper | 4.7% / 2.9% / 12.8 |

(Independent check) Python without the page code: 1 - 0.99^30 = 0.2603 (26.0%), 1 - 0.99875^30 = 0.0368
(3.7%), 100 × 30 × 0.02 × 0.5 = 30, 1 - 0.9975^1 = 0.0025 (0.3% to one decimal), 1 - 0.95^30 = 0.7854 (78.5%)
with 1 - 0.99375^30 = 0.1712 (17.1%), 1 - 0.95^100 = 0.9941 (99.4%) with 1 - 0.99375^100 = 0.4656 (46.6%).

(Independent check of the clustering) At cluster = 20 the Beta parameters are a = 1 and b = 49, so
P(no error) = (b/(a+b)) · ((b+1)/(a+b+1)) · … telescopes to 49/79 = 0.6203, giving 1 - 0.6203 = 38.0% of
papers affected, 0.6 / 0.380 = 1.6 errors per affected paper, and 7.0% with a conclusion-changing error.
At cluster = 60 the product gives P(no error) = 0.8904 (11.0% affected, 5.5 errors each, 4.5%
conclusion-changing); at cluster = 100 it gives 0.9532 (4.7%, 12.8 each, 2.9%). A 200,000-paper Monte Carlo
simulation of the same model reproduces every one of these shares and the bar chart heights to within 0.1
percentage points.

