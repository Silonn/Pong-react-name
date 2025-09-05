---
# Configuración del modelo y la temperatura para la creatividad controlada.
model: gemini-pro
temperature: 0.5

# Definición de múltiples variables para alimentar el prompt.
# Estas variables describen los requisitos del proyecto de software.
vars:
  - projectName: 'Juego de Pong con React'
  - mainTechnology: 'React'
  - gameDescription: >
      Un clásico juego de Pong para dos jugadores en el navegador. 
      Incluirá dos paletas controladas por el teclado (teclas 'W'/'S' para el jugador 1 y 'Flecha Arriba'/'Flecha Abajo' para el jugador 2), 
      una pelota que rebota en las paletas y los límites superior/inferior, y un sistema de puntuación que se actualiza cuando la pelota supera a una paleta.
  - coreFeatures: |
      - Renderizado del juego en un elemento <canvas> de HTML5.
      - Dos paletas (Paddles) controladas por los jugadores.
      - Una pelota (Ball) con movimiento y lógica de colisión.
      - Un marcador (Scoreboard) que muestra la puntuación.
      - Lógica para reiniciar el juego después de cada punto.
  - techStack: |
      - React (Hooks: useState, useEffect, useRef, useCallback).
      - HTML5 Canvas para el renderizado del juego.
      - CSS para el diseño y la maquetación general.
      - Vite como entorno de desarrollo y empaquetador.
  - outputFormat: >
      Un documento de arquitectura de software en formato Markdown. 
      Este documento debe ser detallado, bien estructurado y, crucialmente, 
      debe estar formateado como un archivo `GEMINI.md` válido que pueda ser utilizado 
      posteriormente para generar el código de cada componente individual.

---
# INSTRUCCIONES PARA GEMINI

Actúa como un **Arquitecto de Software Senior** experto en desarrollo de videojuegos web con React.
Tu tarea es tomar los requisitos definidos en las variables (`{{projectName}}`, `{{gameDescription}}`, etc.) y generar un **Documento de Arquitectura de Software** completo.

**El formato de salida es CRÍTICO:**
El documento resultante debe ser un archivo `.md` que siga la estructura de un `GEMINI.md`. Esto permitirá que un desarrollador use tu documento de arquitectura directamente con la CLI de Gemini para generar el código de cada parte del proyecto.

El documento de arquitectura debe incluir las siguientes secciones:

1.  **`---` (Frontmatter):**
    * Define un `model` (gemini-pro).
    * Define una variable `componenteAGenerar` que el desarrollador podrá cambiar para solicitar el código de `App`, `GameCanvas`, `Paddle`, `Ball` o `Scoreboard`.

2.  **Prompt Principal (Después del Frontmatter):**
    * Una instrucción clara para que Gemini actúe como un desarrollador de React y genere el código para el `{{componenteAGenerar}}`.
    * Debe incluir **especificaciones detalladas** para cada componente dentro de bloques de comentarios condicionales o una estructura similar, para que el prompt sepa qué hacer para cada valor de `componenteAGenerar`.

### **Estructura de Componentes a Detallar:**

* **`App.jsx`**: El componente principal que renderiza el `GameCanvas` y el `Scoreboard`.
* **`Scoreboard.jsx`**: Un componente simple que recibe y muestra las puntuaciones de los jugadores.
* **`GameCanvas.jsx`**: El componente más importante.
    * Utilizará `useRef` para acceder al elemento `<canvas>`.
    * Contendrá el **bucle principal del juego** (`game loop`) dentro de un `useEffect`.
    * Gestionará el estado completo del juego (posición de las paletas, posición de la pelota, puntuaciones).
    * Manejará los eventos de teclado para el control de las paletas.
* **`Paddle.js` (Lógica):** Una clase o función constructora para manejar la lógica y el dibujado de las paletas. No es un componente de React.
* **`Ball.js` (Lógica):** Una clase o función constructora para la lógica de movimiento, colisiones y dibujado de la pelota. No es un componente de React.

Asegúrate de que la explicación para cada componente en el documento de arquitectura sea lo suficientemente detallada para que la posterior generación de código sea precisa.
