# Diccionario de datos — versión inicial

## Convenciones

- Identificadores: texto estable, único y no significativo (por ejemplo, `REC-000001`).
- Fechas: ISO 8601 (`YYYY-MM-DD` o fecha-hora con zona horaria).
- Coordenadas: grados decimales WGS84 (EPSG:4326).
- Valores faltantes: campo vacío / NULL; nunca completar con una suposición.
- Confianza: escala cualitativa documentada, no una probabilidad estadística inventada.

## Entidades

### records — inventario general

| Campo | Tipo lógico | Descripción |
|---|---|---|
| record_id | string | Identificador único |
| module_id | enum | Dimensión de análisis |
| category | string | Categoría controlada |
| name | string | Nombre del elemento |
| description | text | Descripción verificable |
| geometry_type | enum | Tipo de geometría |
| latitude / longitude | decimal | Coordenadas, si están justificadas |
| territorial_unit_id | string | Unidad territorial relacionada |
| source_id | string | Fuente de respaldo |
| data_type | enum | Observado, oficial, estimación, hipótesis |
| observed_at | date | Fecha del dato o período |
| loaded_at | datetime | Fecha de incorporación |
| verified_at | date | Última verificación |
| validation_status | enum | Estado de revisión |
| confidence_level | enum | Alto, medio, bajo, no evaluado; con fundamento |
| access_level | enum | Público, institucional, restringido, confidencial |
| record_status | enum | Activo, inactivo, archivado, pendiente |
| methodology | text | Cómo se obtuvo |
| limitations | text | Límites y advertencias |
| responsible | string | Responsable del registro |
| notes | text | Observaciones no sensibles |

### sources — fuentes

Identifica la publicación, organismo, conjunto de datos, entrevista autorizada o documento que respalda uno o más registros. Registrar URL, licencia, fecha de consulta, cobertura y restricciones.

### indicators — indicadores

Cada indicador requiere definición, fórmula, unidad, escala, período, fuente y limitaciones. No comparar series con metodologías o coberturas incompatibles.

### territorial_units — unidades espaciales

Las geometrías requieren fuente cartográfica, escala, fecha y validación. No equiparar sectores de uso cotidiano con límites administrativos oficiales.

### projects — proyectos

Distinguir anuncio, formulación, licitación, adjudicación, ejecución, finalización y evaluación. No presentar anuncios como obras ejecutadas.

## Relaciones recomendadas

- Una fuente puede respaldar muchos registros.
- Un registro puede vincularse con varias unidades territoriales.
- Un indicador puede derivarse de varios registros, fuentes y períodos.
- Una oportunidad debe relacionar evidencia de al menos dos dimensiones cuando su hipótesis así lo requiera.
- Una observación documenta cambios sin borrar el estado anterior.
