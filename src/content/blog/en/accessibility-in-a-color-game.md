---
title: "A game made of colors, and the players who can't tell them apart"
description: "I built a Sudoku where every number is a color. Then I had to answer a simple question: what happens if you can't see the difference? How accessibility shaped Hue9."
pubDate: 2026-11-18
updatedDate: 2026-12-06
tags: ["Accessibility", "Hue9", "iOS"]
---
**In short:** Hue9 is a Sudoku with nine colors instead of digits. If color is the whole game, color cannot be the only way to play it. So every color has a second cue, and I spent more time on that than on almost anything else.

## The question I could not skip

The idea was simple: take Sudoku and swap the digits for colors. The board stops looking like a spreadsheet and starts looking like a pattern.

Then the obvious question: what about someone who cannot tell two of those colors apart? Around one in twelve men has some form of color vision deficiency. In a game where the whole board is color, that is not an edge case. It is a lot of people who would open the app, see a muddy grid and close it.

I decided early that this was not something to bolt on at the end. It had to shape the design from the first sketch.

## One rule: color is never alone

The rule I gave myself is easy to say and hard to keep: **everything color shows must also be shown some other way.** A shape, a position, a sound or a word. That became this:

- **Symbol Mode.** Each of the nine colors has its own shape: circle, cross, diamond, double bar, plus, slash, square, star and triangle. The puzzle is exactly the same; only the encoding changes. It also switches on by itself if your iPhone has *Differentiate Without Color* turned on in Accessibility settings, so people who need it do not have to go looking for it.
- **Errors that are not only red.** When symbols are on, a wrong move is not marked with a red tint alone, and VoiceOver says it out loud: "Incorrect move. The cell remains empty."
- **A board VoiceOver can read.** Every cell is announced with its position, "Row 3, column 5", then its content: "Empty", "Value 4, circle symbol", or "fixed" if it came with the puzzle. It tells you if the cell is selected, in a highlighted area or has the same value as the one you picked. Pencil notes are read as well, with their symbol names.
- **Dynamic Type.** At the largest accessibility text sizes the layouts change instead of just clipping, and the end-of-game actions stay reachable.
- **Increased contrast.** When you ask iOS for more contrast, touch targets get bigger. Separately, the text and button colors of the four themes are checked by unit tests against the 4.5:1 contrast ratio for normal text.
- **Reduce Motion.** Animations give way to quiet fades.
- **Zen mode.** No timer, no score, no mistakes counter, for the days when pressure is the barrier.

## Testing it for real

I did not want to claim any of this without checking, so it is part of the project. There are unit tests for the way the board describes itself to VoiceOver, tests for the theme contrast, and 14 UI tests that run Apple's accessibility audit over the main screens: the menu, settings, onboarding, the pause screen, saved games and the victory and defeat screens. There is also a test at the largest Dynamic Type size. And I played it with VoiceOver on, which taught me more than any test.

## What I did not expect

Accessibility made the game better for everyone. Symbol Mode is a favorite for people with perfectly normal color vision, because shapes are faster to scan than shades. Naming every part of the board for VoiceOver made me simplify the interface. Calmer motion made the game feel calmer.

That is what I would tell any indie developer: you do not do accessibility *for* a small group at the cost of everyone else. You usually end up with a better product.

## If you want to try it

Hue9 is free, with a one-time unlock, on iPhone and iPad. Turn on Symbol Mode in Settings and see how the same board feels.

[See Hue9 →](/apps/hue9/)

If you play with a screen reader, with large text or with a color vision deficiency, I would love to hear what still gets in your way. The support button on the app page goes straight to me.
