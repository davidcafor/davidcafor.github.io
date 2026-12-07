---
app: hue9
lang: en
page: home
path: apps/hue9
title: "Hue9: Color Sudoku for iPhone and iPad"
description: "Hue9 is a color Sudoku for iPhone and iPad: nine colors instead of digits, a Daily Grid, a Zen mode and a Symbol Mode for color-blind players."
tagline: Sudoku with nine colors instead of digits.
image: ../../../../assets/sites/hue9.png
imageAlt: A Hue9 board in Symbol Mode on an iPhone, nine colors each paired with its own shape.
facts:
  - t: Platforms
    d: iPhone and iPad, iOS 17.6 or later
  - t: Built with
    d: Swift 6, SwiftUI
  - t: Accessibility
    d: VoiceOver, Symbol Mode, Dynamic Type, Reduce Motion
  - t: Languages
    d: English, Spanish, German, French, Japanese, Chinese
  - t: Price
    d: Free, with a one-time unlock
  - t: Since
    d: January 2026
---

## What Hue9 is

Hue9 is a color Sudoku: each of the nine values is a color instead of a digit. Same rules, same logic, but the board reads like a pattern rather than a spreadsheet. There are four difficulties, a Daily Grid that everyone plays on the same day, and a Zen mode with no timer, no score and no mistakes counter.

Color is never the only way to play. Symbol Mode pairs every color with its own shape, VoiceOver reads each cell aloud with its row, column and notes, text grows with Dynamic Type, and Reduce Motion swaps animations for quiet fades. That makes it a Sudoku you can also play with color blindness.

## Accessibility

I put more work into this than into anything else in Hue9, and it is built into the game rather than added on top.

- **Symbol Mode:** each of the nine colors has its own shape. It also switches on by itself when iOS *Differentiate Without Color* is on.
- **VoiceOver:** every cell is read with its row, its column, its value and its notes, and a wrong move is announced.
- **Dynamic Type:** layouts adapt to the largest accessibility text sizes.
- **Increased contrast, Reduce Motion** and a Zen mode with no timer or score.
- Checked with unit tests, 14 accessibility-audit UI tests and a lot of play with VoiceOver on. I wrote about it in [A game made of colors, and the players who can't tell them apart](/blog/accessibility-in-a-color-game/).

## How I made it

I started Hue9 in January 2026 as a small evening project and kept polishing it until it felt calm to play. Boards are generated on the device and checked to have exactly one solution, so there is always a fair puzzle waiting, even offline.

Accessibility shaped the design from the first sketch: every state that color shows also has a second cue, a shape, a position, a sound or a word. I tested it with VoiceOver, large text and increased contrast on iPhone and iPad.

## What it uses

- **SwiftUI** for the whole interface, written in **Swift 6**.
- **Game Center** for leaderboards and the Daily Grid rankings.
- **Firebase** (Analytics, Remote Config and App Check) to understand which features are used and to keep the daily challenge fair.
- **RevenueCat** with StoreKit for the one-time unlock.
- **iCloud** to keep preferences and progress in sync between devices.

## Support

Something not working, or an idea for Hue9? Write to me with the button below. Tell me your device and iOS version, and which accessibility settings you use, if any.
