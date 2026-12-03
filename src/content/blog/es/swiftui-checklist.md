---
title: "Mi checklist previa al lanzamiento de una app SwiftUI"
description: "La lista que repaso antes de cada envío a la App Store: Dynamic Type, modo oscuro, localización, pantallas pequeñas, etiquetas de privacidad y notas de revisión."
pubDate: 2026-11-12
tags: ["SwiftUI", "Publicar"]
sample: true
---
**En breve:** la mayoría de builds rechazadas y reseñas de una estrella salen de las mismas pocas cosas. Una checklist las atrapa en veinte minutos.

## Diseño

- Tamaño máximo de Dynamic Type en el iPhone más pequeño soportado.
- Modo oscuro y el ajuste *Aumentar contraste*.
- Horizontal en iPad, incluido Split View.

## Contenido

- Todas las cadenas localizadas, también las capturas de la App Store.
- Reglas de plurales revisadas en idiomas con más de dos formas.

## Tienda

- Las etiquetas de privacidad coinciden con lo que la app hace de verdad.
- Las notas de revisión explican lo que requiere cuenta o compra para verse.

```swift
// Una forma rápida de ver los extremos
#Preview { ContentView().environment(\.dynamicTypeSize, .accessibility5) }
```
