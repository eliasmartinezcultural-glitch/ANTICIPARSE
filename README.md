# SITCHA

**Sistema de Inteligencia Territorial del Chañar**

SITCHA es una plataforma de conocimiento territorial para reunir, ordenar, verificar y analizar información sobre San Patricio del Chañar y su área de influencia. Su propósito es transformar datos trazables en diagnósticos, preguntas de investigación y oportunidades de desarrollo.

El repositorio de desarrollo se denomina **ANTICIPARSE**.

> Principio rector: ningún dato local se presenta como verdadero sin fuente, fecha, alcance y estado de verificación.

## Estado del proyecto

**Versión de interfaz:** 0.4 · observatorio integral, diagnóstico de cobertura, filtros por estado de evidencia, cartografía y motor de decisiones anticipadas.  
**Fase:** prototipo analítico inicial con datos públicos estructurados, series históricas, gráficos e hipótesis de oportunidades.  
**Cobertura prevista:** urbana, rural, productiva, industrial y parajes vinculados.  
**Modelo funcional previsto:** uso privado de investigación y análisis; no es un portal ciudadano ni recibe aportes públicos. El repositorio continúa visible públicamente durante esta etapa de desarrollo, por lo que sólo debe contener información pública, autorizada y no sensible. La configuración de privacidad del repositorio deberá cambiarse antes de incorporar material interno.  
**Rama de trabajo:** `main`.

## Qué contiene esta primera etapa

- Diseño funcional y arquitectura técnica.
- Base territorial estructurada en JSON con fuentes, indicadores, series, proyectos y oportunidades.
- Panel de análisis con gráficos históricos, comparaciones territoriales y lectura fiscal/empleo municipal.
- Centro de anticipación con radar documental, agenda de verificación y filtros de hipótesis.
- Laboratorio económico-productivo con series, empleo municipal, finanzas, presupuesto y cartera de obras previstas.
- Laboratorio de escenarios: registro local de señales tempranas, priorización por probabilidad e impacto, tres trayectorias de escenario, preparación de decisiones y exportación CSV.
- Motor de decisiones v0.2: fichas operativas por señal, disparadores, umbrales, acciones reversibles, recursos/dependencias, responsables, fechas de revisión, detección de revisiones vencidas y exportación CSV.
- Persistencia local de señales y escenarios en el navegador; no hay sincronización ni envío a servidor.
- Metodología documentada para separar prioridad analítica, confianza de evidencia y pronóstico estadístico.
- Validación automatizada de integridad y referencias de datos mediante GitHub Actions.
- Informe ejecutivo inicial y documentación de arquitectura analítica.
- Catálogo de 22 indicadores y variables territoriales.
- Base inicial con 28 fuentes, 12 proyectos y 13 hipótesis de oportunidad, sujetas a revisión.
- Análisis fiscal municipal 2025–2026 con advertencias de comparabilidad.
- Inventario inicial de actores vitivinícolas, capacidades digitales, chacra municipal y patrimonio.
- Diccionario de datos y reglas de calidad.
- Plantillas CSV vacías para relevamiento.
- Catálogo de módulos territoriales.
- Observatorio integral con 21 dimensiones en cinco familias: personas, seguridad, economía, territorio y oportunidades.\n- Diagnóstico ejecutivo de cobertura documental: conteo por estado de evidencia, agenda explícita de dimensiones sin medición local verificada y acceso directo a variables, mejoras y fuentes.\n- Filtros combinados por familia y estado de evidencia para explorar las 21 dimensiones sin confundir evidencia inicial con cobertura completa.
- Catálogo de variables, señales documentadas, oportunidades de mejora y fuentes iniciales por dimensión.
- Estado de evidencia visible: evidencia inicial, datos parciales y relevamiento pendiente.
- Prototipo web estático, sin backend ni recolección de datos personales.

## Nuevo módulo: Laboratorio de escenarios\n\nEl módulo permite registrar señales, asignar una prioridad analítica ordinal (probabilidad estimada × impacto potencial, escala 1–25), distinguir el estado de evidencia y redactar escenarios de continuidad, aceleración y ruptura. El puntaje no es una predicción ni una probabilidad estadística. Los registros se guardan sólo en el navegador local y pueden exportarse a CSV. Ver [metodología del laboratorio](docs/laboratorio-de-escenarios.md).\n\n## Principios

1. Trazabilidad de fuentes y fechas.
2. Separación entre dato observado, estimación, hipótesis y opinión.
3. Protección de datos personales y sensibles.
4. Historial de cambios y verificación de campo.
5. Diseño modular, interoperable y de bajo costo.
6. La inteligencia artificial asiste; no sustituye evidencia ni decisión humana.

## Validación automática

Cada cambio en datos, archivos JavaScript, el validador o su workflow ejecuta comprobaciones de sintaxis JavaScript, estructura de series, IDs únicos, referencias a fuentes y consistencia de totales presupuestarios. La validación no reemplaza la revisión de vigencia ni la lectura crítica de las fuentes.

## Uso y seguridad

La interfaz actual es un prototipo estático y no incorpora autenticación ni control de acceso. GitHub Pages y un repositorio público no constituyen un entorno privado. No incorporar documentos internos, datos personales, credenciales ni información reservada hasta migrar a un repositorio privado y definir el mecanismo de acceso. Los datos estadísticos del JSON sí incluyen referencias públicas, observaciones, cálculos y advertencias; no todos los archivos son plantillas vacías.

## Créditos

Un desarrollo tecnológico de **Universo Ocarina — Elías Martínez**.
