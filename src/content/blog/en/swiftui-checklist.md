---
title: "My pre-release checklist for a SwiftUI app"
description: "The list I run through before every App Store submission: Dynamic Type, dark mode, localization, small screens, privacy labels and the review notes."
pubDate: 2026-11-12
tags: ["SwiftUI", "Shipping"]
sample: true
---
**In short:** most rejected builds and one-star reviews come from the same handful of things. A checklist catches them in twenty minutes.

## Layout

- Largest Dynamic Type size on the smallest supported iPhone.
- Dark mode, and the *Increase Contrast* setting.
- Landscape on iPad, including Split View.

## Content

- Every string localized, including App Store screenshots.
- Plural rules checked in languages that have more than two forms.

## Store

- Privacy nutrition labels match what the app really does.
- Review notes explain anything that needs an account or a purchase to see.

```swift
// A quick way to preview the extremes
#Preview { ContentView().environment(\.dynamicTypeSize, .accessibility5) }
```
