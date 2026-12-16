# Gummy quote comparison

A small, printable worksheet from Aidacru Buyer Tools. Compare two delivered bottle prices on the basis of complete servings. All numbers in the initial example are hypothetical.

[Open the gummy quote calculator](https://aidacru.github.io/gummy-quote-comparison/)

## Run locally

Download this repository, keep the site files together, and open `index.html` in a browser with JavaScript enabled. No server, build step, dependency installation or login is required.

## Calculation

Enter the bottle price in USD, total pieces per bottle and pieces per serving for each supplier. The comparison assumes the same ingredients, amounts per serving and delivery terms. Clear the matching-terms checkbox to review individual costs without ranking the quotes.

- Full servings = floor(pieces per bottle / pieces per serving)
- Leftover pieces = pieces per bottle modulo pieces per serving
- Delivered cost per full serving = price per bottle / full servings
- B’s break-even price = price A × full servings B / full servings A
- Savings = 1 − lower cost per serving / higher cost per serving

Leftovers are counted separately for each bottle. The calculator compares integer cents by cross-multiplication before rounding the display. If the break-even price falls between cents, the worksheet shows the highest qualifying whole-cent offer where possible.

## Quick checks

| Scenario | Expected outcome |
| --- | --- |
| A is $10 for 120 pieces at four per serving. B is $9 for 120 pieces at five per serving. | A has 30 servings at $0.333. B has 24 servings at $0.375. B breaks even at $8. |
| B has 122 pieces and costs $8 in that example. | B has two leftover pieces and both quotes have equal cost per full serving. |
| B has fewer pieces than a serving. | Resolve the error before comparing quotes. |
| The delivery terms differ. | Clear the checkbox to suppress the winner and break-even target. |

## Privacy and scope

The page runs locally in the browser. It does not store or transmit the numbers entered. The links to Aidacru use fixed referral parameters that contain no worksheet data. Printouts may include the figures you entered. Keep supplier details confidential.

Use agreed ingredient and testing specifications before making a purchasing decision. This tool does not evaluate formulations, make serving recommendations or quote real products.
