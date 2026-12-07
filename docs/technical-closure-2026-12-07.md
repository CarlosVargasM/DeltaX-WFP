# Cierre técnico DeltaX — 2026-12-07

Alcance: requisitos ya aprobados; no añadir funciones fuera del alcance, no repetir pilotos superados y no solicitar accesos ni servicios pagados sin necesidad demostrada.

## Evidencia de esta revisión

Se ejecutaron 33 casos de prueba controlados en 18 proyectos, sin fallos en esos casos tras corregir el checksum del fixture UART. No equivalen a suites completas ni a validación de producción.

| Proyecto | Casos aprobados | Ejecución | Pendiente de cierre |
|---|---:|---|---|
| Risk | 1 | JS, motor y pruebas recuperados de GitHub, arnés adaptado | Predicción de riesgos, evidencia real |
| Insurance | 1 | JS, arnés adaptado | Pólizas y registros reales |
| TerritorialImpact | 1 | JS, arnés adaptado | Resultados reales, alcance deduplicado |
| Climate | 1 | JS, arnés adaptado | Comparación real de modelos |
| Forecast | 3 | JS, arnés adaptado | Modelos y fuentes agronómicas |
| EarlyWarning | 2 | JS, arnés adaptado | Pronósticos y protocolos aprobados |
| GeoVerify | 1 | JS, arnés adaptado | Geo-Sleuth y evidencia real |
| LiDAR | 1 | JS, arnés adaptado | Multi-Mapcher y levantamientos reales |
| Water | 3 | JS, arnés adaptado | Fuentes de pozos y lluvia reales |
| WFP | 3 | JS, arnés adaptado | Sincronización y flujo de extremo a extremo |
| CO2 | 2 | Python unittest; blobs coincidentes con GitHub | Sensor físico y visualización en vivo |
| Leaf | 2 | Python unittest; blobs coincidentes | Pesos oficiales, inferencia e integración |
| Soil | 2 | Python unittest; blobs coincidentes | SoilGrids real e interfaz |
| FoodSecurity | 2 | Node.js; blobs coincidentes | Datos reales y cobertura territorial |
| AgroEconomy | 2 | Node.js; blobs coincidentes | Datos de productores y mapa monetario |
| Biodiversity | 1 | Node.js; blobs coincidentes | GBIF real y análisis territorial |
| MarketAccess | 2 | Node.js; blobs coincidentes | Precios publicados reales |
| Satellite | 3 | Node.js; blobs coincidentes | Catálogo real y selección territorial |
| MRV | — | No reejecutado en esta revisión | Validación de indicadores y catálogo |
| EarthEngine | — | No reejecutado en esta revisión | Ejecución remota de código corregido |
| Field | — | No reejecutado en esta revisión | GPS, operación sin conexión y sincronización |

El arnés JS adaptado ejecutó las funciones y los casos guardados, sin el ejecutor nativo node:test. En Risk, Insurance, TerritorialImpact y Climate se utilizó el CSV común recuperado de Risk; en GeoVerify y LiDAR el de GeoVerify. Las pruebas Python y Node nativas utilizaron copias comprobadas por git hash-object.

Corrección de prueba UART: https://github.com/CarlosVargasM/DeltaX-CO2/commit/a21a6ae55ccb8e53669a65ab5e64d30281440c19

Se intentaron consultas directas reales con los adaptadores de FoodSecurity, AgroEconomy, Biodiversity y MarketAccess para Perú; las cuatro fallaron en este entorno por DNS EAI_AGAIN, no por un rechazo de credenciales demostrado. No se recuperaron datos reales ni se verificó CORS.

## Criterio de cierre

Por proyecto: comprobar requisitos aprobados, pruebas de regresión, fuentes y datos reales cuando correspondan, interfaz y flujo operativo, exportación y trazabilidad. Registrar referencias y resultados. Distinguir bloqueos externos de tareas propias. No afirmar 100% por número de commits o porcentaje de repositorios intervenidos. En esta revisión no se certifica ningún cierre integral.
