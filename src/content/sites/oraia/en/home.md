---
app: oraia
lang: en
page: home
path: apps/oraia
title: "Oraia: Daily Prayer App with the Rosary and Stations of the Cross"
description: "Oraia is a daily prayer app for iPhone: a prayer ready each day, the Rosary and the Stations of the Cross step by step, guided paths and a private prayer journal."
tagline: A few quiet minutes of prayer each day.
image: ../../../../assets/sites/oraia-en.png
imageAlt: The Today screen of Oraia on a tilted iPhone, with the morning prayer card and a Start button.
facts:
  - t: Prayers
    d: About 490, each in English and Spanish
  - t: Guided paths
    d: 22, with 5 novenas
  - t: Moments
    d: Daily, seasons, scripture, sleep, saints
  - t: Widgets and Siri
    d: Widget, Live Activity, 4 App Intents
  - t: Tests
    d: 45 test files, over 300 tests
  - t: Platform
    d: iPhone, iOS 17 or later
  - t: Built with
    d: Swift 6, SwiftUI, SwiftData
  - t: Price
    d: Free, with Premium
  - t: Since
    d: September 2026
---

## What Oraia is

Oraia is a daily prayer app. Many people want to pray more regularly and give up because there is too much to choose from and nothing tells them where to start. Oraia takes the choice away: you open it and today already has a prayer waiting, picked for the time of day and the season of the year. You pray at your own pace, and you are done.

When you want more, the Rosary and the Stations of the Cross are explained and prayed step by step. There are 22 guided paths of a few minutes a day, five of them novenas (Holy Spirit, Christmas, Sacred Heart, Saint Joseph and Guadalupe), and you can tell Oraia how you feel to find the right prayer for that moment. After praying, a private diary keeps what stayed with you.

## What is inside

- **About 490 prayers**, each one written in English and in Spanish: 166 for the day, 122 for the seasons of the year, 52 from scripture, 45 for novenas, 42 promises, 21 traditional prayers, 19 for sleep and 18 about the saints.
- **22 guided paths**, with Advent and Christmas available this year and Lent next year.
- **The Rosary and the Stations of the Cross**, every mystery and station with its own text.
- **A prayer diary**, with dictation, that stays private.
- **Prayers read aloud**, and a gentle daily streak that never punishes a missed day.

## How I made it

I started Oraia in September 2026, and it is the app I have put the most care into. The prayers are not written in the code: they live as content packs in JSON with a manifest, and a Python script of about 280 lines checks them before every release. Each prayer needs its text, its translation and its place in the calendar, and the app is built to fail closed: if a prayer is missing something, it is not shown.

The liturgical calendar is computed on the device instead of read from a list. Easter is calculated with date arithmetic, and the other feasts are offsets from it (Ash Wednesday is 46 days before, Pentecost 49 days after), so Oraia knows the right season for any year. Each prayer is permanent, seasonal or tied to a feast, and a small picker decides what to show today.

Your data is saved with SwiftData and your private iCloud, with a fallback to the device if iCloud is not available. The app has 45 test files and more than 300 tests, including the calendar.

The design follows a warm, quiet palette of parchment and candle-light gold, with serif type for the prayers, so it feels closer to a prayer book than to a feed.

## What it uses

- **SwiftUI** and **SwiftData**, written in **Swift 6**, with **CloudKit** (private database) to keep your data in sync.
- **WidgetKit**, **App Intents** and **Live Activities** for the widget, Siri and the Lock Screen.
- **Spotlight** to find prayers from the iPhone search.
- **Speech** and **AVFoundation** to dictate in the diary and read prayers aloud.
- **HealthKit**, optional, to save prayer time as mindful minutes.
- **RevenueCat** with StoreKit for Premium.

## Support

For help with Oraia, use the button below. Include your app version, iOS version and what happened. Please don't send private diary entries, passwords or payment details.

Subscriptions are managed in iOS Settings → your name → Subscriptions, and refunds are requested from Apple at [reportaproblem.apple.com](https://reportaproblem.apple.com/). To erase your prayer data, go to Profile → Delete my data in the app.
