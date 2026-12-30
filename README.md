# Parcel Fit

Train a shared estimate of packing time across workshops. Send six numbers per workshop and keep the item log local.

[Open Parcel Fit](https://winterlabs.srv1165436.hstgr.cloud/parcel-fit/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/parcel-fit/watch.html) · [Read the project notes](projects/parcel-fit/README.md)

[![Parcel Fit film poster](projects/parcel-fit/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/parcel-fit/watch.html)

Built for [HackerNoon Decentralize AI Hackathon · Round 2](https://decentralizeai.tech/faq). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/parcel-fit/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/parcel-fit/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py parcel-fit
```

To test the hosted app and film playback, run `python test/flows.py parcel-fit --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/parcel-fit/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/d9cdc9edbf57eab4fa375677bf8e625215526627/projects/parcel-fit/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/d9cdc9edbf57eab4fa375677bf8e625215526627/motion/parcel-fit) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/parcel-fit.mp4). The film’s SHA-256 digest is `c0f9b036ffcac955928463df0ae7bfeb07eff546d2f687323ed298f775543359`.
