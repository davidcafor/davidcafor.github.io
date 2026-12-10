---
app: tomely
lang: en
page: home
path: apps/tomely
image: ../../../../assets/sites/tomely-en.png
imageAlt: The Reading screen of Tomely on a tilted iPhone, with the book in progress, page 312 of 544, and a Start reading button.
title: Tomely · The reading companion for your books
description: Tomely is a reading companion for iPhone. You read on paper or on your e-reader, and Tomely times your sessions, blocks distracting apps and plays ambient sound to help you focus.
tagline: The best companion for your paper books and your e-reader.
facts:
  - t: Start a session
    d: 1 tap, Siri, Lock Screen, widget or Control Center
  - t: Shelves
    d: 3, Read, Currently reading and Want to read
  - t: Focus
    d: Block distracting apps, ambient sound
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
    d: Free, with Tomely+
  - t: Since
    d: October 2026
---

## What it is

Tomely is the companion for the books you already read, on paper or on your e-reader. Open it, tap once, and read. Tomely keeps the time, quiets the rest of your phone and shows you how much you really read.

**Start in one tap.** From the app, with a word to Siri, from the Lock Screen, a widget or Control Center. The time keeps running on the Lock Screen while you read, and when you finish you note the page or the percentage.

**Read without interruptions.** Tomely+ blocks the apps that pull you away, like WhatsApp, Instagram or TikTok, while you read and opens them again when you stop. It can also play ambient sound, like steady rain, so you can focus.

**Know your habit.** Statistics for today, this week and this month, plus a reading calendar with the covers of what you read, streaks, your pace and an estimate of when you will finish the book.

**Your library in a moment.** Search, scan the ISBN or add a book by hand with a photo. Your books live on three shelves: Read, Currently reading and Want to read.

Tomely is free, with one book in Currently reading at a time. Tomely+ adds several books at once, the full statistics, app blocking and ambient sound.

## What is inside

- **One tap to start and stop**, also from Siri, the Lock Screen, a widget, Control Center and a Live Activity: 5 ways to begin a session without opening the app.
- **Fewer distractions** with Tomely+: WhatsApp, Instagram or TikTok stay blocked while you read, and ambient sound helps you focus.
- **3 shelves** for your books, and 3 ways to add one: search, ISBN scan or by hand.
- **Statistics** for today, this week and this month, and with Tomely+ a reading calendar, streaks, your pace and an estimate of when you will finish.
- **664 strings** translated into English and Spanish.

## How I made it

I started Tomely in October 2026 around a single question: can you start a reading session without opening the app? The first thing I built was a small prototype to check that Siri, the Lock Screen and the Live Activity could start, pause and end a session reliably, and the rest of the app grew from there.

Sessions are stored as timestamps, not as a running timer, so the time stays right even if the app is closed while you read. The store that holds the sessions is a single source of truth shared by the app, the widgets and Siri.

## What it uses

- **SwiftUI** and **SwiftData**, written in **Swift 6** with strict concurrency checking.
- **App Intents**, **ActivityKit** and **WidgetKit** for Siri, the Live Activity, the widget and Control Center.
- **FamilyControls** and **ManagedSettings** to block apps while you read, and **AVFoundation** for the ambient sound.
- **VisionKit** to scan the ISBN of a book.
- **Open Library** to look up titles and covers.
- **RevenueCat** with StoreKit for Tomely+.

Your reading stays on your iPhone: there is no account and there are no servers.

## Support

Something not working, or an idea for Tomely? Write to me with the button below. Tell me your device and iOS version.
