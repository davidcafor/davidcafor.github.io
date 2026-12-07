---
app: oraia
lang: en
page: home
path: apps/oraia
title: Oraia · A few quiet minutes of prayer
description: Oraia is a quiet app for daily Christian prayer on iPhone. A prayer ready for you every day, the Rosary and the Stations of the Cross step by step, guided paths and a private prayer diary.
tagline: A few quiet minutes of prayer each day.
image: ../../../../assets/sites/oraia.png
imageAlt: Oraia on an iPhone after a prayer, with the question of the day and a button to write in the diary.
facts:
  - t: Platform
    d: iPhone, iOS 17 or later
  - t: Built with
    d: Swift 6, SwiftUI, SwiftData
  - t: Services
    d: RevenueCat
  - t: Languages
    d: English, Spanish
  - t: Price
    d: Free, with Premium
  - t: Since
    d: September 2026
---

## What it is

Oraia makes a little room for prayer. You open it and today already has a prayer waiting, chosen for the time of day and the season of the year. You pray at your own pace, and you are done.

When you want more, the Rosary and the Stations of the Cross are explained and prayed step by step, short guided paths take a few minutes a day, and you can tell Oraia how you feel to find the right prayer for that moment. After praying, a private diary keeps what stayed with you. Your prayer history, intentions and diary stay on your iPhone.

## How I made it

I started Oraia in September 2026. The prayers live as content files in English and Spanish, checked by small scripts so every prayer, mystery and station has its text and translation before it ships. Prayers can be read aloud, follow the liturgical calendar (Advent, Lent, Holy Week) and come with a gentle daily streak that never punishes a missed day.

The design follows a warm, quiet palette of parchment and candle-light gold, with serif type for the prayers, so it feels closer to a prayer book than to a feed.

## What it uses

- **SwiftUI** and **SwiftData**, written in **Swift 6**, so everything you write stays on the device.
- **WidgetKit**, **App Intents** and **Live Activities** for the widget, Siri and the Lock Screen.
- **Speech** and **AVFoundation** to dictate in the diary and read prayers aloud.
- **HealthKit**, optional, to save prayer time as mindful minutes.
- **RevenueCat** with StoreKit for Premium.

## Support

For help with Oraia, use the button below. Include your app version, iOS version and what happened. Please don't send private diary entries, passwords or payment details.

Subscriptions are managed in iOS Settings → your name → Subscriptions, and refunds are requested from Apple at [reportaproblem.apple.com](https://reportaproblem.apple.com/). To erase your prayer data, go to Profile → Delete my data in the app.
