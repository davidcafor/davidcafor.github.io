---
title: "The best app I have made has almost no users"
description: "A technical tour of Oraia: a liturgical calendar in integer math, a validated content pipeline, SwiftData with iCloud, and why a good prayer app is not found."
pubDate: 2026-12-05
tags: ["Oraia", "SwiftData", "ASO", "Indie"]
image: ../../../assets/sites/oraia-en.png
imageAlt: Oraia on an iPhone after a prayer, with the question of the day and a button to write in the diary.
---
**In short:** Oraia is the app I have put the most engineering into, and the one I think is best built. It barely has users. This post has two halves: how it works under the hood, and why I think good engineering was never going to be enough to get it found.

## What it is

A daily Christian prayer app for iPhone. Open it and today already has a prayer waiting, chosen for the time of day and the season of the year. It also has the Rosary and the Stations of the Cross step by step, guided paths, a private diary, and about 490 prayers, each of them in English and Spanish. I started it at the end of September 2026. It has about 190 commits and 45 test files with more than 300 tests.

## Why I consider it my best work

Not because of the feature list. Because of three decisions I would defend in any code review.

### 1. Content is data, and data has a compiler

Prayers are not strings in Swift. They are JSON packs (daily, seasons, novenas, scripture, saints, sleep, traditional, journey...), one file per pack and language, with a separate **manifest** that classifies each prayer. A prayer is made of typed steps (scripture, silence, reflection and so on). A silence or reflection step needs a visible cue and a pause between 5 and 300 seconds.

A 280-line Python validator is the compiler for that data. It runs before any build and exits non-zero on:

- an English prayer without its Spanish twin, or the two differing in category, time of day, step count or step kinds;
- a prayer in the catalog but not in the manifest (it would ship unclassified), or in the manifest but not in the catalog;
- a seasonal or feast prayer without a window, or a feast longer than three days;
- a Scripture step without a provenance record, or whose reference differs from its attribution;
- a guided path that repeats a session or is shorter than three days.

It also prints warnings for things that need an editor rather than a machine, such as a prayer marked as shared that mentions Catholic-only vocabulary. The point is that a missing translation or a feast that lasts three weeks can no longer reach a user.

### 2. Everything unknown fails closed

`ContentEligibilityPolicy` is the single place that decides whether content may be shown to a person given their tradition. Every surface asks it: Today, the library, direct links, Spotlight. An empty classification means **never eligible**. In `Availability`, a dated kind without a window is hidden rather than shown every day:

```swift
func isActive(on date: CivilDate) -> Bool {
    guard let window else { return kind == .permanent }
    return window.contains(date)
}
```

In a prayer app, showing the wrong thing is worse than showing nothing.

### 3. The calendar is integer arithmetic, not `Calendar`

Liturgical dates are easy to get subtly wrong, so I removed the system calendar from the domain. `CivilDate` is a year, month and day with no time and no time zone. A `Date` becomes a `CivilDate` only at the edge, in the user's time zone, using a Gregorian calendar explicitly, so a device set to a Buddhist or Islamic calendar cannot shift a feast. Day numbers use Howard Hinnant's civil-date algorithms.

Moveable feasts are anchors plus signed offsets from computed events:

```swift
DateAnchor(.easter, offsetDays: -46)   // Ash Wednesday
DateAnchor(.easter, offsetDays: -2)    // Good Friday
DateAnchor(.easter, offsetDays:  49)   // Pentecost
```

A window can start in one year and end in the next (Christmas to the Baptism of the Lord), and `contains` checks the previous, current and next year to cover it. When several things are active on one day, the rule is fixed: a feast beats a season, a season beats the normal rotation, and an editorial priority breaks ties.

The tests pin these to published dates: Easter 2024 to 2030, the start of Advent for five years, the Baptism of the Lord for four. There is also a sweep test over the whole calendar. The validator has its own copy of the same computations in Python, so the data and the app are checked by two independent implementations.

The "prayer of the day" is not random either. `DailyRotationPicker` takes whole days since a fixed origin modulo the pool size, over a pool in stable order. Same day, same prayer, even after reopening the app, and no January 1 reset that repeats a pick.

## The platform work

- **Persistence:** SwiftData, with a private CloudKit database so progress, diary and favorites follow the person across devices. The container is created through a fallback chain: the iCloud store, then the same store without iCloud, then in memory, so a failure opens the app instead of crashing at launch. Tests always use a local store.
- **Presentation queue:** celebrations, the closing screen, a prayer opened from a link, Siri's diary, "What's new" and the rating prompt can all want the screen at once. They go through a single prioritized queue that waits for a number of calm checks before presenting, and never opens on top of a prayer someone is in the middle of.
- **Widgets:** the app writes one `Codable` snapshot into an App Group, including a schedule of upcoming prayer slots, so the widget can change with the time of day without the app running.
- **System integration:** App Intents (start today's prayer, streak, verse of the day, write in the diary), a Live Activity, Spotlight indexing of prayers, read-aloud narration built from a script and a timeline on AVFoundation, dictation in the diary with Speech, and optional mindful minutes in Health.

## Why almost nobody finds it

Now the uncomfortable half. My working theory, from most to least important:

1. **I optimized the product and not the funnel.** Every hour went into the app. Almost none went into how someone who searches "how to pray the Rosary" ends up in front of it. In the App Store that is a metadata problem (title, subtitle, keywords, screenshots), and I treated it as an afterthought.
2. **The category has a heavily funded leader.** Press coverage reports that [Hallow raised a $40 million round](https://fortune.com/2021/11/03/catholic-prayer-app-hallow-gets-40-million-in-funding/) and later [reached the top 10 of the App Store](https://aleteia.org/2023/05/20/hallow-becomes-first-prayer-app-to-reach-top-10-in-app-store/). I am not going to win a head-on keyword fight for generic terms against that.
3. **Demand is seasonal and spiky.** App Store analytics firms have written about a [predictable Lent spike for prayer apps](https://appfigures.com/resources/insights/hallow-lent-surge-prayer-app-revenue). An app that launches in the quiet part of the year and has no plan for the peak meets the market on its worst day.
4. **My audience is not where indie developers are.** People who pray do not follow dev accounts. The channels I know are the wrong ones for this product.
5. **Quality is invisible before download.** A validator, a calendar tested to the day and a fallback chain do not appear in a screenshot. The qualities I am proud of are things you feel after installing, and the funnel loses people before that.

## What I am doing next

I am treating discovery as an engineering problem with measurements:

- **A web home** for the app, in English and Spanish, so there is something for search engines to rank for the long-tail queries (Rosary step by step, Stations of the Cross, novena names).
- **An ASO audit per storefront.** The plan is to use AI to read the listings of the competing apps and extract the keywords they target, then compare them with Oraia's 100-character keyword field, 30-character title and subtitle, and first three screenshots, in English and in Spanish for Spain and the US. The aim is to find terms with real demand and weaker competition, not to chase the head terms.
- **Plan for the calendar.** Ash Wednesday 2027 is on 10 February and the app already has a Lent path. The listing, screenshots and content should be ready before that date, not after.
- **Measure the funnel in App Store Connect:** impressions, product page views, conversion to download, and retention by cohort. Each change gets a date, so I can tell which one moved a number.
- **Write and share what I learn**, like this post. If you build apps, the lesson from this one is: give the funnel the same engineering time as the product.

I will write the results, good or bad.

[See Oraia →](/apps/oraia/)
