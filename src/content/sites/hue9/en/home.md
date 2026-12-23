---
app: hue9
lang: en
page: home
path: apps/hue9
title: "Hue9: Color Sudoku for iPhone and iPad"
description: "Hue9 is a color Sudoku for iPhone and iPad: nine colors instead of digits, a Daily Grid, a Zen mode and a Symbol Mode for color-blind players."
tagline: Sudoku with nine colors instead of digits.
image: ../../../../assets/sites/hue9-en.png
imageAlt: A Hue9 board in Symbol Mode on a tilted iPhone, nine colors each paired with its own shape.
facts:
  - t: Colors and shapes
    d: 9 colors, each with its own shape
  - t: Difficulties
    d: 4, plus a Daily Grid and Zen mode
  - t: Themes
    d: 5, including Atelier for low light
  - t: Accessibility tests
    d: 14 audits, plus large-text tests
  - t: Languages in the app
    d: "6"
  - t: Platforms
    d: iPhone and iPad, iOS 17.6 or later
  - t: Built with
    d: Swift 6, SwiftUI
  - t: Price
    d: Easy included, one-time purchase for Hue9 Pro
  - t: Since
    d: January 2026
---

## What Hue9 is

Hue9 is a color Sudoku: each of the nine values is a color instead of a digit. Same rules, same logic, but the board reads like a pattern rather than a spreadsheet. Sudoku apps tend to be crowded with numbers, timers and ads, and I wanted one that feels calm and that anyone can play, including people who cannot tell colors apart.

There are four difficulties, a Daily Grid that everyone plays on the same day, and a Zen mode with no timer, no score and no mistakes counter. You can use pencil notes, hints and undo, and every board has exactly one solution.

## How to play Sudoku with colors

The rules are the ones you know. Fill the 9×9 grid so that every row, every column and every 3×3 box contains each of the nine colors exactly once. Tap an empty cell, then tap a color. No math is involved, in this Sudoku or in any other.

If it is your first one, start with [How to play color Sudoku](/blog/how-to-play-color-sudoku/), a short guide with the two moves that solve most easy boards.

## What Hue9 Pro adds

The download includes the Easy level, Zen mode, Symbol Mode, your streak and the option to share a finished board. Hue9 Pro is a single purchase, with no subscription. It adds:

- The Medium, Hard and Expert levels.
- The Daily Grid and its rankings.
- Four more themes: Vanguard, Obsidian, Spectrum and Atelier, whose dark mode is made for playing in low light.
- The Air and Zen board styles.
- Two streak freezes a month instead of one.

There are 54 Game Center achievements. Some of them need Hue9 Pro.

## Accessibility

I put more work into this than into anything else in Hue9, and it is built into the game rather than added on top.

- **Symbol Mode:** each of the nine colors has its own shape. It also switches on by itself when iOS *Differentiate Without Color* is on.
- **VoiceOver:** every cell is read with its row, its column, its value and its notes, and a wrong move is announced.
- **Dynamic Type:** layouts adapt to the largest accessibility text sizes.
- **Increased contrast, Reduce Motion** and a Zen mode with no timer or score.
- Checked with unit tests, 14 accessibility-audit UI tests and a lot of play with VoiceOver on. I wrote about it in [Accessibility in a color game: Symbol Mode and VoiceOver in SwiftUI](/blog/accessibility-in-a-color-game/).

## How I made it

I started Hue9 in January 2026 as a small evening project and kept polishing it, over 150 commits so far, until it felt calm to play. Boards are generated on the device with a bitmask solver that fills the grid and removes cells while checking that exactly one solution remains, so there is always a fair puzzle waiting, even offline. The layouts of the clues are rotationally symmetric, which is what makes a grid look pleasant.

Accessibility shaped the design from the first sketch: every state that color shows also has a second cue, a shape, a position, a sound or a word. The five themes (Rams, Vanguard, Obsidian, Spectrum and Atelier) are tested so that text keeps a 4.5:1 contrast ratio in each of them.

## What it uses

- **SwiftUI** for the whole interface, written in **Swift 6**.
- **Game Center** for achievements, leaderboards and the Daily Grid rankings.
- **Firebase** (Analytics, Remote Config and App Check) to understand which features are used and to keep the daily challenge fair.
- **RevenueCat** with StoreKit for the one-time unlock.
- **iCloud** to keep preferences and progress in sync between devices.

## Common questions

### Can I play if I am color-blind?

Yes. Turn on Symbol Mode and each color also shows its own shape, so you can solve the whole board without telling colors apart. There is more in [Sudoku for color-blind players](/blog/sudoku-for-color-blind-players/).

### Does Hue9 have ads?

No. There are no ads in any part of the game.

### Does it work offline?

Yes. The boards for the four difficulties are generated on your device. The Daily Grid does need a connection, because everyone gets the same puzzle and the rankings are shared.

### Is there a subscription?

No. The Easy level is included with the download. Hue9 Pro is a one-time purchase that adds the Medium, Hard and Expert levels, the Daily Grid, and more themes and board styles.

### Can I play without a timer?

Yes. Zen mode removes the timer, the score and the mistakes counter.

## Support

Something not working, or an idea for Hue9? Write to me with the button below. Tell me your device and iOS version, and which accessibility settings you use, if any.
