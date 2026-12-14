# Jeeffry Montenegro · English Coach

Sitio público y espacio privado de estudiantes.

- `index.html`: sitio público con pestañas (Inicio, Sobre mí, Mi proyecto, Estudiantes).
- `estudiantes/`: espacio de cada estudiante. Se abre con un código personal de 12 caracteres.
- `datos/`: una carpeta cifrada (AES-GCM, clave derivada del código con PBKDF2) por estudiante. Sin el código no se puede leer. El nombre del archivo es un resumen del código, no el nombre del estudiante.
- `assets/catalogo.js`: catálogo de actividades y rutas (habilidad, estructura, nivel, contexto y etapa).
- `juegos/`: un juego por carpeta. Se personaliza con `?alumno=Nombre` y se abre en una actividad con `#id`.
- `herramientas/cifrar.mjs`: genera `datos/` a partir del archivo privado de estudiantes, que nunca se sube a este repositorio.
