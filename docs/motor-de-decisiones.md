# Motor de decisiones anticipadas · SITCHA 0.2

## Propósito
Convertir señales registradas en fichas operativas que permitan preparar una respuesta antes de que una situación obligue a improvisar.

## Flujo
1. Registrar una señal y su dimensión, horizonte, fuente, evidencia y prioridad analítica.
2. Definir qué cambio observable activaría una revisión.
3. Especificar el umbral que justificaría actuar.
4. Preparar una acción temprana, reversible y proporcional.
5. Identificar recursos, costos y dependencias.
6. Asignar un responsable o rol de seguimiento.
7. Establecer una fecha de revisión y actualizar el estado.

## Métricas separadas
- **Prioridad analítica:** probabilidad estimada ordinal (1–5) × impacto potencial (1–5), rango 1–25. No es una probabilidad estadística.
- **Madurez de evidencia:** escala ordinal de cinco estados, desde observación inicial hasta verificación de campo. No se multiplica por la prioridad.
- **Revisión vencida:** fecha objetivo anterior al día actual y ficha que no está cerrada. Es un recordatorio operativo, no una alerta externa.

## Convergencia temática
El gráfico cuenta registros por dimensión. La presencia de señales en varias dimensiones sólo indica distribución temática. No prueba correlación, causalidad ni una tendencia conjunta.

## Persistencia
Las señales se guardan en `localStorage` bajo `sitcha.anticiparse.signals.v1`; las fichas de decisión se guardan en `sitcha.anticiparse.decisions.v1`. Los datos permanecen en el navegador y no se sincronizan entre dispositivos. Exportar CSV es el mecanismo de respaldo disponible.

## Límites
- No hay vigilancia automática de fuentes ni notificaciones en segundo plano.
- No se asignan probabilidades a escenarios.
- No se ejecutan decisiones ni se reemplaza la revisión humana.
- La aplicación estática no tiene autenticación. No ingresar información reservada, personal o sensible.
