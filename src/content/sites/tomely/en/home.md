---
app: tomely
lang: en
page: home
path: apps/tomely
image: ../../../../assets/sites/tomely-en.png
imageAlt: The Reading screen of Tomely on a tilted iPhone, with the book in progress, page 312 of 544, and a Start reading button.
title: Tomely · Reading tracker for paper books and e-books
description: Tomely records your reading sessions, on paper or on an e-reader. Start a session with one tap, block social apps and play brown noise, pink noise, rain or waves to focus.
tagline: Track your reading sessions and read without distractions.
facts:
  - t: Start a session
    d: 1 tap, Siri, Lock Screen, widget or Control Center
  - t: Shelves
    d: 3, Read, Currently reading and Want to read
  - t: Focus
    d: Block social apps, brown and pink noise, rain, waves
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

Tomely is an app to track your reading sessions. You take your book, on paper or on an e-reader, open Tomely and start a session. Tomely counts the time while you read and, when you finish, you note the page or the percentage you reached.

**Start in one tap.** From the app, from a widget, Control Center or the Dynamic Island, or with a word to Siri: "Hey Siri, read Sapiens in Tomely". The time keeps running on the Lock Screen.

**Read without distractions.** With Tomely+ you choose the apps that pull you away, like WhatsApp, Instagram or TikTok. Tomely blocks them while you read and opens them again when you stop.

**Sound to focus.** Play brown noise, pink noise, rain or waves while you read. Also part of Tomely+.

**See how much you really read.** Time for today, this week and this month, a calendar with the covers of what you read each day, streaks, your pace and an estimate of when you will finish the book.

**Your books, in order.** Search for a book, scan its ISBN or add it by hand with a photo. Three shelves keep them tidy: Read, Currently reading and Want to read.

Tomely is free, with one book in Currently reading at a time. Tomely+ adds several books at once, the full statistics, app blocking and sound.

## What is inside

- **One tap to start and stop**, also from Siri, the Lock Screen, a widget, Control Center and a Live Activity: 5 ways to begin a session without opening the app.
- **Focus** with Tomely+: social apps stay blocked while you read, with brown noise, pink noise, rain or waves to concentrate.
- **3 shelves** for your books, and 3 ways to add one: search, ISBN scan or by hand.
- **Statistics** for today, this week and this month, and with Tomely+ a reading calendar, streaks, your pace and an estimate of when you will finish.
- **664 strings** translated into English and Spanish.

## How I made it

I started Tomely in October 2026 around a single question: can you start a reading session without opening the app? The first thing I built was a small prototype to check that Siri, the Lock Screen and the Live Activity could start, pause and end a session reliably, and the rest of the app grew from there.

Sessions are stored as timestamps, not as a running timer, so the time stays right even if the app is closed while you read. The store that holds the sessions is a single source of truth shared by the app, the widgets and Siri.

## What it uses

- **SwiftUI** and **SwiftData**, written in **Swift 6** with strict concurrency checking.
- **App Intents**, **ActivityKit** and **WidgetKit** for Siri, the Live Activity, the widget and Control Center.
- **FamilyControls** and **ManagedSettings** to block apps while you read, and **AVFoundation** for the sounds.
- **VisionKit** to scan the ISBN of a book.
- **Open Library** to look up titles and covers.
- **RevenueCat** with StoreKit for Tomely+.

Your reading stays on your iPhone: there is no account and there are no servers.

## Support

Something not working, or an idea for Tomely? Write to me with the button below. Tell me your device and iOS version.
