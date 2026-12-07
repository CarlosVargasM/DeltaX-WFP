# DeltaX-WFP
Plataforma de inteligencia territorial orientada a los objetivos de WFP. Integra agricultura, clima, economía, población, seguridad alimentaria, riesgos y acción anticipatoria. Evalúa el impacto sobre productores, familias y comunidades, con cobertura multinacional.

## Aplicación

Ejecuta `python3 -m http.server 8150` en el repositorio y abre `http://localhost:8150`. Selecciona el país e importa un CSV UTF-8 con encabezados `territorio,periodo,indicador,unidad,linea_base,actual,meta,fuente`. Registra indicadores con una fuente verificable. Mantén la misma unidad para línea base, medición actual y meta. El procesamiento y la exportación son locales al navegador.

Para consolidar varios países en una sola carga, añade la columna opcional `pais` con los nombres El Salvador, República Dominicana o Perú. Sin esa columna se aplica el selector de país a todo el archivo. La exportación conserva país, territorio, período, avance calculado y referencia de origen por fila.

La sección de trazabilidad compara en el navegador la huella SHA-256 de un CSV con la ficha descargada de los siete proyectos prioritarios. La coincidencia confirma qué archivo corresponde a la ficha. La autorización de la fuente y la validez de los datos se revisan con el responsable de la evidencia.

## Consolidación territorial

La interfaz admite exportaciones existentes de Water, Forecast (bandas), FoodSecurity, Climate, AgroEconomy, Risk y Satellite. Conserva país, territorio, período, dimensión, unidad, naturaleza y fuente. Omite duplicados exactos y rechaza conflictos. No agrega superficies o personas potencialmente superpuestas, ni convierte estimaciones en observaciones. Para Satellite requiere asociación territorial explícita. El almacenamiento es temporal en el navegador y permite exportar el consolidado. Pendientes: ejecutar pruebas (`node --test tests/consolidation.test.mjs`), conectar servicios compartidos sin importación manual y validar con datos reales. No se han acreditado indicadores de impacto AFCIA por esta incorporación.
