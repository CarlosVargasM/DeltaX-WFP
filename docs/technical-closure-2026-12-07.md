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

## Revisión posterior — criterio de cierre 21/21

- MRV: 12 comprobaciones del núcleo existentes aprobadas en arnés JS adaptado; GEDI simulado. No se reejecutó la suite de paginación STAC en esta revisión ni se acreditó acceso real a datos. Motor `630ae2198f1c8f135c9f2108b2688a598ab3305d` y pruebas `f0d49d5bf2ee5996738ce47d8185cd08904f65b2`.
- Field: corregido el selector del botón de guardado y protegido contra envíos simultáneos. Commits `23ef740b777db5fd11b89e300c0111bdd564d42c` y `a7976fc766c108d1c3726c6287f062cf7b776d60`. Siete comprobaciones aprobadas sobre el script corregido `6eab69b0e6fb7ce5f10d741648b66e0bbfde04b6` mediante DOM, almacenamiento y GPS simulados: respaldo anterior, metadatos GPS, precisión inválida, identidad de evidencia, envío duplicado, persistencia de precisión, restablecimiento del botón. No es prueba en navegador físico ni de sincronización remota.
- EarthEngine: no se encontró ejecución GitHub Actions con evento push asociada a la corrección `bbb2a0b496132338fc4d55755e8720afe4886679`. Pendiente verificación remota; no se repitió el piloto.

Resultado: 20/21 proyectos con al menos alguna comprobación ejecutada en las revisiones de cierre (alcances diferentes), 0/21 con cierre integral acreditado. El objetivo permanece 21/21 terminados y operativos. No se amplió el alcance.

## Cierre del requisito de selección territorial de Satellite — implementación

Se incorporó el mapa de selección por dos esquinas, reutilizando el patrón existente de MRV. El país centra el mapa, no delimita por sí solo el territorio; al cambiar de país se borra la extensión anterior. La consulta sigue usando un rectángulo WGS84, no un deslinde catastral. No requiere archivos ni coordenadas manuales cuando el mapa está disponible. Commits Satellite `7cd612b39cfbaba603a16f0b78063cb5e9e5a8d5` y `034bb1994b589ef7e408995b0802e7f0b811c70c`. Cuatro comprobaciones aprobadas con DOM y Leaflet simulados sobre blob `8242f321ebac56333e7f54f90af3e8ff5908f3c7`. Pendiente navegador y consulta Copernicus reales; Satellite no se declara cerrado.

EarthEngine: el flujo histórico PARDIG está configurado para push en main o workflow_dispatch. La corrección existente está en la rama de trabajo, sin ejecución push asociada. El conector no ofrece despacho de flujos nuevos; reejecutar el trabajo histórico volvería a usar el commit anterior, no la corrección. No se fusionó main ni se repitió el piloto. Se requiere ejecución del flujo operativo con código actualizado y autorización existente, sin nueva solicitud de acceso. Cierre integral acreditado: 0/21.
