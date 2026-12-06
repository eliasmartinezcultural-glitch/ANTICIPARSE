# Arquitectura técnica de SITCHA

## 1. Objetivo

Construir un sistema de información territorial modular, trazable y de bajo costo para San Patricio del Chañar y su área de influencia. El sistema debe poder evolucionar desde inventarios controlados hacia análisis geoespacial y consultas asistidas por IA sin rehacer el modelo.

## 2. Arquitectura por capas

| Capa | Etapa inicial | Evolución prevista |
|---|---|---|
| Presentación | HTML, CSS y JavaScript estático | Aplicación web modular |
| Datos de trabajo | CSV / JSON versionados | PostgreSQL |
| Geografía | GeoJSON documentado | PostGIS + QGIS |
| Visualización | Tableros estáticos | Metabase / paneles SIG |
| Automatización | Procesos manuales documentados | n8n |
| Analítica | Reglas y consultas reproducibles | Python / SQL / IA asistiva |
| Publicación | GitHub Pages con datos públicos | Hosting y API con controles |

## 3. Principio de separación

- **Interfaz pública:** sólo información aprobada para publicación.
- **Repositorio de desarrollo:** código, documentación y plantillas no sensibles.
- **Base operativa privada:** registros restringidos, no alojados en un repositorio público.
- **Fuentes originales:** se conservan en su ubicación de origen o en almacenamiento autorizado; no se presume derecho de redistribución.

GitHub Pages es alojamiento estático, no una base de datos ni un entorno seguro para información privada.

## 4. Modelo lógico

Entidades centrales:

- `territorial_units`: barrios, sectores, parajes y unidades de análisis.
- `records`: inventario temático unificado.
- `sources`: fuentes y documentos de respaldo.
- `indicators`: indicadores con fórmula, período y escala.
- `projects`: iniciativas y obras.
- `observations`: verificaciones y cambios a lo largo del tiempo.
- `relationships`: vínculos entre registros.
- `users_roles`: responsables y permisos, sólo en backend privado futuro.

## 5. Registro trazable

Todo dato incorporado debe incluir, cuando corresponda:

1. Identificador estable.
2. Módulo y categoría.
3. Descripción inequívoca.
4. Fuente y referencia verificable.
5. Fecha del hecho o período al que refiere.
6. Fecha de carga y de última verificación.
7. Método de obtención.
8. Estado de validación.
9. Nivel de confianza y limitaciones.
10. Nivel de acceso y responsable.

No confundir fecha de publicación, fecha de observación, fecha de carga y fecha de verificación.

## 6. Geografía

Usar coordenadas en WGS84 (EPSG:4326) para intercambio inicial. GeoJSON para capas livianas; GeoPackage para trabajo SIG; PostGIS cuando la complejidad y el volumen lo justifiquen. No inventar polígonos ni límites barriales. Toda geometría debe registrar fuente, escala, fecha y precisión conocida.

## 7. Motor de análisis

Cada oportunidad debe tener: pregunta, registros relacionados, fuentes, evidencia, supuestos, método, limitaciones, nivel de confianza, fecha de análisis, validación humana y siguiente acción. Separar siempre observación, correlación, hipótesis y causalidad.

## 8. Escalabilidad

La primera fase no requiere servidores pagos ni frameworks complejos. La migración a una base PostgreSQL/PostGIS debe ocurrir cuando haya varios operadores, necesidad de edición concurrente, control de acceso o consultas geoespaciales reales.
