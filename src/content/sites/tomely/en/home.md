---
app: tomely
lang: en
page: home
path: apps/tomely
hidden: true
image: ../../../../assets/sites/tomely-en.png
imageAlt: The Reading screen of Tomely on a tilted iPhone, with the book in progress, page 312 of 544, and a Start reading button.
title: Tomely · Reading timer for your books
description: Tomely is a reading timer for iPhone. Start and stop a reading session with one tap, from Siri, the Lock Screen or a widget, and see how much you read.
tagline: Start and stop reading with one tap.
facts:
  - t: Start a session
    d: 1 tap, Siri, Lock Screen, widget or Control Center
  - t: Shelves
    d: 3, Read, Currently reading and Want to read
  - t: Statistics
    d: Today, this week, this month
  - t: Add a book
    d: Search, scan the ISBN or by hand
  - t: Text in the app
    d: 664 translated strings
  - t: Platform
    d: iPhone, iOS 17 or later
  - t: Built with
    d: Swift 6, SwiftUI, SwiftData
  - t: Price
    d: Free, with Tomely Pro
  - t: Since
    d: October 2026
---

## What it is

Most reading apps ask you to open them, find your book and press a button, and by then you have already stopped reading. Tomely is built around the opposite idea: starting to read should cost one tap.

Tomely is a reading timer. You pick a book once, and from then on you start and stop a reading session with one tap, with a word to Siri, from the Lock Screen or from a widget. Tomely keeps the time and shows you how much you read.

Your books live on three shelves: Read, Currently reading and Want to read. You can add a book by searching for it, by scanning its ISBN or by hand with a photo. When you stop, you say which page you reached, or the percentage, and Tomely keeps the session. Statistics show today, this week and this month.

Free Tomely keeps one book on the Reading shelf at a time. Tomely Pro lets you keep several and adds a reading calendar, streaks, your pace and an estimate of when you will finish.

## What is inside

- **One tap to start and stop**, also from Siri, the Lock Screen, a widget, Control Center and a Live Activity: 5 ways to begin a session without opening the app.
- **3 shelves** for your books, and 3 ways to add one: search, ISBN scan or by hand.
- **Statistics** for today, this week and this month, and with Pro a reading calendar, streaks, your pace and an estimate of when you will finish.
- **664 strings** translated into English and Spanish.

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
