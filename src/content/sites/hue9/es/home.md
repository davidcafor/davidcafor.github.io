---
app: hue9
lang: es
page: home
path: apps/hue9/es
title: "Hue9: Sudoku de colores para iPhone y iPad"
description: "Hue9 es un sudoku de colores para iPhone y iPad: nueve colores en vez de números, reto diario, modo zen y un modo símbolos para jugar con daltonismo."
tagline: Sudoku con nueve colores en lugar de números.
image: ../../../../assets/sites/hue9-es.png
imageAlt: Un tablero de Hue9 en modo símbolos en un iPhone inclinado, con nueve colores y una forma distinta para cada uno.
facts:
  - t: Colores y formas
    d: 9 colores, cada uno con su forma
  - t: Dificultades
    d: 4, más cuadrícula diaria y modo zen
  - t: Temas
    d: 4, todos con contraste mínimo de 4,5:1
  - t: Pruebas de accesibilidad
    d: 14 auditorías, más pruebas con texto grande
  - t: Idiomas de la app
    d: "6"
  - t: Plataformas
    d: iPhone y iPad, iOS 17.6 o posterior
  - t: Hecha con
    d: Swift 6, SwiftUI
  - t: Precio
    d: Gratis, con un desbloqueo único
  - t: Desde
    d: Enero de 2026
---

## Qué es Hue9

Hue9 es un sudoku de colores: cada uno de los nueve valores es un color en lugar de un número. Las mismas reglas y la misma lógica, pero el tablero se lee como un dibujo y no como una hoja de cálculo. Las apps de sudoku suelen estar llenas de números, cronómetros y anuncios, y yo quería una que se sintiera tranquila y que pudiera jugar cualquiera, también quien no distingue bien los colores.

Tiene cuatro dificultades, una cuadrícula diaria que todo el mundo juega el mismo día y un modo zen sin cronómetro, sin puntos y sin contador de errores. Puedes usar notas a lápiz, pistas y deshacer, y cada tablero tiene una única solución.

## Accesibilidad

Es en lo que más trabajo he puesto de todo Hue9, y está integrada en el juego en vez de añadida encima.

- **Modo símbolos:** cada uno de los nueve colores tiene su propia forma. También se activa solo cuando está activo *Diferenciar sin color* de iOS.
- **VoiceOver:** cada casilla se lee con su fila, su columna, su valor y sus notas, y se anuncia un movimiento incorrecto.
- **Tamaño de texto:** los diseños se adaptan a los tamaños de letra de accesibilidad más grandes.
- **Más contraste, Reducir movimiento** y un modo zen sin cronómetro ni puntos.
- Comprobado con pruebas unitarias, 14 pruebas de interfaz con la auditoría de accesibilidad y mucho juego con VoiceOver activado. Lo conté en [Accesibilidad en un juego de colores: modo símbolos y VoiceOver en SwiftUI](/es/blog/accessibility-in-a-color-game/).

## Cómo la hice

Empecé Hue9 en enero de 2026 como un pequeño proyecto de tardes y lo fui puliendo, con más de 150 commits hasta ahora, hasta que se sintió tranquilo de jugar. Los tableros se generan en el dispositivo con un resolvedor con máscaras de bits que rellena la cuadrícula y quita casillas comprobando que queda exactamente una solución, así que siempre hay un puzle justo esperando, incluso sin conexión. Las pistas iniciales tienen simetría rotacional, que es lo que hace agradable un tablero.

La accesibilidad marcó el diseño desde el primer boceto: todo estado que muestra el color tiene también una segunda señal, una forma, una posición, un sonido o una palabra. Los cuatro temas (Rams, Vanguard, Obsidian y Spectrum) se prueban para que el texto mantenga un contraste de 4,5:1 en cada uno.

## Qué usa

- **SwiftUI** para toda la interfaz, escrita en **Swift 6**.
- **Game Center** para las clasificaciones y los rankings de la cuadrícula diaria.
- **Firebase** (Analytics, Remote Config y App Check) para saber qué funciones se usan y mantener justo el reto diario.
- **RevenueCat** con StoreKit para el desbloqueo único.
- **iCloud** para mantener las preferencias y el progreso sincronizados entre dispositivos.

## Soporte

¿Algo no funciona, o tienes una idea para Hue9? Escríbeme con el botón de abajo. Dime tu dispositivo y la versión de iOS, y qué ajustes de accesibilidad usas, si usas alguno.
