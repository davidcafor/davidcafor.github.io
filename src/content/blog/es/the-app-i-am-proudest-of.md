---
title: "La mejor app que he hecho casi no tiene usuarios"
description: "Un recorrido técnico por Oraia: calendario litúrgico con enteros, contenido validado, SwiftData con iCloud, y por qué una buena app de oración no se encuentra."
pubDate: 2026-12-05
tags: ["Oraia", "SwiftData", "ASO", "Indie"]
image: ../../../assets/sites/oraia-es.png
imageAlt: Oraia en un iPhone después de rezar, con la pregunta del día y un botón para escribir en el diario.
---
**En breve:** Oraia es la app en la que más ingeniería he puesto y la que creo que mejor está hecha. Casi no tiene usuarios. Este artículo tiene dos mitades: cómo funciona por dentro y por qué creo que la buena ingeniería nunca iba a bastar para que la encuentren.

## Qué es

Una app de oración cristiana diaria para iPhone. La abres y hoy ya tiene una oración esperándote, elegida según el momento del día y el tiempo del año. Tiene también el Rosario y el Via Crucis paso a paso, caminos guiados, un diario privado y unas 490 oraciones, cada una en inglés y en español. La empecé a finales de septiembre de 2026. Tiene unos 190 commits y 45 archivos de tests con más de 300 pruebas.

## Por qué la considero mi mejor trabajo

No por la lista de funciones. Por tres decisiones que defendería en cualquier revisión de código.

### 1. El contenido es dato, y el dato tiene compilador

Las oraciones no son cadenas en Swift. Son paquetes JSON (diarias, tiempos del año, novenas, Escritura, santos, dormir, tradicionales, caminos...), un archivo por paquete e idioma, con un **manifiesto** aparte que clasifica cada oración. Una oración se compone de pasos tipados (Escritura, silencio, reflexión y otros). Un paso de silencio o de reflexión necesita una indicación visible y una pausa de entre 5 y 300 segundos.

Un validador en Python de 280 líneas es el compilador de esos datos. Se ejecuta antes de cualquier compilación y sale con error si encuentra:

- una oración en inglés sin su gemela en español, o que difieran en categoría, momento del día, número de pasos o tipos de paso;
- una oración que está en el catálogo pero no en el manifiesto (saldría sin clasificar), o al revés;
- una oración de temporada o de fiesta sin ventana, o una fiesta de más de tres días;
- un paso de Escritura sin registro de procedencia, o cuya referencia difiere de su atribución;
- un camino guiado que repite una sesión o que dura menos de tres días.

También da avisos para lo que necesita a un editor y no a una máquina, como una oración marcada como compartida que menciona vocabulario solo católico. La idea es que una traducción que falta o una fiesta que dura tres semanas ya no puedan llegar a un usuario.

### 2. Todo lo desconocido falla cerrado

`ContentEligibilityPolicy` es el único sitio que decide si un contenido puede mostrarse a una persona según su tradición. Todas las pantallas le preguntan: Hoy, la biblioteca, los enlaces directos, Spotlight. Una clasificación vacía significa **nunca elegible**. En `Availability`, un tipo con fecha pero sin ventana se oculta en lugar de mostrarse todos los días:

```swift
func isActive(on date: CivilDate) -> Bool {
    guard let window else { return kind == .permanent }
    return window.contains(date)
}
```

En una app de oración, mostrar lo que no toca es peor que no mostrar nada.

### 3. El calendario es aritmética de enteros, no `Calendar`

Las fechas litúrgicas son fáciles de equivocar con sutileza, así que saqué el calendario del sistema del dominio. `CivilDate` es un año, un mes y un día sin hora ni zona horaria. Un `Date` solo se convierte en `CivilDate` en el borde, en la zona horaria del usuario y con un calendario gregoriano explícito, de modo que un dispositivo con calendario budista o islámico no pueda mover una fiesta. Los números de día usan los algoritmos de fechas civiles de Howard Hinnant.

Las fiestas móviles son anclas más desplazamientos con signo desde eventos calculados:

```swift
DateAnchor(.easter, offsetDays: -46)   // Miércoles de Ceniza
DateAnchor(.easter, offsetDays: -2)    // Viernes Santo
DateAnchor(.easter, offsetDays:  49)   // Pentecostés
```

Una ventana puede empezar un año y acabar el siguiente (de Navidad al Bautismo del Señor), y `contains` comprueba el año anterior, el actual y el siguiente para cubrirlo. Cuando hay varias cosas activas el mismo día, la regla es fija: una fiesta gana a un tiempo, un tiempo gana a la rotación normal y una prioridad editorial desempata.

Los tests fijan esto a fechas publicadas: la Pascua de 2024 a 2030, el inicio de Adviento durante cinco años, el Bautismo del Señor durante cuatro. Hay además un test de barrido de todo el calendario. El validador tiene su propia copia de los mismos cálculos en Python, así que los datos y la app se comprueban con dos implementaciones independientes.

La «oración del día» tampoco es aleatoria. `DailyRotationPicker` toma los días enteros desde un origen fijo, módulo el tamaño del conjunto, sobre un conjunto en orden estable. Mismo día, misma oración, aunque reabras la app, y sin un reinicio el 1 de enero que repita una elección.

## El trabajo con la plataforma

- **Persistencia:** SwiftData, con una base de datos privada de CloudKit para que el progreso, el diario y los favoritos acompañen a la persona en todos sus dispositivos. El contenedor se crea con una cadena de alternativas: el almacén de iCloud, luego el mismo almacén sin iCloud y, por último, en memoria, de modo que un fallo abre la app en lugar de cerrarla al arrancar. Los tests usan siempre un almacén local.
- **Cola de presentaciones:** las celebraciones, la pantalla de cierre, una oración abierta desde un enlace, el diario de Siri, «Novedades» y la petición de valoración pueden querer la pantalla a la vez. Pasan por una sola cola con prioridades que espera un número de comprobaciones tranquilas antes de presentar, y nunca se abre encima de una oración que alguien está rezando.
- **Widgets:** la app escribe una sola instantánea `Codable` en un App Group, con una agenda de las próximas oraciones, para que el widget cambie con la hora del día sin que la app esté en marcha.
- **Integración con el sistema:** App Intents (empezar la oración de hoy, racha, versículo del día, escribir en el diario), una Live Activity, indexado de oraciones en Spotlight, lectura en voz alta construida con un guion y una línea de tiempo sobre AVFoundation, dictado en el diario con Speech y minutos de atención plena opcionales en Salud.

## Por qué casi nadie la encuentra

Ahora, la mitad incómoda. Mi teoría de trabajo, de más a menos importante:

1. **Optimicé el producto y no el embudo.** Cada hora fue a la app. Casi ninguna fue a cómo alguien que busca «cómo rezar el Rosario» acaba delante de ella. En el App Store eso es un problema de metadatos (título, subtítulo, palabras clave, capturas), y lo traté como un añadido.
2. **La categoría tiene un líder con mucho dinero.** La prensa cuenta que [Hallow levantó una ronda de 40 millones de dólares](https://fortune.com/2021/11/03/catholic-prayer-app-hallow-gets-40-million-in-funding/) y después [llegó al top 10 del App Store](https://aleteia.org/2023/05/20/hallow-becomes-first-prayer-app-to-reach-top-10-in-app-store/). No voy a ganar de frente una pelea por palabras genéricas contra eso.
3. **La demanda es estacional y con picos.** Firmas de analítica del App Store han escrito sobre [un pico previsible en Cuaresma para las apps de oración](https://appfigures.com/resources/insights/hallow-lent-surge-prayer-app-revenue). Una app que sale en la parte tranquila del año y no tiene plan para el pico llega al mercado en su peor día.
4. **Mi público no está donde estamos los desarrolladores indie.** Quien reza no sigue cuentas de desarrolladores. Los canales que conozco son los equivocados para este producto.
5. **La calidad es invisible antes de descargar.** Un validador, un calendario probado al día y una cadena de alternativas no salen en una captura. Lo que me enorgullece se nota después de instalar, y el embudo pierde a la gente antes.

## Qué voy a hacer ahora

Voy a tratar el descubrimiento como un problema de ingeniería con mediciones:

- **Una casa en la web** para la app, en inglés y español, para que los buscadores tengan algo que posicionar para las búsquedas de cola larga (Rosario paso a paso, Via Crucis, nombres de novenas).
- **Una auditoría de ASO por tienda.** El plan es usar IA para leer las fichas de las apps de la competencia y extraer las palabras clave que trabajan, y compararlas con el campo de palabras clave de 100 caracteres, el título y subtítulo de 30 caracteres y las tres primeras capturas de Oraia, en inglés y en español para España y Estados Unidos. El objetivo es encontrar términos con demanda real y menos competencia, no perseguir las palabras de cabeza.
- **Plan para el calendario.** El Miércoles de Ceniza de 2027 es el 10 de febrero y la app ya tiene un camino de Cuaresma. La ficha, las capturas y el contenido deben estar listos antes de esa fecha, no después.
- **Medir el embudo en App Store Connect:** impresiones, visitas a la ficha, conversión a descarga y retención por cohorte. Cada cambio lleva fecha, para saber cuál movió un número.
- **Escribir y compartir lo que aprendo**, como este artículo. Si haces apps, la lección de este es: dale al embudo el mismo tiempo de ingeniería que al producto.

Contaré los resultados, buenos o malos.

[Ver Oraia →](/apps/oraia/es/)
