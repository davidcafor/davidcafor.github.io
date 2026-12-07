---
app: oraia
lang: es
page: home
path: apps/oraia/es
title: "Oraia: app para rezar cada día, con el Rosario y el Via Crucis"
description: "Oraia es una app para rezar cada día en iPhone: una oración diaria, el Rosario y el Via Crucis paso a paso, caminos guiados y un diario de oración privado."
tagline: Unos minutos de oración tranquila cada día.
image: ../../../../assets/sites/oraia.png
imageAlt: Oraia en un iPhone después de rezar, con la pregunta del día y un botón para escribir en el diario.
facts:
  - t: Plataforma
    d: iPhone, iOS 17 o posterior
  - t: Hecha con
    d: Swift 6, SwiftUI, SwiftData
  - t: Servicios
    d: RevenueCat
  - t: Idiomas
    d: Inglés, español
  - t: Precio
    d: Gratis, con Premium
  - t: Desde
    d: Septiembre de 2026
---

## Qué es Oraia

Oraia es una app para rezar que hace un pequeño hueco para la oración cada día. La abres y hoy ya tiene una oración esperándote, elegida según el momento del día y el tiempo del año. Rezas a tu ritmo y listo.

Cuando quieres más, el Rosario y el Via Crucis se explican y se rezan paso a paso, los caminos guiados llevan unos minutos al día y puedes decirle a Oraia cómo te sientes para encontrar la oración adecuada para ese momento. Después de rezar, un diario privado guarda lo que se te quedó. Tu historial de oración, tus intenciones y tu diario se quedan en tu iPhone.

## Cómo la hice

Empecé Oraia en septiembre de 2026. Las oraciones viven en archivos de contenido en inglés y español, revisados con pequeños scripts para que cada oración, misterio y estación tenga su texto y su traducción antes de publicarse. Las oraciones se pueden leer en voz alta, siguen el calendario litúrgico (Adviento, Cuaresma, Semana Santa) y llevan una racha diaria suave que nunca castiga un día perdido.

El diseño sigue una paleta cálida y tranquila de pergamino y dorado de vela, con letra serif para las oraciones, para que se parezca más a un devocionario que a un muro de redes sociales.

## Qué usa

- **SwiftUI** y **SwiftData**, escrita en **Swift 6**, para que todo lo que escribes se quede en el dispositivo.
- **WidgetKit**, **App Intents** y **Live Activities** para el widget, Siri y la pantalla de bloqueo.
- **Speech** y **AVFoundation** para dictar en el diario y leer las oraciones en voz alta.
- **HealthKit**, opcional, para guardar el tiempo de oración como minutos de atención plena.
- **RevenueCat** con StoreKit para Premium.

## Soporte

Para cualquier ayuda con Oraia, usa el botón de abajo. Incluye la versión de la app, la de iOS y lo que ha pasado. Por favor, no envíes entradas privadas del diario, contraseñas ni datos de pago.

Las suscripciones se gestionan en Ajustes de iOS → tu nombre → Suscripciones, y los reembolsos se piden a Apple en [reportaproblem.apple.com](https://reportaproblem.apple.com/). Para borrar tus datos de oración, ve a Perfil → Borrar mis datos en la app.
