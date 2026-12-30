# A six-number exchange for independent workshops

When two workshops quote packing times, each has useful data for the other. One may be reluctant to share every job in its log. Parcel Fit lets two independent browsers learn a single linear model without running a common database.

Each site computes six statistics over its pairs of item counts x and minutes y. They are the sample size n, the sums of x and y, and the sums of x², xy and y². All six are additive. The receiving site checks a packet for basic consistency and adds it to its local vector.

The slope is (n Σxy − Σx Σy) / (n Σx² − (Σx)²). The intercept is the mean time minus that slope multiplied by the mean item count. The final statistic lets the recipient compute root mean squared training error even without the second log.

## A test that can fail

Open the sample. With four batches, a twenty-item job takes an estimated 23 minutes. Add the sample workshop and watch the fitted line shift. That workshop handles twenty items in thirteen minutes. The code in model.test.mjs compares all model parameters and training error with the same calculation over all eight rows. Run node --test model.test.mjs to reproduce it.

## What the exchange reveals

For a small shop, even a simple sum can reveal individual activity. Repeated snapshots may reveal the next observation by subtraction. This is a transport reduction for trusted partners, with no mathematical privacy guarantee. There is no central relay and the partner must manually share their packet. The model assumes a common packing process. Compare local and combined estimates before using the forecast. A held-out sample from each shop would be a stronger test than training error.

OpenAI Codex produced this article, implementation and tests for Ayush Ojha.
