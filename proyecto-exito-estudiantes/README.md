# 🎓 Factores del Éxito Profesional en Estudiantes Universitarios

> Especialización en Ciencia de Datos e IA — UTEC  
> Asignatura: Fundamentos de Programación para la Ciencia de Datos e IA  
> **Autores:** Tomás Clavijo · María Martinote · Yuri Martin Biardo

---

## 📌 Descripción

Análisis exploratorio y estadístico de los factores que influyen en el éxito profesional de estudiantes universitarios, a partir de un dataset sintético de 5.000 registros basado en tendencias reales. El proyecto abarca desde la limpieza de datos hasta la aplicación de pruebas estadísticas formales para validar hipótesis sobre las variables que predicen mejores salarios y oportunidades laborales.

---

## 🎯 Objetivo

Identificar qué variables académicas, personales y de actividad extracurricular se asocian significativamente con indicadores de éxito profesional (salario inicial, número de ofertas laborales), y validar esas asociaciones mediante pruebas estadísticas formales.

---

## 📁 Estructura del repositorio

```
proyecto-exito-estudiantes/
│
├── EntregaExitoEstudiantes.ipynb    # Notebook completo (149 celdas)
└── README.md
```

---

## 📊 Dataset

- **Tamaño**: 5.000 registros × 18 variables
- **Tipo**: Dataset sintético basado en tendencias reales
- **Variables incluidas**:
  - Datos personales: edad (18–30), género
  - Desempeño académico: GPA secundaria y universitario, puntaje SAT, ranking universitario, campo de estudio
  - Actividades: internados, proyectos, certificaciones, habilidades blandas, networking
  - Resultados profesionales: salario inicial, ofertas laborales recibidas

---

## 🛠️ Tecnologías y metodologías

| Componente | Detalle |
|---|---|
| Lenguaje | Python |
| Librerías | pandas, numpy, matplotlib, seaborn, plotly, scipy |
| Entorno | Google Colab |

**Metodología por etapas:**

- **Etapa I — Contextualización**: definición del problema y exploración inicial del dataset
- **Etapa II — Limpieza y preprocesamiento**: verificación de nulos, duplicados, tipos de datos y outliers
- **Etapa III — Visualización y análisis**: scatterplots, heatmaps, distribuciones, análisis multivariado
- **Etapa IV — Resultados y discusión**: síntesis de hallazgos y reflexión crítica

**Pruebas estadísticas aplicadas:**
- Test de Kolmogorov-Smirnov (normalidad de variables continuas)
- Test de Chi-cuadrado (asociación entre variables categóricas)
- Análisis de varianza y covarianza

---

## 📈 Resultados principales

- El GPA universitario muestra asociación positiva con el salario inicial, pero con alta dispersión — el efecto existe pero es débil
- El networking aparece como variable diferenciadora más asociada al número de ofertas laborales que el GPA
- Diferencias estadísticamente significativas en distribución salarial por género (Chi-cuadrado)
- Todas las variables continuas evaluadas rechazan la hipótesis de normalidad (KS test)
- El éxito profesional responde a una combinación de factores, sin un único predictor dominante

---

## 🔍 Conclusión analítica

El análisis evidencia que el éxito profesional no responde a una única fórmula. Los indicadores académicos clásicos (GPA, SAT) muestran asociaciones débiles o no lineales con los resultados laborales, mientras que factores como el networking y las actividades extracurriculares resultan variables diferenciadoras más relevantes.
