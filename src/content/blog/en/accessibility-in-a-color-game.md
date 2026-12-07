---
title: "Accessibility in a color game: Symbol Mode and VoiceOver in SwiftUI"
description: "How Hue9 stays playable when color is the whole game: a three-state setting, VoiceOver cell descriptions, contrast tests and a one-solution Sudoku engine."
pubDate: 2026-11-18
updatedDate: 2026-12-06
tags: ["Accessibility", "SwiftUI", "Hue9", "iOS"]
image: ../../../assets/sites/hue9-en.png
imageAlt: A Hue9 board in Symbol Mode on an iPhone, nine colors each paired with its own shape.
---
**In short:** Hue9 replaces the digits of a Sudoku with nine colors. If color carries all the information, color can never be the only channel. This is how that rule turned into code: a three-state setting, a handful of SwiftUI environment values, one function that describes each cell to VoiceOver, and tests that fail when someone breaks it.

## The rule, as an invariant

I wrote one invariant before touching the UI: **every state the board shows through color must also be reachable through a second channel**: shape, position, text or sound. Everything below is a consequence of it.

Around one in twelve men has a color vision deficiency, so on a board where all nine values are hues this is not an edge case.

## Symbol Mode is a tri-state, not a boolean

Hue9 started with a boolean, and a boolean has a flaw: it forces the player to find the setting. iOS already exposes the answer as *Differentiate Without Color*, available to SwiftUI as `\.accessibilityDifferentiateWithoutColor`. So the preference became an enum:

```swift
enum BoardAppearancePreference: String, Codable, CaseIterable {
    case automatic   // follow the system setting
    case colors
    case symbols

    func showsSymbols(differentiateWithoutColor: Bool) -> Bool {
        switch self {
        case .automatic: differentiateWithoutColor
        case .colors:    false
        case .symbols:   true
        }
    }
}
```

A new install starts in `automatic` when the system flag is on, so people who need symbols get them on first launch with no hunting through settings. Two details that matter:

- The old boolean had already shipped. `UserPreferences` keeps a computed `colorAccessibilityEnabled` bridge and a custom `init(from:)` that migrates the stored boolean to the new enum, so nobody loses their choice on update.
- An explicit `.symbols` is never overwritten by the system value.

The nine shapes are circle, cross, diamond, double bar, plus, slash, square, star and triangle.

## Errors, selection and touch targets

Red is the obvious error color and the worst one for the most common deficiencies. When symbols are on, the error overlay switches from red to a stroke and fill derived from the theme's primary text color. With VoiceOver running, a wrong move is also announced (`UIAccessibility.post(notification: .announcement, ...)`), and so is the cell you land on. Where the app draws an outline to point at a cell, as in the interactive tutorial, the stroke gets thicker and dashed when *Differentiate Without Color* is on, so the cue is not just a tint.

*Increased Contrast* is read from `\.colorSchemeContrast`. In that mode the touch targets of the controls grow, and the themes use derived roles whose opacity is set so secondary text still clears its threshold.

## One function describes a cell

VoiceOver quality on a 9×9 grid is decided by what each of 81 elements says. I put it in a single pure type so it can be unit tested without a view:

```swift
enum BoardCellAccessibility {
    static func label(for cell: Cell) -> String            // "Row 3, column 5"
    static func value(for cell: Cell, showsValueSymbols: Bool) -> String
    static func valueWithState(for cell: Cell, ... isSelected: Bool,
                               isHighlighted: HighlightType,
                               isSameValue: Bool) -> String
}
```

- The **label** is the position, one-based: "Row 3, column 5".
- The **value** is the content: "Empty", "Value 4, circle symbol", or "Value 4, circle symbol, fixed" for a given.
- Pencil notes are sorted and read with their symbol names when symbols are on.
- **State** (selected, in a highlighted area, same value highlighted) is appended to the value, so the label stays stable while the value changes.

Every user-facing string goes through `String(localized:)`, with format strings such as `accessibility.board.cell_position_format`, so row and column order can differ per language. The same board is read in English, Spanish, German, French, Japanese and Chinese.

## Dynamic Type, Reduce Motion and the layout

At accessibility text sizes (`dynamicTypeSize.isAccessibilitySize`) several rows switch from horizontal to vertical stacks, letter tracking is removed and line limits are lifted, instead of letting text truncate. Animations read `\.accessibilityReduceMotion` and are skipped or reduced when it is on. Zen mode removes the timer, the score and the mistakes counter entirely.

## What is tested

- Unit tests for the VoiceOver description: one-based positions, empty, fixed, sorted notes with symbol names, and selected state.
- `ThemeContrastTests` loads the color assets of the four themes and asserts the WCAG contrast ratio of text over background at 4.5:1 or more for primary and secondary text and for button labels, plus the derived roles used by Increased Contrast, in light and dark.
- 14 UI tests run `performAccessibilityAudit()` on the main screens (menu, settings, onboarding, pause, saved game, victory and defeat), and one more runs at the largest Dynamic Type size and checks that the completion actions are still reachable.

None of this proves it is pleasant for a real player, so it is also worth playing with VoiceOver on and the screen off.

## The engine that makes the board fair

Accessibility also depends on the puzzle being fair, because a screen reader user cannot scan the grid for a hint. Boards are generated on device:

1. Fill a full solution with a backtracking solver, starting from a shuffled first row so each game differs.
2. Remove cells in rotationally symmetric pairs until the target clue count for the difficulty is reached.
3. Check that the board still has exactly **one** solution, using the same solver in counting mode with a limit of two (`hasUniqueSolution`).

The solver is a bitmask solver: each row, column and block keeps a 9-bit mask of used values, naked singles are propagated until a fixed point, and the next cell is chosen by fewest candidates (minimum remaining values). Assignments are recorded so they can be undone. With that, uniqueness checks are cheap enough to run on device while the board loads. Because there is one solution, a hint never has to guess and "wrong move" is a fact, not a heuristic.

## What I took from it

The expensive part was not the symbols. It was deciding that the *description of the board* is a first-class piece of the model, with its own type, tests and localization, instead of an `accessibilityLabel` sprinkled over views. Once it was, the symbols, the announcements and the states fell out of it, and the game turned out better for players without any deficiency: shapes are quicker to scan than shades.

[See Hue9 →](/apps/hue9/)
