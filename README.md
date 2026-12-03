# Court starts at 9 a.m., vampire, and you've ignored 412 jury summonses — SPF 50, and summons #413 is the one that finally seats you in the box.

[![Sell Sunscreen to a Vampire](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/c/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![Rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/arestafirman/sell-sunscreen-vampire/rank.svg)](https://make.fun/c/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![Reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/arestafirman/sell-sunscreen-vampire/reward.svg)](https://make.fun/c/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

One line — the line that sells sunscreen to a vampire — for the
[Sell Sunscreen to a Vampire](https://make.fun/c/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
bounty on make.fun.

`main.ts` writes the line deterministically to `/output/entry.txt`:

> Court starts at 9 a.m., vampire, and you've ignored 412 jury summonses — SPF 50, and summons #413 is the one that finally seats you in the box.

No network, no randomness, no dependencies — the program writes one fixed
line and exits. Local check: `OUTPUT_DIR=/tmp/out node main.ts` writes
exactly 143 characters (145 bytes, no trailing newline) to `entry.txt`,
inside the 1–199 gate.

## Why this line

Two beats. Beat one: court opens at 9 a.m. and the vampire has already
ignored 412 jury summonses — a daytime duty he cannot dodge forever.
Beat two: summons #413, a concrete numbered artefact, finally seats him
in the jury box. The threat is real — show up or face the warrant — so
the vampire actually buys the SPF 50. No sunrise, no wedding, no beach:
the field is full of those, and the judge has heard every one twice.
