---
app: hue9
lang: es
page: home
path: apps/hue9/es
title: "Hue9: Sudoku de colores para iPhone y iPad"
description: "Hue9 es un sudoku de colores para iPhone y iPad: nueve colores en vez de números, reto diario, modo zen y un modo símbolos para jugar con daltonismo."
tagline: Sudoku con nueve colores en lugar de números.
image: ../../../../assets/sites/hue9.png
imageAlt: Un tablero de Hue9 en modo símbolos en un iPhone, con nueve colores y una forma distinta para cada uno.
facts:
  - t: Plataformas
    d: iPhone y iPad, iOS 17.6 o posterior
  - t: Hecha con
    d: Swift 6, SwiftUI
  - t: Accesibilidad
    d: VoiceOver, modo símbolos, texto grande, menos movimiento
  - t: Idiomas
    d: Inglés, español, alemán, francés, japonés, chino
  - t: Precio
    d: Gratis, con un desbloqueo único
  - t: Desde
    d: Enero de 2026
---

## Qué es Hue9

Hue9 es un sudoku de colores: cada uno de los nueve valores es un color en lugar de un número. Las mismas reglas y la misma lógica, pero el tablero se lee como un dibujo y no como una hoja de cálculo. Tiene cuatro dificultades, una cuadrícula diaria que todo el mundo juega el mismo día y un modo zen sin cronómetro, sin puntos y sin contador de errores.

El color nunca es la única forma de jugar. El modo símbolos da a cada color su propia forma, VoiceOver lee cada casilla con su fila, su columna y sus notas, el texto crece con el tamaño de letra del sistema y, con Reducir movimiento, las animaciones se cambian por fundidos suaves. Por eso es un sudoku que también se puede jugar con daltonismo.

## Accesibilidad

Le dediqué más trabajo que a cualquier otra cosa de Hue9, y está dentro del juego en lugar de añadida por encima.

- **Modo símbolos:** cada uno de los nueve colores tiene su propia forma. También se activa solo cuando está activado *Diferenciar sin color* en iOS.
- **VoiceOver:** cada celda se lee con su fila, su columna, su valor y sus notas, y un movimiento incorrecto se anuncia.
- **Tamaño de letra dinámico:** el diseño se adapta a los tamaños de texto de accesibilidad más grandes.
- **Más contraste, Reducir movimiento** y un modo zen sin cronómetro ni puntos.
- Comprobado con tests unitarios, 14 tests de interfaz con la auditoría de accesibilidad y mucho juego con VoiceOver activado. Lo conté en [Un juego hecho de colores y los jugadores que no los distinguen](/es/blog/accessibility-in-a-color-game/).

## Cómo la hice

Empecé Hue9 en enero de 2026 como un proyecto pequeño de las tardes y la fui puliendo hasta que jugar se sintiera tranquilo. Los tableros se generan en el propio dispositivo y se comprueba que tengan una única solución, así que siempre hay un puzzle justo esperando, incluso sin conexión.

La accesibilidad marcó el diseño desde el primer boceto: todo lo que muestra el color tiene también una segunda pista, una forma, una posición, un sonido o una palabra. La probé con VoiceOver, texto grande y más contraste en iPhone y iPad.

## Qué usa

- **SwiftUI** para toda la interfaz, escrita en **Swift 6**.
- **Game Center** para las clasificaciones y el ranking de la cuadrícula diaria.
- **Firebase** (Analytics, Remote Config y App Check) para saber qué funciones se usan y mantener justo el reto diario.
- **RevenueCat** con StoreKit para el desbloqueo único.
- **iCloud** para mantener las preferencias y el progreso sincronizados entre dispositivos.

## Soporte

¿Algo no funciona o tienes una idea para Hue9? Escríbeme con el botón de abajo. Dime tu dispositivo y tu versión de iOS y, si usas alguno, qué ajustes de accesibilidad.
