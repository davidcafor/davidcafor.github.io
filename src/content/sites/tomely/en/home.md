---
app: tomely
lang: en
page: home
path: apps/tomely
hidden: true
title: Tomely · Reading timer for your books
description: Tomely is a reading timer for iPhone. Start and stop a reading session with one tap, from Siri, the Lock Screen or a widget, and see how much you read.
tagline: Start and stop reading with one tap.
facts:
  - t: Platform
    d: iPhone, iOS 17 or later
  - t: Built with
    d: Swift 6, SwiftUI, SwiftData
  - t: Services
    d: RevenueCat, Open Library
  - t: Languages
    d: English, Spanish
  - t: Price
    d: Free, with Tomely Pro
  - t: Since
    d: October 2026
---

## What it is

Tomely is a reading timer. You pick a book once, and from then on you start and stop a reading session with one tap, with a word to Siri, from the Lock Screen or from a widget. Tomely keeps the time and shows you how much you read.

Your books live on three shelves: Read, Currently reading and Want to read. You can add a book by searching for it, by scanning its ISBN or by hand with a photo. When you stop, you say which page you reached, or the percentage, and Tomely keeps the session. Statistics show today, this week and this month.

Free Tomely keeps one book on the Reading shelf at a time. Tomely Pro lets you keep several and adds a reading calendar, streaks, your pace and an estimate of when you will finish.

## How I made it

I started Tomely in October 2026 around a single question: can you start a reading session without opening the app? The first thing I built was a small prototype to check that Siri, the Lock Screen and the Live Activity could start, pause and end a session reliably, and the rest of the app grew from there.

Sessions are stored as timestamps, not as a running timer, so the time stays right even if the app is closed while you read. The store that holds the sessions is a single source of truth shared by the app, the widgets and Siri.

## What it uses

- **SwiftUI** and **SwiftData**, written in **Swift 6** with strict concurrency checking.
- **App Intents**, **ActivityKit** and **WidgetKit** for Siri, the Live Activity, the widget and Control Center.
- **VisionKit** to scan the ISBN of a book.
- **Open Library** to look up titles and covers.
- **RevenueCat** with StoreKit for Tomely Pro.

Your reading stays on your iPhone: there is no account and there are no servers.

## Support

Something not working, or an idea for Tomely? Write to me with the button below. Tell me your device and iOS version.
