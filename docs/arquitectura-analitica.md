# Arquitectura analítica de SITCHA

## Objetivo
Convertir fuentes heterogéneas en un sistema de análisis territorial reproducible. La interfaz debe explicar; la capa analítica debe conservar fórmulas, procedencia, cobertura, período y limitaciones.

## Modelo lógico
- **sources:** fuente, institución, URL, fecha, tipo, escala, licencia y limitaciones.
- **observations:** valor observado, unidad, período, geografía, método y source_id.
- **territorial_units:** identificador estable, tipo, geometría, vigencia y fuente de límite.
- **entities:** instituciones, equipamientos, servicios, proyectos y unidades económicas; sin datos personales innecesarios.
- **projects:** estado, hitos, presupuesto nominal, plazos, ubicación, fuente y última verificación.
- **indicators:** definición, fórmula, unidad, universo, escala, frecuencia, sentido y advertencias.
- **opportunities:** señal, necesidad, recurso, hipótesis de solución, viabilidad, riesgos, evidencia faltante y estado.
- **analysis_runs:** fecha, versión de reglas, entradas, resultados y responsable de revisión.
- **actors:** actores económicos, culturales e institucionales identificados en fuentes públicas, con estado de verificación.
- **digital_capabilities:** sistemas municipales existentes, funciones conocidas, métricas faltantes y reglas de acceso.
- **local_context:** referencias territoriales, patrimoniales y productivas declaradas por fuentes locales, con fecha y brechas pendientes.

## Tipos de evidencia
dato_publicado, dato_observado, calculo_derivado, estimacion, testimonio, senal_publica e hipotesis. No mezclar categorías en un mismo campo.

## Estados de verificación
identificado → capturado → revisado → contrastado → validado / descartado / desactualizado.

La validación no es una nota subjetiva: debe describir qué control se realizó y quién o qué fuente lo respalda.

## Reglas de calidad
1. Cada observación debe tener fuente, fecha, unidad y escala.
2. No sumar indicadores con universos distintos.
3. No comparar pesos nominales de años distintos sin ajuste de precios.
4. No inferir causalidad de una correlación.
5. No extrapolar datos departamentales a barrios o localidades.
6. No tratar anuncios, convenios, licitaciones y obras terminadas como el mismo estado.
7. Los datos ausentes se representan como null, nunca como cero.
8. Los indicadores derivados deben conservar fórmula y entradas.
9. Los mapas deben conservar sistema de referencia, fecha y procedencia.
10. Las oportunidades se etiquetan como hipótesis hasta validar demanda y viabilidad.

## Métricas de calidad del sistema
- **Cobertura de fuente:** registros con fuente identificada / total de registros.
- **Completitud temporal:** registros con período explícito / total de registros.
- **Actualidad:** registros revisados dentro del plazo definido para su categoría / total aplicable.
- **Cobertura territorial:** unidades territoriales con información / unidades delimitadas.
- **Triangulación:** hallazgos críticos con dos fuentes independientes / hallazgos críticos.
- **Trazabilidad de indicadores:** indicadores con fórmula y fuente / total de indicadores.
- **Brecha de conocimiento:** preguntas prioritarias abiertas / preguntas prioritarias totales.

Estas métricas miden la calidad de la base, no el desempeño de la localidad.

## Motor de análisis
1. Ingesta y validación de esquema.
2. Normalización de nombres, fechas, unidades y geografía.
3. Control de duplicados y valores fuera de rango.
4. Cálculo de indicadores reproducibles.
5. Comparación temporal y territorial con universos compatibles.
6. Detección de cambios y anomalías como señales, no como causas.
7. Generación de fichas de hallazgo y oportunidades hipotéticas.
8. Revisión humana y redacción de conclusiones en lenguaje claro.

## Presentación de resultados
Cada pantalla debe responder: qué se observa, cuánto cambió, contra qué se compara, por qué importa, qué no se puede concluir y cuál es la siguiente verificación.

## Arquitectura técnica progresiva
**Etapa actual:** sitio estático HTML/CSS/JavaScript, JSON versionado y gráficos SVG generados en el navegador. No requiere servidor ni dependencias pagas.

**Etapa siguiente:** scripts Python locales para importar CSV/Excel, validar datos y producir JSON; almacenamiento geoespacial GeoJSON/GeoPackage; exportación CSV y PDF.

**Etapa posterior:** base SQLite o DuckDB local, consultas analíticas, mapas con capas y generación automatizada de informes. Mantener portabilidad y copias de seguridad.

No se incorporará un backend o servicio externo hasta justificarlo por necesidad real y seguridad.
