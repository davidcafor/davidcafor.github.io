---
title: "Un juego hecho de colores y los jugadores que no los distinguen"
description: "Hice un sudoku donde cada número es un color. Luego tuve que responder una pregunta sencilla: ¿qué pasa si no ves la diferencia? Así dio forma la accesibilidad a Hue9."
pubDate: 2026-11-18
updatedDate: 2026-12-06
tags: ["Accesibilidad", "Hue9", "iOS"]
---
**En breve:** Hue9 es un sudoku con nueve colores en lugar de números. Si el color es todo el juego, el color no puede ser la única forma de jugarlo. Por eso cada color tiene una segunda pista, y le dediqué más tiempo a eso que a casi cualquier otra cosa.

## La pregunta que no podía saltarme

La idea era sencilla: coger el sudoku y cambiar los números por colores. El tablero deja de parecer una hoja de cálculo y pasa a parecer un dibujo.

Y entonces, la pregunta obvia: ¿qué pasa con alguien que no distingue dos de esos colores? Aproximadamente uno de cada doce hombres tiene alguna forma de daltonismo. En un juego donde todo el tablero es color, eso no es un caso raro. Es mucha gente que abriría la app, vería una cuadrícula borrosa y la cerraría.

Decidí pronto que esto no era algo para añadir al final. Tenía que marcar el diseño desde el primer boceto.

## Una regla: el color nunca va solo

La regla que me puse es fácil de decir y difícil de cumplir: **todo lo que muestra el color tiene que mostrarse también de otra forma.** Una forma, una posición, un sonido o una palabra. Y se convirtió en esto:

- **Modo símbolos.** Cada uno de los nueve colores tiene su propia forma: círculo, cruz, rombo, doble barra, más, barra diagonal, cuadrado, estrella y triángulo. El puzle es exactamente el mismo; solo cambia cómo se representa. Además se activa solo si tu iPhone tiene activado *Diferenciar sin color* en los ajustes de accesibilidad, así que quien lo necesita no tiene que ir a buscarlo.
- **Errores que no son solo rojos.** Con los símbolos activados, un movimiento incorrecto no se marca solo con un tinte rojo, y VoiceOver lo dice en voz alta: «Movimiento incorrecto. La celda permanece vacía».
- **Un tablero que VoiceOver puede leer.** Cada casilla se anuncia con su posición, «Fila 3, columna 5», y después su contenido: «Vacía», «Valor 4, símbolo círculo», o «fijo» si venía con el puzle. Dice si la casilla está seleccionada, en una zona resaltada o con el mismo valor que la que elegiste. También lee las notas a lápiz, con el nombre de sus símbolos.
- **Tamaño de letra dinámico.** Con los tamaños de texto de accesibilidad más grandes, el diseño cambia en lugar de cortarse, y las acciones del final de la partida siguen al alcance.
- **Más contraste.** Cuando le pides a iOS más contraste, las zonas táctiles se hacen más grandes. Aparte, los colores de texto y botones de los cuatro temas se comprueban con tests unitarios contra la relación de contraste 4,5:1 para texto normal.
- **Reducir movimiento.** Las animaciones dan paso a fundidos suaves.
- **Modo zen.** Sin cronómetro, sin puntos y sin contador de errores, para los días en que la presión es la barrera.

## Probarlo de verdad

No quería decir nada de esto sin comprobarlo, así que forma parte del proyecto. Hay tests unitarios de cómo el tablero se describe a VoiceOver, tests del contraste de los temas y 14 tests de interfaz que pasan la auditoría de accesibilidad de Apple por las pantallas principales: el menú, los ajustes, la bienvenida, la pausa, las partidas guardadas y las pantallas de victoria y derrota. También hay un test con el tamaño de letra más grande. Y lo jugué con VoiceOver activado, que me enseñó más que cualquier test.

## Lo que no esperaba

La accesibilidad mejoró el juego para todos. El modo símbolos gusta también a gente con visión del color perfecta, porque las formas se escanean más rápido que los tonos. Ponerle nombre a cada parte del tablero para VoiceOver me hizo simplificar la interfaz. El movimiento más tranquilo hizo que el juego se sintiera más tranquilo.

Eso es lo que le diría a cualquier desarrollador indie: no haces accesibilidad *para* un grupo pequeño a costa del resto. Normalmente acabas con un producto mejor.

## Si quieres probarlo

Hue9 es gratis, con un desbloqueo único, en iPhone y iPad. Activa el modo símbolos en Ajustes y mira cómo cambia el mismo tablero.

[Ver Hue9 →](/apps/hue9/es/)

Si juegas con lector de pantalla, con texto grande o con daltonismo, me encantaría saber qué te sigue estorbando. El botón de soporte de la página de la app llega directo a mí.
