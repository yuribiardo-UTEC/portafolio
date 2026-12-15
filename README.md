# Portafolio académico de Yuri Martín Biardo

Sitio estático publicado con GitHub Pages:
https://yuribiardo-utec.github.io/ARCO-UM-CAF.github.io/

No usa frameworks ni compilación. Es HTML, CSS y JavaScript. Para verlo en tu computadora:

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Estructura

```
index.html                    Página principal
trabajos/                     Páginas internas (una por área)
  ciencia-datos.html
  educacion-tecnologica.html
  uni-mas.html
  arco.html
  investigacion.html
assets/js/datos.js            CONTENIDOS: trabajos, enlaces, estados (lo que más se edita)
assets/js/app.js              Dibuja los contenidos de datos.js en las páginas
assets/css/estilos.css        Estilos y colores
assets/svg/                   Ilustraciones de las tarjetas
assets/img/                   Foto, favicon e imagen para redes (og.png)
assets/fonts/                 Tipografía Manrope (licencia OFL)
herramientas/                 Generador de las páginas internas y de las ilustraciones
*.html, *.csv, *.ipynb        Proyectos originales de Ciencia de Datos (no mover: hay enlaces externos)
```

## Agregar un trabajo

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
