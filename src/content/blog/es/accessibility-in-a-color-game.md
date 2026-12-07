---
title: "Un juego hecho de colores y los jugadores que no los distinguen"
description: "Hice un sudoku donde cada número es un color. Luego tuve que responder una pregunta sencilla: ¿qué pasa si no ves la diferencia? Así dio forma la accesibilidad a Hue9."
pubDate: 2026-11-18
updatedDate: 2026-12-06
tags: ["Accesibilidad", "Hue9", "iOS"]
---
**En breve:** Hue9 es un sudoku con nueve colores en lugar de números. Si el color es todo el juego, el color no puede ser la única forma de jugarlo. Por eso cada color tiene una segunda pista, y le dediqué más tiempo a eso que a cualquier otra cosa.

## La pregunta que no podía saltarme

La idea de Hue9 era sencilla: coger el sudoku y cambiar los números por colores. El tablero deja de parecer una hoja de cálculo y pasa a parecer un dibujo.

Y entonces, la pregunta obvia: ¿qué pasa con alguien que no distingue dos de esos colores? Aproximadamente uno de cada doce hombres tiene alguna forma de daltonismo. En un juego donde todo el tablero es color, eso no es un caso raro. Es mucha gente que abriría la app, vería una cuadrícula borrosa y la cerraría.

Decidí pronto que esto no era una función para añadir al final. Tenía que marcar el diseño desde el primer boceto.

## Una regla: el color nunca va solo

La regla que me puse es fácil de decir y difícil de cumplir: **todo lo que muestra el color tiene que mostrarse también de otra forma.** Una forma, una posición, un sonido o una palabra.

Esa regla se convirtió en un conjunto de funciones:

- **Modo símbolos.** Cada color tiene su propia forma. Un toque y el tablero se lee en símbolos. El puzle es exactamente el mismo; solo cambia cómo se representa. Es la función que hace Hue9 jugable con daltonismo.
- **VoiceOver que de verdad lee el tablero.** Cada casilla se lee en voz alta con su fila, su columna y sus notas, algo como «fila 3, columna 5, coral», en vez de un «botón» perdido.
- **Tamaño de letra dinámico.** El texto crece con el tamaño que hayas elegido en iOS, y el diseño crece con él.
- **Reducir movimiento.** Si le pides a tu iPhone menos movimiento, Hue9 cambia sus animaciones por fundidos suaves.
- **Modo zen.** Sin cronómetro, sin puntos y sin contador de errores, para los días en que la presión es la barrera.

Lo probé todo con VoiceOver, texto grande y más contraste, en iPhone y en iPad. No una vez al final: durante todo el desarrollo.

## Lo que no esperaba

La accesibilidad mejoró el juego para todos. El modo símbolos acabó gustando también a gente con visión del color perfecta, porque las formas se escanean más rápido que los tonos. Las etiquetas claras de VoiceOver me obligaron a ponerle nombre a cada parte del tablero, y eso simplificó toda la interfaz. El movimiento tranquilo hizo que el juego se sintiera más tranquilo.

Eso es lo que le diría a cualquier desarrollador indie: no haces accesibilidad *para* un grupo pequeño perdiendo algo para el resto. Normalmente acabas con un producto mejor.

## Si quieres probarlo

Hue9 es gratis, con un desbloqueo único, en iPhone y iPad. Activa el modo símbolos desde los ajustes y mira cómo cambia el mismo tablero.

[Ver Hue9 →](/apps/hue9/es/)

Si juegas con lector de pantalla, con texto grande o con daltonismo, me encantaría saber qué te sigue estorbando. El botón de soporte de la página de la app llega directo a mí.
