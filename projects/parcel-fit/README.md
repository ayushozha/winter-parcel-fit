# Parcel Fit

Train a shared estimate of packing time across workshops. Send six numbers per workshop and keep the item log local.

Each browser trains a local summary for a two-parameter linear model. A second workshop can merge the summary without receiving raw observations. No server stores the data. The summaries offer no formal privacy guarantee. Use trusted collaborators only. ARTICLE.md explains the protocol and includes a reproducible test.

## Running locally

From this folder run `python -m http.server 8040 --bind 127.0.0.1` and visit http://127.0.0.1:8040/. Run `node --test model.test.mjs` to check the model.

## Attribution

OpenAI Codex created the concept, code, tests and copy for Ayush Ojha. The interface uses original code-drawn graphics.

[HackerNoon Decentralize AI Hackathon · Round 2](https://decentralizeai.tech/faq)
