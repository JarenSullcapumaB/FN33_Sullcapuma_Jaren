# Pregunta 3: Búsqueda de universidades del Perú

## Cómo ejecutarlo en Visual Studio Code
1. Instala Node.js (versión LTS).
2. Descomprime el ZIP y en VS Code usa Archivo > Abrir carpeta > `universidades-peru`.
3. Abre Terminal > Nuevo terminal y ejecuta:

       npm install
       npm run dev

4. Abre http://localhost:5173

## Funcionamiento
- `useEffect` consulta la API una vez al cargar la página.
- El input actualiza el estado `busqueda`; React filtra y vuelve a pintar la lista sin recargar.
- Se muestra "Cargando..." mientras llega la respuesta y un mensaje de error con botón "Reintentar" si falla.

## .map() y key
`.map()` convierte cada universidad del arreglo en un elemento `<li>`.
`key` es un identificador único y estable entre elementos hermanos. React lo usa para saber
cuál se agregó, quitó o cambió de posición, y así actualiza solo lo necesario sin confundir
elementos. La API no entrega un id, por eso se combina nombre y dominio. No conviene usar el
índice del arreglo, porque al filtrar la posición de cada universidad cambia.

## ¿Por qué separar backend y frontend?
- **Responsabilidades claras:** el frontend muestra datos; el backend los obtiene y procesa.
- **Control de la API externa:** el backend puede guardar en caché, validar y dar una
  respuesta alternativa si la API falla o cambia su formato.
- **Seguridad:** las claves y las reglas de negocio quedan fuera del navegador.
- **CORS y HTTPS:** la API de referencia usa HTTP; un sitio HTTPS no puede llamarla
  directamente, pero sí a través de un backend propio.
- **Escalabilidad:** cada parte se desarrolla y despliega por separado, y el mismo backend
  sirve para web y móvil.

Nota: en este prototipo el proxy de Vite hace de intermediario solo en desarrollo.
En producción se necesitaría un backend (por ejemplo, con Node y Express).
