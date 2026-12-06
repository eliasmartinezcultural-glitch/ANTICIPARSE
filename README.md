# SITCHA

**Sistema de Inteligencia Territorial del Chañar**

SITCHA es una plataforma de conocimiento territorial para reunir, ordenar, verificar y analizar información sobre San Patricio del Chañar y su área de influencia. Su propósito es transformar datos trazables en diagnósticos, preguntas de investigación y oportunidades de desarrollo.

El repositorio de desarrollo se denomina **ANTICIPARSE**.

> Principio rector: ningún dato local se presenta como verdadero sin fuente, fecha, alcance y estado de verificación.

## Estado del proyecto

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
- Validación automatizada de integridad y referencias de datos mediante GitHub Actions.
- Informe ejecutivo inicial y documentación de arquitectura analítica.
- Catálogo de 22 indicadores y variables territoriales.
- Base inicial con 28 fuentes, 12 proyectos y 13 hipótesis de oportunidad, sujetas a revisión.
- Análisis fiscal municipal 2025–2026 con advertencias de comparabilidad.
- Inventario inicial de actores vitivinícolas, capacidades digitales, chacra municipal y patrimonio.
- Diccionario de datos y reglas de calidad.
- Plantillas CSV vacías para relevamiento.
- Catálogo de módulos territoriales.
- Prototipo web estático, sin backend ni recolección de datos personales.

## Principios

1. Trazabilidad de fuentes y fechas.
2. Separación entre dato observado, estimación, hipótesis y opinión.
3. Protección de datos personales y sensibles.
4. Historial de cambios y verificación de campo.
5. Diseño modular, interoperable y de bajo costo.
6. La inteligencia artificial asiste; no sustituye evidencia ni decisión humana.

## Validación automática

Cada cambio en datos, el validador o su workflow ejecuta comprobaciones de sintaxis JavaScript, estructura de series, IDs únicos, referencias a fuentes y consistencia de totales presupuestarios. La validación no reemplaza la revisión de vigencia ni la lectura crítica de las fuentes.

## Uso y seguridad

La interfaz actual es un prototipo estático y no incorpora autenticación ni control de acceso. GitHub Pages y un repositorio público no constituyen un entorno privado. No incorporar documentos internos, datos personales, credenciales ni información reservada hasta migrar a un repositorio privado y definir el mecanismo de acceso. Los datos estadísticos del JSON sí incluyen referencias públicas, observaciones, cálculos y advertencias; no todos los archivos son plantillas vacías.

## Créditos

Un desarrollo tecnológico de **Universo Ocarina — Elías Martínez**.
