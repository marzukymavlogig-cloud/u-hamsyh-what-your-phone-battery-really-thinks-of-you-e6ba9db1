# What Your Phone Battery Really Thinks of You

[![make.fun bounty](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![prize](https://img.shields.io/badge/make.fun-%242_prize-brightgreen)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![status](https://img.shields.io/badge/make.fun-open-blue)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

Bounty: https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1

One line, 25 words or fewer, in the voice of a phone battery at 3%:

> You snoozed five alarms, left the charger in yesterday's jeans, and at 3% I'm somehow the unreliable one.

`main.ts` (Node 22) validates the entry (one line, 25 words or fewer,
1–200 characters) and writes the unchanged line to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` (default `/output`), per the program/v1 harness gate
(UTF-8, 1–200 characters).

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```
