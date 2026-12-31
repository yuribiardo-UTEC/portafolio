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
    nombre: "Yuri Martín Biardo Timote",
    correo: "yurimartin01@gmail.com",
    linkedin: "https://www.linkedin.com/in/yuri-mart%C3%ADn-biardo-6339a230",
    orcid: "https://orcid.org/0009-0006-6113-1727",
    github: "https://github.com/yuribiardo-UTEC",
    cv: "assets/docs/CV_Yuri_Martin_Biardo.pdf" // ruta relativa a la raíz o URL completa; vacío = se ocultan los botones de CV
  },

  /* ============================================================
     CIENCIA DE DATOS E INTELIGENCIA ARTIFICIAL
     ============================================================ */
  "ciencia-datos": {
    /* Cada proyecto tiene su página en trabajos/ciencia-datos/<slug>.html.
       Para agregar uno: copiar un objeto, darle un slug nuevo y correr
       python3 herramientas/generar_paginas.py
       Tipos de recurso: resumen | informe | notebook | dataset | dashboard | visualizacion | codigo | otro
       "ver" abre el recurso; "descargar" ofrece la descarga (solo si existe el archivo). */
    proyectos: [
      {
        slug: "quejas-financieras-distilbert",
        numero: "01",
        titulo: "Clasificación de quejas financieras con DistilBERT",
        corto: "Clasificación automática de quejas de consumidores en cinco categorías de producto financiero.",
        claves: ["NLP", "DistilBERT", "PyTorch"],
        ilustracion: "cd-nlp",
        anio: "2026",
        institucion: "UTEC",
        marco: "Técnicas de Inteligencia Artificial: Deep Learning (febrero de 2026)",
        estado: "finalizado",
        autoria: "Yuri Biardo, Andrea Aranda y Mariana Sambucetti",
        resumen: "DistilBERT con ajuste fino alcanzó 89,89 % de accuracy al clasificar quejas financieras en cinco categorías sobre más de 162.000 registros. El uso de pesos de clase fue clave: retail_banking, con solo el 8 % del dataset, logró F1 de 0,89.",
        problema: "Las entidades financieras reciben miles de quejas en texto libre. Clasificarlas manualmente por categoría de producto es costoso, lento e imposible de escalar. Se requiere automatización con NLP.",
        objetivos: "Entrenar un modelo capaz de clasificar automáticamente quejas financieras en cinco categorías de producto, con alta precisión y manejo explícito del desbalance de clases.",
        datos: [
          "Dataset público de quejas de consumidores del Consumer Financial Protection Bureau (CFPB), obtenido de Kaggle.",
          "162.000 registros en cinco categorías: credit_card, credit_reporting, debt_collection, mortgages_and_loans y retail_banking.",
          "Fuerte desbalance: credit_reporting representa el 56 % de los casos.",
          "División estratificada 80/10/10 (entrenamiento, validación y prueba)."
        ],
        metodologia: [
          "Análisis exploratorio: distribución de clases, valores nulos y longitud de textos.",
          "Preprocesamiento: limpieza de valores faltantes y tokenización con Hugging Face.",
          "Modelo distilbert-base-uncased (66 M de parámetros) con ajuste fino para clasificación de secuencias.",
          "MAX_LENGTH de 256 tokens, que cubre el 94,6 % de los textos.",
          "Pesos de clase para corregir el desbalance y semilla fija (42) para reproducibilidad.",
          "Entrenamiento con HF Trainer y DataCollatorWithPadding: learning rate 2e-5, batch 16, 3 épocas.",
          "Evaluación con accuracy, F1 y matriz de confusión; curvas de pérdida y de accuracy por época."
        ],
        tecnologias: ["Python", "PyTorch", "Hugging Face Transformers", "Hugging Face datasets", "DistilBERT", "scikit-learn", "pandas", "NumPy", "matplotlib", "seaborn", "Google Colab", "Kaggle API"],
        metricas: [{ valor: "89,89 %", etiqueta: "accuracy en test" }, { valor: "0,87", etiqueta: "F1 macro" }, { valor: "0,90", etiqueta: "F1 ponderado" }, { valor: "162 k", etiqueta: "registros" }],
        resultados: [
          "Accuracy en test de 89,89 %, F1 macro de 0,87 y F1 ponderado de 0,90.",
          "Mejor clase: credit_reporting (F1 = 0,94). La clase más pequeña, retail_banking (8 % del dataset), alcanzó F1 = 0,89.",
          "Sin sobreajuste: la accuracy en validación subió de 89,0 % a 89,6 % y a 90,0 % en las tres épocas; la pérdida bajó de 1,15 a 0,20.",
          "Las principales confusiones se dan entre categorías con vocabulario compartido (debt_collection y credit_reporting)."
        ],
        conclusiones: [
          "Los modelos preentrenados con ajuste fino son una solución robusta y eficiente para NLP en entornos con desbalance real de datos.",
          "Mejoras posibles: probar bert-base-uncased, subir MAX_LENGTH a 512 para cubrir el 5,4 % de textos largos, usar early stopping con más épocas y aumentar datos en las clases minoritarias."
        ],
        recursos: [
          { tipo: "resumen", titulo: "Resumen ejecutivo", ver: "Publicacion_Clasificacion_Quejas_con_links.html" },
          { tipo: "notebook", titulo: "Notebook completo (HTML)", ver: "ProyectoFinal_Clasificacion_Quejas.html" },
          { tipo: "otro", titulo: "README del proyecto", ver: "https://github.com/yuribiardo-UTEC/portafolio/blob/main/proyecto-distilbert/README.md" }
        ]
        // Pendiente (no se muestra): Final_Project_Written_Report.pdf y ProyectoFinal_PPT.pdf, citados en el README.
      },
      {
        slug: "emisiones-co2-agroalimentarias",
        numero: "02",
        titulo: "Emisiones de CO₂ en sistemas agroalimentarios de 23 países del BID",
        corto: "Modelo predictivo interpretable de emisiones agroalimentarias en América Latina y el Caribe, con proyección a 2030.",
        claves: ["Series temporales", "ElasticNet", "Proyección 2030"],
        ilustracion: "cd-co2",
        anio: "2026",
        institucion: "UTEC y MIT (MISTI GTL AI Uruguay)",
        marco: "MISTI GTL AI Uruguay 2026",
        estado: "finalizado",
        autoria: "A. Aranda, Y. Biardo y H. Martinez",
        resumen: "Un modelo lineal regularizado con autocorrelación temporal logra proyecciones robustas y auditables para grandes emisores. La inercia temporal explica cerca del 85 % de la varianza; las variables agroalimentarias aportan 15 puntos porcentuales adicionales, accionables para el monitoreo de la política climática regional.",
        problema: "Las emisiones agroalimentarias en América Latina y el Caribe crecen de forma sostenida, pero su dinámica por país está poco cuantificada. ¿Pueden las variables de actividad sectorial explicar y proyectar las emisiones de CO₂ hacia 2030?",
        objetivos: "Construir un modelo predictivo interpretable que cuantifique la contribución de las variables de actividad (cadena alimentaria, energía en campo, cultivo de arroz) y proyecte las emisiones bajo un escenario de continuidad de tendencias.",
        datos: [
          "Agrofood_co2_emission.csv, de FAO a través de Kaggle: 23 países miembros del BID, 1990 a 2020.",
          "Trinidad y Tobago fue excluido por datos faltantes en energía en campo.",
          "Brasil concentra cerca del 40 % del total, por lo que la validación se realiza también en términos relativos por país."
        ],
        metodologia: [
          "Análisis exploratorio: distribución de la variable objetivo y tendencias 1990 a 2020.",
          "Ingeniería de variables: agregados sectoriales y rezago calculado por país para evitar fuga de datos.",
          "Modelos: ElasticNet, Random Forest y Gradient Boosting.",
          "Partición temporal estricta: entrenamiento hasta 2015 y prueba 2016 a 2020.",
          "Ablación con y sin rezago (la actividad aporta 15 pp de R²).",
          "Proyección iterativa con la tasa de crecimiento compuesta 2011 a 2020 de cada variable.",
          "Modelo en escala bruta, dominado por grandes emisores; ElasticNet seleccionado por interpretabilidad y métricas."
        ],
        tecnologias: ["Python 3.10", "scikit-learn 1.3", "pandas 2.0", "NumPy", "Matplotlib", "Plotly.js", "Google Colab", "HTML y CSS"],
        metricas: [{ valor: "0,993", etiqueta: "R² ElasticNet, test 2016 a 2020" }, { valor: "8.064", etiqueta: "MAE en kt CO₂e" }, { valor: "+37 %", etiqueta: "proyección 2030 sobre 2020" }, { valor: "72 %", etiqueta: "importancia del rezago" }],
        resultados: [
          "ElasticNet obtuvo R² de 0,993 en el período de prueba 2016 a 2020, con MAE de 8.064 kt CO₂e.",
          "La proyección regional para 2030 ronda los 2,6 millones de kt CO₂e, un aumento de 37 % sobre el nivel de 2020 en el escenario base.",
          "El rezago de la emisión anterior concentra el 72 % de la importancia del modelo."
        ],
        conclusiones: [
          "La inercia temporal explica cerca del 85 % de la varianza.",
          "Las variables agroalimentarias aportan 15 puntos porcentuales reales y accionables para el monitoreo de la política climática regional."
        ],
        recursos: [
          { tipo: "resumen", titulo: "Resumen ejecutivo", ver: "PublicacionCO2_Proyecto_Resumen_links.html" },
          { tipo: "informe", titulo: "Cuaderno de investigación", ver: "MI_CO2_vf.html" },
          { tipo: "dashboard", titulo: "Dashboard por país", ver: "dashboard_CO2_IDB.html" }
        ]
      },
      {
        slug: "pisa-2022-alto-rendimiento",
        numero: "03",
        titulo: "Predicción del alto rendimiento académico en PISA 2022",
        corto: "Clasificación supervisada del alto rendimiento a partir del contexto socioeconómico y macroeconómico, sin puntajes previos.",
        claves: ["Clasificación", "Curva ROC", "Calibración"],
        ilustracion: "cd-roc",
        anio: "2026",
        institucion: "UTEC",
        marco: "Aprendizaje Automático",
        estado: "finalizado",
        autoria: "Yuri Martín Biardo",
        resumen: "El contexto socioeconómico y macroeconómico predice el alto rendimiento académico con ROC-AUC de 0,853 sin usar puntajes previos. Las variables macroeconómicas dominan (cerca del 52 %), lo que sugiere que las intervenciones exclusivamente escolares tienen un alcance limitado frente a las condiciones estructurales.",
        problema: "Los datos PISA ofrecen información rica sobre contexto socioeconómico y rendimiento académico, pero existe escasa evidencia sobre qué variables permiten predecir el alto rendimiento sin usar puntajes previos. El desbalance de clases (72,6 % y 27,4 %) y la heterogeneidad entre países complejizan la tarea.",
        objetivos: "Aprender una función que clasifique a cada estudiante como de alto rendimiento (promedio PISA de 500 o más), maximizando ROC-AUC sobre un conjunto de prueba estratificado, e incorporar el análisis de calibración de probabilidades y la optimización del umbral de decisión.",
        datos: [
          "Microdatos OCDE PISA 2022: 59.552 estudiantes de 12 países.",
          "Variable objetivo binaria High_Performer (PISA_AVG ≥ 500).",
          "Enriquecimiento con cuatro variables macroeconómicas por país: HDI, GDP PPP, Education Index e Internet.",
          "Imputación por media de valores faltantes (ICTRES: 26,9 %)."
        ],
        metodologia: [
          "Análisis exploratorio: distribución por país, correlaciones y desbalance de clases.",
          "Modelos: regresión logística, Random Forest y Gradient Boosting.",
          "Manejo del desbalance con class_weight balanceado.",
          "Partición estratificada de entrenamiento y prueba; métricas ROC-AUC, precisión promedio, F1 y Brier score.",
          "Extensiones: curvas precisión-recall, umbral óptimo por F1 y calibración isotónica."
        ],
        tecnologias: ["Python 3.12", "scikit-learn 1.4", "pandas", "NumPy", "matplotlib", "seaborn", "CalibratedClassifierCV"],
        metricas: [{ valor: "0,853", etiqueta: "ROC-AUC (Gradient Boosting)" }, { valor: "0,670", etiqueta: "precisión promedio" }, { valor: "0,133", etiqueta: "Brier score" }, { valor: "59.552", etiqueta: "estudiantes" }],
        resultados: [
          "Gradient Boosting alcanzó ROC-AUC de 0,853, precisión promedio de 0,670 y Brier score de 0,133.",
          "Los tres modelos convergen en F1 de aproximadamente 0,64 a 0,65 con umbrales optimizados; el umbral óptimo de Gradient Boosting es 0,31, no 0,5.",
          "La calibración isotónica mejora el Brier score en todos los modelos.",
          "Importancia: ESCS cerca del 23 % a nivel individual; las variables macroeconómicas, cerca del 52 % en conjunto."
        ],
        conclusiones: [
          "El contexto socioeconómico y macroeconómico predice el alto rendimiento sin puntajes previos.",
          "El peso de las variables macroeconómicas evidencia que las intervenciones exclusivamente escolares tienen alcance limitado frente a condiciones estructurales."
        ],
        recursos: [
          { tipo: "resumen", titulo: "Resumen ejecutivo", ver: "PISA2022_Resumen.html" },
          { tipo: "informe", titulo: "Trabajo académico", ver: "PISA2022_Proyecto_Final_Academico.html" },
          { tipo: "notebook", titulo: "Versión extendida con código", ver: "PISA2022_Final_Extended_Code.html" },
          { tipo: "otro", titulo: "README del proyecto", ver: "https://github.com/yuribiardo-UTEC/portafolio/blob/main/proyecto-pisa2022/README.md" }
        ]
        // Pendiente (no se muestra): pisa_muestra_global__1_.csv está vacío en el repositorio.
      },
      {
        slug: "exito-profesional-estudiantes",
        numero: "04",
        titulo: "Factores de éxito profesional en estudiantes universitarios",
        corto: "Análisis exploratorio e inferencial de los factores asociados al salario inicial, la empleabilidad y la satisfacción profesional.",
        claves: ["Estadística inferencial", "Correlación", "EDA"],
        ilustracion: "cd-dispersion",
        anio: "",
        institucion: "UTEC",
        marco: "Fundamentos de Programación para la Ciencia de Datos e IA",
        estado: "finalizado",
        autoria: "Tomás Clavijo, María Martinote y Yuri Martín Biardo",
        resumen: "El proyecto muestra que el éxito profesional temprano es inherentemente multifactorial: ningún indicador individual lo determina, y su análisis requiere el ciclo completo de la ciencia de datos, desde la limpieza y la exploración hasta la inferencia estadística.",
        problema: "¿Qué factores académicos, sociales e institucionales influyen en el éxito profesional temprano de los estudiantes universitarios? El fenómeno es multifactorial y no está bien explicado por análisis univariados tradicionales.",
        objetivos: "Caracterizar la relación entre variables como GPA, ranking universitario, habilidades blandas, networking y género con indicadores de éxito: salario inicial, empleabilidad y satisfacción profesional.",
        datos: [
          "Dataset sintético de 5.000 estudiantes basado en tendencias reales, elegido para garantizar privacidad y control.",
          "Limitaciones: validez externa limitada; sin variables temporales ni trayectorias de carrera; sin sector económico, región ni tipo de empresa."
        ],
        metodologia: [
          "Análisis exploratorio: distribuciones, valores atípicos, nulos y varianzas.",
          "Estadística descriptiva por grupo: medias, medianas e IQR.",
          "Pruebas de normalidad (Shapiro-Wilk y Kolmogorov-Smirnov) y pruebas no paramétricas ante su rechazo.",
          "Chi-cuadrado para variables categóricas (género y categoría salarial) y correlación de Pearson para variables numéricas.",
          "Visualizaciones segmentadas por campo de estudio, género y nivel universitario: histogramas, boxplots, mapas de calor y KDE."
        ],
        tecnologias: ["Python 3", "pandas", "NumPy", "matplotlib", "seaborn", "scipy.stats", "Jupyter Notebook", "Google Colab"],
        metricas: [{ valor: "5.000", etiqueta: "casos (dataset sintético)" }, { valor: "r < 0,1", etiqueta: "correlación de cada variable con el salario" }],
        resultados: [
          "Las correlaciones de Pearson entre cada variable y el salario son menores a 0,1: no hay un predictor lineal dominante.",
          "Medicina, Ingeniería y Derecho concentran los salarios más altos y el mayor número de ofertas.",
          "La brecha de género es leve pero consistente en todas las comparaciones, incluso controlando por disciplina.",
          "La satisfacción profesional es independiente del salario: el éxito es multidimensional.",
          "Networking muestra una tendencia positiva débil con el salario promedio; University_Ranking presenta la mayor varianza.",
          "Las pruebas de normalidad rechazan H₀ en todos los casos (n = 5.000, alta sensibilidad)."
        ],
        conclusiones: [
          "Ningún predictor individual es suficiente; la explicación es multivariante.",
          "El análisis es descriptivo y correlacional: no establece relaciones causales."
        ],
        recursos: [
          { tipo: "resumen", titulo: "Resumen ejecutivo", ver: "Publicacion_exito_estudiantes_links.html" },
          { tipo: "informe", titulo: "Informe completo", ver: "EntregaExitoEstudiantes_final.html" },
          { tipo: "notebook", titulo: "Notebook de Python (.ipynb)", ver: "https://github.com/yuribiardo-UTEC/portafolio/blob/main/EntregaExitoEstudiantes.ipynb", descargar: "EntregaExitoEstudiantes.ipynb" },
          { tipo: "dataset", titulo: "Dataset (.csv, 5.000 filas)", ver: "https://github.com/yuribiardo-UTEC/portafolio/blob/main/education_career_success.csv", descargar: "education_career_success.csv" },
          { tipo: "otro", titulo: "README del proyecto", ver: "https://github.com/yuribiardo-UTEC/portafolio/blob/main/proyecto-exito-estudiantes/README.md" }
        ]
      }
    ]
  },

  /* ============================================================
     EDUCACIÓN TECNOLÓGICA PROFESIONAL
     ============================================================ */
  "educacion-tecnologica": {
    /* Cada asignatura tiene su página en trabajos/educacion-tecnologica/<slug>.html.
       Para agregar una: copiar un grupo, darle slug, ilustracion y corto, y correr
       python3 herramientas/generar_paginas.py */
    grupos: [
      {
        titulo: "Metodología de la investigación",
        slug: "metodologia-investigacion",
        ilustracion: "estp-metodologia",
        corto: "Proyecto de investigación aceptado sobre la continuidad del Tecnólogo Industrial Mecánico hacia carreras de grado.",
        trabajos: [
          {
            titulo: "Posibilidades de continuidad hacia carreras de grado desde el Tecnólogo Industrial Mecánico: configuración formal y legibilidad para sus egresados (2017–2026)",
            anio: "2026",
            institucion: "UTEC",
            marco: "Seminario de Metodología I",
            estado: "en-desarrollo",
            autoria: "Yuri Martín Biardo",
            descripcion: "Investigación sobre la articulación entre la titulación de tecnólogo y las carreras de grado. El proyecto fue aceptado el 30 de diciembre de 2026, con tutoría del Dr. Marcelo Ubal, y se desarrollará durante 2027. Tiene su propia página, con el estado de cada avance.",
            enlaces: [{ texto: "Ver la investigación", url: "trabajos/investigacion.html", tipo: "sitio" }]
          }
        ]
      },
      {
        titulo: "Historia, legislación y políticas en la ETP",
        slug: "historia-legislacion-politicas",
        ilustracion: "estp-historia",
        corto: "Ensayos sobre la historia y las políticas de la educación tecnológica profesional y la Ley 19.889.",
        trabajos: [
          {
            titulo: "Ensayos sobre historia, legislación y políticas en la educación tecnológica profesional",
            anio: "2026",
            institucion: "UTEC",
            marco: "Unidad curricular 2: Historia, legislación y políticas en la ETP",
            estado: "finalizado",
            autoria: "Yuri Martín Biardo",
            descripcion: "Ensayos que dialogan con Saviani, Frigotto y Cury y analizan los cambios normativos introducidos por la Ley 19.889."
          }
        ]
      },
      {
        titulo: "Investigación, enseñanza y extensión en la ETP",
        slug: "investigacion-ensenanza-extension",
        ilustracion: "estp-iee",
        corto: "Propuesta articulada sobre logística inversa y materiales reciclables en Fray Bentos.",
        trabajos: [
          {
            titulo: "Logística inversa y materiales reciclables en pequeños comercios de Fray Bentos: propuesta articulada para la Educación Técnico Profesional",
            anio: "Agosto de 2026",
            institucion: "UTEC",
            marco: "Investigación, enseñanza y extensión en la ETP (actividad de nivelación)",
            estado: "finalizado",
            autoria: "Yuri Biardo",
            descripcion: "Diseño de una propuesta que articula investigación, enseñanza y extensión con estudiantes de Ingeniería en Logística de UTEC, comerciantes y trabajadores de recolección y clasificación, sobre un tramo del circuito de materiales reciclables. Es una propuesta de diseño, no una investigación ejecutada.",
            enlaces: [{ texto: "Informe (PDF)", url: "assets/docs/estp/Logistica_inversa_Fray_Bentos_IEE_ETP.pdf", tipo: "doc" }]
          }
        ]
      },
      {
        titulo: "Pedagogía en la ETP",
        slug: "pedagogia",
        ilustracion: "estp-pedagogia",
        corto: "Secuencia para analizar críticamente la viralización en redes sociales con datos y funciones.",
        trabajos: [
          {
            titulo: "¿Puede una publicación crecer indefinidamente? Matemática, datos y tecnología para analizar críticamente la viralización en redes sociales",
            anio: "Agosto de 2026",
            institucion: "UTEC",
            marco: "Pedagogía en la ETP (trabajo final)",
            estado: "finalizado",
            descripcion: "Secuencia de cinco clases organizada según la pedagogía histórico-crítica, a partir de la experiencia docente en Matemática Aplicada en FinEsT. Compara modelos lineales y exponenciales con datos hipotéticos de visualizaciones. Propuesta no implementada.",
            enlaces: [{ texto: "Informe (PDF)", url: "assets/docs/estp/Viralizacion_redes_Pedagogia_ETP.pdf", tipo: "doc" }]
          }
        ]
      },
      {
        titulo: "Didácticas y especificidades en la ETP",
        slug: "didacticas-especificidades",
        ilustracion: "estp-didacticas",
        corto: "Taller que integra estadística descriptiva y programación con la conversión de binario a hexadecimal.",
        trabajos: [
          {
            titulo: "Errores, métodos y programas: estadística descriptiva para comparar dos procedimientos de conversión de binario a hexadecimal",
            anio: "Noviembre de 2026",
            institucion: "UTEC",
            marco: "Didácticas y especificidades en la ETP (trabajo final)",
            estado: "finalizado",
            autoria: "Yuri Martín Biardo",
            descripcion: "Planificación de un taller de tres encuentros para 3.º del Bachillerato de Informática (ITS Buceo) que integra Matemática y Programación desde la didáctica histórico-crítica. El taller no se aplicó, por lo que no se informan resultados.",
            enlaces: [
              { texto: "Trabajo final (PDF)", url: "assets/docs/estp/Errores_metodos_programas_Didacticas_ETP.pdf", tipo: "doc" },
              { texto: "Video de presentación", url: "assets/docs/estp/Errores_metodos_programas_video.mp4", tipo: "video" }
            ]
          }
        ]
      },
      {
        titulo: "Procesos de evaluación en la ETP",
        slug: "procesos-evaluacion",
        ilustracion: "estp-evaluacion",
        corto: "Video académico sobre qué significa saber Matemática cuando el estudiantado usa inteligencia artificial.",
        trabajos: [
          {
            titulo: "¿Qué significa saber Matemática en tiempos de inteligencia artificial?",
            anio: "2026",
            institucion: "UTEC",
            marco: "Procesos de evaluación en la ETP (entrega final)",
            estado: "finalizado",
            autoria: "Yuri Martín Biardo",
            descripcion: "Video académico sobre la evaluación en Matemática cuando el estudiantado usa inteligencia artificial, a partir de una situación hipotética con datos simulados en 3.º del Bachillerato de Informática.",
            // Video incrustado en la página (reproductor con portada)
            video: { url: "assets/docs/estp/Saber_Matematica_IA_Evaluacion_ETP_video.mp4", portada: "assets/docs/estp/Saber_Matematica_IA_portada.jpg", titulo: "¿Qué significa saber Matemática en tiempos de inteligencia artificial?", duracion: "3 min" }
          }
        ]
      }
    ]
  },

  /* ============================================================
     UNI+  (entradas por sección; agregar objetos en "entradas")
     ============================================================ */
  "uni-mas": {
    /* Tres accesos de la página de UNI+. Para cambiar un archivo, reemplazalo
       en assets/docs/ con el mismo nombre o cambiá "url". */
    tarjetas: [
      { tipo: "resumen", titulo: "Resumen publicado", texto: "Síntesis del proyecto en Labs UniversitarIA (SEGIB, 2026): el programa, qué es UNI+, mi rol y el equipo.", url: "assets/docs/UNI-plus_Resumen_Yuri_Martin_Biardo.pdf", accion: "Ver resumen (PDF)" },
      { tipo: "repo", titulo: "Sitio y repositorio", texto: "Documentación, demo y código abierto del plugin para Moodle.", url: "https://yurimartin01-uni.github.io/uni-mas/", logo: "assets/img/uni-plus-logo.png", accion: "Ir al sitio de UNI+" },
      { tipo: "presentacion", titulo: "Presentación en el CITEP (UBA)", texto: "Diapositivas del prototipo presentado en el CITEP de la Universidad de Buenos Aires.", url: "", accion: "Ver presentación (PDF)" } // al subir el PDF: url: "assets/docs/UNI-plus_Presentacion_CITEP_UBA.pdf"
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
      { texto: "Documentos", url: "https://arco-um-caf.github.io/documentos.html", tipo: "doc" }
    ]
  },

  /* ============================================================
     INVESTIGACIÓN EN CURSO
     ============================================================ */
  investigacion: {
    hitos: [
      { estado: "finalizado", titulo: "Preproyecto de investigación", detalle: "Seminario de Metodología I, Especialización en Educación Superior Tecnológica Profesional (UTEC). El primer avance fue aprobado.", fecha: "2026" },
      { estado: "presentado", titulo: "Presentación del preproyecto en la UFSM", detalle: "Universidade Federal de Santa Maria (UFSM), Brasil, en el marco de las actividades académicas binacionales de la Especialización.", fecha: "30 de octubre de 2026" },
      { estado: "aceptado", titulo: "Proyecto de investigación aceptado", detalle: "Especialización en Educación Superior Tecnológica Profesional (UTEC). Tutor asignado: Dr. Marcelo Ubal, doctor en Educación.", fecha: "30 de diciembre de 2026" },
      { estado: "aceptado", titulo: "Resumen aceptado como ponencia en las X Jornadas de Formación y Perfeccionamiento Docente", detalle: "UTEC. Ponencia a presentar.", fecha: "22 al 26 de febrero de 2027" },
      { estado: "en-desarrollo", titulo: "Desarrollo de la investigación", detalle: "Se desarrollará durante 2027, con tutoría del Dr. Marcelo Ubal. La finalización está prevista para el 30 de julio de 2027.", fecha: "2027" }
    ],
    secciones: [
      { titulo: "Avances", items: [
        { titulo: "Observaciones documentales preliminares", fecha: "Octubre de 2026", texto: [
          "El acuerdo interinstitucional de 2018 prevé la continuidad educativa en carreras de grado de la Udelar y de la UTEC y establece el título conjunto desde el 1 de marzo de 2019.",
          "En febrero de 2026 la UTEC aprobó un plan de navegabilidad del TIM hacia Ingeniería en Mecatrónica, con homologaciones automáticas, otras condicionadas y una trayectoria sugerida de seis semestres.",
          "La Facultad de Ingeniería publica un documento de reválidas para egresados, cuyo contenido, vigencia y correspondencia con el Plan 2016 aún no se verificaron.",
          "Todavía no se realizaron entrevistas, por lo que no hay resultados de esa fuente."
        ] }
      ], vacio: "Acá se agregarán los avances del trabajo de campo y del análisis documental." },
      /* Sección oculta hasta tener la síntesis de antecedentes. Para mostrarla, cargar "items" y quitar este comentario:
      { titulo: "Antecedentes", items: [], vacio: "Acá se agregará la síntesis de antecedentes." }, */
      { titulo: "Bibliografía", items: [
        { titulo: "Referencias del resumen ampliado", texto: [
          "Bardin, L. (1986). Análisis de contenido. Akal.",
          "Facultad de Ingeniería [FING]. (s.f.). Reválidas para Ing. Ind. Mecánica. Universidad de la República.",
          "Facultad de Ingeniería [FING]. (2025). Plan de estudios de Ingeniería Industrial Mecánica (Expediente 060190-000159-23, versión de mayo de 2025). Universidad de la República.",
          "Sepúlveda-Egaña, B., y Vergara-Núñez, J. (2023). Trayectorias formativas en la educación superior chilena: un acercamiento al reconocimiento de aprendizajes previos. Revista Iberoamericana de Educación Superior, 14(40), 39-58. https://doi.org/10.22201/iisue.20072872e.2023.40.1544",
          "Sevilla, M. P., Farías, M., y Weintraub, M. (2014). Articulación de la educación técnico profesional: una contribución para su comprensión y consideración desde la política pública. Calidad en la Educación, (41), 83-117. https://doi.org/10.31619/caledu.n41.61",
          "Sevilla, M. P., y Montero, P. (2019). El reconocimiento de aprendizajes previos en la Educación Técnica Profesional. La experiencia chilena. Estudios Pedagógicos, 45(1), 7-22. https://doi.org/10.4067/S0718-07052019000100007",
          "Universidad de la República. (2011). Ordenanza de estudios de grado y otros programas de formación terciaria. Diario Oficial, 19 de setiembre de 2011.",
          "Universidad de la República y Consejo de Educación Técnico Profesional. (2016). Plan de Estudios del Tecnólogo Industrial Mecánico 2016. Diario Oficial N.º 29.433, 83-87.",
          "Universidad Tecnológica [UTEC]. (2026). Resolución N.º 49/26: Plan de Navegabilidad del Tecnólogo Industrial Mecánico a Ingeniería en Mecatrónica.",
          "Universidad Tecnológica [UTEC], Consejo de Educación Técnico Profesional y Universidad de la República. (2018). Acuerdo específico de cooperación: Carrera de Tecnólogo Industrial Mecánico."
        ] }
      ], vacio: "Acá se agregarán las referencias en formato APA 7." },
      { titulo: "Documentos y presentaciones", items: [
        { estado: "presentado", titulo: "Resumen ampliado del preproyecto", fecha: "Octubre de 2026", texto: "Pregunta, objetivos, marco conceptual, metodología y observaciones documentales preliminares. Eje temático: investigaciones pedagógicas en educación superior.", enlaces: [{ texto: "Ver resumen ampliado (PDF)", url: "assets/docs/investigacion/Biardo_Resumen_ampliado_continuidad_TIM.pdf", tipo: "doc" }] },
        { estado: "presentado", titulo: "Presentación del preproyecto", fecha: "30 de octubre de 2026, UFSM", texto: "Diapositivas presentadas en la Universidade Federal de Santa Maria: problema, objetivos, marco teórico, metodología y un prototipo ilustrativo de orientador de trayectorias.", enlaces: [{ texto: "Ver presentación (PDF)", url: "assets/docs/investigacion/Biardo_Presentacion_preproyecto_TIM.pdf", tipo: "doc" }, { texto: "Descargar (PPTX)", url: "assets/docs/investigacion/Biardo_Presentacion_preproyecto_TIM.pptx", tipo: "doc" }] }
      ], vacio: "Acá se agregarán el preproyecto, el resumen aceptado y las presentaciones." },
      { titulo: "Publicaciones", items: [], vacio: "Todavía no hay publicaciones efectivas." }
    ]
  }
};
