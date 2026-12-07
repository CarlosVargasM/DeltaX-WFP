# DeltaX-WFP
Plataforma de inteligencia territorial orientada a los objetivos de WFP. Integra agricultura, clima, economía, población, seguridad alimentaria, riesgos y acción anticipatoria. Evalúa el impacto sobre productores, familias y comunidades, con cobertura multinacional.

## Aplicación

Ejecuta `python3 -m http.server 8150` en el repositorio y abre `http://localhost:8150`. Selecciona el país e importa un CSV UTF-8 con encabezados `territorio,periodo,indicador,unidad,linea_base,actual,meta,fuente`. Registra indicadores con una fuente verificable. Mantén la misma unidad para línea base, medición actual y meta. El procesamiento y la exportación son locales al navegador.
