# AGENTS.md

## 1. Contexto del proyecto

Portfolio profesional de Gerardo Moraga Gajardo, orientado a presentar su trayectoria, experiencia, conocimientos, capacidades técnicas y proyectos.

El proyecto centralizará la información profesional para permitir su reutilización en distintas representaciones:

- Portfolio web.
- Currículum profesional.
- Currículum técnico.

La información deberá mantenerse consistente entre las representaciones, evitando duplicaciones y divergencias.

## 2. Arquitectura

### 2.1. Stack tecnológico

Tecnologías establecidas:

- Node.js como entorno de desarrollo.
- npm como gestor de dependencias.
- Astro como framework web.
- TypeScript como lenguaje principal.
- HTML semántico y CSS nativo.
- Git y GitHub para control de versiones.
- Zod para definición y validación de contratos.

Tecnologías previstas, pendientes de incorporación:

- JSON como fuente inicial de información profesional.
- Vitest para pruebas automatizadas.
- Playwright para validación de navegador y generación de documentos PDF.
- GitHub Actions para automatización.
- GitHub Pages para publicación.

La incorporación de tecnologías previstas requiere aprobación dentro del incremento correspondiente.

### 2.2. Modelo arquitectónico

El proyecto utiliza generación estática mediante Astro.

La información profesional deberá consumirse mediante contratos y servicios definidos, evitando que las páginas y componentes dependan directamente de su representación física.

La arquitectura deberá permitir sustituir la fuente JSON por otra fuente de información cuando exista una necesidad concreta.

No se incorporarán servidores, bases de datos, APIs, sistemas de autenticación ni infraestructura adicional sin una justificación técnica y aprobación previa.

### 2.3. Organización del código

La estructura objetivo contempla las siguientes responsabilidades:

| Directorio | Responsabilidad |
|---|---|
| `src/pages/` | Rutas y páginas Astro. |
| `src/contracts/` | Esquemas de validación y tipos derivados. |
| `src/data/` | Fuente local de información profesional. |
| `src/services/` | Acceso y preparación de información. |
| `src/components/` | Componentes visuales reutilizables. |
| `src/layouts/` | Estructuras compartidas de páginas. |
| `src/styles/` | Estilos compartidos. |
| `public/` | Recursos públicos estáticos. |
| `tests/` | Pruebas automatizadas. |

Esta estructura es orientativa. Los directorios se crearán cuando exista código o contenido que justifique su existencia.

## 3. Principios de ingeniería

- Priorizar soluciones simples, legibles, mantenibles y eficientes.
- Aplicar separación de responsabilidades y cohesión funcional.
- Modularizar cuando exista reutilización, variación, responsabilidad independiente o una frontera técnica clara.
- Favorecer la composición frente a la herencia cuando resulte apropiado.
- Utilizar funciones para operaciones simples y sin estado.
- Utilizar clases cuando exista estado, configuración, ciclo de vida, estrategias intercambiables o reutilización justificada.
- Evitar abstracciones prematuras y patrones de diseño sin beneficio demostrado.
- Evitar duplicaciones de lógica, contratos e información.
- No generalizar soluciones basándose exclusivamente en necesidades hipotéticas.
- Eliminar implementaciones obsoletas cuando sean reemplazadas, salvo que exista un requisito explícito de compatibilidad.
- Evaluar el impacto de las decisiones sobre los consumidores existentes.

Los principios y patrones de diseño son herramientas para resolver problemas, no requisitos que deban aplicarse indiscriminadamente.

## 4. Flujo de desarrollo

### 4.1. Debate y diseño

Antes de implementar un cambio:

1. Comprender el requerimiento y su contexto.
2. Identificar responsabilidades, límites y dependencias.
3. Analizar alternativas, riesgos y consecuencias.
4. Revisar los contratos y comportamientos afectados.
5. Recomendar una solución concreta.
6. Obtener aprobación antes de implementar.

Los desacuerdos técnicos deberán exponerse con fundamentos. No se asumirá que una propuesta es correcta únicamente porque provenga del usuario o de un agente.

### 4.2. Implementación incremental

Una vez aprobada la solución:

1. Implementar cambios pequeños, aislados y verificables.
2. Definir los contratos antes de implementar sus consumidores.
3. Implementar primero la lógica de información y servicios, y posteriormente su presentación.
4. Revisar los cambios y comunicar sus resultados conforme a las reglas de colaboración.
5. Obtener validación humana antes de cerrar el incremento.

### 4.3. Validación

Cada incremento deberá identificar:

- Archivos nuevos, modificados o eliminados.
- Decisiones técnicas relevantes.
- Comprobaciones realizadas y sus resultados.
- Riesgos y limitaciones.
- Elementos pendientes o no verificados.

No se declarará una implementación validada cuando las comprobaciones no hayan sido ejecutadas.

## 5. Convenciones de código

### 5.1. Convenciones generales

- Utilizar nombres descriptivos y consistentes.
- Escribir identificadores de código en inglés.
- Respetar las convenciones establecidas en `.editorconfig` y `.gitattributes`.
- Mantener las funciones y componentes enfocados en responsabilidades concretas.
- Evitar código muerto, importaciones innecesarias y configuraciones redundantes.
- No modificar nombres, contratos o comportamientos fuera del alcance aprobado.
- Utilizar extensiones explícitas en las importaciones relativas de archivos locales (`.ts`, `.astro`, `.json`, `.css`, según corresponda).
- Mantener los especificadores de paquete en las importaciones de dependencias externas.

### 5.2. Comentarios y explicaciones

El código productivo deberá mantenerse limpio y sin comentarios explicativos.

Las explicaciones pedagógicas, decisiones arquitectónicas y guías de mantenimiento deberán mantenerse fuera del código productivo.

No se crearán copias comentadas de las implementaciones.

Los archivos de configuración y documentación podrán contener comentarios cuando ayuden a comprender políticas, restricciones o decisiones técnicas.

### 5.3. TypeScript

- Mantener activa la configuración estricta.
- Evitar `any` salvo excepción justificada y aprobada.
- Evitar conversiones de tipo que oculten incompatibilidades.
- Contemplar valores opcionales, ausentes e índices inexistentes.
- Utilizar `unknown` cuando el tipo de una entrada no esté determinado.
- Validar información externa antes de tratarla como información confiable.
- Utilizar inferencia de tipos cuando resulte clara.
- Definir tipos explícitos cuando formen parte de un contrato público o aporten claridad.
- No desactivar comprobaciones del compilador para ocultar errores.

### 5.4. Astro y presentación

- Priorizar la generación estática mediante Astro y mantener la presentación separada de los datos, los contratos y la lógica de dominio.
- Utilizar componentes Astro, HTML semántico y CSS nativo. Usar TypeScript para la interacción en el navegador cuando exista una necesidad real que HTML y CSS no puedan resolver correctamente.
- Mantener los estilos específicos en sus componentes y reservar los estilos globales para fundamentos visuales y reglas transversales.
- Utilizar tokens semánticos para los valores visuales compartidos.
- Mantener Catppuccin Macchiato como referencia de identidad visual, con variantes clara y oscura, y utilizar la tipografía nativa del sistema.
- Importar directamente los iconos necesarios desde `@lucide/astro`, evitando componentes intermediarios innecesarios.
- Adaptar una única estructura semántica al espacio disponible y a las necesidades del contenido, evitando reglas específicas para dispositivos, marcas o sistemas operativos.
- Priorizar Grid, Flexbox y dimensiones fluidas antes de introducir nuevos breakpoints.
- Compartir la alineación mediante el contenedor global y limitar la longitud de lectura de los textos extensos a 65ch.
- Considerar la accesibilidad, incluida la navegación por teclado, el foco visible, el contraste, los controles táctiles y las preferencias de movimiento reducido.
- Crear componentes reutilizables cuando exista una responsabilidad visual independiente.
- No incorporar frameworks adicionales de interfaz sin aprobación.

## 6. Contratos e información

Los esquemas de validación constituirán la fuente principal de los contratos de información profesional.

Los contratos definidos mediante Zod deberán respetar las siguientes reglas:

- Los tipos TypeScript se derivarán de los esquemas correspondientes.
- No se mantendrán definiciones manuales duplicadas.
- La información se validará en sus fronteras de entrada.
- Se evitarán validaciones repetitivas cuando la información ya haya sido validada y conserve sus garantías.
- La integridad referencial entre entidades deberá comprobarse explícitamente.
- Los consumidores utilizarán contratos definidos y no detalles internos de almacenamiento.

La información profesional deberá distinguir entre experiencia real, formación, experimentación, conocimientos y proyectos previstos.

No se inventarán experiencias, métricas, fechas, responsabilidades ni resultados.

## 7. Manejo de errores

- Los mensajes de error deberán escribirse en inglés.
- Los errores deberán proporcionar contexto suficiente para identificar su causa.
- No se capturarán excepciones únicamente para ocultarlas.
- Se distinguirán errores de validación, configuración, integridad y ejecución cuando resulte necesario.
- No se utilizarán valores predeterminados para ocultar información inválida.
- No se expondrán secretos ni información sensible en mensajes de error.
- No se incorporarán mecanismos de recuperación sin una necesidad demostrada.

Los errores deberán gestionarse en el nivel que disponga del contexto necesario para resolverlos o comunicarlos.

## 8. Gestión de dependencias

- Utilizar npm como único gestor de dependencias del proyecto.
- Declarar versiones exactas para las dependencias directas.
- Mantener `package-lock.json` bajo control de versiones.
- Utilizar `npm install` para incorporar, eliminar o actualizar dependencias.
- Utilizar `npm ci` para reproducir instalaciones existentes.
- No modificar manualmente el lockfile.
- Respetar las versiones de Node.js y npm declaradas en `package.json`.
- Evaluar compatibilidad, mantenimiento, seguridad y necesidad antes de incorporar dependencias.
- Evitar dependencias que puedan sustituirse razonablemente mediante capacidades nativas.

No utilizar `--force`, `--legacy-peer-deps`, overrides ni mecanismos equivalentes para eludir incompatibilidades sin análisis y aprobación previa.

Las vulnerabilidades deberán evaluarse según su alcance, exposición, gravedad y alternativas de corrección.

La aceptación temporal de un riesgo deberá quedar documentada y revisarse antes de una publicación.

## 9. Pruebas y calidad

Las pruebas deberán verificar comportamientos relevantes, no únicamente aumentar la cantidad de casos o la cobertura.

### 9.1. Pruebas unitarias

Deberán contemplar, cuando corresponda:

- Comportamientos esperados.
- Casos límite.
- Entradas inválidas.
- Excepciones.
- Reglas de negocio.
- Transformaciones de información.

### 9.2. Pruebas de integración

Deberán comprobar la interacción entre responsabilidades, incluyendo:

- Carga y validación de información.
- Integridad referencial.
- Servicios y sus consumidores.
- Generación de resultados.

Las pruebas deberán ser deterministas y evitar dependencias externas innecesarias.

### 9.3. Comprobaciones del proyecto

Los comandos establecidos son:

| Comando | Propósito |
|---|---|
| `npm run dev` | Desarrollo local. |
| `npm run check` | Comprobación de tipos y diagnósticos. |
| `npm run build` | Compilación estática. |
| `npm run preview` | Comprobación local del resultado compilado. |

Los comandos de pruebas se incorporarán cuando exista la infraestructura correspondiente.

La ejecución de estos comandos por agentes se rige por la sección 13.

## 10. Seguridad y privacidad

- No versionar secretos, credenciales ni configuraciones sensibles.
- No publicar información profesional o corporativa sin autorización.
- Considerar que los recursos incluidos en la compilación estática pueden quedar expuestos públicamente.
- No asumir que ocultar información en la interfaz impide su acceso.
- No incorporar información personal que no haya sido aprobada para la representación correspondiente.
- No procesar contenido no confiable sin las validaciones necesarias.
- Revisar dependencias y vulnerabilidades antes de publicar.
- Mantener separados los antecedentes privados y la información destinada a publicación.

La exclusión mediante `.gitignore` no sustituye una revisión de seguridad.

## 11. Control de versiones

### 11.1. Ramas

- Utilizar `main` como rama principal.
- Mantener una estrategia de ramas simple durante la etapa inicial.
- Crear ramas adicionales cuando exista una necesidad concreta de aislamiento.
- No introducir estrategias complejas de ramificación sin justificación.

### 11.2. Commits

Utilizar Conventional Commits con mensajes en inglés.

Formato:

`type(scope): description`

Tipos habituales:

| Tipo | Propósito |
|---|---|
| `feat` | Nueva funcionalidad. |
| `fix` | Corrección de un comportamiento. |
| `refactor` | Cambio estructural sin modificar el comportamiento esperado. |
| `test` | Incorporación o modificación de pruebas. |
| `docs` | Cambios de documentación. |
| `chore` | Mantenimiento y configuración del proyecto. |
| `build` | Cambios del sistema de compilación o dependencias. |
| `ci` | Cambios de automatización. |
| `perf` | Mejoras de rendimiento. |
| `style` | Cambios de formato sin modificación funcional. |

Cada commit deberá representar un cambio coherente y revisable.

Los cambios de diseño visual no deberán clasificarse automáticamente como `style`; su clasificación dependerá del propósito funcional del cambio.

### 11.3. Versionado

- Utilizar versionado semántico.
- Mantener la versión `0.0.0` durante la construcción inicial.
- Establecer `1.0.0` cuando se apruebe la primera versión estable.
- No incrementar la versión por cada commit.
- Crear etiquetas Git para publicaciones identificables.

## 12. Documentación

La documentación deberá escribirse en español, manteniendo los términos técnicos en su idioma original cuando resulte apropiado.

Cada documento tendrá una responsabilidad específica:

| Documento | Responsabilidad |
|---|---|
| `AGENTS.md` | Convenciones de ingeniería y colaboración. |
| `CHANGELOG.md` | Registro de cambios relevantes. |
| `README.md` | Presentación, instalación, arquitectura y utilización. |
| `docs/` | Documentación técnica especializada cuando sea necesaria. |

Evitar duplicar información entre documentos.

Actualizar la documentación cuando cambien decisiones, contratos o comportamientos relevantes.

El README se incorporará cuando la fundación del proyecto esté suficientemente estable y validada.

## 13. Colaboración con agentes de IA

Los agentes deberán:

- Leer estas instrucciones antes de realizar modificaciones.
- Leer únicamente los archivos necesarios para el alcance solicitado y evitar exploraciones repetidas o análisis generales del repositorio cuando el contexto sea suficiente.
- Respetar las decisiones arquitectónicas vigentes.
- Identificar supuestos y solicitar aclaraciones cuando sean necesarias.
- Exponer desacuerdos técnicos fundamentados.
- Implementar exclusivamente los cambios acordados e informar cualquier bloqueo o contradicción relevante sin ampliar unilateralmente el alcance.
- Entregar únicamente los archivos nuevos o modificados cuando se utilicen entregas externas, preferentemente mediante ZIP.
- Entregar un resumen final de máximo cinco líneas con los cambios realizados, los archivos eliminados si los hubiera, las limitaciones y las verificaciones pendientes.
- Omitir archivos completos, diffs y registros de ejecución en la respuesta salvo solicitud explícita.
- Proponer mensajes de commit cuando corresponda.

Los agentes no deberán, sin autorización explícita:

- Ampliar el alcance de una implementación.
- Modificar contratos existentes.
- Incorporar o actualizar dependencias.
- Alterar configuraciones de infraestructura.
- Desactivar validaciones o comprobaciones.
- Ejecutar operaciones destructivas.
- Ejecutar comandos npm, validaciones, builds o navegadores.
- Crear commits, hacer push, publicar cambios o modificar ramas remotas.
- Publicar información profesional o corporativa.

Las decisiones finales, la aceptación de riesgos y la aprobación de cambios corresponden al responsable del proyecto.

## 14. Evolución de estas instrucciones

Este documento deberá evolucionar cuando cambien las necesidades reales del proyecto.

Las modificaciones de las convenciones deberán ser explícitas, justificadas y aprobadas.

Las instrucciones no deberán crecer mediante acumulación indiscriminada de reglas. Cuando una política sea reemplazada, deberá actualizarse o eliminarse su definición anterior.
