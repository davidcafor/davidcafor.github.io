---
app: tomely
lang: es
page: home
path: apps/tomely/es
hidden: true
title: Tomely · Cronómetro de lectura para tus libros
description: Tomely es un cronómetro de lectura para iPhone. Empieza y termina una sesión de lectura con un toque, desde Siri, la pantalla de bloqueo o un widget, y mira cuánto lees.
tagline: Empieza y termina de leer con un toque.
facts:
  - t: Plataforma
    d: iPhone, iOS 17 o posterior
  - t: Hecha con
    d: Swift 6, SwiftUI, SwiftData
  - t: Servicios
    d: RevenueCat, Open Library
  - t: Idiomas
    d: Inglés, español
  - t: Precio
    d: Gratis, con Tomely Pro
  - t: Desde
    d: Octubre de 2026
---

## Qué es

Tomely es un cronómetro de lectura. Eliges un libro una vez y, desde entonces, empiezas y terminas una sesión de lectura con un toque, con una palabra a Siri, desde la pantalla de bloqueo o desde un widget. Tomely guarda el tiempo y te enseña cuánto lees.

Tus libros viven en tres estantes: Leídos, Leyendo y Quiero leer. Puedes añadir un libro buscándolo, escaneando su ISBN o a mano con una foto. Al terminar, dices en qué página o en qué porcentaje te has quedado y Tomely guarda la sesión. Las estadísticas muestran hoy, esta semana y este mes.

Tomely gratis mantiene un libro en el estante Leyendo a la vez. Tomely Pro permite tener varios y añade un calendario de lectura, rachas, tu ritmo y una estimación de cuándo terminarás.

## Cómo la hice

Empecé Tomely en octubre de 2026 con una sola pregunta: ¿se puede empezar una sesión de lectura sin abrir la app? Lo primero que hice fue un pequeño prototipo para comprobar que Siri, la pantalla de bloqueo y la Live Activity podían empezar, pausar y terminar una sesión de forma fiable, y el resto de la app creció desde ahí.

Las sesiones se guardan como marcas de tiempo, no como un cronómetro en marcha, así que el tiempo es correcto aunque la app esté cerrada mientras lees. El almacén que guarda las sesiones es una única fuente de verdad compartida por la app, los widgets y Siri.

## Qué usa

- **SwiftUI** y **SwiftData**, escrita en **Swift 6** con comprobación estricta de concurrencia.
- **App Intents**, **ActivityKit** y **WidgetKit** para Siri, la Live Activity, el widget y el Centro de control.
- **VisionKit** para escanear el ISBN de un libro.
- **Open Library** para buscar títulos y portadas.
- **RevenueCat** con StoreKit para Tomely Pro.

Tu lectura se queda en tu iPhone: no hay cuenta ni servidores.

## Soporte

¿Algo no funciona o tienes una idea para Tomely? Escríbeme con el botón de abajo. Dime tu dispositivo y tu versión de iOS.
