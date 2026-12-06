# Hoja de ruta de implementación

## Fase 0 — Fundaciones (actual)

- [x] Identidad y propósito del sistema.
- [x] Repositorio y rama principal.
- [x] Arquitectura documental inicial.
- [x] Diccionario y plantillas de datos.
- [ ] Revisión del modelo con necesidades reales del territorio.
- [x] Incorporar Centro de anticipación con señales, agenda de verificación e hipótesis filtrables.
- [x] Incorporar Laboratorio económico-productivo con gráficos, lecturas y exportación.
- [x] Incorporar validación automática de estructura, referencias y consistencia de datos.
- [ ] Corregir y auditar cifras visibles entre portada, base JSON e informes.
- [ ] Definir acceso privado antes de incorporar documentación interna.
- [ ] Validar visualización móvil y navegación completa.

## Fase 1 — Primer inventario verificable

- Definir unidades territoriales con cartografía de referencia.
- Construir catálogo de fuentes.
- Seleccionar un piloto acotado y manejable.
- Relevar instituciones, servicios e infraestructura con fichas normalizadas.
- Verificar cada registro antes de publicarlo.

Meta de trabajo sugerida: un primer lote de 30 a 50 fichas bien documentadas. Es una meta operativa, no una cifra existente sobre la localidad.

## Fase 2 — Mapa territorial

- Incorporar capas oficiales y autorizadas.
- Normalizar geometrías.
- Construir mapa por capas y filtros.
- Mostrar fuente, fecha y escala de cada capa.

## Fase 3 — Indicadores

- Definir preguntas prioritarias.
- Seleccionar indicadores con metodología disponible.
- Crear series comparables y documentar faltantes.
- Evitar inferencias a escalas geográficas no soportadas por los datos.

## Fase 4 — Motor de oportunidades

- Conectar cada señal con fuentes, proyectos e indicadores relacionados.
- Incorporar agenda de verificación con fecha, responsable y resultado del contraste.
- Definir umbrales sólo cuando existan series suficientes y comparables.
- Mantener separados alerta documental, cambio estadístico, hipótesis y pronóstico.

- Diseñar reglas explícitas de cruce.
- Formular hipótesis con evidencia enlazada.
- Evaluar viabilidad económica, social, ambiental e institucional.
- Someter hallazgos a validación humana y territorial.

## Fase 5 — Base de datos y colaboración

Migrar a PostgreSQL/PostGIS cuando existan necesidades reales de edición concurrente, permisos, auditoría y análisis espacial. Definir responsables, respaldos, mantenimiento y acuerdos de acceso.

## Criterio de avance

No se avanza por cantidad de pantallas o de registros, sino por calidad de evidencia, utilidad de los análisis y capacidad de sostener actualizaciones.
