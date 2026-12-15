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
      var ext = externo(l.url);
      return '<a class="enlace" href="' + esc(ruta(l.url)) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l.texto) + (ext ? '<span class="sr">(abre en otra pestaña)</span>' : "") + FLECHA + "</a>";
    }).join("") + "</div>";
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
      met + enlaces(t.enlaces) +
      (t.pendiente ? '<p class="pendiente">' + esc(t.pendiente) + "</p>" : "") +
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
        if (p[k]) a.setAttribute("href", k === "correo" ? "mailto:" + p[k] : p[k]);
        var t = a.querySelector("[data-texto]"); if (t && k === "correo") t.textContent = p.correo;
      });
    }
  };

  document.querySelectorAll("[data-render]").forEach(function (el) {
    var f = render[el.getAttribute("data-render")];
    if (f) f(el);
  });
  // Enlaces personales (CV, LinkedIn, GitHub, correo) en toda la página
  render.contacto(document);
  var anio = document.querySelector("[data-anio]");
  if (anio) anio.textContent = new Date().getFullYear();
})();
