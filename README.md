# Portafolio académico de Yuri Martín Biardo Timote

Sitio estático publicado con GitHub Pages:
https://yuribiardo-utec.github.io/portafolio/

No usa frameworks ni compilación. Es HTML, CSS y JavaScript. Para verlo en tu computadora:

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Estructura

```
index.html                    Página principal
trabajos/                     Páginas internas (una por área)
  ciencia-datos.html          Galería de proyectos de Ciencia de Datos
  ciencia-datos/<slug>.html   Página individual de cada proyecto (URL para compartir)
  educacion-tecnologica.html
  uni-mas.html
  arco.html
  investigacion.html
assets/js/datos.js            CONTENIDOS: trabajos, enlaces, estados (lo que más se edita)
assets/js/app.js              Dibuja los contenidos de datos.js en las páginas
assets/css/estilos.css        Estilos y colores
assets/svg/                   Ilustraciones de las tarjetas
assets/img/                   Foto, favicon e imagen para redes (og.png)
assets/docs/                  CV en PDF (la ruta se define en datos.js, persona.cv)
assets/fonts/                 Tipografía Manrope (licencia OFL)
herramientas/                 Generador de las páginas internas y de las ilustraciones
*.html, *.csv, *.ipynb        Proyectos originales de Ciencia de Datos (no mover: hay enlaces externos)
```

## Agregar un proyecto de Ciencia de Datos

1. En `assets/js/datos.js`, dentro de `"ciencia-datos".proyectos`, copiá un proyecto y cambiá `slug`, `numero`, `titulo`, `corto`, `claves` y el resto de los campos.
2. En `recursos` listá solo archivos que existan. Tipos: `resumen`, `informe`, `notebook`, `dataset`, `dashboard`, `visualizacion`, `codigo`, `otro`. `ver` abre el recurso y `descargar` ofrece la descarga.
3. Corré `python3 herramientas/generar_paginas.py`: crea `trabajos/ciencia-datos/<slug>.html`. La galería y la navegación entre proyectos se actualizan solas.

## Cambiar el CV

Reemplazá `assets/docs/CV_Yuri_Martin_Biardo.pdf` por el nuevo archivo con el mismo nombre, o cambiá `persona.cv` en `datos.js` por otra ruta o un enlace público. Si `persona.cv` queda vacío, los botones de CV se ocultan.

## Agregar un trabajo (Educación y otras áreas)

1. Abrí `assets/js/datos.js`.
2. Buscá el área (`"ciencia-datos"`, `"educacion-tecnologica"`, etc.) y el grupo o la unidad curricular.
3. Copiá un trabajo existente, pegalo dentro de `trabajos: [ ... ]` y cambiá los campos:

```js
{
  titulo: "Título del trabajo",
  anio: "2027",
  institucion: "UTEC",
  marco: "Nombre de la unidad curricular o del curso",
  estado: "finalizado",          // finalizado | en-desarrollo | presentado | aceptado | publicado
  autoria: "Nombre Apellido y Nombre Apellido",
  descripcion: "Una o dos oraciones.",
  problema: "Opcional.",
  metodologia: ["Paso 1", "Paso 2"],
  resultados: ["Resultado 1"],
  metricas: [{ valor: "0,85", etiqueta: "F1 macro" }],
  tecnologias: ["Python", "pandas"],
  enlaces: [{ texto: "Informe (PDF)", url: "documentos/mi-informe.pdf", tipo: "doc" }]
}
```

4. Si el trabajo tiene un archivo, subilo a una carpeta del repositorio (por ejemplo `documentos/`) y usá esa ruta en `url`, sin `../` al principio. Para videos o sitios externos usá la dirección completa (`https://...`).
5. Guardá, hacé commit y GitHub Pages lo publica en uno o dos minutos.

**Nuevo grupo o unidad curricular:** agregá un objeto `{ titulo: "...", trabajos: [ ... ] }` dentro de `grupos`. El índice de la página se actualiza solo.

**Entradas de UNI+:** agregá un objeto en `"uni-mas".entradas` con `seccion` igual al `id` de una de las secciones (`problema`, `diseno`, `desarrollo`, `metodologia`, `presentaciones`, `evolucion`, `documentacion`).

**Investigación:** los hitos van en `investigacion.hitos`. Los avances, la bibliografía y los documentos van en `investigacion.secciones[...].items` (mismo formato que una entrada). Usá `estado: "publicado"` solo para publicaciones efectivas.

## Cambiar el texto fijo de una página interna

Los encabezados de las páginas de `trabajos/` se generan con:

```bash
python3 herramientas/generar_paginas.py
```

Editá el texto en ese archivo y volvé a correrlo. No hace falta para agregar trabajos.

## Agregar un área nueva

1. Agregá la colección en `datos.js`.
2. Agregá la página en la lista `PAGINAS` de `herramientas/generar_paginas.py` y corré el script.
3. Agregá una tarjeta en `index.html`, copiando una de las cuatro existentes (`area--azul`, `area--arena`, `area--violeta`, `area--verde`).

## Identidad y buscadores

- Los datos estructurados (`Person`, con `sameAs` a ORCID y LinkedIn) están en el `<head>` de `index.html`. Si cambia el cargo o un perfil, actualizalos ahí.
- `sitemap.xml` se genera al correr `python3 herramientas/generar_paginas.py`.
