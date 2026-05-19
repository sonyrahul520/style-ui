Fit Confidence Score is a [Next.js](https://nextjs.org) bootstrapped  project.


A lightweight, one-time body profile tool embedded in the product page that shows shoppers a personalised fit score (e.g. "93% likely to fit you") based on their measurements matched against verified buyer data.

Why it's worth ROI:

Returns cost UK clothing retailers an estimated £5–7 per item in logistics, restocking, and fraud — reducing them by even 10–15% moves the needle fast
Conversion rate uplift from fit confidence tools typically runs 8–18% (higher in plus-size, where sizing inconsistency is a known blocker)
The data collected becomes a first-party asset — informing buying, sizing runs, and supplier feedback
Works equally well for Yours (plus-size women), Bad Rhino (plus-size men), and M&Co (mainstream mid-market) since all three suffer from cross-brand size variance

Sample UI for clarity:
![alt text](image.png)
## Getting Started

For the shopper: A one-time measurement profile (chest, waist, hip, height, plus a fit preference like "relaxed" or "fitted") is saved to their account. On every product page, they see a personalised fit score, a breakdown by body zone, dots on each size button indicating fit quality, and matched buyer reviews from people with similar measurements.
For the retailer: Every size selection, purchase, and return feeds back into the model. A 20 who keeps the dress confirms the score. A 20 who returns it because it was too tight shifts it. Over time the data gets sharper without any manual curation.
----------------------------------------------------------------------------------------------------------------------------------------------------------------


Comapre Size section

The table should go beyond just chest and hip. For each size, show: chest, waist, hip, length (garment length, not body), and — crucially — the "fit tendency" column (does this size run small, true, or large on this specific garment). That last one is the differentiator because a size 20 in a woven linen dress is not the same as a size 20 in a jersey wrap.

Contextual layers to add
On top of the raw numbers, the tab should have three things that raw size charts never do:

Your measurements overlaid — a subtle highlight row or annotation showing where the user's actual measurements sit relative to each size column, not just which size is "recommended". Someone might be a 20 on chest but a 22 on hip — they need to see that split.
Buyer-verified tendencies — next to the brand's spec, show a small indicator pulled from return/review data: "runs narrow across shoulders", "shorter than listed length". This is the gap between what a size chart says and what people actually experience.
Ease allowance — the garment's built-in ease (how much extra room beyond the body measurement). A relaxed linen shirt might have 4" of ease on the chest. A fitted bodycon has 1". Showing this helps shoppers understand why a size that seems too big on paper will actually feel right.

What to show if they're between sizes
This is the most common scenario and most size charts just abandon the shopper here. The compare tab should have a "between sizes" callout — something like: "Your hip sits between 20 and 22. Based on 34 buyers in the same position, 71% went with a 22 and kept it." That's the decision made.

![alt text](image-1.png)
First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

