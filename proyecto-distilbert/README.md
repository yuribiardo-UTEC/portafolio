# 💬 Clasificación de Quejas Financieras con DistilBERT

> Especialización en Ciencia de Datos e IA — UTEC  
> Asignatura: Procesamiento de Lenguaje Natural  
> **Autores:** Aranda · Yuri Martin Biardo · Sambucetti

---

## 📌 Descripción

Desarrollo de un clasificador automático de quejas financieras basado en **DistilBERT**, modelo de lenguaje preentrenado de la familia BERT. El sistema categoriza texto libre de consumidores en productos financieros específicos, con aplicación directa en sistemas de atención al cliente y cumplimiento regulatorio. El proyecto incluye notebook de entrenamiento, versión HTML autocontenida e informe técnico escrito.

---

## 🎯 Objetivo

Construir un clasificador multiclase eficiente para quejas financieras utilizando transfer learning, evaluando su desempeño con métricas apropiadas para datasets con desbalance de clases y documentando las decisiones de diseño del pipeline completo.

---

## 📁 Estructura del repositorio

```
proyecto-clasificador-quejas/
│
├── ProyectoFinal_Clasificacion_Quejas.ipynb   # Notebook de entrenamiento y evaluación
├── ProyectoFinal_Clasificacion_Quejas.html    # Versión HTML autocontenida (sin dependencias)
├── Final_Project_Written_Report.pdf           # Informe técnico escrito
├── ProyectoFinal_PPT.pdf                      # Presentación del proyecto
├── requirements.txt                           # Dependencias del entorno
└── README.md
```

---

## 📊 Dataset

- **Fuente**: Kaggle — Consumer Financial Protection Bureau (CFPB), dataset público de quejas financieras reales
- **Tarea**: Clasificación multiclase de texto en lenguaje natural
- **Categorías**: Tarjetas de crédito, hipotecas, préstamos estudiantiles, cuentas corrientes, cobros de deuda, entre otras
- **Preprocesamiento**: Tokenización con tokenizador DistilBERT, truncado a 512 tokens
- **Acceso**: Se requiere cuenta de Kaggle (ver instrucciones de ejecución)

---

## 🛠️ Tecnologías y metodologías

| Componente | Detalle |
|---|---|
| Modelo base | DistilBERT (distilbert-base-uncased) |
| Técnica | Transfer learning + fine-tuning supervisado |
| Framework | Hugging Face Transformers + PyTorch |
| Métricas | F1-score macro, accuracy, matriz de confusión |
| Manejo de desbalance | Class weights en función de pérdida |
| Hardware | GPU T4 (Google Colab) |
| Entorno | Google Colab |

---

## 📈 Resultados principales

- Clasificación multiclase con F1-score macro superior a baseline de bag-of-words
- Análisis de errores con identificación de las categorías con mayor confusión entre sí
- Evaluación del impacto del desbalance de clases con y sin class weights
- Pipeline completo de inferencia con persistencia del modelo entrenado (checkpoint)
- Comparativa de resultados con y sin early stopping (hasta 10 epochs)

**Tiempos de entrenamiento (referencia en Colab T4):**
- Primera corrida completa (instalación + descarga + entrenamiento): 20–40 min
- Entrenamiento modelo base (3 epochs): ~30–40 min

---

## 🔍 Decisiones técnicas destacadas

- **DistilBERT sobre BERT completo**: 40% menos de parámetros conservando ~97% del desempeño — viable en Colab gratuito
- **Class weights**: corrección del sesgo hacia clases mayoritarias en datasets desbalanceados
- **F1-score macro**: evaluación equitativa entre categorías independientemente de su frecuencia de aparición
- **Early stopping**: control del sobreajuste con hasta 10 epochs de entrenamiento

---

## ▶️ Cómo ejecutar

1. Abrir `ProyectoFinal_Clasificacion_Quejas.ipynb` en Google Colab
2. Activar GPU: `Entorno de ejecución > Cambiar tipo > GPU T4`
3. Obtener credenciales Kaggle: `kaggle.com > perfil > Settings > API > Create New Token`
4. Ejecutar todas las celdas en orden — cuando se solicite, subir el archivo `kaggle.json`

```
# El notebook instala automáticamente todas las dependencias en la primera celda
# No es necesario instalar nada de forma manual
```

**Dependencias principales:** transformers · datasets · accelerate · scikit-learn · torch · pandas · numpy · matplotlib · seaborn
