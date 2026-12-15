/*
 * CONTENIDOS DEL PORTAFOLIO
 * ------------------------------------------------------------------
 * Este es el único archivo que hay que editar para agregar o cambiar
 * trabajos. Ver README.md, sección "Agregar un trabajo".
 *
 * Campos de un trabajo (todos opcionales salvo "titulo"):
 *   titulo, anio, institucion, marco (curso o unidad curricular),
 *   estado: "finalizado" | "en-desarrollo" | "presentado" | "aceptado" | "publicado"
 *   autoria: texto con los nombres, en el orden del trabajo original
 *   descripcion, problema, metodologia (texto o lista), resultados (lista),
 *   metricas: [{ valor, etiqueta }], tecnologias: [ ... ],
 *   enlaces: [{ texto, url, tipo }]   tipo: "doc" | "video" | "repo" | "sitio" | "datos" | "dashboard"
 *   pendiente: texto que explica qué documento falta incorporar
 *
 * Las rutas de "url" son relativas a la raíz del sitio (sin "../").
 * El código agrega el prefijo correcto según la página.
 */

window.PORTAFOLIO = {
  persona: {
    nombre: "Yuri Martín Biardo",
    correo: "yuri.biardo@estudiantes.utec.edu.uy",
    linkedin: "https://www.linkedin.com/in/yuri-mart%C3%ADn-biardo-6339a230",
    github: "https://github.com/yuribiardo-UTEC",
    cv: "https://cvuy.uy/anii/descargarPDF/" // PENDIENTE: reemplazar por el enlace público del CVUy
  },

  /* ============================================================
     CIENCIA DE DATOS E INTELIGENCIA ARTIFICIAL
     ============================================================ */
  "ciencia-datos": {
    grupos: [
      {
        titulo: "Proyectos de la especialización",
        trabajos: [
          {
            titulo: "Clasificación de quejas financieras con DistilBERT",
            anio: "2026",
            institucion: "UTEC",
            marco: "Técnicas de Inteligencia Artificial: Deep Learning (febrero de 2026)",
            estado: "finalizado",
            autoria: "Yuri Biardo, Andrea Aranda y Mariana Sambucetti",
            descripcion: "Clasificador automático de quejas de consumidores del CFPB en cinco categorías de producto financiero, mediante ajuste fino de un modelo de lenguaje preentrenado.",
            problema: "Las entidades financieras reciben miles de quejas en texto libre. Clasificarlas a mano por categoría de producto es costoso, lento y difícil de escalar.",
            metodologia: [
              "Análisis exploratorio: distribución de clases, valores nulos y longitud de textos.",
              "Ajuste fino de distilbert-base-uncased con MAX_LENGTH de 256 tokens (cubre el 94,6 % de los textos).",
              "Pesos de clase para corregir el desbalance (credit_reporting representa el 56 %).",
              "División estratificada 80/10/10 y semilla fija para reproducibilidad.",
              "Evaluación con accuracy, F1 y matriz de confusión."
            ],
            resultados: [
              "Accuracy en test de 89,89 %; F1 macro de 0,87 y F1 ponderado de 0,90.",
              "La clase más pequeña (retail_banking, 8 % de los datos) alcanzó F1 de 0,89.",
              "Las confusiones principales se dan entre categorías con vocabulario compartido."
            ],
            metricas: [{ valor: "89,89 %", etiqueta: "accuracy en test" }, { valor: "0,87", etiqueta: "F1 macro" }, { valor: "162 k", etiqueta: "registros" }],
            tecnologias: ["Python", "PyTorch", "Hugging Face Transformers", "DistilBERT", "scikit-learn", "Google Colab"],
            enlaces: [
              { texto: "Resumen del proyecto", url: "Publicacion_Clasificacion_Quejas_con_links.html", tipo: "doc" },
              { texto: "Notebook completo", url: "ProyectoFinal_Clasificacion_Quejas.html", tipo: "doc" },
              { texto: "README del proyecto", url: "proyecto-distilbert/README.md", tipo: "repo" }
            ],
            pendiente: "El README menciona un informe técnico (Final_Project_Written_Report.pdf) y una presentación (ProyectoFinal_PPT.pdf) que no están en el repositorio."
          },
          {
            titulo: "Emisiones de CO₂ en sistemas agroalimentarios de 23 países del BID",
            anio: "2026",
            institucion: "UTEC y MIT (MISTI GTL AI Uruguay)",
            marco: "MISTI GTL AI Uruguay 2026",
            estado: "finalizado",
            autoria: "A. Aranda, Y. Biardo y H. Martinez",
            descripcion: "Modelo predictivo interpretable de las emisiones agroalimentarias en América Latina y el Caribe, con proyección por país al año 2030.",
            problema: "Las emisiones agroalimentarias de la región crecen de forma sostenida, pero su dinámica por país está poco cuantificada. ¿Pueden las variables de actividad sectorial explicar y proyectar las emisiones hacia 2030?",
            metodologia: [
              "Datos FAO/Kaggle, 1990 a 2020, para 23 países miembros del BID.",
              "Ingeniería de variables: agregados sectoriales y rezago calculado por país para evitar fuga de datos.",
              "Comparación de ElasticNet, Random Forest y Gradient Boosting con partición temporal estricta (entrenamiento hasta 2015, prueba 2016 a 2020).",
              "Ablación con y sin rezago, y proyección iterativa con la tasa de crecimiento 2011 a 2020 de cada variable."
            ],
            resultados: [
              "ElasticNet obtuvo R² de 0,993 en el período de prueba.",
              "La inercia temporal explica cerca del 85 % de la varianza; las variables de actividad aportan unos 15 puntos porcentuales adicionales.",
              "El escenario base proyecta para 2030 un aumento de 37 % sobre el nivel de 2020."
            ],
            metricas: [{ valor: "0,993", etiqueta: "R² en test 2016 a 2020" }, { valor: "23", etiqueta: "países" }],
            tecnologias: ["Python", "scikit-learn", "pandas", "NumPy", "Matplotlib", "Plotly.js"],
            enlaces: [
              { texto: "Resumen del proyecto", url: "PublicacionCO2_Proyecto_Resumen_links.html", tipo: "doc" },
              { texto: "Cuaderno de investigación", url: "MI_CO2_vf.html", tipo: "doc" },
              { texto: "Dashboard por país", url: "dashboard_CO2_IDB.html", tipo: "dashboard" }
            ]
          },
          {
            titulo: "Predicción del alto rendimiento académico en PISA 2022",
            anio: "2026",
            institucion: "UTEC",
            marco: "Aprendizaje Automático",
            estado: "finalizado",
            autoria: "Yuri Martín Biardo",
            descripcion: "Clasificación supervisada para identificar qué variables de contexto permiten predecir el alto rendimiento (PISA ≥ 500) sin usar puntajes previos.",
            problema: "PISA ofrece información rica sobre contexto y rendimiento, pero hay poca evidencia sobre qué variables predicen el alto rendimiento sin recurrir a puntajes previos. El desbalance de clases (72,6 % y 27,4 %) y la heterogeneidad entre países complican la tarea.",
            metodologia: [
              "Microdatos de 59.552 estudiantes de 12 países, enriquecidos con cuatro indicadores macroeconómicos por país.",
              "Regresión logística, Random Forest y Gradient Boosting con partición estratificada.",
              "Pesos de clase balanceados, umbral optimizado por F1 y calibración isotónica de probabilidades.",
              "Métricas: ROC-AUC, precisión promedio, F1 y Brier score."
            ],
            resultados: [
              "Gradient Boosting alcanzó ROC-AUC de 0,853 y Brier score de 0,133.",
              "Los tres modelos convergen en F1 cercano a 0,64 con umbrales optimizados.",
              "Las variables macroeconómicas explican cerca del 52 % de la importancia en conjunto."
            ],
            metricas: [{ valor: "0,853", etiqueta: "ROC-AUC" }, { valor: "59.552", etiqueta: "estudiantes" }],
            tecnologias: ["Python", "scikit-learn", "pandas", "NumPy", "Matplotlib", "seaborn"],
            enlaces: [
              { texto: "Resumen del proyecto", url: "PISA2022_Resumen.html", tipo: "doc" },
              { texto: "Trabajo académico", url: "PISA2022_Proyecto_Final_Academico.html", tipo: "doc" },
              { texto: "Versión extendida con código", url: "PISA2022_Final_Extended_Code.html", tipo: "doc" },
              { texto: "README del proyecto", url: "proyecto-pisa2022/README.md", tipo: "repo" }
            ],
            pendiente: "El archivo pisa_muestra_global__1_.csv del repositorio está vacío, por eso no se enlaza."
          },
          {
            titulo: "Factores de éxito profesional en estudiantes universitarios",
            anio: "",
            institucion: "UTEC",
            marco: "Fundamentos de Programación para la Ciencia de Datos e IA",
            estado: "finalizado",
            autoria: "Tomás Clavijo, María Martinote y Yuri Martín Biardo",
            descripcion: "Análisis exploratorio e inferencial de los factores académicos, sociales e institucionales asociados al éxito profesional temprano.",
            problema: "¿Qué factores influyen en el salario inicial, la empleabilidad y la satisfacción profesional de los egresados? El fenómeno es multifactorial y no se explica bien con análisis univariados.",
            metodologia: [
              "Dataset sintético de 5.000 estudiantes, elegido por privacidad y control.",
              "Estadística descriptiva por grupo y pruebas de normalidad (Shapiro-Wilk y Kolmogorov-Smirnov).",
              "Chi-cuadrado para variables categóricas y correlación de Pearson para variables numéricas."
            ],
            resultados: [
              "Ninguna variable individual muestra una correlación lineal fuerte con el salario (r < 0,1).",
              "Medicina, Ingeniería y Derecho concentran los salarios más altos.",
              "La satisfacción profesional resulta independiente del salario: el éxito es multidimensional."
            ],
            metricas: [{ valor: "5.000", etiqueta: "casos (dataset sintético)" }],
            tecnologias: ["Python", "pandas", "NumPy", "matplotlib", "seaborn", "scipy.stats"],
            enlaces: [
              { texto: "Resumen del proyecto", url: "Publicacion_exito_estudiantes_links.html", tipo: "doc" },
              { texto: "Informe completo", url: "EntregaExitoEstudiantes_final.html", tipo: "doc" },
              { texto: "Notebook (.ipynb)", url: "EntregaExitoEstudiantes.ipynb", tipo: "repo" },
              { texto: "Dataset (.csv)", url: "education_career_success.csv", tipo: "datos" }
            ]
          }
        ]
      }
    ]
  },

  /* ============================================================
     EDUCACIÓN TECNOLÓGICA PROFESIONAL
     ============================================================ */
  "educacion-tecnologica": {
    grupos: [
      {
        titulo: "Metodología de la investigación",
        trabajos: [
          {
            titulo: "Posibilidades de continuidad hacia carreras de grado desde el Tecnólogo Industrial Mecánico: configuración formal y legibilidad para sus egresados (2017–2026)",
            anio: "2026",
            institucion: "UTEC",
            marco: "Seminario de Metodología I",
            estado: "en-desarrollo",
            autoria: "Yuri Martín Biardo",
            descripcion: "Preproyecto de investigación sobre la articulación entre la titulación de tecnólogo y las carreras de grado. Tiene su propia página, con el estado de cada avance.",
            enlaces: [{ texto: "Ver la investigación", url: "trabajos/investigacion.html", tipo: "sitio" }]
          }
        ]
      },
      {
        titulo: "Historia, legislación y políticas en la ETP",
        trabajos: [
          {
            titulo: "Ensayos sobre historia, legislación y políticas en la educación tecnológica profesional",
            anio: "2026",
            institucion: "UTEC",
            marco: "Unidad curricular 2: Historia, legislación y políticas en la ETP",
            estado: "finalizado",
            autoria: "Yuri Martín Biardo",
            descripcion: "Ensayos que dialogan con Saviani, Frigotto y Cury y analizan los cambios normativos introducidos por la Ley 19.889.",
            pendiente: "Documento por incorporar."
          }
        ]
      },
      {
        titulo: "Investigación, docencia y extensión",
        trabajos: [
          {
            titulo: "Logística inversa en Fray Bentos: propuesta de investigación, docencia y extensión",
            anio: "2026",
            institucion: "UTEC",
            marco: "Actividad de nivelación (tarea final)",
            estado: "finalizado",
            autoria: "Yuri Martín Biardo",
            descripcion: "Propuesta que integra investigación, enseñanza y extensión con estudiantes de Ingeniería en Logística de UTEC.",
            pendiente: "Documento por incorporar."
          }
        ]
      },
      {
        titulo: "Didáctica",
        trabajos: [
          {
            titulo: "Plan de aula fundamentado en la pedagogía histórico-crítica",
            anio: "2026",
            institucion: "UTEC",
            marco: "Didácticas y especificidades en la ETP",
            estado: "en-desarrollo",
            autoria: "Yuri Martín Biardo",
            descripcion: "Trabajo final de la unidad curricular: una propuesta de plan de aula, no aplicada en el aula.",
            pendiente: "Documento por incorporar."
          }
        ]
      },
      {
        titulo: "Evaluación",
        trabajos: [
          {
            titulo: "Propuesta de evaluación situada en el Bachillerato de Electrotecnia",
            anio: "2026",
            institucion: "UTEC",
            marco: "Procesos de evaluación en la ETP",
            estado: "en-desarrollo",
            autoria: "Yuri Martín Biardo",
            descripcion: "Propuesta individual trabajada en clase y evaluación final presentada en formato de video académico.",
            pendiente: "Documento y video por incorporar."
          }
        ]
      }
    ]
  },

  /* ============================================================
     UNI+  (entradas por sección; agregar objetos en "entradas")
     ============================================================ */
  "uni-mas": {
    secciones: [
      { id: "problema", titulo: "Problema y fundamentación" },
      { id: "diseno", titulo: "Diseño de la solución" },
      { id: "desarrollo", titulo: "Desarrollo tecnológico" },
      { id: "metodologia", titulo: "Metodología y pilotaje" },
      { id: "presentaciones", titulo: "Presentaciones" },
      { id: "evolucion", titulo: "Evolución del proyecto" },
      { id: "documentacion", titulo: "Documentación y demostraciones" }
    ],
    entradas: [
      { seccion: "problema", titulo: "Acompañar a tiempo", texto: "UNI+ busca transformar los datos que ya registra Moodle en información útil para que cada estudiante reciba acompañamiento a tiempo. Su principio es que la IA asiste y el docente decide." },
      { seccion: "diseno", titulo: "Qué hace el plugin", texto: [
        "Consolida actividad, rendimiento y entregas por estudiante.",
        "Calcula un Índice de Seguimiento (IS) que resume la trayectoria y clasifica patrones en niveles de prioridad de atención.",
        "Genera sugerencias pedagógicas con un modelo de lenguaje y registra las acciones que decide el docente.",
        "No toma decisiones automáticas, no predice deserción, no asigna puntajes individuales de riesgo y no usa datos sensibles."
      ] },
      { seccion: "desarrollo", titulo: "Arquitectura", texto: [
        "Plugin local de Moodle (local_unimas), versión 0.2.0 beta, para Moodle 4.1 LTS o superior, con licencia GNU GPL v3.",
        "Backend en PHP con capabilities, configuración administrativa y tareas programadas de Moodle; frontend en HTML, CSS y JavaScript.",
        "Proveedor de IA configurable (endpoints compatibles con OpenAI, gateway institucional o modelo local) con lista blanca de dominios."
      ], enlaces: [{ texto: "Repositorio", url: "https://github.com/yurimartin01-UNI/uni-mas", tipo: "repo" }, { texto: "README del plugin", url: "https://github.com/yurimartin01-UNI/uni-mas/blob/main/unimas/README.md", tipo: "repo" }] },
      { seccion: "metodologia", titulo: "Piloto interuniversitario", fecha: "Mayo a agosto de 2026", texto: "Piloto coordinado por SEGIB en el Lab UniversitarIA, con UTEC (Uruguay) y UBA (Argentina). En consolidación: ajustes técnicos, validaciones en cada universidad, infraestructura de IA, calibración de pesos y umbrales del IS y selección final de cursos." },
      { seccion: "documentacion", titulo: "Consideraciones técnicas sobre protección de datos", fecha: "Mayo de 2026", texto: "Documento de trabajo preliminar sobre minimización de datos, exclusión de categorías sensibles y marco normativo de Uruguay y Argentina. No es una auditoría ni un dictamen jurídico.", enlaces: [{ texto: "PDF", url: "https://yurimartin01-uni.github.io/uni-mas/assets/UNI_proteccion_datos_aporte_preliminar.pdf", tipo: "doc" }] },
      { seccion: "documentacion", titulo: "Demo visual", texto: "Video preliminar de 30 segundos grabado en entorno de desarrollo; puede no reflejar la versión final.", enlaces: [{ texto: "Ver video", url: "https://yurimartin01-uni.github.io/uni-mas/assets/video/DemoVisual.mp4", tipo: "video" }] }
    ]
  },

  /* ============================================================
     ARCO
     ============================================================ */
  arco: {
    equipo: ["María Arbilla", "Sebastián Arbifeuille", "Sebastián Arballo", "María Andrea Catalá Pezzatti", "Sara Ilha", "Pablo Vieytes", "Yuri Martín Biardo"],
    enlaces: [
      { texto: "Sitio del proyecto", url: "https://arco-um-caf.github.io/", tipo: "sitio" },
      { texto: "Brief definitivo (PDF)", url: "https://arco-um-caf.github.io/documentos/2026-11-23_brief-arco-definitivo.pdf", tipo: "doc" },
      { texto: "Video de presentación (5:00)", url: "https://arco-um-caf.github.io/assets/video/arco-presentacion.mp4", tipo: "video" },
      { texto: "Demo del MVP (3:49)", url: "https://arco-um-caf.github.io/assets/video/arco-demo-mvp.mp4", tipo: "video" },
      { texto: "Documentos", url: "https://arco-um-caf.github.io/documentos.html", tipo: "doc" },
      { texto: "Repositorio", url: "https://github.com/arco-um-caf/arco-um-caf.github.io", tipo: "repo" }
    ]
  },

  /* ============================================================
     INVESTIGACIÓN EN CURSO
     ============================================================ */
  investigacion: {
    hitos: [
      { estado: "en-desarrollo", titulo: "Preproyecto de investigación", detalle: "Seminario de Metodología I, Especialización en Educación Tecnológica Profesional Superior (UTEC). El primer avance fue aprobado; la siguiente etapa precisa el criterio de cohortes y el contraste entre documentos y entrevistas.", fecha: "2026" },
      { estado: "presentado", titulo: "Exposición del preproyecto", detalle: "Universidade Federal de Santa Maria (UFSM), Brasil, en el marco de la formación binacional.", fecha: "Octubre de 2026" },
      { estado: "aceptado", titulo: "Resumen aceptado para las X Jornadas de Formación y Perfeccionamiento Docente", detalle: "UTEC. Ponencia a presentar.", fecha: "22 al 26 de febrero de 2027" }
    ],
    secciones: [
      { titulo: "Avances", items: [] , vacio: "Acá se agregarán los avances del trabajo de campo y del análisis documental." },
      { titulo: "Antecedentes", items: [], vacio: "Acá se agregará la síntesis de antecedentes." },
      { titulo: "Bibliografía", items: [], vacio: "Acá se agregarán las referencias en formato APA 7." },
      { titulo: "Documentos y presentaciones", items: [], vacio: "Acá se agregarán el preproyecto, el resumen aceptado y las presentaciones." },
      { titulo: "Publicaciones", items: [], vacio: "Todavía no hay publicaciones efectivas." }
    ]
  }
};
