---
app: tomely
lang: es
page: home
path: apps/tomely/es
image: ../../../../assets/sites/tomely-es.png
imageAlt: La pantalla de lectura de Tomely en un iPhone inclinado, con el libro en curso, página 312 de 544, y un botón para empezar a leer.
title: Tomely · Registro de lectura para libros en papel y electrónicos
description: Tomely registra tus sesiones de lectura, en papel o en un e-reader. Empieza una sesión con un toque, bloquea las apps sociales y pon ruido marrón, rosa, lluvia u olas para concentrarte.
tagline: Registra tus sesiones de lectura y lee sin distracciones.
facts:
  - t: Empezar una sesión
    d: 1 toque, Siri, pantalla de bloqueo, widget o Centro de control
  - t: Estantes
    d: 3, Leídos, Leyendo y Quiero leer
  - t: Concentración
    d: Bloqueo de apps sociales, ruido marrón y rosa, lluvia, olas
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

Tomely es una app para registrar tus sesiones de lectura. Coges tu libro, en papel o en un e-reader, abres Tomely y empiezas una sesión. Tomely cuenta el tiempo mientras lees y, al terminar, apuntas la página o el porcentaje en el que te has quedado.

**Empieza con un toque.** Desde la app, desde un widget, el Centro de control o la isla dinámica, o con una palabra a Siri: «Oye Siri, lee Sapiens en Tomely». El tiempo sigue corriendo en la pantalla de bloqueo.

**Lee sin distracciones.** Con Tomely+ eliges las apps que te distraen, como WhatsApp, Instagram o TikTok. Tomely las bloquea mientras lees y las abre de nuevo cuando terminas.

**Sonido para concentrarte.** Pon ruido marrón, ruido rosa, lluvia u olas mientras lees. También forma parte de Tomely+.

**Mira cuánto lees de verdad.** El tiempo de hoy, de la semana y del mes, un calendario con las portadas de lo que leíste cada día, rachas, tu ritmo y una estimación de cuándo terminarás el libro.

**Tus libros, en orden.** Busca un libro, escanea su ISBN o añádelo a mano con una foto. Tres estantes los mantienen ordenados: Leídos, Leyendo y Quiero leer.

Tomely es gratis, con un libro en Leyendo a la vez. Tomely+ añade varios libros a la vez, las estadísticas completas, el bloqueo de apps y el sonido.

## Qué lleva dentro

- **Un toque para empezar y terminar**, también desde Siri, la pantalla de bloqueo, un widget, el Centro de control y una Live Activity: 5 formas de empezar una sesión sin abrir la app.
- **Concentración** con Tomely+: las apps sociales se quedan bloqueadas mientras lees, con ruido marrón, ruido rosa, lluvia u olas para concentrarte.
- **3 estantes** para tus libros y 3 formas de añadir uno: buscar, escanear el ISBN o a mano.
- **Estadísticas** de hoy, esta semana y este mes y, con Tomely+, calendario de lectura, rachas, tu ritmo y una estimación de cuándo terminarás.
- **664 cadenas** traducidas al español y al inglés.

## Cómo la hice

Empecé Tomely en octubre de 2026 con una sola pregunta: ¿se puede empezar una sesión de lectura sin abrir la app? Lo primero que hice fue un pequeño prototipo para comprobar que Siri, la pantalla de bloqueo y la Live Activity podían empezar, pausar y terminar una sesión de forma fiable, y el resto de la app creció desde ahí.

Las sesiones se guardan como marcas de tiempo, no como un cronómetro en marcha, así que el tiempo es correcto aunque la app esté cerrada mientras lees. El almacén que guarda las sesiones es una única fuente de verdad compartida por la app, los widgets y Siri.

## Qué usa

- **SwiftUI** y **SwiftData**, escrita en **Swift 6** con comprobación estricta de concurrencia.
- **App Intents**, **ActivityKit** y **WidgetKit** para Siri, la Live Activity, el widget y el Centro de control.
- **FamilyControls** y **ManagedSettings** para bloquear apps mientras lees, y **AVFoundation** para los sonidos.
- **VisionKit** para escanear el ISBN de un libro.
- **Open Library** para buscar títulos y portadas.
- **RevenueCat** con StoreKit para Tomely+.

Tu lectura se queda en tu iPhone: no hay cuenta ni servidores.

## Soporte

¿Algo no funciona o tienes una idea para Tomely? Escríbeme con el botón de abajo. Dime tu dispositivo y tu versión de iOS.
