/* Renderiza los contenidos de assets/js/datos.js en las páginas.
   Cada página marca dónde va el contenido con data-render="...". */
(function () {
  "use strict";
  var D = window.PORTAFOLIO || {};
  var RAIZ = document.documentElement.getAttribute("data-raiz") || "";

  var ESTADOS = {
    "finalizado": "Finalizado",
    "en-desarrollo": "En desarrollo",
    "presentado": "Presentado",
    "aceptado": "Aceptado",
    "publicado": "Publicado"
  };
  var FLECHA = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9L9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function ruta(url) { return /^(https?:|mailto:|#)/.test(url) ? url : RAIZ + url; }
  function externo(url) { return /^https?:/.test(url); }
  function lista(v) { return Array.isArray(v) ? "<ul>" + v.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>" + esc(v) + "</p>"; }
  function estado(e) { return e ? '<span class="estado estado--' + esc(e) + '">' + esc(ESTADOS[e] || e) + "</span>" : ""; }

  function enlaces(arr) {
    if (!arr || !arr.length) return "";
    return '<div class="enlaces">' + arr.map(function (l) {
      var ext = externo(l.url), doc = /\.(pdf|mp4)$/i.test(l.url);
      return '<a class="enlace" href="' + esc(ruta(l.url)) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : (doc ? ' target="_blank" rel="noopener"' : "")) + ">" + esc(l.texto) + (ext ? '<span class="sr">(abre en otra pestaña)</span>' : "") + FLECHA + "</a>";
    }).join("") + "</div>";
  }

  function reproductor(v) {
    if (!v || !v.url) return "";
    return '<figure class="video">' +
      '<video preload="none" playsinline poster="' + esc(ruta(v.portada || "")) + '" aria-label="' + esc(v.titulo || "Video") + '">' +
      '<source src="' + esc(ruta(v.url)) + '" type="video/mp4">Tu navegador no puede reproducir este video. <a href="' + esc(ruta(v.url)) + '">Descargalo aquí</a>.</video>' +
      '<button class="video__play" type="button" aria-label="Reproducir el video' + (v.duracion ? ", " + esc(v.duracion) : "") + '">' +
      '<span class="video__icono" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>' +
      (v.duracion ? '<span class="video__duracion">Ver video · ' + esc(v.duracion) + "</span>" : "") + "</button></figure>";
  }

  function trabajo(t) {
    var meta = [estado(t.estado), t.anio && "<span>" + esc(t.anio) + "</span>", t.institucion && "<span>" + esc(t.institucion) + "</span>", t.marco && "<span>" + esc(t.marco) + "</span>"].filter(Boolean).join("");
    var met = t.metricas && t.metricas.length ? '<ul class="metricas">' + t.metricas.map(function (m) { return "<li><b>" + esc(m.valor) + "</b><span>" + esc(m.etiqueta) + "</span></li>"; }).join("") + "</ul>" : "";
    var det = "";
    if (t.problema || t.metodologia || t.resultados || t.tecnologias) {
      det = '<details class="detalle"><summary>Problema, metodología y resultados</summary><div class="detalle__cuerpo">' +
        (t.problema ? '<div class="detalle__ancho"><h4>Problema</h4>' + lista(t.problema) + "</div>" : "") +
        (t.metodologia ? "<div><h4>Metodología</h4>" + lista(t.metodologia) + "</div>" : "") +
        (t.resultados ? "<div><h4>Resultados</h4>" + lista(t.resultados) + "</div>" : "") +
        (t.tecnologias ? '<div class="detalle__ancho"><h4>Tecnologías</h4><ul class="chips">' + t.tecnologias.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" : "") +
        "</div></details>";
    }
    return '<article class="trabajo">' +
      '<div class="trabajo__meta">' + meta + "</div>" +
      "<h3>" + esc(t.titulo) + "</h3>" +
      (t.autoria ? '<p class="trabajo__autoria">Autoría: ' + esc(t.autoria) + "</p>" : "") +
      (t.descripcion ? '<p class="trabajo__desc">' + esc(t.descripcion) + "</p>" : "") +
      met + reproductor(t.video) + enlaces(t.enlaces) +
      det + "</article>";
  }

  function slug(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  var render = {
    grupos: function (el) {
      var col = D[el.getAttribute("data-coleccion")];
      if (!col) return;
      var idx = el.getAttribute("data-indice") === "si" && col.grupos.length > 1;
      var html = idx ? '<nav aria-label="Unidades curriculares"><ul class="indice">' + col.grupos.map(function (g) { return '<li><a href="#' + slug(g.titulo) + '">' + esc(g.titulo) + "</a></li>"; }).join("") + "</ul></nav>" : "";
      html += col.grupos.map(function (g) {
        return '<section class="grupo" id="' + slug(g.titulo) + '"><h2>' + esc(g.titulo) + "</h2>" +
          (g.nota ? '<p class="grupo__nota">' + esc(g.nota) + "</p>" : "") +
          '<div class="lista-trabajos">' + (g.trabajos.length ? g.trabajos.map(trabajo).join("") : '<p class="vacio">Todavía no hay trabajos en este grupo.</p>') + "</div></section>";
      }).join("");
      el.innerHTML = html;
    },

    entradas: function (el) {
      var col = D[el.getAttribute("data-coleccion")];
      if (!col) return;
      el.innerHTML = '<nav aria-label="Secciones"><ul class="indice">' + col.secciones.map(function (s) { return '<li><a href="#' + s.id + '">' + esc(s.titulo) + "</a></li>"; }).join("") + "</ul></nav>" +
        col.secciones.map(function (s) {
          var es = col.entradas.filter(function (e) { return e.seccion === s.id; });
          return '<section class="grupo" id="' + s.id + '"><h2>' + esc(s.titulo) + '</h2><div class="entradas">' +
            (es.length ? es.map(function (e) {
              return '<article class="entrada"><h3>' + esc(e.titulo) + "</h3>" + (e.fecha ? '<p class="entrada__fecha">' + esc(e.fecha) + "</p>" : "") + lista(e.texto) + enlaces(e.enlaces) + "</article>";
            }).join("") : '<p class="vacio">Entrada por incorporar.</p>') + "</div></section>";
        }).join("");
    },

    hitos: function (el) {
      var inv = D.investigacion; if (!inv) return;
      el.innerHTML = '<ol class="linea-estado">' + inv.hitos.map(function (h) {
        return "<li>" + estado(h.estado) + "<h3>" + esc(h.titulo) + "</h3><p><b>" + esc(h.fecha) + ".</b> " + esc(h.detalle) + "</p></li>";
      }).join("") + "</ol>";
    },

    "secciones-investigacion": function (el) {
      var inv = D.investigacion; if (!inv) return;
      el.innerHTML = inv.secciones.map(function (s) {
        return '<section class="grupo" id="' + slug(s.titulo) + '"><h2>' + esc(s.titulo) + '</h2><div class="entradas">' +
          (s.items.length ? s.items.map(function (e) {
            return '<article class="entrada">' + (e.estado ? estado(e.estado) : "") + "<h3>" + esc(e.titulo) + "</h3>" + (e.fecha ? '<p class="entrada__fecha">' + esc(e.fecha) + "</p>" : "") + (e.texto ? lista(e.texto) : "") + enlaces(e.enlaces) + "</article>";
          }).join("") : '<p class="vacio">' + esc(s.vacio) + "</p>") + "</div></section>";
      }).join("");
    },

    "equipo-arco": function (el) {
      if (!D.arco) return;
      el.innerHTML = '<ul class="equipo">' + D.arco.equipo.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>";
    },
    "enlaces-arco": function (el) { if (D.arco) el.innerHTML = enlaces(D.arco.enlaces); },

    contacto: function (el) {
      var p = D.persona; if (!p) return;
      el.querySelectorAll("[data-enlace]").forEach(function (a) {
        var k = a.getAttribute("data-enlace");
        if (k === "cv" && !p.cv) { (a.closest("li") || a).hidden = true; return; }
        if (p[k]) a.setAttribute("href", k === "correo" ? "mailto:" + p[k] : ruta(p[k]));
        var t = a.querySelector("[data-texto]"); if (t && k === "correo") t.textContent = p.correo;
      });
    }
  };


  /* ---------- Ciencia de Datos: galería y páginas de proyecto ---------- */
  var ICONOS = {
    resumen: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 11h7M9 14h7M9 17h4"/>',
    informe: '<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 9h4M8 12h8M8 15h8M8 18h8"/>',
    notebook: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M10 9l-3 3 3 3M14 9l3 3-3 3"/>',
    dataset: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    dashboard: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 16v-4M11 16V9M15 16v-6M19 16v-2"/>',
    visualizacion: '<path d="M4 20V4M4 20h16"/><path d="M7 15l4-5 3 3 5-7"/>',
    codigo: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    otro: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/>',
    presentacion: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8M7 12l3-3 2 2 4-4"/>'
  };
  var TIPOS = { resumen: "Resumen ejecutivo", informe: "Informe completo", notebook: "Notebook de Python", dataset: "Dataset", dashboard: "Dashboard interactivo", visualizacion: "Visualización", codigo: "Código fuente", otro: "Documento" };
  function icono(t) { return '<svg class="recurso__icono" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (ICONOS[t] || ICONOS.otro) + "</svg>"; }
  function accion(url, texto, descarga) {
    var ext = externo(url);
    return '<a class="recurso__accion" href="' + esc(ruta(url)) + '"' + (descarga ? " download" : "") + (ext ? ' target="_blank" rel="noopener noreferrer"' : ' target="_blank" rel="noopener"') + ">" + texto + (ext ? '<span class="sr"> (abre en otra pestaña)</span>' : "") + "</a>";
  }
  function bloque(titulo, contenido) { return contenido ? '<section class="ficha__bloque"><h2>' + titulo + "</h2>" + contenido + "</section>" : ""; }
  var FLECHA_D = '<svg viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6h13M9 1l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

  render.galeria = function (el) {
    var ps = (D["ciencia-datos"] || {}).proyectos || [];
    el.innerHTML = ps.map(function (p, i) {
      return '<a class="area area--proyecto area--cd' + (i % 4 + 1) + '" href="ciencia-datos/' + esc(p.slug) + '.html">' +
        '<div class="area__texto"><p class="proyecto__num">' + esc(p.numero) + "</p><h3>" + esc(p.titulo) + "</h3>" +
        '<p class="proyecto__corto">' + esc(p.corto) + "</p>" +
        '<ul class="proyecto__claves">' + p.claves.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" +
        '<span class="area__ir">Explorar proyecto ' + FLECHA_D + "</span></div>" +
        '<img class="area__ilustracion" src="' + RAIZ + "assets/svg/" + esc(p.ilustracion) + '.svg" alt="" width="320" height="240" loading="lazy"></a>';
    }).join("");
  };

  render.proyecto = function (el) {
    var ps = (D["ciencia-datos"] || {}).proyectos || [];
    var slug = el.getAttribute("data-slug"), i = -1;
    ps.forEach(function (p, k) { if (p.slug === slug) i = k; });
    if (i < 0) return;
    var p = ps[i], ant = ps[i - 1], sig = ps[i + 1];
    var contexto = '<dl class="ficha__contexto">' +
      (p.institucion ? "<div><dt>Institución</dt><dd>" + esc(p.institucion) + "</dd></div>" : "") +
      (p.marco ? "<div><dt>Curso</dt><dd>" + esc(p.marco) + "</dd></div>" : "") +
      (p.anio ? "<div><dt>Año</dt><dd>" + esc(p.anio) + "</dd></div>" : "") +
      (p.autoria ? "<div><dt>Autoría</dt><dd>" + esc(p.autoria) + "</dd></div>" : "") +
      "<div><dt>Programa</dt><dd>Especialización en Ciencia de Datos e Inteligencia Artificial</dd></div></dl>";
    var met = p.metricas && p.metricas.length ? '<ul class="metricas metricas--ficha">' + p.metricas.map(function (m) { return "<li><b>" + esc(m.valor) + "</b><span>" + esc(m.etiqueta) + "</span></li>"; }).join("") + "</ul>" : "";
    var recursos = (p.recursos || []).length ? '<ul class="recursos">' + p.recursos.map(function (r) {
      return '<li class="recurso">' + icono(r.tipo) + '<div class="recurso__texto">' + ((TIPOS[r.tipo] || "Documento") !== r.titulo ? '<span class="recurso__tipo">' + esc(TIPOS[r.tipo] || "Documento") + "</span>" : "") + "<b>" + esc(r.titulo) + '</b></div><div class="recurso__acciones">' +
        (r.ver ? accion(r.ver, "Visualizar") : "") + (r.descargar ? accion(r.descargar, "Descargar", true) : "") + "</div></li>";
    }).join("") + "</ul>" : "";
    var nav = '<nav class="ficha__nav" aria-label="Otros proyectos">' +
      (ant ? '<a class="ficha__nav-ant" href="' + esc(ant.slug) + '.html"><span>Proyecto anterior</span>' + esc(ant.titulo) + "</a>" : "<span></span>") +
      '<a class="ficha__nav-galeria" href="../ciencia-datos.html">Todos los proyectos</a>' +
      (sig ? '<a class="ficha__nav-sig" href="' + esc(sig.slug) + '.html"><span>Proyecto siguiente</span>' + esc(sig.titulo) + "</a>" : "<span></span>") + "</nav>";
    el.innerHTML =
      bloque("Contexto académico", contexto) +
      bloque("Resumen ejecutivo", p.resumen ? "<p>" + esc(p.resumen) + "</p>" + met : met) +
      bloque("Problema abordado", p.problema ? lista(p.problema) : "") +
      bloque("Objetivos", p.objetivos ? lista(p.objetivos) : "") +
      bloque("Datos utilizados", p.datos ? lista(p.datos) : "") +
      bloque("Metodología", p.metodologia ? lista(p.metodologia) : "") +
      bloque("Tecnologías y herramientas", p.tecnologias ? '<ul class="chips">' + p.tecnologias.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
      bloque("Principales resultados", p.resultados ? lista(p.resultados) : "") +
      bloque("Conclusiones", p.conclusiones ? lista(p.conclusiones) : "") +
      bloque("Documentación y recursos", recursos) + nav;
  };

  render.tarjetas = function (el) {
    var col = D[el.getAttribute("data-coleccion")]; if (!col) return;
    el.innerHTML = col.tarjetas.filter(function (c) { return c.url; }).map(function (c) {
      var ext = externo(c.url);
      var cabeza = c.logo ? '<img class="tarjeta-uni__logo" src="' + RAIZ + esc(c.logo) + '" alt="UNI+" width="180" height="83">' : icono(c.tipo === "presentacion" ? "presentacion" : c.tipo);
      return '<a class="tarjeta-uni tarjeta-uni--' + esc(c.tipo) + '" href="' + esc(ruta(c.url)) + '" target="_blank" rel="' + (ext ? "noopener noreferrer" : "noopener") + '">' +
        '<div class="tarjeta-uni__cabeza">' + cabeza + "</div><h2>" + esc(c.titulo) + "</h2><p>" + esc(c.texto) + "</p>" +
        '<span class="area__ir">' + esc(c.accion) + " " + FLECHA_D + '</span><span class="sr"> (abre en otra pestaña)</span></a>';
    }).join("");
  };

  /* ---------- Educación: galería de asignaturas y página de cada asignatura ---------- */
  render["galeria-estp"] = function (el) {
    var gs = (D["educacion-tecnologica"] || {}).grupos || [];
    el.innerHTML = gs.map(function (g, i) {
      var n = g.trabajos.length;
      return '<a class="area area--proyecto area--estp' + (i % 3 + 1) + '" href="educacion-tecnologica/' + esc(g.slug) + '.html">' +
        '<div class="area__texto"><h3>' + esc(g.titulo) + "</h3>" +
        '<p class="proyecto__corto">' + esc(g.corto) + "</p>" +
        '<ul class="proyecto__claves"><li>' + n + (n === 1 ? " trabajo" : " trabajos") + "</li></ul>" +
        '<span class="area__ir">Ver trabajos ' + FLECHA_D + "</span></div>" +
        '<img class="area__ilustracion" src="' + RAIZ + "assets/svg/" + esc(g.ilustracion) + '.svg" alt="" width="320" height="240" loading="lazy"></a>';
    }).join("");
  };

  render.asignatura = function (el) {
    var gs = (D["educacion-tecnologica"] || {}).grupos || [];
    var slug = el.getAttribute("data-slug"), i = -1;
    gs.forEach(function (g, k) { if (g.slug === slug) i = k; });
    if (i < 0) return;
    var g = gs[i], ant = gs[i - 1], sig = gs[i + 1];
    el.innerHTML = '<div class="lista-trabajos">' + g.trabajos.map(trabajo).join("") + "</div>" +
      '<nav class="ficha__nav" aria-label="Otras asignaturas">' +
      (ant ? '<a class="ficha__nav-ant" href="' + esc(ant.slug) + '.html"><span>Asignatura anterior</span>' + esc(ant.titulo) + "</a>" : "<span></span>") +
      '<a class="ficha__nav-galeria" href="../educacion-tecnologica.html">Todas las asignaturas</a>' +
      (sig ? '<a class="ficha__nav-sig" href="' + esc(sig.slug) + '.html"><span>Asignatura siguiente</span>' + esc(sig.titulo) + "</a>" : "<span></span>") + "</nav>";
  };

  document.querySelectorAll("[data-render]").forEach(function (el) {
    var f = render[el.getAttribute("data-render")];
    if (f) f(el);
  });
  // Reproductores de video: el botón grande inicia la reproducción y muestra los controles
  document.querySelectorAll(".video").forEach(function (fig) {
    var v = fig.querySelector("video"), b = fig.querySelector(".video__play");
    if (!v || !b) return;
    b.addEventListener("click", function () { v.controls = true; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); v.focus(); });
    v.addEventListener("play", function () { fig.classList.add("video--reproduciendo"); v.controls = true; });
  });
  // Enlaces personales (CV, LinkedIn, GitHub, correo) en toda la página
  render.contacto(document);
  var anio = document.querySelector("[data-anio]");
  if (anio) anio.textContent = new Date().getFullYear();
})();
