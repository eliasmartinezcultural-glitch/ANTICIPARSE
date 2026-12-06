# Catálogo de variables e indicadores — SITCHA

**Versión:** 0.3.0  
**Corte de datos:** 05/12/2026  
**Base:** data/inteligencia-territorial.json

## Propósito

Este documento define qué mide cada variable, cómo se calcula, qué escala utiliza y qué no permite concluir. La regla principal es no convertir una cifra disponible en una afirmación más amplia que la evidencia.

## Estado actual de la base

- 28 fuentes registradas.
- 22 indicadores publicados o derivados.
- 5 series históricas de superficie frutícola por localidad y provincia.
- 1 serie mensual de personal municipal (enero 2025–marzo 2026).
- 1 serie mensual de transferencias y recaudación (enero–abril 2026).
- 12 proyectos con seguimiento.
- 11 renglones de obras provinciales previstas en 2026.
- 13 oportunidades clasificadas como hipótesis.
- 5 actores vitivinícolas identificados en fuentes públicas, pendientes de verificación operativa.
- 1 capacidad digital municipal identificada: SANPI.

## 1. Variables territoriales

| Variable | Definición | Unidad | Estado |
|---|---|---|---|
| Unidad territorial | Barrio, sector, paraje, chacra, área industrial o radio censal con límites documentados | identificador/geometría | Pendiente de nomenclador |
| Superficie | Área de la unidad territorial o parcela, con sistema de referencia | ha / km² | Pendiente de cartografía |
| Uso del suelo | Uso dominante y usos secundarios documentados | categoría / ha | Pendiente de clasificación |
| Huella urbana | Superficie construida/urbanizada por fecha | ha | Pendiente de serie geoespacial |
| Accesibilidad | Tiempo/distancia a servicios, centralidades y rutas | minutos / km | Pendiente de red validada |
| Riesgo territorial | Amenaza, exposición y vulnerabilidad por unidad | categoría/índice | Pendiente de capas oficiales |

## 2. Variables demográficas

| Variable | Definición | Unidad | Fuente esperada |
|---|---|---|---|
| Población total | Personas según gobierno local y versión censal | personas | Censo 2022 actualizado |
| Población por sexo y edad | Distribución por grupos de edad y sexo | personas / % | Censo 2022 |
| Hogares | Unidades domésticas según definición censal | hogares | Censo 2022 |
| Viviendas | Viviendas particulares/colectivas y condición de ocupación | viviendas | Censo 2022 |
| Densidad | Población / superficie geográfica compatible | hab/km² | Censo + cartografía |
| Índice de envejecimiento | Personas mayores por cada 100 menores de 15 años | índice | Censo 2022 |
| Dependencia potencial | Población de edades potencialmente inactivas respecto de edades activas | índice | Censo 2022 |
| Crecimiento | Diferencia de población entre dos fechas comparables | personas / % | Censos y proyecciones |

**Cautela demográfica:** la ficha provincial de mayo de 2026 consigna 10.888 habitantes para el gobierno local según Censo 2022. La Dirección Provincial de Estadística actualizó el 18/11/2026 los cuadros del Censo 2022 por gobierno local, incorporando modificaciones de las bases definitivas del INDEC. Antes de fijar una serie, descargar y reconciliar la versión actualizada.

## 3. Variables productivas

| Variable | Definición | Unidad | Estado |
|---|---|---|---|
| Superficie de pepita | Manzana + pera registradas | ha | Serie SENASA 2016–2025 |
| Superficie por especie | Manzana, pera y otras especies | ha | Parcial |
| Rendimiento | Producción / superficie productiva | t/ha | Pendiente |
| Establecimientos | Empaques, frigoríficos, bodegas y plantas habilitadas | unidades | Parcial |
| Empleo sectorial | Personas ocupadas por rama y período | personas | Pendiente |
| Superficie vitícola | Vides para vino, con escala y definición explícitas | ha | Datos provinciales/departamentales no comparables aún |
| Horticultura | Superficie, cultivos, estacionalidad y unidades productivas | ha / cultivo | Dato regional agregado disponible |
| Asistencia productiva | Beneficiarios, monto, sector y alcance geográfico | personas / ARS | Dato regional agregado disponible |

## 4. Variables de infraestructura y servicios

- Redes: agua, cloacas, gas, electricidad, alumbrado, conectividad y drenaje.
- Capacidad: caudal, potencia, cobertura, conexiones y capacidad de tratamiento.
- Estado: proyectado, financiado, licitado, adjudicado, iniciado, avanzado, recibido, habilitado y operativo.
- Cobertura: lotes, hogares, establecimientos o población efectivamente servida.
- Accesibilidad: distancia y tiempo hasta escuelas, centros de salud, espacios públicos y servicios.
- Equipamiento: capacidad instalada, estado, horario, personal y población objetivo.

No usar “lotes con obra prevista” como sinónimo de “hogares conectados”.

## 5. Variables de gestión y finanzas

| Variable | Definición | Unidad |
|---|---|---|
| Presupuesto programado | Crédito inicial | ARS nominales |
| Modificado | Cambios al crédito original | ARS nominales |
| Vigente | Crédito actualizado | ARS nominales |
| Preventivo | Reserva preventiva registrada | ARS nominales |
| Compromiso | Obligación comprometida según reporte | ARS nominales |
| Devengado | Gasto devengado según criterio contable | ARS nominales |
| Pagado | Importe pagado | ARS nominales |
| Adeudado | Saldo adeudado reportado | ARS nominales |
| Percibido | Recursos efectivamente percibidos según reporte | ARS nominales |
| Origen del recurso | Nacional, provincial o municipal | ARS / % |
| Personal municipal | Recuento de empleados municipales | personas |
| Activos municipales | Vehículos, maquinaria, equipos y herramientas | unidades |
| Disponibilidad de activos | Operativo, fuera de servicio, irreparable | estado |

**Regla:** no comparar pesos nominales de distintos años sin deflactar. Los reportes de recursos y gastos pueden tener perímetros contables distintos.

## 6. Los 22 indicadores incorporados

| Indicador | Valor inicial | Período | Fórmula / procedencia |
|---|---:|---|---|
| Población del gobierno local | 10.888 personas | Censo 2022 | Ficha provincial municipal; reconciliar con cuadros actualizados |
| Superficie de frutas de pepita | 2.141 ha | 2025 | SENASA |
| Cambio de superficie de pepita | -18,3% | 2016–2025 | (2.141 / 2.620 - 1) × 100 |
| Cambio anual de superficie de pepita | -3,1% | 2024–2025 | (2.141 / 2.209 - 1) × 100 |
| Participación en superficie provincial de pepita | 46,7% | 2025 | 2.141 / 4.583 × 100 |
| Manzana dentro de pepita local | 63,1% | 2025 | 1.351 / 2.141 × 100 |
| Empleados municipales | 312 personas | marzo 2026 | Ficha provincial municipal |
| Transferencias provinciales acumuladas | $3.027,0 millones | ene–abr 2026 | Ficha provincial municipal |
| Recaudación municipal acumulada | $1.600,8 millones | ene–abr 2026 | Ficha provincial municipal |
| Transferencias provinciales | $9.567,6 millones | 2025 | Suma de cuatro componentes publicados |
| Recaudación propia del gráfico municipal | $2.734,4 millones | 2025 | Suma de nueve conceptos publicados |
| Relación aritmética transferencias/recaudación propia | 3,5 veces | 2025 | **Provisional; no usar como índice fiscal consolidado** |
| Activos municipales en funcionamiento | 45 unidades | Inventario 2025 relevado 2026 | Perfil municipal |
| Activos municipales irreparables | 9 unidades | Inventario 2025 relevado 2026 | Perfil municipal |
| Obras provinciales previstas | $11.291,5 millones | Presupuesto 2026 | Suma de 11 renglones |
| Recursos percibidos / presupuesto vigente | 77,7% | 2025 | 17.522.187.173,74 / 22.551.306.432,47 |
| Gastos devengados / presupuesto vigente | 96,1% | 2025 | 21.663.982.788,86 / 22.551.306.432,47 |
| Gasto pagado / gasto devengado | 86,4% | 2025 | 18.714.740.312,91 / 21.663.982.788,86 |
| Gastos adeudados reportados | $2.949,2 millones | cierre 2025 | Reporte de gastos |
| Origen provincial de tributos percibidos | 48,5% | 2025 | 4.225.639.113,55 / 8.714.527.560,63 |
| Origen municipal de tributos percibidos | 34,9% | 2025 | 3.039.253.245,54 / 8.714.527.560,63 |
| Origen nacional de tributos percibidos | 16,6% | 2025 | 1.449.635.201,54 / 8.714.527.560,63 |

### Advertencia sobre la relación fiscal de 3,5 veces

El perfil municipal de mayo de 2026 presenta una suma de recaudación propia de aproximadamente $2.734,4 millones y transferencias provinciales por $9.567,6 millones. El reporte de ejecución de recursos 2025 informa $3.039,3 millones de ingresos tributarios de origen municipal. Los universos no coinciden. La relación de 3,5 veces se conserva como cálculo exploratorio, pero no debe usarse para concluir dependencia o autonomía fiscal hasta reconciliar conceptos y criterios.

## 7. Indicadores de calidad de la propia base

- Cobertura de fuente = registros con fuente / total de registros.
- Completitud temporal = registros con período / total de registros.
- Trazabilidad = indicadores con fórmula, fuente y advertencia / total de indicadores.
- Cobertura territorial = unidades con datos / unidades delimitadas.
- Triangulación = hallazgos críticos con dos fuentes independientes / hallazgos críticos.
- Actualidad = registros revisados dentro del plazo de su categoría / registros que requieren actualización.
- Brecha de conocimiento = preguntas prioritarias sin evidencia suficiente / preguntas prioritarias totales.

Estas métricas miden la calidad de SITCHA, no el desempeño de la localidad.

## 8. Datos que faltan para una planificación más precisa

1. Población y hogares actualizados por gobierno local, radios y fracciones.
2. Cartografía oficial de barrios, sectores, chacras, lotes y redes.
3. Cobertura real de agua, cloacas, gas, electricidad y conectividad por sector.
4. Productividad por hectárea, edad de montes, costos y uso del agua.
5. Superficie vitícola por localidad y definición homogénea.
6. Inventario de comercios, productores, prestadores y empleo local.
7. Presupuesto y ejecución por programa, fuente, objeto y mes.
8. Contratos, certificados y actas de recepción de obras.
9. Métricas agregadas y autorizadas de SANPI; no conversaciones personales.
10. Indicadores ambientales de agua, suelo, residuos, riesgo hídrico y biodiversidad.

## 9. Reglas de interpretación

- Cero no significa dato ausente; usar null cuando no existe medición.
- Una noticia no equivale a un expediente.
- Una licitación no equivale a una obra iniciada.
- Una obra terminada no equivale a un servicio operativo.
- Una cifra regional no se atribuye a una localidad.
- Una correlación no demuestra causalidad.
- Una diferencia entre dos fuentes se registra; no se oculta ni se promedia.
- Toda oportunidad se etiqueta como hipótesis hasta validar necesidad, demanda, capacidad, costos y continuidad.
