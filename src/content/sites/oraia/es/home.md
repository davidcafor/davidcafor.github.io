---
app: oraia
lang: es
page: home
path: apps/oraia/es
title: "Oraia: app para rezar cada día, con el Rosario y el Via Crucis"
description: "Oraia es una app para rezar cada día en iPhone: una oración diaria, el Rosario y el Via Crucis paso a paso, caminos guiados y un diario de oración privado."
tagline: Unos minutos de oración tranquila cada día.
image: ../../../../assets/sites/oraia-es.png
imageAlt: La pantalla de inicio de Oraia en un iPhone inclinado, con la tarjeta de la oración de la mañana y un botón para comenzar.
facts:
  - t: Oraciones
    d: Unas 490, cada una en español e inglés
  - t: Caminos guiados
    d: 22, con 5 novenas
  - t: Momentos
    d: Día, tiempos del año, Escritura, dormir, santos
  - t: Widget y Siri
    d: Widget, Live Activity, 4 App Intents
  - t: Pruebas
    d: 45 archivos de tests, más de 300 pruebas
  - t: Plataforma
    d: iPhone, iOS 17 o posterior
  - t: Hecha con
    d: Swift 6, SwiftUI, SwiftData
  - t: Precio
    d: Gratis, con Premium
  - t: Desde
    d: Septiembre de 2026
---

## Qué es Oraia

Oraia es una app para rezar cada día. Mucha gente quiere rezar con más constancia y lo deja porque hay demasiado donde elegir y nada que diga por dónde empezar. Oraia quita esa decisión: la abres y hoy ya tiene una oración esperándote, elegida según el momento del día y el tiempo del año. Rezas a tu ritmo y listo.

Cuando quieres más, el Rosario y el Via Crucis se explican y se rezan paso a paso. Hay 22 caminos guiados de unos minutos al día, cinco de ellos novenas (Espíritu Santo, Navidad, Sagrado Corazón, San José y Guadalupe), y puedes decirle a Oraia cómo te sientes para encontrar la oración adecuada para ese momento. Después de rezar, un diario privado guarda lo que se te quedó.

## Qué lleva dentro

- **Unas 490 oraciones**, cada una escrita en español y en inglés: 166 para el día, 122 de los tiempos del año, 52 de la Escritura, 45 de novenas, 42 promesas, 21 oraciones tradicionales, 19 para dormir y 18 sobre los santos.
- **22 caminos guiados**, con Adviento y Navidad disponibles este año y Cuaresma el próximo.
- **El Rosario y el Via Crucis**, con el texto propio de cada misterio y cada estación.
- **Un diario de oración**, con dictado, que se mantiene privado.
- **Oraciones leídas en voz alta** y una racha diaria suave que nunca castiga un día sin rezar.

## Cómo la hice

Empecé Oraia en septiembre de 2026 y es la app en la que más cuidado he puesto. Las oraciones no están escritas en el código: viven como paquetes de contenido en JSON con un manifiesto, y un script de Python de unas 280 líneas los revisa antes de cada versión. Cada oración necesita su texto, su traducción y su sitio en el calendario, y la app está hecha para fallar cerrada: si a una oración le falta algo, no se muestra.

El calendario litúrgico se calcula en el dispositivo en vez de leerse de una lista. La Pascua se calcula con aritmética de fechas y las demás fiestas son desplazamientos desde ella (el Miércoles de Ceniza es 46 días antes, Pentecostés 49 días después), así que Oraia conoce el tiempo litúrgico de cualquier año. Cada oración es permanente, de temporada o ligada a una fiesta, y un pequeño selector decide qué mostrar hoy.

Tus datos se guardan con SwiftData y tu iCloud privado, con una alternativa en el dispositivo si iCloud no está disponible. La app tiene 45 archivos de tests y más de 300 pruebas, calendario incluido.

El diseño sigue una paleta cálida y tranquila de pergamino y dorado de luz de vela, con tipografía con serifa para las oraciones, para que se parezca más a un devocionario que a un feed.

## Qué usa

- **SwiftUI** y **SwiftData**, escritas en **Swift 6**, con **CloudKit** (base de datos privada) para mantener tus datos sincronizados.
- **WidgetKit**, **App Intents** y **Live Activities** para el widget, Siri y la pantalla de bloqueo.
- **Spotlight** para encontrar oraciones desde la búsqueda del iPhone.
- **Speech** y **AVFoundation** para dictar en el diario y leer las oraciones en voz alta.
- **HealthKit**, opcional, para guardar el tiempo de oración como minutos de atención plena.
- **RevenueCat** con StoreKit para Premium.

## Soporte

Para recibir ayuda con Oraia, usa el botón de abajo. Incluye la versión de la app, la versión de iOS y qué ha pasado. Por favor, no envíes entradas privadas del diario, contraseñas ni datos de pago.

Las suscripciones se gestionan en Ajustes de iOS → tu nombre → Suscripciones, y los reembolsos se piden a Apple en [reportaproblem.apple.com](https://reportaproblem.apple.com/). Para borrar tus datos de oración, ve a Perfil → Borrar mis datos en la app.
