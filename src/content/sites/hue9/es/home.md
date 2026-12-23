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
    d: 4, más reto diario y modo zen
  - t: Temas
    d: 5, con Atelier para jugar con poca luz
  - t: Pruebas de accesibilidad
    d: 14 auditorías, más pruebas con texto grande
  - t: Idiomas de la app
    d: "6"
  - t: Plataformas
    d: iPhone y iPad, iOS 17.6 o posterior
  - t: Hecha con
    d: Swift 6, SwiftUI
  - t: Precio
    d: Nivel Fácil incluido, compra única de Hue9 Pro
  - t: Desde
    d: Enero de 2026
---

## Qué es Hue9

Hue9 es un sudoku de colores: cada uno de los nueve valores es un color en lugar de un número. Las mismas reglas y la misma lógica, pero el tablero se lee como un dibujo y no como una hoja de cálculo. Las apps de sudoku suelen estar llenas de números, cronómetros y anuncios, y yo quería una que se sintiera tranquila y que pudiera jugar cualquiera, también quien no distingue bien los colores.

Tiene cuatro dificultades, un reto diario que todo el mundo juega el mismo día y un modo zen sin cronómetro, sin puntos y sin contador de errores. Puedes usar notas a lápiz, pistas y deshacer, y cada tablero tiene una única solución.

## Cómo se juega a un sudoku con colores

Las reglas son las de siempre. Hay que rellenar la cuadrícula de 9×9 para que cada fila, cada columna y cada caja de 3×3 contenga los nueve colores una sola vez. Toca una casilla vacía y luego un color. No hay que hacer cuentas, ni en este sudoku ni en ninguno.

Si es el primero que haces, empieza por [Cómo jugar al sudoku de colores](/es/blog/how-to-play-color-sudoku/), una guía corta con los dos movimientos que resuelven la mayoría de tableros fáciles.

## Qué añade Hue9 Pro

La descarga incluye el nivel Fácil, el modo zen, el modo símbolos, tu racha y la opción de compartir un tablero terminado. Hue9 Pro es una compra única, sin suscripción. Añade:

- Los niveles Medio, Difícil y Experto.
- El reto diario y sus clasificaciones.
- Cuatro temas más: Vanguard, Obsidian, Spectrum y Atelier, cuyo modo oscuro está pensado para jugar con poca luz.
- Los estilos de tablero Air y Zen.
- Dos protecciones de racha al mes en vez de una.

Hay 54 logros de Game Center. Para algunos hace falta Hue9 Pro.

## Accesibilidad

Es en lo que más trabajo he puesto de todo Hue9, y está integrada en el juego en vez de añadida encima.

- **Modo símbolos:** cada uno de los nueve colores tiene su propia forma. También se activa solo cuando está activo *Diferenciar sin color* de iOS.
- **VoiceOver:** cada casilla se lee con su fila, su columna, su valor y sus notas, y se anuncia un movimiento incorrecto.
- **Tamaño de texto:** los diseños se adaptan a los tamaños de letra de accesibilidad más grandes.
- **Más contraste, Reducir movimiento** y un modo zen sin cronómetro ni puntos.
- Comprobado con pruebas unitarias, 14 pruebas de interfaz con la auditoría de accesibilidad y mucho juego con VoiceOver activado. Lo conté en [Accesibilidad en un juego de colores: modo símbolos y VoiceOver en SwiftUI](/es/blog/accessibility-in-a-color-game/).

## Cómo la hice

Empecé Hue9 en enero de 2026 como un pequeño proyecto de tardes y lo fui puliendo, con más de 150 commits hasta ahora, hasta que se sintió tranquilo de jugar. Los tableros se generan en el dispositivo con un resolvedor con máscaras de bits que rellena la cuadrícula y quita casillas comprobando que queda exactamente una solución, así que siempre hay un puzle justo esperando, incluso sin conexión. Las pistas iniciales tienen simetría rotacional, que es lo que hace agradable un tablero.

La accesibilidad marcó el diseño desde el primer boceto: todo estado que muestra el color tiene también una segunda señal, una forma, una posición, un sonido o una palabra. Los cinco temas (Rams, Vanguard, Obsidian, Spectrum y Atelier) se prueban para que el texto mantenga un contraste de 4,5:1 en cada uno.

## Qué usa

- **SwiftUI** para toda la interfaz, escrita en **Swift 6**.
- **Game Center** para los logros, las clasificaciones y los rankings del reto diario.
- **Firebase** (Analytics, Remote Config y App Check) para saber qué funciones se usan y mantener justo el reto diario.
- **RevenueCat** con StoreKit para el desbloqueo único.
- **iCloud** para mantener las preferencias y el progreso sincronizados entre dispositivos.

## Preguntas frecuentes

### ¿Puedo jugar si soy daltónico?

Sí. Activa el modo símbolos y cada color muestra también su propia forma, así que puedes resolver el tablero entero sin distinguir los colores. Lo explico en [Sudoku para personas con daltonismo](/es/blog/sudoku-for-color-blind-players/).

### ¿Hue9 tiene anuncios?

No. No hay anuncios en ninguna parte del juego.

### ¿Funciona sin conexión?

Sí. Los tableros de las cuatro dificultades se generan en tu dispositivo. El reto diario sí necesita conexión, porque todo el mundo recibe el mismo puzle y las clasificaciones son compartidas.

### ¿Hay que pagar una suscripción?

No. El nivel Fácil viene incluido con la descarga. Hue9 Pro es una compra única que añade los niveles Medio, Difícil y Experto, el reto diario y más temas y estilos de tablero.

### ¿Se puede jugar sin cronómetro?

Sí. El modo zen quita el cronómetro, los puntos y el contador de errores.

## Soporte

¿Algo no funciona, o tienes una idea para Hue9? Escríbeme con el botón de abajo. Dime tu dispositivo y la versión de iOS, y qué ajustes de accesibilidad usas, si usas alguno.
