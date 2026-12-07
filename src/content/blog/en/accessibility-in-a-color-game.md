---
title: "A game made of colors, and the players who can't tell them apart"
description: "I built a Sudoku where every number is a color. Then I had to answer a simple question: what happens if you can't see the difference? How accessibility shaped Hue9."
pubDate: 2026-11-18
updatedDate: 2026-12-06
tags: ["Accessibility", "Hue9", "iOS"]
---
**In short:** Hue9 is a Sudoku with nine colors instead of digits. If color is the whole game, color cannot be the only way to play it. So every color has a second cue, and I spent more time on that than on anything else.

## The question I could not skip

The idea for Hue9 was simple: take Sudoku and swap the digits for colors. The board stops looking like a spreadsheet and starts looking like a pattern.

Then the obvious question: what about someone who cannot tell two of those colors apart? Around one in twelve men has some form of color vision deficiency. In a game where the entire board is color, that is not an edge case. That is a lot of people who would open the app, see a muddy grid and close it.

I decided early that this was not a feature to add at the end. It had to shape the design from the first sketch.

## One rule: color is never alone

The rule I gave myself is easy to say and hard to keep: **every piece of information that color shows must also be shown some other way.** A shape, a position, a sound or a word.

That rule turned into a set of features:

- **Symbol Mode.** Every color is paired with its own shape. One tap and the board reads in symbols instead. The puzzle is exactly the same; only the encoding changes. It is the feature that makes Hue9 playable with color blindness.
- **VoiceOver that actually reads the board.** Each cell is read aloud with its row, its column and its notes, something like "row 3, column 5, coral", instead of a lost "button".
- **Dynamic Type.** Text grows with the size you chose in iOS, and the layout grows with it.
- **Reduce Motion.** If you ask your iPhone for less movement, Hue9 swaps its animations for quiet fades.
- **Zen mode.** No timer, no score and no mistakes counter, for the days when pressure is the barrier.

I tested all of it with VoiceOver, large text and increased contrast, on iPhone and on iPad. Not once at the end: all along.

## What I did not expect

Accessibility made the game better for everyone. Symbol Mode turned out to be a favorite for people with perfectly normal color vision, because shapes are faster to scan than shades. Clear VoiceOver labels forced me to name every part of the board, and that made the whole interface simpler. Calm motion made the game feel calmer.

That is the thing I would tell any indie developer: you do not do accessibility *for* a small group and lose something for everyone else. You usually end up with a better product.

## If you want to try it

Hue9 is free, with a one-time unlock, on iPhone and iPad. Turn on Symbol Mode from the settings and see how the same board feels.

[See Hue9 →](/apps/hue9/)

If you play with a screen reader, with large text or with a color vision deficiency, I would love to know what still gets in your way. The support button on the app page goes straight to me.
