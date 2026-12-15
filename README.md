# One Formula, Same Face: A Reusable AI Image Recipe

[![make.fun · u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/Wanxt27/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
[![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/Wanxt27/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)

Entry for the make.fun competition:
https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631

One reusable AI image formula (993 characters) that locks Mira Vale's face,
a 35mm grain style with a three-hex palette, and a soft 3200K key light
across three scenes, with fill-in slots and a quality checklist.

## Run

```sh
OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`main.ts` validates the 1-1000 character UTF-8 gate, that the identical
face anchor appears verbatim in all three scenes, and that the template
slots and checklist are present, then writes `entry.txt` inside
`OUTPUT_DIR` (default `/output`).
