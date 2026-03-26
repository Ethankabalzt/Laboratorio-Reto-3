=====================================================
         INSTRUCCIONES PARA EJECUTAR EL SERVIDOR
=====================================================

REQUISITOS:
- Node.js instalado (descargar de https://nodejs.org/)

PASOS:
1. Abra Command Prompt (cmd) en la carpeta del proyecto
2. Ejecute el servidor:
   
   node server.js

3. Abra su navegador y vaya a:
   
   http://localhost:3000

4. Complete el formulario con:
   - Nombre (requerido)
   - Identificación (requerido)
   - Correo (requerido)

5. Haga clic en "Enviar" - los datos se guardarán en el servidor

ENDPOINTS DISPONIBLES:
- GET  http://localhost:3000/              (Abre el formulario)
- POST http://localhost:3000/submit        (Envía los datos)
- GET  http://localhost:3000/registros     (Ver todos los registros)

DETENER EL SERVIDOR:
- Presione Ctrl + C en el Command Prompt

CARACTERÍSTICAS:
✓ Formulario con validación
✓ Conexión en tiempo real con el servidor
✓ Almacenamiento de registros
✓ Respuesta visual en el navegador
✓ Logs en la consola (cmd)

=====================================================
