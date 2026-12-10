---
app: tomely
lang: es
page: home
path: apps/tomely/es
image: ../../../../assets/sites/tomely-es.png
imageAlt: La pantalla de lectura de Tomely en un iPhone inclinado, con el libro en curso, página 312 de 544, y un botón para empezar a leer.
title: Tomely · El compañero de lectura de tus libros
description: Tomely es un compañero de lectura para iPhone. Lees en papel o en tu e-reader, y Tomely cronometra tus sesiones, bloquea las apps que te distraen y pone sonido ambiente para que te concentres.
tagline: El mejor compañero para tus libros en papel y tu e-reader.
facts:
  - t: Empezar una sesión
    d: 1 toque, Siri, pantalla de bloqueo, widget o Centro de control
  - t: Estantes
    d: 3, Leídos, Leyendo y Quiero leer
  - t: Concentración
    d: Bloqueo de apps, sonido ambiente
  - t: Estadísticas
    d: Hoy, esta semana, este mes
  - t: Añadir un libro
    d: Buscar, escanear el ISBN o a mano
  - t: Textos de la app
    d: 664 cadenas traducidas
  - t: Plataforma
    d: iPhone, iOS 17 o posterior
  - t: Hecha con
    d: Swift 6, SwiftUI, SwiftData
  - t: Precio
    d: Gratis, con Tomely+
  - t: Desde
    d: Octubre de 2026
---

## Qué es

Tomely es el compañero de los libros que ya lees, en papel o en tu e-reader. Lo abres, pulsas una vez y lees. Tomely guarda el tiempo, silencia el resto del móvil y te enseña cuánto lees de verdad.

**Empieza con un toque.** Desde la app, con una palabra a Siri, desde la pantalla de bloqueo, un widget o el Centro de control. El tiempo sigue corriendo en la pantalla de bloqueo mientras lees y, al terminar, anotas la página o el porcentaje.

**Lee sin interrupciones.** Tomely+ bloquea las apps que te distraen, como WhatsApp, Instagram o TikTok, mientras lees y las abre de nuevo cuando terminas. También puede poner sonido ambiente, como lluvia constante, para que te concentres.

**Conoce tu hábito.** Estadísticas de hoy, de la semana y del mes, y un calendario de lectura con las portadas de lo que leíste, rachas, tu ritmo y una estimación de cuándo terminarás el libro.

**Tu biblioteca, en un momento.** Busca, escanea el ISBN o añade un libro a mano con una foto. Tus libros viven en tres estantes: Leídos, Leyendo y Quiero leer.

Tomely es gratis, con un libro en Leyendo a la vez. Tomely+ añade varios libros a la vez, las estadísticas completas, el bloqueo de apps y el sonido ambiente.

## Qué lleva dentro

- **Un toque para empezar y terminar**, también desde Siri, la pantalla de bloqueo, un widget, el Centro de control y una Live Activity: 5 formas de empezar una sesión sin abrir la app.
- **Menos distracciones** con Tomely+: WhatsApp, Instagram o TikTok se quedan bloqueadas mientras lees, y el sonido ambiente te ayuda a concentrarte.
- **3 estantes** para tus libros y 3 formas de añadir uno: buscar, escanear el ISBN o a mano.
- **Estadísticas** de hoy, esta semana y este mes y, con Tomely+, calendario de lectura, rachas, tu ritmo y una estimación de cuándo terminarás.
- **664 cadenas** traducidas al español y al inglés.

## Cómo la hice

Empecé Tomely en octubre de 2026 con una sola pregunta: ¿se puede empezar una sesión de lectura sin abrir la app? Lo primero que hice fue un pequeño prototipo para comprobar que Siri, la pantalla de bloqueo y la Live Activity podían empezar, pausar y terminar una sesión de forma fiable, y el resto de la app creció desde ahí.

Las sesiones se guardan como marcas de tiempo, no como un cronómetro en marcha, así que el tiempo es correcto aunque la app esté cerrada mientras lees. El almacén que guarda las sesiones es una única fuente de verdad compartida por la app, los widgets y Siri.

## Qué usa

- **SwiftUI** y **SwiftData**, escrita en **Swift 6** con comprobación estricta de concurrencia.
- **App Intents**, **ActivityKit** y **WidgetKit** para Siri, la Live Activity, el widget y el Centro de control.
- **FamilyControls** y **ManagedSettings** para bloquear apps mientras lees, y **AVFoundation** para el sonido ambiente.
- **VisionKit** para escanear el ISBN de un libro.
- **Open Library** para buscar títulos y portadas.
- **RevenueCat** con StoreKit para Tomely+.

Tu lectura se queda en tu iPhone: no hay cuenta ni servidores.

## Soporte

¿Algo no funciona o tienes una idea para Tomely? Escríbeme con el botón de abajo. Dime tu dispositivo y tu versión de iOS.
