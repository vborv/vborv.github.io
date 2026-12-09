# vborv.github.io

Mi portfolio: los proyectos que hago y lo que aprendo con cada uno. Se publica en https://vborv.github.io con GitHub Pages.

## Cómo está organizada

| Carpeta o archivo | Para qué sirve |
| --- | --- |
| `_config.yml` | Ajustes generales de la web |
| `_layouts/default.html` | La plantilla común: cabecera, menú, modo oscuro y pie |
| `_includes/` | Trocitos que se repiten: subrayado, estrella, fecha y entrada del diario |
| `_data/ahora.yml` | La caja «Ahora mismo» de la portada |
| `_diario/` | Una entrada del diario por archivo |
| `index.html`, `mossu.html`, `lectome.html`, `diario.html` | Las páginas |
| `assets/` | Estilos, el script del tema e imágenes |

## Tareas habituales

- **Cambiar «Ahora mismo»:** edita las dos líneas de `_data/ahora.yml` (la frase y la fecha).
- **Añadir una entrada al diario:** copia un archivo de `_diario/`, cámbiale el nombre y rellena la fecha, el proyecto, el título y el texto. Sale sola en la portada, en el diario y en la página de su proyecto.
- **Poner un dibujo:** guarda la imagen en `assets/img/` y pon un `<img>` dentro del `div class="dibujo"` correspondiente.
