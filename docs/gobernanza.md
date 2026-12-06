# Gobernanza, privacidad y calidad de información

## 1. Propósito y límites

SITCHA es una herramienta de investigación y planificación territorial. No es un padrón de personas, un sistema de vigilancia ni un reemplazo de organismos públicos.

## 2. Niveles de acceso

- **Público:** información publicada legalmente, no sensible y apta para difusión.
- **Institucional:** información compartida con autorización y para una finalidad definida.
- **Restringido:** acceso limitado por acuerdo, sensibilidad operativa o riesgo de daño.
- **Confidencial:** no se publica ni se almacena en el repositorio público.

La clasificación más restrictiva prevalece cuando hay dudas.

## 3. Datos que no deben publicarse

- Domicilios particulares asociados a personas.
- Listados identificables de hogares vulnerables.
- Información médica individual o datos de salud identificables.
- Documentos personales, teléfonos privados o credenciales.
- Trayectorias individuales, rutinas o patrones de movilidad identificables.
- Datos de menores identificables.
- Información protegida por secreto, contrato o licencia incompatible.

La movilidad se estudia mediante datos agregados, anónimos y con escala suficiente para evitar reidentificación.

## 4. Marco normativo

Aplicar la Ley argentina 25.326 de Protección de Datos Personales y normas complementarias que correspondan. Antes de incorporar información personal, evaluar finalidad, base legal, proporcionalidad, consentimiento cuando corresponda, seguridad, conservación y derechos de las personas. Esta guía no sustituye asesoramiento jurídico.

## 5. Calidad y validación

Estados permitidos:

- `sin_verificar`: ingresado, sin contraste suficiente.
- `en_revision`: en proceso de comprobación.
- `verificado`: contrastado con evidencia adecuada.
- `observado`: presenta inconsistencias o requiere aclaración.
- `desactualizado`: pudo haber cambiado desde su verificación.
- `rechazado`: no debe utilizarse como dato válido.

Una fuente oficial no vuelve automáticamente vigente a un dato; registrar período, escala y metodología.

## 6. Separación de roles

La titularidad del software y la autorización para usar datos son asuntos diferentes. Universo Ocarina puede desarrollar herramientas y metodología, pero no adquiere por ello propiedad ni permiso sobre datos de terceros. Los datos institucionales deben contar con autorización y condiciones de uso claras.

## 7. Auditoría

Registrar quién incorporó o modificó un dato, cuándo, por qué y con qué respaldo. Mantener versiones históricas y no sobrescribir evidencia original sin conservar trazabilidad.
