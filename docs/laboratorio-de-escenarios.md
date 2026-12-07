# Laboratorio de escenarios y señales tempranas

## Propósito

Este módulo convierte observaciones, documentos y cambios verificables en una agenda estructurada de seguimiento. No es un modelo predictivo estadístico ni calcula probabilidades a partir de series históricas. Es una herramienta de pensamiento anticipatorio y preparación de decisiones.

## Flujo de trabajo

1. **Detectar:** registrar una señal, cambio, anuncio, necesidad o dato nuevo.
2. **Describir:** explicar qué cambió, dónde, a quién podría afectar y por qué importa.
3. **Trazar:** indicar fuente, fecha, alcance y estado de evidencia.
4. **Priorizar:** estimar probabilidad e impacto en escalas ordinales de 1 a 5.
5. **Construir escenarios:** examinar continuidad, aceleración y ruptura.
6. **Definir activadores:** precisar qué evidencia justificaría revisar el escenario.
7. **Preparar respuesta:** identificar acciones reversibles, umbrales, responsables y fecha de revisión.
8. **Actualizar:** contrastar el resultado observado con lo que se esperaba y documentar el aprendizaje.

## Puntaje de prioridad

`prioridad = probabilidad estimada × impacto potencial`

El rango es 1–25. Se usa para ordenar la atención analítica, no para expresar una probabilidad estadística ni para afirmar que algo ocurrirá. Los rangos visuales son:

- 1–8: observación.
- 9–15: seguimiento activo.
- 16–25: atención prioritaria.

La confianza de la evidencia se registra por separado. Una señal de alto impacto basada sólo en una observación inicial puede requerir verificación urgente, pero no debe presentarse como un hecho confirmado.

## Estados de evidencia

- **Observación inicial:** indicio que todavía no tiene respaldo documental suficiente.
- **Fuente documental:** existe un documento identificable, con fecha y alcance.
- **Fuente oficial:** publicación de un organismo competente; no implica que la afirmación esté corroborada independientemente.
- **Contraste independiente:** más de una fuente o evidencia autónoma converge sobre el mismo hecho.
- **Verificación de campo:** observación directa documentada, con fecha, método y alcance.

Estos estados no reemplazan el análisis de calidad, metodología, actualidad, independencia ni posibles sesgos de cada fuente.

## Tres trayectorias para cada escenario

- **Continuidad:** qué ocurre si las condiciones actuales persisten.
- **Aceleración:** qué cambia si el proceso se intensifica o sucede antes.
- **Ruptura:** qué sucede si aparece una condición disruptiva, un freno o una dirección distinta.

No asignar porcentajes de probabilidad a estas trayectorias sin un método estadístico defendible y datos suficientes. Identificar señales de activación y condiciones que refutarían cada hipótesis.

## Preparación de decisiones

Cada análisis debería terminar con:

- señal observable que activa una revisión;
- umbral que justifica actuar;
- acción temprana, proporcional y reversible;
- recursos, costos, dependencias y riesgos;
- responsable de seguimiento;
- fecha de próxima revisión;
- evidencia que confirmaría o refutaría la hipótesis.

## Persistencia y privacidad

La versión estática guarda las señales y las notas de escenarios en `localStorage` del navegador que se está usando. Los registros no se envían a un servidor ni se sincronizan entre dispositivos. Exportar CSV permite archivar y analizar los registros. Borrar los datos del navegador o cambiar de dispositivo puede hacer que los registros locales dejen de estar disponibles.

No ingresar datos personales, sensibles, credenciales, información reservada ni documentación interna. El repositorio se mantiene público durante el desarrollo y la interfaz no incorpora autenticación.

## Limitaciones conocidas

- El puntaje es una escala de priorización subjetiva, no una predicción.
- El sistema no recolecta señales automáticamente ni monitorea fuentes en segundo plano.
- No existe sincronización multiusuario ni historial remoto de cambios.
- Los registros locales requieren respaldo manual mediante CSV.
- La calidad final depende de fuentes, fechas, revisión humana y verificación territorial.
