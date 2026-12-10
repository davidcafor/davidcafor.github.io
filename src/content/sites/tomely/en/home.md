---
app: tomely
lang: en
page: home
path: apps/tomely
image: ../../../../assets/sites/tomely-en.png
imageAlt: The Reading screen of Tomely on a tilted iPhone, with the book in progress, page 312 of 544, and a Start reading button.
title: Tomely · The reading companion for your books
description: Tomely is a reading companion for iPhone. You read on paper or on your e-reader, and Tomely times your sessions, blocks distracting apps and plays ambient sound to help you focus.
tagline: The reading companion for your paper books and your e-reader.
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

You don't read in Tomely. You read where you always have, a paper book or your e-reader, and Tomely stays next to you on your iPhone. It times how long you read, keeps distracting apps blocked while you do and can play ambient sound, like rain, to help you focus.

Starting costs one tap: you pick a book once, and from then on you start and stop a session with a word to Siri, from the Lock Screen or from a widget. Tomely keeps the time and shows you how much you read.

Your books live on three shelves: Read, Currently reading and Want to read. You can add a book by searching for it, by scanning its ISBN or by hand with a photo. When you stop, you say which page you reached, or the percentage, and Tomely keeps the session. Statistics show today, this week and this month.

Free Tomely keeps one book on the Reading shelf at a time. Tomely+ lets you keep several, blocks the apps that distract you, plays ambient sound and adds a reading calendar, streaks, your pace and an estimate of when you will finish.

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
