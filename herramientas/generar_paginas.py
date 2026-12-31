"""Genera las páginas internas de /trabajos a partir de una plantilla común.

Uso:  python3 herramientas/generar_paginas.py
Solo hace falta volver a correrlo si se cambia el encabezado, el pie o el texto
fijo de una página. Los trabajos se editan en assets/js/datos.js.
"""
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
URL = "https://yuribiardo-utec.github.io/portafolio/"
FLECHA = '<svg viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6h13M9 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'

PLANTILLA = """<!DOCTYPE html>
<html lang="es" data-raiz="{r}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo_pag} · Yuri Martín Biardo Timote</title>
<meta name="description" content="{desc}">
<meta name="author" content="Yuri Martín Biardo Timote">
<link rel="canonical" href="{url}trabajos/{archivo}">
<meta property="og:type" content="article">
<meta property="og:locale" content="es_UY">
<meta property="og:title" content="{titulo_pag} · Yuri Martín Biardo Timote">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}trabajos/{archivo}">
<meta property="og:image" content="{url}assets/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{r}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="{r}assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{r}assets/css/estilos.css">
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="encabezado">
  <div class="contenedor">
    <a class="monograma" href="{r}index.html" aria-label="Yuri Martín Biardo Timote, inicio">YMB</a>
    <nav class="nav" aria-label="Principal">
      <a href="{r}index.html">Inicio</a>
      <a href="{r}index.html#proyectos" aria-current="page">Proyectos</a>
      <a href="{r}index.html#contacto">Contacto</a>
    </nav>
  </div>
</header>

<main id="contenido" class="contenedor">
{arriba}

  <section class="cabecera cabecera--{color}" aria-labelledby="titulo">
    <div>
      {antetitulo}
      <h1 id="titulo">{h1}</h1>
      <p>{bajada}</p>
      {datos}
    </div>
    {ilustracion}
  </section>

{cuerpo}

{abajo}
</main>

<footer class="pie">
  <div class="contenedor">
    <span>Montevideo, Uruguay.</span>
    <span>Yuri Martín Biardo Timote, <span data-anio>2026</span></span>
  </div>
</footer>
<script src="{r}assets/js/datos.js"></script>
<script src="{r}assets/js/app.js"></script>
</body>
</html>
"""

def ilus(nombre):
    return f'<img src="../assets/svg/{nombre}.svg" alt="" width="320" height="240">' if nombre else ""

def datos(pares):
    return '<ul class="datos-clave">' + "".join(f"<li><b>{k}:</b> {v}</li>" for k, v in pares) + "</ul>"

ARCO_CUERPO = """
  <section class="grupo" aria-labelledby="h-contexto">
    <h2 id="h-contexto">Contexto y problema</h2>
    <p class="grupo__nota">La separación en casa no alcanza si el material llega contaminado, se mezcla en el trayecto o no se puede rastrear.</p>
    <div class="cifras">
      <div class="cifra"><b>51 %</b><span>de los montevideanos insatisfechos con la recolección</span><small>Equipos Consultores, 2026</small></div>
      <div class="cifra"><b>43 %</b><span>como máximo del reciclable recibido en las cuatro plantas llega a venderse a la industria</span><small>Informes oficiales</small></div>
      <div class="cifra"><b>45,9 %</b><span>de 111 hogares encuestados dejó de separar alguna vez</span><small>Encuesta exploratoria del equipo</small></div>
      <div class="cifra"><b>350.000 t</b><span>por año recibe el Sitio de Disposición Final Felipe Cardoso (77 ha)</span><small>Datos de la IM</small></div>
    </div>
  </section>

  <section class="grupo" aria-labelledby="h-propuesta">
    <h2 id="h-propuesta">Propuesta</h2>
    <div class="dos-col">
      <div class="bloque">
        <h3>Un servicio piloto colaborativo</h3>
        <p>Servicio de bajo costo para comunidades edilicias de Montevideo que coordina a residentes, administración, recolector y gestor, y registra con evidencia el recorrido del material. Complementa el programa Hogares Sustentables de la IM; no lo reemplaza.</p>
        <p>El edificio funciona como unidad de microgobernanza y la trazabilidad, como base de la confianza.</p>
      </div>
      <div class="bloque">
        <h3>Piloto ARCO 1.0 (propuesto)</h3>
        <ul>
          <li>Un edificio típico de Montevideo, con 20 apartamentos o más.</li>
          <li>Uno o dos materiales reciclables, por ejemplo plástico o cartón.</li>
          <li>Ocho semanas: dos de línea de base y seis de operación, con cierre en la novena.</li>
          <li>Presupuesto estimado del prototipo: USD 890 a 1.330.</li>
        </ul>
      </div>
    </div>
    <h3 style="margin:26px 0 0;font-size:20px">Trazabilidad en cinco estados</h3>
    <ol class="estados-traza"><li>Depositado</li><li>Retirado</li><li>Recibido</li><li>Clasificado</li><li>Valorizado</li></ol>
    <p class="grupo__nota" style="margin-top:8px">Cada estado tiene su propia evidencia; ninguno confirma el siguiente.</p>
  </section>

  <section class="grupo" aria-labelledby="h-metodo">
    <h2 id="h-metodo">Metodología y evaluación</h2>
    <div class="dos-col">
      <div class="bloque">
        <h3>Antes y durante el piloto</h3>
        <ul>
          <li>Al menos diez entrevistas y una observación previa.</li>
          <li>Acuerdo con el edificio y con un gestor.</li>
          <li>Registro del 100 % de los retiros programados.</li>
          <li>Evaluación de participación, calidad, saturación, recepción confirmada y costo total.</li>
        </ul>
      </div>
      <div class="bloque">
        <h3>Metas propuestas</h3>
        <ul>
          <li>Aumentar 20 % el material reciclable valorizado frente a una línea de base a determinar.</li>
          <li>Al cierre, decidir si seguir, ajustar o replantear.</li>
          <li>Horizonte de ciudad a partir de 2028: 15 % de reciclables a escala urbana (aspiración de largo plazo).</li>
        </ul>
      </div>
    </div>
    <p class="aviso">El piloto no se ejecutó. El MVP es una demostración con datos simulados y los indicadores son metas propuestas, no resultados.</p>
  </section>

  <section class="grupo" aria-labelledby="h-equipo">
    <h2 id="h-equipo">Equipo</h2>
    <p class="grupo__nota">Proyecto de autoría colectiva. Siete integrantes del Diplomado en Gobernabilidad e Innovación Pública (CAF y Universidad de Montevideo, 2026).</p>
    <div data-render="equipo-arco"></div>
  </section>

  <section class="grupo" aria-labelledby="h-docs">
    <h2 id="h-docs">Presentaciones y documentos</h2>
    <p class="grupo__nota">Proyecto final defendido el 4 de noviembre de 2026. Algunas escenas del video de presentación son recreaciones o imágenes generadas con IA.</p>
    <div data-render="enlaces-arco"></div>
  </section>
"""

INV_CUERPO = """
  <section class="grupo" aria-labelledby="h-estado">
    <h2 id="h-estado">Estado del trabajo</h2>
    <p class="grupo__nota">Cada instancia se marca según su estado real.</p>
    <div class="leyenda">
      <div><span class="estado estado--finalizado">Finalizado</span><br>Etapa cerrada y aprobada.</div>
      <div><span class="estado estado--en-desarrollo">En desarrollo</span><br>Trabajo en elaboración.</div>
      <div><span class="estado estado--presentado">Presentado</span><br>Expuesto en una instancia académica, sin publicación asociada.</div>
      <div><span class="estado estado--aceptado">Aceptado</span><br>Proyecto, resumen o ponencia aceptada por una instancia académica.</div>
      <div><span class="estado estado--publicado">Publicado</span><br>Publicación efectiva, con referencia completa.</div>
    </div>
    <div style="margin-top:28px" data-render="hitos"></div>
  </section>
  <div data-render="secciones-investigacion"></div>
"""

PAGINAS = [
    dict(archivo="ciencia-datos.html", color="azul", ilustracion="superficie",
         titulo_pag="Ciencia de Datos e Inteligencia Artificial",
         desc="Proyectos de la Especialización en Ciencia de Datos e Inteligencia Artificial (UTEC en colaboración con MIT).",
         antetitulo="Especialización", h1="Ciencia de Datos e Inteligencia Artificial",
         bajada="Proyectos desarrollados en la especialización dictada por UTEC en colaboración con el Massachusetts Institute of Technology. Cada uno recorre el ciclo completo: problema, datos, modelado y comunicación de resultados. Elegí un proyecto para ver su ficha completa.",
         datos=datos([("Institución", "UTEC en colaboración con MIT (Massachusetts Institute of Technology)"), ("Estado", "Finalizada")]),
         cuerpo='  <div class="areas galeria" data-render="galeria"></div>'),
    dict(archivo="educacion-tecnologica.html", color="arena", ilustracion="libro-geometria",
         titulo_pag="Educación Superior Tecnológica Profesional",
         desc="Trabajos de la Especialización en Educación Superior Tecnológica Profesional, posgrado binacional Uruguay-Brasil (UTEC, IFSul y UFSM), organizados por unidad curricular.",
         antetitulo="Especialización", h1="Educación Superior Tecnológica Profesional",
         bajada="Ensayos, investigación, propuestas didácticas y de evaluación elaborados en la especialización. Elegí una asignatura para ver sus trabajos.",
         datos=datos([("Posgrado binacional Uruguay-Brasil", "UTEC, IFSul y UFSM"), ("Estado", "En curso, etapa final")]),
         cuerpo='  <div class="areas galeria" data-render="galeria-estp"></div>'),
    dict(archivo="uni-mas.html", color="violeta", ilustracion="red-nodos",
         titulo_pag="UNI+: seguimiento académico asistido por IA en Moodle",
         desc="UNI+ es un plugin de Moodle que combina indicadores académicos con asistencia de IA para el seguimiento estudiantil. Labs UniversitarIA (SEGIB), con UTEC, UBA, UFRJ, Universidad de Chile y Universidade da Coruña.",
         antetitulo="Tecnología educativa", h1="UNI+",
         bajada="Seguimiento académico asistido por inteligencia artificial en Moodle. La IA asiste y el docente decide.",
         datos='<p class="distincion distincion--violeta">Seleccionado por UTEC y SEGIB en el marco del proyecto de innovación pública Labs UniversitarIA</p>' + datos([("Marco", "SEGIB, Lab UniversitarIA"), ("Universidades", "UTEC, UBA, UFRJ, Universidad de Chile y Universidade da Coruña"), ("Versión", "0.2.0 beta"), ("Sitio", '<a href="https://yurimartin01-uni.github.io/uni-mas/" target="_blank" rel="noopener noreferrer">yurimartin01-uni.github.io/uni-mas</a>')]),
         cuerpo='  <div class="tarjetas-uni" data-render="tarjetas" data-coleccion="uni-mas"></div>'),
    dict(archivo="arco.html", color="verde", ilustracion="edificios-circular",
         titulo_pag="ARCO: Acelerador de Reciclaje Colaborativo en Origen",
         desc="ARCO propone un piloto de bajo costo para mejorar la separación y la trazabilidad de reciclables en edificios de Montevideo. Diplomado CAF y Universidad de Montevideo, 2026.",
         antetitulo="Innovación pública", h1="ARCO",
         bajada="Acelerador de Reciclaje Colaborativo en Origen: un piloto de bajo costo para mejorar la separación y la trazabilidad de reciclables en un edificio de Montevideo.",
         datos=datos([("Marco", "Diplomado en Gobernabilidad e Innovación Pública, CAF y Universidad de Montevideo"), ("Año", "2026"), ("Autoría", "Equipo 3, siete integrantes")]),
         cuerpo=ARCO_CUERPO),
    dict(archivo="investigacion.html", color="marino", ilustracion="",
         titulo_pag="Del Tecnólogo Industrial Mecánico al grado universitario",
         desc="Investigación en curso: posibilidades de continuidad hacia carreras de grado desde el Tecnólogo Industrial Mecánico (2017–2026). Proyecto aceptado, con tutoría del Dr. Marcelo Ubal; finalización prevista el 30 de julio de 2027.",
         antetitulo="Investigación en curso", h1="Del Tecnólogo Industrial Mecánico al grado universitario",
         bajada="«Posibilidades de continuidad hacia carreras de grado desde el Tecnólogo Industrial Mecánico: configuración formal y legibilidad para sus egresados (2017–2026)». Especialización en Educación Superior Tecnológica Profesional, UTEC.",
         datos=datos([("Tutoría", "Dr. Marcelo Ubal, doctor en Educación"), ("Proyecto aceptado", "30 de diciembre de 2026"), ("Finalización prevista", "30 de julio de 2027")]), cuerpo=INV_CUERPO),
]

import json, subprocess

def cargar_datos():
    js = "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.PORTAFOLIO))"
    return json.loads(subprocess.run(["node", "-e", js, str(RAIZ / "assets/js/datos.js")], capture_output=True, text=True, check=True).stdout)

def migas(r, items):
    li = "".join(f'<li><a href="{u}">{n}</a></li>' if u else f'<li aria-current="page">{n}</li>' for n, u in items)
    return f'  <nav class="migas" aria-label="Ruta de navegación"><ol>{li}</ol></nav>'

def volver(r, href="index.html#proyectos", texto="Volver al inicio"):
    return f'  <a class="volver" href="{r}{href}">{FLECHA} {texto}</a>'

def escribir(ruta, **kw):
    r = kw.pop("r")
    html = PLANTILLA.format(url=URL, flecha=FLECHA, r=r, **kw)
    (RAIZ / "trabajos" / ruta).write_text(html, encoding="utf-8")
    print("generada", ruta)

(RAIZ / "trabajos" / "ciencia-datos").mkdir(parents=True, exist_ok=True)
for p in PAGINAS:
    r = "../"
    if p["archivo"] == "ciencia-datos.html":
        arriba = migas(r, [("Inicio", "../index.html"), ("Ciencia de Datos e IA", "")])
    elif p["archivo"] == "educacion-tecnologica.html":
        arriba = migas(r, [("Inicio", "../index.html"), ("Educación Superior Tecnológica Profesional", "")])
    else:
        arriba = volver(r)
    escribir(p["archivo"], r=r, arriba=arriba, abajo=volver(r),
             **{**p, "antetitulo": f'<p class="antetitulo">{p["antetitulo"]}</p>', "ilustracion": ilus(p["ilustracion"])})

# Nivel 3: una página por proyecto de Ciencia de Datos
D = cargar_datos()
for pr in D["ciencia-datos"]["proyectos"]:
    r = "../../"
    pares = [(k, v) for k, v in [("Autoría", pr.get("autoria")), ("Año", pr.get("anio")), ("Curso", pr.get("marco"))] if v]
    escribir(f'ciencia-datos/{pr["slug"]}.html', r=r, archivo=f'ciencia-datos/{pr["slug"]}.html', color="azul cabecera--ficha",
             titulo_pag=pr["titulo"], desc=pr["corto"], h1=pr["titulo"], bajada=pr["corto"],
             antetitulo=f'<p class="proyecto__num">Proyecto {pr["numero"]}</p>',
             datos=datos(pares),
             ilustracion=f'<img src="../../assets/svg/{pr["ilustracion"]}.svg" alt="" width="320" height="240">',
             cuerpo=f'  <div class="ficha" data-render="proyecto" data-slug="{pr["slug"]}"></div>',
             arriba=migas(r, [("Inicio", "../../index.html"), ("Ciencia de Datos e IA", "../ciencia-datos.html"), (pr["titulo"], "")]),
             abajo=volver(r, "trabajos/ciencia-datos.html", "Volver a la galería de proyectos"))

# Nivel 3: una página por asignatura de la Especialización
(RAIZ / "trabajos" / "educacion-tecnologica").mkdir(parents=True, exist_ok=True)
for gr in D["educacion-tecnologica"]["grupos"]:
    r = "../../"
    n = len(gr["trabajos"])
    escribir(f'educacion-tecnologica/{gr["slug"]}.html', r=r, archivo=f'educacion-tecnologica/{gr["slug"]}.html', color="arena",
             titulo_pag=gr["titulo"], desc=gr["corto"], h1=gr["titulo"], bajada=gr["corto"],
             antetitulo='<p class="antetitulo">Asignatura</p>',
             datos=datos([("Especialización", "Educación Superior Tecnológica Profesional"), ("Trabajos", str(n))]),
             ilustracion=f'<img src="../../assets/svg/{gr["ilustracion"]}.svg" alt="" width="320" height="240">',
             cuerpo=f'  <div class="grupo" data-render="asignatura" data-slug="{gr["slug"]}"></div>',
             arriba=migas(r, [("Inicio", "../../index.html"), ("Educación Superior Tecnológica Profesional", "../educacion-tecnologica.html"), (gr["titulo"], "")]),
             abajo=volver(r, "trabajos/educacion-tecnologica.html", "Volver a las asignaturas"))

# Mapa del sitio para buscadores: portada y páginas de /trabajos
paginas = [URL] + [URL + p.relative_to(RAIZ).as_posix() for p in sorted((RAIZ / "trabajos").rglob("*.html"))]
(RAIZ / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"  <url><loc>{u}</loc></url>\n" for u in paginas) + "</urlset>\n", encoding="utf-8")
print("generado sitemap.xml:", len(paginas), "páginas")
