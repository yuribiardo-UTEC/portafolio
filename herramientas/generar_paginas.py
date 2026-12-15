"""Genera las páginas internas de /trabajos a partir de una plantilla común.

Uso:  python3 herramientas/generar_paginas.py
Solo hace falta volver a correrlo si se cambia el encabezado, el pie o el texto
fijo de una página. Los trabajos se editan en assets/js/datos.js.
"""
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
URL = "https://yuribiardo-utec.github.io/ARCO-UM-CAF.github.io/"
FLECHA = '<svg viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6h13M9 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'

PLANTILLA = """<!DOCTYPE html>
<html lang="es" data-raiz="../">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo_pag} · Yuri Martín Biardo</title>
<meta name="description" content="{desc}">
<meta name="author" content="Yuri Martín Biardo">
<link rel="canonical" href="{url}trabajos/{archivo}">
<meta property="og:type" content="article">
<meta property="og:locale" content="es_UY">
<meta property="og:title" content="{titulo_pag} · Yuri Martín Biardo">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}trabajos/{archivo}">
<meta property="og:image" content="{url}assets/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="../assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/css/estilos.css">
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="encabezado">
  <div class="contenedor">
    <a class="monograma" href="../index.html" aria-label="Yuri Martín Biardo, inicio">YMB</a>
    <nav class="nav" aria-label="Principal">
      <a href="../index.html">Inicio</a>
      <a href="../index.html#proyectos" aria-current="page">Proyectos</a>
      <a href="../index.html#contacto">Contacto</a>
    </nav>
  </div>
</header>

<main id="contenido" class="contenedor">
  <a class="volver" href="../index.html#proyectos">{flecha} Volver al inicio</a>

  <section class="cabecera cabecera--{color}" aria-labelledby="titulo">
    <div>
      <p class="antetitulo">{antetitulo}</p>
      <h1 id="titulo">{h1}</h1>
      <p>{bajada}</p>
      {datos}
    </div>
    {ilustracion}
  </section>

{cuerpo}

  <a class="volver" href="../index.html#proyectos">{flecha} Volver al inicio</a>
</main>

<footer class="pie">
  <div class="contenedor">
    <span>Montevideo, Uruguay.</span>
    <span>Yuri Martín Biardo, <span data-anio>2026</span></span>
  </div>
</footer>
<script src="../assets/js/datos.js"></script>
<script src="../assets/js/app.js"></script>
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
      <div><span class="estado estado--en-desarrollo">En desarrollo</span><br>Trabajo en elaboración, todavía sin instancia externa.</div>
      <div><span class="estado estado--presentado">Presentado</span><br>Expuesto en una instancia académica, sin publicación asociada.</div>
      <div><span class="estado estado--aceptado">Aceptado</span><br>Resumen o ponencia aceptada, pendiente de presentación.</div>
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
         bajada="Proyectos desarrollados en la especialización dictada por UTEC en colaboración con el Massachusetts Institute of Technology. Cada uno recorre el ciclo completo: problema, datos, modelado y comunicación de resultados.",
         datos=datos([("Institución", "UTEC en colaboración con MIT"), ("Estado", "Finalizada")]),
         cuerpo='  <div data-render="grupos" data-coleccion="ciencia-datos"></div>'),
    dict(archivo="educacion-tecnologica.html", color="arena", ilustracion="libro-geometria",
         titulo_pag="Educación Tecnológica Profesional Superior",
         desc="Trabajos de la Especialización en Educación Tecnológica Profesional Superior (UTEC), organizados por unidad curricular.",
         antetitulo="Especialización", h1="Educación Tecnológica Profesional Superior",
         bajada="Ensayos, investigación, propuestas didácticas y de evaluación elaborados en la especialización, organizados por unidad curricular.",
         datos=datos([("Institución", "UTEC, formación binacional"), ("Estado", "En curso, etapa final")]),
         cuerpo='  <div data-render="grupos" data-coleccion="educacion-tecnologica" data-indice="si"></div>'),
    dict(archivo="uni-mas.html", color="violeta", ilustracion="red-nodos",
         titulo_pag="UNI+: seguimiento académico asistido por IA en Moodle",
         desc="UNI+ es un plugin de Moodle que combina indicadores académicos con asistencia de IA para el seguimiento estudiantil. Piloto SEGIB Lab UniversitarIA con UTEC y UBA.",
         antetitulo="Tecnología educativa", h1="UNI+",
         bajada="Seguimiento académico asistido por inteligencia artificial en Moodle. La IA asiste y el docente decide.",
         datos=datos([("Marco", "SEGIB, Lab UniversitarIA"), ("Instituciones", "UTEC y UBA"), ("Versión", "0.2.0 beta"), ("Sitio", '<a href="https://yurimartin01-uni.github.io/uni-mas/" target="_blank" rel="noopener">yurimartin01-uni.github.io/uni-mas</a>')]),
         cuerpo='  <div data-render="entradas" data-coleccion="uni-mas"></div>'),
    dict(archivo="arco.html", color="verde", ilustracion="edificios-circular",
         titulo_pag="ARCO: Acelerador de Reciclaje Colaborativo en Origen",
         desc="ARCO propone un piloto de bajo costo para mejorar la separación y la trazabilidad de reciclables en edificios de Montevideo. Diplomado CAF y Universidad de Montevideo, 2026.",
         antetitulo="Innovación pública", h1="ARCO",
         bajada="Acelerador de Reciclaje Colaborativo en Origen: un piloto de bajo costo para mejorar la separación y la trazabilidad de reciclables en un edificio de Montevideo.",
         datos=datos([("Marco", "Diplomado en Gobernabilidad e Innovación Pública, CAF y Universidad de Montevideo"), ("Año", "2026"), ("Autoría", "Equipo 3, siete integrantes")]),
         cuerpo=ARCO_CUERPO),
    dict(archivo="investigacion.html", color="marino", ilustracion="",
         titulo_pag="Del Tecnólogo Industrial Mecánico al grado universitario",
         desc="Investigación en curso: posibilidades de continuidad hacia carreras de grado desde el Tecnólogo Industrial Mecánico (2017–2026).",
         antetitulo="Investigación en curso", h1="Del Tecnólogo Industrial Mecánico al grado universitario",
         bajada="«Posibilidades de continuidad hacia carreras de grado desde el Tecnólogo Industrial Mecánico: configuración formal y legibilidad para sus egresados (2017–2026)». Especialización en Educación Tecnológica Profesional Superior, UTEC.",
         datos="", cuerpo=INV_CUERPO),
]

(RAIZ / "trabajos").mkdir(exist_ok=True)
for p in PAGINAS:
    html = PLANTILLA.format(url=URL, flecha=FLECHA,
                            **{**p, "ilustracion": ilus(p["ilustracion"])})
    (RAIZ / "trabajos" / p["archivo"]).write_text(html, encoding="utf-8")
    print("generada", p["archivo"])
