# Mi CAS · portfolio — cómo editarlo

## Los archivos

| Archivo | ¿Lo tocas? | Qué es |
|---|---|---|
| `datos.js` | **Sí, solo este** | Todos tus textos, fechas, horas, fotos, reflexiones y evidencias |
| `index.html` | No | La estructura de la web |
| `estilos.css` | No | Colores, letras y animaciones |
| `app.js` | No | Todas las interacciones |

## Cómo cambiar cosas

1. Abre `datos.js` con cualquier editor de texto (VS Code, Bloc de notas, TextEdit…).
2. Cambia los textos que están entre comillas `"..."`.
3. Guarda y recarga `index.html` en el navegador.

**Añadir una experiencia:** copia un bloque `{ ... },` entero dentro de `experiencias: [ ... ]`, pégalo debajo y cámbialo.

**Poner tus fotos:** crea una carpeta `fotos` al lado de `index.html`, mete ahí tus imágenes y escribe la ruta, por ejemplo `src: "fotos/mural.jpg"`.
Vale igual para vídeos (`.mp4`) y audios (`.mp3`). Para un vídeo de YouTube basta con pegar el enlace.

**Áreas:** `"C"` Creatividad · `"A"` Actividad · `"S"` Servicio (puedes poner varias: `["C", "S"]`).
**Resultados de aprendizaje:** números del 1 al 7, por ejemplo `ra: [2, 5]`.
**Etapas del proyecto:** `estado` puede ser `"hecho"`, `"en curso"` o `"pendiente"`.
**Entrevistas:** cambia `estado` a `"hecha"` cuando la hagas y rellena el resumen.

Si algo deja de verse después de editar, casi siempre falta una coma o una comilla en la última línea que tocaste.

## Cómo publicarla gratis

- **Netlify Drop** (lo más fácil): entra en app.netlify.com/drop y arrastra la carpeta entera.
- **GitHub Pages:** sube la carpeta a un repositorio y activa Pages en Settings → Pages.

## Detalles interactivos

Arrastra las pegatinas de la portada y haz clic en el fondo · menú vinilo (botón del disco) · 3 paletas de color (puntos de la barra) · sonido opcional (altavoz) · tarjetas que giran · objetivos que se pueden marcar · chapas de resultados que filtran experiencias · línea de tiempo clicable · expedientes con etapas, reflexiones y un tablero de evidencias arrastrables · cintas de casete para las entrevistas.
