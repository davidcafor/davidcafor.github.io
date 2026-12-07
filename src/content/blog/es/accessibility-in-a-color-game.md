---
title: "Accesibilidad en un juego de colores: modo símbolos y VoiceOver en SwiftUI"
description: "Cómo Hue9 sigue siendo jugable cuando el color es todo el juego: un ajuste de tres estados, VoiceOver, tests de contraste y un motor de sudoku de solución única."
pubDate: 2026-11-18
updatedDate: 2026-12-06
tags: ["Accesibilidad", "SwiftUI", "Hue9", "iOS"]
image: ../../../assets/sites/hue9-es.png
imageAlt: Un tablero de Hue9 en modo símbolos en un iPhone, con nueve colores y una forma distinta para cada uno.
---
**En breve:** Hue9 cambia los números de un sudoku por nueve colores. Si el color lleva toda la información, el color nunca puede ser el único canal. Así se convirtió esa regla en código: un ajuste de tres estados, un puñado de valores de entorno de SwiftUI, una función que describe cada celda a VoiceOver y tests que fallan si alguien lo rompe.

## La regla, como invariante

Escribí una invariante antes de tocar la interfaz: **todo estado que el tablero muestra con color debe poder alcanzarse también por un segundo canal**: forma, posición, texto o sonido. Todo lo demás es consecuencia.

Aproximadamente uno de cada doce hombres tiene una deficiencia de visión del color, así que en un tablero donde los nueve valores son tonos, esto no es un caso límite.

## El modo símbolos es un enum de tres estados, no un booleano

Hue9 empezó con un booleano, y un booleano tiene un defecto: obliga al jugador a encontrar el ajuste. iOS ya expone la respuesta como *Diferenciar sin color*, disponible en SwiftUI como `\.accessibilityDifferentiateWithoutColor`. Así que la preferencia pasó a ser un enum:

```swift
enum BoardAppearancePreference: String, Codable, CaseIterable {
    case automatic   // sigue el ajuste del sistema
    case colors
    case symbols

    func showsSymbols(differentiateWithoutColor: Bool) -> Bool {
        switch self {
        case .automatic: differentiateWithoutColor
        case .colors:    false
        case .symbols:   true
        }
    }
}
```

Una instalación nueva empieza en `automatic` cuando el ajuste del sistema está activado, así que quien necesita símbolos los tiene desde el primer arranque sin buscar en ajustes. Dos detalles que importan:

- El booleano antiguo ya estaba publicado. `UserPreferences` mantiene un puente calculado `colorAccessibilityEnabled` y un `init(from:)` propio que migra el booleano guardado al nuevo enum, para que nadie pierda su elección al actualizar.
- Un `.symbols` explícito nunca se sobrescribe con el valor del sistema.

Las nueve formas son círculo, cruz, rombo, doble barra, más, barra diagonal, cuadrado, estrella y triángulo.

## Errores, selección y zonas táctiles

El rojo es el color de error más obvio y el peor para las deficiencias más comunes. Con los símbolos activados, la capa de error pasa de rojo a un trazo y un relleno derivados del color de texto principal del tema. Con VoiceOver en marcha, un movimiento incorrecto también se anuncia (`UIAccessibility.post(notification: .announcement, ...)`), igual que la celda a la que llegas. Donde la app dibuja un contorno para señalar una celda, como en el tutorial interactivo, el trazo se hace más grueso y discontinuo cuando *Diferenciar sin color* está activado, para que la pista no sea solo un tinte.

*Aumentar contraste* se lee de `\.colorSchemeContrast`. En ese modo las zonas táctiles de los controles crecen, y los temas usan roles derivados cuya opacidad está fijada para que el texto secundario siga superando su umbral.

## Una función describe una celda

La calidad de VoiceOver en una cuadrícula de 9×9 la decide lo que dice cada uno de sus 81 elementos. Lo puse en un único tipo puro para poder probarlo sin vistas:

```swift
enum BoardCellAccessibility {
    static func label(for cell: Cell) -> String            // "Fila 3, columna 5"
    static func value(for cell: Cell, showsValueSymbols: Bool) -> String
    static func valueWithState(for cell: Cell, ... isSelected: Bool,
                               isHighlighted: HighlightType,
                               isSameValue: Bool) -> String
}
```

- La **etiqueta** es la posición, empezando en uno: «Fila 3, columna 5».
- El **valor** es el contenido: «Vacía», «Valor 4, símbolo círculo», o «Valor 4, símbolo círculo, fijo» para una casilla dada.
- Las notas a lápiz se ordenan y se leen con el nombre de su símbolo cuando los símbolos están activados.
- El **estado** (seleccionada, en zona resaltada, mismo valor resaltado) se añade al valor, así la etiqueta se mantiene estable mientras el valor cambia.

Todas las cadenas pasan por `String(localized:)` con formatos como `accessibility.board.cell_position_format`, para que el orden de fila y columna pueda cambiar según el idioma. El mismo tablero se lee en inglés, español, alemán, francés, japonés y chino.

## Tamaño de letra dinámico, Reducir movimiento y el diseño

Con tamaños de texto de accesibilidad (`dynamicTypeSize.isAccessibilitySize`), varias filas pasan de apilarse en horizontal a hacerlo en vertical, se quita el espaciado entre letras y se levantan los límites de línea, en lugar de dejar que el texto se corte. Las animaciones leen `\.accessibilityReduceMotion` y se omiten o se reducen cuando está activado. El modo zen elimina por completo el cronómetro, los puntos y el contador de errores.

## Qué está probado

- Tests unitarios de la descripción para VoiceOver: posiciones desde uno, vacía, fija, notas ordenadas con nombres de símbolo y estado seleccionada.
- `ThemeContrastTests` carga los colores de los cuatro temas y comprueba que el contraste WCAG del texto sobre el fondo sea de 4,5:1 o más para el texto principal y secundario y para las etiquetas de botones, además de los roles derivados de Aumentar contraste, en claro y oscuro.
- 14 tests de interfaz ejecutan `performAccessibilityAudit()` sobre las pantallas principales (menú, ajustes, bienvenida, pausa, partida guardada, victoria y derrota), y otro corre con el tamaño de letra más grande y comprueba que las acciones de fin de partida siguen al alcance.

Nada de esto prueba que sea agradable para una persona real, así que también conviene jugar con VoiceOver activado y la pantalla apagada.

## El motor que hace justo el tablero

La accesibilidad también depende de que el puzle sea justo, porque quien usa un lector de pantalla no puede recorrer la cuadrícula con la vista buscando una pista. Los tableros se generan en el dispositivo:

1. Se rellena una solución completa con un solver de backtracking, empezando desde una primera fila barajada para que cada partida sea distinta.
2. Se quitan celdas en pares con simetría rotacional hasta llegar al número de pistas objetivo de la dificultad.
3. Se comprueba que el tablero sigue teniendo exactamente **una** solución, con el mismo solver en modo de conteo y un límite de dos (`hasUniqueSolution`).

El solver trabaja con máscaras de bits: cada fila, columna y bloque guarda una máscara de 9 bits con los valores usados, se propagan los *naked singles* hasta un punto fijo y se elige la siguiente celda con menos candidatos (mínimos valores restantes). Las asignaciones se registran para poder deshacerlas. Así, comprobar la unicidad es lo bastante barato como para hacerlo en el dispositivo mientras carga el tablero. Como solo hay una solución, una pista nunca tiene que adivinar y un «movimiento incorrecto» es un hecho, no una heurística.

## Lo que me llevo

Lo caro no fueron los símbolos. Fue decidir que la *descripción del tablero* es una pieza de primera clase del modelo, con su propio tipo, sus tests y su localización, en lugar de un `accessibilityLabel` repartido por las vistas. Una vez así, los símbolos, los anuncios y los estados salieron de ahí, y el juego mejoró también para jugadores sin ninguna deficiencia: las formas se escanean más rápido que los tonos.

[Ver Hue9 →](/apps/hue9/es/)
