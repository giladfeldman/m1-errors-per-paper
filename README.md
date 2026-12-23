# How many papers contain an error?

**The question:** If each reported number has a small chance of being wrong, how many papers contain at least one error?

## What you see
Three sliders, three cards and one chart. The cards give the share of papers with at least one error, the expected number of errors per paper, and how many papers in a volume are error-free. The line shows how the share of papers with an error climbs as a paper reports more results. The "aha": a small per-number error rate becomes a large per-paper error rate, because all k numbers must be right for a paper to be clean.

To run it, open `index.html` in a browser. It is one file with no build step and no network access. `node tests/number-check.js` checks the page against the table below.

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
| e = 1.5, k = 70, papers = 100 | Expected errors per paper | 1.05 |
| Careful field preset (e = 0.5, k = 30, papers = 100) | Papers with at least one error | 14.0% |
| Sloppy preset (e = 5, k = 30, papers = 100) | Papers with at least one error | 78.5% |
| e = 2, k = 100, papers = 500 | Papers with at least one error / error-free | 86.7% / about 66 of 500 |

(Independent check) Python without the page code: 1 - 0.98^30 = 0.4545 (45.5%), 0.02 × 30 = 0.6, 100 × 0.98^30 = 54.5 (about 55), 1 - 0.995^30 = 0.1396 (14.0%), 1 - 0.95^30 = 0.7854 (78.5%), 1 - 0.98^100 = 0.8674 (86.7%). All match the page.

## Extend it (pick one; each is one prompt for the AI)
1. Easy: "Add a slider 'share of errors that change a conclusion' (0-50%, start 12.5%, an illustrative value) and a fourth card 'Papers with at least one decision error' using 1 - (1 - e × share)^k. Update the takeaway to mention it." Why: Nuijten et al. separate all inconsistencies from gross ones that could change a conclusion. The 12.5% is not their per-error share: about one in eight *papers* had a gross inconsistency, while 1.4% of all p-values were grossly inconsistent and 9.7% inconsistent, so about 14% of the errors were gross.
2. Medium: "Add a second line to the chart for a paper where a co-author double-checks every number, so each error is caught with probability c (new slider 0-100%, start 50%). Use an effective error rate e × (1 - c)." Why: shows how much checking is worth.
3. Harder: "Replace the identical error rate with two kinds of results: a share of 'hard' results (new slider) with error rate 3 × e and the rest with e. Compute the share of papers with at least one error for a paper with k results, and add a simulation of 2,000 papers with makeRng(5) to show the spread of errors per paper." Why: real error rates are not equal across results.

## Limits of this simulation
- One error rate for every result; real errors also differ between results, authors and fields, and they cluster in some papers.
- The default error rate is illustrative; the page does not claim statcheck's per-result rate and the "about half" finding is a different quantity (papers with an inconsistent p-value).
- "Error" here is any wrong result; it does not say whether an error changes a conclusion.

## The extended version

An extended page (six sliders, five cards, two charts and a paper-by-paper picture, with clustered errors and
checking by a co-author) was built on top of this one, but its source was never committed here. The page in this
repository is the original three-slider version. The description and number checks of the extended page are in the
history of this file; they apply only to that page.

<!-- license-citation:start -->
## License and citation

Copyright (C) 2026 Gilad Feldman.

This software is licensed under the [GNU Affero General Public License v3.0](LICENSE) (AGPL-3.0-only). You may use, study, modify and share it, including for commercial purposes, provided that the complete source code of any modified version is published under the same licence - including when the modified version is offered as a hosted online service.

**Commercial licences** without these conditions are available from the author: Gilad Feldman (https://orcid.org/0000-0003-2812-6599).

**How to cite.** If you use this software in research, please cite it. GitHub's *Cite this repository* button (from [CITATION.cff](CITATION.cff)) gives APA and BibTeX. In APA style:

> Feldman, G. (2026). *m1-errors-per-paper* [Computer software]. https://github.com/giladfeldman/m1-errors-per-paper

<!-- license-citation:end -->
