# 📊 Predicción del Alto Rendimiento Académico — PISA 2022

> Especialización en Ciencia de Datos e IA — UTEC  
> Asignatura: Aprendizaje Automático  
> **Autor:** Yuri Martin Biardo

---

## 📌 Descripción

Implementación de un clasificador supervisado para predecir si un estudiante alcanza **alto rendimiento académico** (PISA_AVG ≥ 500) en las pruebas PISA 2022, a partir de variables socioeconómicas, de acceso tecnológico y de contexto país. El proyecto incluye secciones extendidas de evaluación avanzada: optimización de umbral de decisión y calibración de probabilidades.

---

## 🎯 Objetivo

Construir y comparar modelos de clasificación supervisada para identificar los factores que mejor predicen el alto rendimiento en PISA 2022, evaluando no solo la capacidad discriminativa (AUC) sino también la calidad de las probabilidades producidas (calibración) y el comportamiento bajo distintos umbrales de decisión.

---

## 📁 Estructura del repositorio

```
proyecto-pisa2022/
│
├── PISA2022_Mejorado.ipynb     # Notebook completo con secciones extendidas
└── README.md
```

---

## 📊 Dataset

- **Fuente**: PISA 2022 (OCDE) — datos públicos de evaluación internacional
- **Variable objetivo**: `High_Performer` = 1 si promedio (Math + Reading + Science) ≥ 500
- **Features utilizadas**:

| Variable | Descripción |
|---|---|
| ST004D01T | Género del estudiante |
| ST250Q01–04JA | Recursos TIC en el hogar |
| HISCED | Nivel educativo máximo del hogar |
| ICTRES | Índice de recursos tecnológicos |
| ESCS | Índice socioeconómico y cultural |
| GDP_per_capita_PPP_2022 | PIB per cápita del país (PPP) |
| HDI_2022 | Índice de Desarrollo Humano |
| Education_Index_2022 | Índice de educación |
| Internet_Penetration_2022 | Penetración de internet en el país |

---

## 🛠️ Tecnologías y metodologías

| Componente | Detalle |
|---|---|
| Lenguaje | Python |
| Librerías | scikit-learn, pandas, numpy, matplotlib, seaborn |
| Modelos comparados | Regresión Logística, Random Forest, Gradient Boosting |
| Validación | StratifiedKFold (5 folds) + GridSearchCV |
| Entorno | Google Colab |

---

## 📈 Resultados principales

**Evaluación estándar (Sección 8):**
- Comparativa de ROC-AUC, F1-score y matrices de confusión para los 3 modelos
- Gradient Boosting con mejor AUC con umbral default 0.5

**Curvas Precision-Recall y umbral óptimo (Sección 8B):**
- La curva PR revela diferencias entre modelos que la ROC-AUC oculta en presencia de desbalance de clases
- Con umbral optimizado, la Regresión Logística alcanza F1 competitivo con menor complejidad
- Tabla comparativa: umbral 0.5 vs. umbral óptimo por modelo

**Calibración de probabilidades (Secccón 8C):**
- Reliability diagrams para los 3 modelos — identificación de sobre/subestimación de probabilidades
- Comparativa de Brier Score antes y después de calibración (Platt Scaling e Isotonic Regression)
- Un modelo con buen AUC puede producir probabilidades mal calibradas — resultado clave para aplicaciones de riesgo

---

## 🔍 Decisiones técnicas destacadas

- **Curva PR sobre ROC**: con clases desbalanceadas, la Average Precision penaliza falsos positivos de forma más informativa que el AUC clásico
- **Optimización de umbral**: el umbral 0.5 no es óptimo en clasificación con asimetría de costos — se eligió el umbral que maximiza F1 por modelo
- **Calibración post-hoc**: se aplicó `CalibratedClassifierCV` con `cv='prefit'` para no contaminar el set de evaluación
- **class_weight='balanced'** en Regresión Logística para corrección del desbalance de clases

---

## ▶️ Cómo ejecutar

1. Abrir `PISA2022_Mejorado.ipynb` en Google Colab
2. Subir los datasets `pisa_muestra_global.csv` y `pisa_ml_2022_limpio.csv`
3. Ejecutar todas las celdas en orden

```bash
# Dependencias
pip install scikit-learn pandas numpy matplotlib seaborn
```
