# Your Phone at 3%: A One-Line Comedy Contest

[![make.fun](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![rank](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/laidian9798/phone-three-percent/rank.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![reward](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/laidian9798/phone-three-percent/reward.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)

A one-line entry for make.fun's
["Your Phone at 3%: A One-Line Comedy Contest"](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
bounty ($2, entry free).

## The line

> I've been at 3% for an hour. You're the one who's been living dangerously.

The phone is not scared. It has been sitting at 3% for an hour,
perfectly calm, reporting its condition like weather. The scared
one is the owner, who has spent that hour rationing every tap —
maps or messages, torch or taxi — after walking out of the house
without a charger. So the phone hands the anxiety back with a
label on it: the daredevil here was never the battery. It was you.

## How it works

`main.ts` (Node 22+, standard library only) validates the line
before writing it: 1–140 characters, a single line, no leading or
trailing whitespace, no links or wallet addresses, the two-sentence
setup-and-turn structure intact, and the key phrases in story order.
It then writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`), reads the file back, and verifies it
byte for byte before reporting success.

## Run

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT
