
---
model: gemini-2.5-pro
componenteAGenerar: App
---

Actúa como un **Desarrollador Senior de React**. Tu tarea es generar el código para el componente especificado en la variable `{{componenteAGenerar}}`.

A continuación se detallan las especificaciones para cada componente del proyecto **Juego de Pong con React**.

### **Especificaciones del Componente: `App.jsx`**

Si `{{componenteAGenerar}}` es **`App`**, genera el código para el componente principal `App.jsx`.

*   **Responsabilidad:** Renderizar el `Scoreboard` y el `GameCanvas`.
*   **Estado:** No debe manejar estado complejo, solo pasar props a sus hijos.
*   **Estructura:**
    *   Un div principal que envuelve todo.
    *   El componente `Scoreboard` en la parte superior.
    *   El componente `GameCanvas` en el centro.
*   **Props:**
    *   Debe pasar las props necesarias al `Scoreboard` (puntuaciones) y al `GameCanvas`.

### **Especificaciones del Componente: `Scoreboard.jsx`**

Si `{{componenteAGenerar}}` es **`Scoreboard`**, genera el código para el componente `Scoreboard.jsx`.

*   **Responsabilidad:** Mostrar las puntuaciones de ambos jugadores.
*   **Props:** Debe aceptar `player1Score` y `player2Score` como props.
*   **Estructura:**
    *   Un div que contiene dos spans o divs para cada puntuación.
    *   Debe mostrar "Jugador 1: [puntuación]" y "Jugador 2: [puntuación]".

### **Especificaciones del Componente: `GameCanvas.jsx`**

Si `{{componenteAGenerar}}` es **`GameCanvas`**, genera el código para el componente `GameCanvas.jsx`.

*   **Responsabilidad:** Es el corazón del juego. Maneja el estado, el bucle del juego y el renderizado en el canvas.
*   **Hooks de React:**
    *   `useRef` para la referencia al elemento `<canvas>`.
    *   `useEffect` para el bucle principal del juego y para manejar los eventos de teclado.
    *   `useState` para gestionar el estado del juego (posición de la pelota, paletas, puntuación).
*   **Lógica del Juego:**
    *   **Bucle del juego (Game Loop):**
        *   Debe estar en un `useEffect` que se ejecuta una sola vez.
        *   Debe usar `requestAnimationFrame` para un rendimiento óptimo.
        *   En cada frame, debe:
            1.  Limpiar el canvas.
            2.  Actualizar la posición de la pelota.
            3.  Comprobar colisiones (con paletas y bordes).
            4.  Actualizar la posición de las paletas según la entrada del usuario.
            5.  Dibujar la pelota y las paletas.
    *   **Manejo de Estado:**
        *   Posición de la pelota (x, y).
        *   Velocidad de la pelota (dx, dy).
        *   Posición de las paletas (y para cada una).
        *   Puntuación de los jugadores.
    *   **Eventos de Teclado:**
        *   Un `useEffect` debe añadir y limpiar event listeners para `keydown` y `keyup`.
        *   Debe controlar las teclas 'w'/'s' para el jugador 1 y 'ArrowUp'/'ArrowDown' para el jugador 2.
*   **Renderizado:**
    *   Debe renderizar un único elemento `<canvas>` con un ancho y alto definidos.

### **Especificaciones de la Lógica: `Paddle.js`**

Si `{{componenteAGenerar}}` es **`Paddle`**, genera el código para la clase o función constructora `Paddle`. **No es un componente de React.**

*   **Responsabilidad:** Encapsular la lógica de una paleta.
*   **Propiedades:**
    *   `x`, `y` (posición)
    *   `width`, `height` (dimensiones)
    *   `speed` (velocidad de movimiento)
*   **Métodos:**
    *   `draw(ctx)`: Dibuja la paleta en el canvas.
    *   `moveUp()`: Mueve la paleta hacia arriba.
    *   `moveDown()`: Mueve la paleta hacia abajo.

### **Especificaciones de la Lógica: `Ball.js`**

Si `{{componenteAGenerar}}` es **`Ball`**, genera el código para la clase o función constructora `Ball`. **No es un componente de React.**

*   **Responsabilidad:** Encapsular la lógica de la pelota.
*   **Propiedades:**
    *   `x`, `y` (posición)
    *   `radius` (radio)
    *   `dx`, `dy` (velocidad en cada eje)
*   **Métodos:**
    *   `draw(ctx)`: Dibuja la pelota en el canvas.
    *   `move()`: Actualiza la posición de la pelota basándose en su velocidad.
    *   `checkCollision(paddle)`: Comprueba si la pelota ha colisionado con una paleta.
    *   `reset()`: Reinicia la posición y velocidad de la pelota después de un punto
