1. para crear el proyecto vacío de React ingresar el siguiente comando en una consola nueva de cmd:
 npm create vite@latest pong-react-app -- --template react

2. instalar dependencias de proyecto ingresando los siguientes comandos en consola: 
cd pong-react-app
npm install

3. Asegurarse que la estructura de archivos del proyecto sea la siguiente: 
  pong-react-app/ 
└── src/ 
   ├── components/ # Carpeta para componentes 
   │ ├── GameCanvas.jsx 
   │ └── Scoreboard.jsx 
   ├── logic/ # Carpeta para la lógica no-React 
   │ ├── Ball.js 
   │ └── Paddle.js 
   ├── App.jsx # Componente principal 
   └── main.jsx # Punto de entrada (no lo toques)  

4: copiar el archivo pong-desarrollo.gemini.md dentro de la carpeta raiz del proyecto que es: pong-react-app.

5. abrir una nueva consola de cmd e ingresar el comando : cd pong-react-app
6. ejecutar Gemini CLI  ingresando a la consola de cmd: gemini
7. Iniciar sesión con su correo electrónico. 

8. Crear el código de "App.jsx" ingresando el prompt al Gemini CLI:  
 gemini -p pong-desarrollo.gemini.md -v componenteAGenerar=App


9. Copiar el código generado y pegarlo en el archivo  "src/App.jsx"

10. Crear el código de "ScoreBoard.jsx" ingresando el prompt al Gemini CLI:
gemini -p pong-desarrollo.gemini.md -v componenteAGenerar=Scoreboard

 
11. Copiar el código generado y pegarlo en el archivo  "src/components/Scoreboard.jsx"

12.Crear el código de "GameCanbvas.jsx" ingresando el prompt al Gemini CLI: 
  gemini -p pong-desarrollo.gemini.md -v componenteAGenerar=GameCanvas  

13. Copiar el código generado y pegarlo en el archivo  " src/components/GameCanvas.jsx "

14.Crear el código de "Paddle.js" ingresando el prompt al Gemini CLI: 
  gemini -p pong-desarrollo.gemini.md -v componenteAGenerar=Paddle  

15. Copiar el código generado y pegarlo en el archivo  "src/logic/Paddle.js"

16.Crear el código de "Ball.js" ingresando el prompt al Gemini CL 
  gemini -p pong-desarrollo.gemini.md -v componenteAGenerar=Ball  

17. Copiar el código generado y pegarlo en el archivo  "src/logic/Ball.js"

 
una vez que todos los archivos tengan su código ingresar en la consola cmd: 
18. npm run dev1