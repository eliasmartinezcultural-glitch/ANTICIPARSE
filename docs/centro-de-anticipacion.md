# Centro de anticipación de SITCHA

## Propósito

Convertir la base documental de SITCHA en una agenda de vigilancia, verificación e investigación. El centro no predice acontecimientos por intuición ni presenta hipótesis como hechos: identifica señales documentadas, explicita vacíos y propone la siguiente comprobación útil.

## Componentes

1. **Radar territorial:** señales productivas, infraestructura, capacidades, servicios y vacíos cartográficos.
2. **Agenda de verificación:** próximos controles documentales de los proyectos registrados.
3. **Motor de hipótesis:** búsqueda y filtros sobre las oportunidades de investigación ya incorporadas.
4. **Exportación:** descarga CSV de las hipótesis para análisis complementario.
5. **Trazabilidad:** acceso a las fuentes de cada señal cuando existe una fuente identificada.

## Clases de señal

- **Cambio observado:** diferencia entre valores publicados de una serie comparable.
- **Hito de proyecto:** anuncio, licitación, adjudicación, ejecución, habilitación o recepción; cada estado debe permanecer diferenciado.
- **Brecha de información:** dato necesario que todavía no está disponible o no tiene cobertura suficiente.
- **Capacidad existente:** sistema, infraestructura o actor identificado en fuentes públicas, con vigencia por verificar.
- **Hipótesis de oportunidad:** posible respuesta a una necesidad, aún no validada con demanda, costos y viabilidad.

## Ficha mínima de señal

Cada señal que se incorpore a la base debe conservar:

- Identificador estable.
- Título y dimensión territorial.
- Tipo de evidencia.
- Descripción breve y valor observado, si corresponde.
- Fuente y URL.
- Fecha de publicación y fecha de consulta.
- Geografía y período cubiertos.
- Limitaciones y nivel de confianza.
- Qué podría significar y qué no permite concluir.
- Próxima verificación.
- Estado: identificada, revisada, contrastada, validada, descartada o desactualizada.

## Reglas de interpretación

1. Un anuncio no equivale a una ejecución.
2. Un porcentaje de avance conserva siempre su fecha de reporte.
3. Una variación estadística no demuestra su causa.
4. Un dato provincial o departamental no se atribuye a la localidad sin desagregación válida.
5. Los importes nominales de distintos períodos no se comparan sin ajuste y metodología.
6. La ausencia de datos no se representa como cero.
7. Las prioridades actuales son prioridades de investigación, no probabilidades de ocurrencia.
8. Las alertas futuras deberán tener umbral explícito, período, fuente, frecuencia y responsable de revisión.
9. Las conclusiones requieren revisión humana antes de orientar decisiones.
10. No se accede a conversaciones personales ni a datos identificables de sistemas de atención. Cualquier analítica de sistemas municipales debe ser agregada, autorizada y compatible con sus políticas de privacidad.

## Flujo operativo

**Fuente → captura → control de calidad → señal → contraste → interpretación → agenda → informe.**

Una señal puede quedar pendiente durante meses. La interfaz debe mostrar esa condición en lugar de simular actualidad.

## Límites de la primera versión

La versión inicial utiliza HTML, CSS, JavaScript y JSON estático. No tiene autenticación, backend, actualización automática de fuentes, motor probabilístico ni alertas en tiempo real. El centro organiza evidencia ya incorporada; no realiza vigilancia continua de Internet ni verifica por sí mismo el estado físico de las obras.

## Evolución técnica propuesta

- **Etapa 1:** agenda manual de verificación y filtros sobre hipótesis existentes.
- **Etapa 2:** historial de señales y registro de cambios con fecha, fuente y revisión.
- **Etapa 3:** series temporales normalizadas, umbrales explicables y detección de anomalías.
- **Etapa 4:** escenarios alternativos con supuestos, rangos y sensibilidad; nunca una cifra predictiva sin metodología.
- **Etapa 5:** informes comparativos automatizados y exportaciones reproducibles.

La prioridad es la calidad y utilidad de la evidencia, no la cantidad de alertas.
