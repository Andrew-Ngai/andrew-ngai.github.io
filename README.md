# andrew-ngai.github.io

Source for [andrew-ngai.github.io](https://andrew-ngai.github.io/): short, sourced theses on AI's physical layer (power, chips and labs), a scorecard for Leopold Aschenbrenner's *Situational Awareness*, and a link to [EchoTempo](https://echotempo.github.io/), the app I'm building.

Each thesis opens as a three-slide memo and links its sources.

The page is built from `src/`: edit the files there and run `python3 src/build.py`. It writes `index.html` and the app script beside it, and puts the slide visuals in their own files, which load in the background while the home page appears.

The two 3D pages under `model/` are built together with `src/model/build.sh` (it needs esbuild and a copy of three.js r187); they share one file for three.js, so a visitor who opens both downloads it once.

Each thesis also has its own link, `t/<id>/`, with a preview card for LinkedIn, iMessage and Slack. After adding a thesis or changing a headline, run `python3 src/share.py` to redraw them (it needs Chrome and Playwright).

Fonts: Big Shoulders and Newsreader via Google Fonts. Inter is bundled under the SIL Open Font License (`fonts/Inter-LICENSE.txt`).

© Andrew Ngai
