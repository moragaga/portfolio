# AGENTS.md

## 1. Contexto del proyecto

Portfolio profesional de Gerardo Moraga Gajardo, orientado a presentar su trayectoria, experiencia, conocimientos, capacidades técnicas y proyectos.

El proyecto centraliza la información profesional para permitir su reutilización en distintas representaciones:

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
- JSON como fuente inicial de información profesional.
- Lucide mediante `@lucide/astro` para iconografía.
- GitHub Actions para automatización de la compilación, validación y despliegue.
- GitHub Pages para publicación del portfolio estático.

Tecnologías previstas, pendientes de incorporación:

- Vitest para pruebas automatizadas.
- Playwright para validación de navegador y generación de documentos PDF.

La incorporación de tecnologías previstas requiere aprobación dentro del incremento correspondiente.

### 2.2. Modelo arquitectónico

El proyecto utiliza generación estática mediante Astro.

La información profesional deberá consumirse mediante contratos y servicios definidos, evitando que las páginas y componentes dependan directamente de su representación física.

La arquitectura deberá permitir sustituir la fuente JSON por otra fuente de información cuando exista una necesidad concreta.

No se incorporarán servidores, bases de datos, APIs, sistemas de autenticación ni infraestructura adicional sin una justificación técnica y aprobación previa.

### 2.3. Organización del código

La estructura contempla las siguientes responsabilidades:

| Directorio | Responsabilidad |
|---|---|
| `src/pages/` | Rutas y páginas Astro. |
| `src/contracts/` | Esquemas de validación y tipos derivados. |
| `src/data/` | Fuente local de información profesional. |
| `src/services/` | Acceso y preparación de información. |
| `src/domain/` | Consultas, cálculos y operaciones del dominio profesional. |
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

El debate y diseño podrán realizarse fuera del repositorio y de la sesión del agente encargado de implementar.

Cuando se proporcione una especificación previamente aprobada, no será necesario repetir el debate ni solicitar una nueva aprobación de las decisiones establecidas.

Si durante la implementación se detecta una contradicción, un riesgo relevante o una limitación técnica no contemplada, deberá comunicarse antes de modificar la solución aprobada.

### 4.2. Implementación incremental

Una vez aprobada la solución:

1. Implementar cambios pequeños, aislados y verificables.
2. Definir los contratos antes de implementar sus consumidores.
3. Implementar primero la lógica de información y servicios, y posteriormente su presentación, cuando corresponda.
4. Revisar los cambios y comunicar sus resultados conforme a las reglas de colaboración.
5. Obtener validación humana antes de cerrar el incremento.

Una especificación podrá contener varios cambios relacionados. Su ejecución deberá preservar la separación de responsabilidades y el orden establecido, sin introducir funcionalidades ajenas al alcance aprobado.

### 4.3. Validación

Cada incremento deberá identificar:

- Archivos nuevos, modificados o eliminados.
- Decisiones técnicas relevantes.
- Comprobaciones realizadas y sus resultados.
- Riesgos y limitaciones.
- Elementos pendientes o no verificados.

No se declarará una implementación validada cuando las comprobaciones correspondientes no hayan sido ejecutadas.

La validación técnica y la aceptación visual o funcional son actividades diferentes. Una compilación exitosa no implica por sí misma la aprobación del resultado.

La ejecución de comprobaciones por agentes estará sujeta a las autorizaciones establecidas en las secciones 9 y 13.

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

La documentación de los comandos de gestión de dependencias no constituye autorización para ejecutarlos.

## 9. Pruebas y calidad

Las pruebas deberán verificar comportamientos relevantes, no únicamente aumentar la cantidad de casos o la cobertura.

La creación, modificación, eliminación y ejecución de pruebas por agentes requerirá autorización explícita en la solicitud de trabajo.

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

La documentación de estos comandos tiene carácter informativo y no constituye autorización para ejecutarlos.

Los agentes ejecutarán exclusivamente las pruebas, validaciones y comandos indicados explícitamente en la solicitud de trabajo.

La autorización para implementar una funcionalidad no implica autorización para crear pruebas, ejecutarlas, realizar compilaciones, iniciar servidores ni utilizar navegadores.

Las comprobaciones deberán ser proporcionales a la naturaleza y alcance del cambio.

No será necesario repetir comprobaciones productivas previamente satisfactorias cuando los cambios posteriores sean exclusivamente documentales y no afecten su resultado.

Cuando una comprobación relevante no haya sido autorizada, el agente podrá recomendarla e informar que permanece pendiente, pero no ejecutarla por iniciativa propia.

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

El proyecto utiliza una estrategia de ramas simple, separando el desarrollo de la publicación.

- Utilizar `main` como rama principal, estable y destinada a publicación.
- Utilizar `develop` como rama habitual de desarrollo, integración de incrementos y consolidación de checkpoints.
- Mantener `main` como rama predeterminada del repositorio.
- Realizar los cambios productivos y documentales en `develop`, salvo excepción expresamente autorizada.
- Promover a `main` únicamente conjuntos de cambios previamente validados y aprobados para publicación.
- Priorizar la integración mediante fast-forward, conservando un historial lineal.
- Informar cualquier divergencia entre ramas antes de realizar operaciones de integración.
- Crear ramas adicionales únicamente cuando exista una necesidad concreta de aislamiento.
- No introducir estrategias complejas de ramificación sin justificación.

El workflow de publicación automática se ejecutará exclusivamente desde `main`.

La integración en `develop` no constituye autorización para promover los cambios a `main` ni para publicar el producto.

Las operaciones sobre ramas estarán sujetas a las autorizaciones establecidas en la sección 11.4.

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

Los mensajes de commit deberán describir el propósito técnico o funcional del cambio, sin incorporar identificadores internos de planificación, prototipado o seguimiento del trabajo.

### 11.3. Versionado

- Utilizar versionado semántico.
- Mantener la versión `0.0.0` durante la construcción inicial.
- Establecer `1.0.0` cuando se apruebe la primera versión estable.
- No incrementar la versión por cada commit.
- Crear etiquetas Git para publicaciones identificables.

### 11.4. Autorización de operaciones Git

La gestión del control de versiones corresponde al responsable del proyecto.

Los agentes podrán realizar consultas no modificadoras del estado, historial y diferencias del repositorio local cuando sean necesarias para el alcance solicitado.

Los agentes podrán proponer mensajes de commit, estrategias de integración y operaciones Git, sin ejecutarlas.

Queda prohibido realizar operaciones que modifiquen el índice, el historial, las referencias, las ramas, el árbol de trabajo mediante Git o el estado del repositorio remoto, salvo autorización explícita en la solicitud de trabajo.

Esta restricción incluye, entre otras operaciones:

- Preparar o retirar cambios del índice mediante `git add`, `git rm`, `git restore --staged` o mecanismos equivalentes.
- Crear, modificar o eliminar commits.
- Crear, cambiar, renombrar o eliminar ramas.
- Ejecutar operaciones de merge, rebase, cherry-pick o revert.
- Ejecutar operaciones de reset, restore, clean o stash.
- Crear, modificar o eliminar etiquetas.
- Ejecutar `git fetch`, `git pull`, `git push` o mecanismos equivalentes de sincronización.
- Modificar remotos, referencias o configuraciones de Git.

La autorización deberá identificar la operación y proporcionar toda la información necesaria para ejecutarla, incluidos los archivos, ramas, referencias, destinos y mensajes cuando corresponda.

La autorización de una operación no implica autorización para ejecutar operaciones adicionales o posteriores.

Ante información insuficiente, conflictos o divergencias, el agente deberá detenerse e informar al responsable del proyecto.

La implementación de cambios productivos no constituye autorización para preparar commits ni sincronizar el repositorio.

Las convenciones de ramas, commits y versionado tienen carácter informativo y no sustituyen estas autorizaciones.

## 12. Documentación

La documentación deberá escribirse en español, manteniendo los términos técnicos en su idioma original cuando resulte apropiado.

Cada documento tendrá una responsabilidad específica:

| Documento | Responsabilidad |
|---|---|
| `AGENTS.md` | Convenciones de ingeniería y colaboración. |
| `CHANGELOG.md` | Registro de cambios relevantes del producto. |
| `README.md` | Presentación, instalación, arquitectura y utilización. |
| `docs/` | Documentación técnica especializada cuando sea necesaria. |

Evitar duplicar información entre documentos.

Actualizar la documentación cuando cambien decisiones, contratos o comportamientos relevantes, conforme a las autorizaciones establecidas en esta sección.

El README se incorporará cuando la fundación del proyecto esté suficientemente estable y validada.

### 12.1. CHANGELOG

El CHANGELOG deberá seguir el formato Keep a Changelog y registrar la evolución técnica y funcional del producto.

- Registrar los cambios relevantes y aprobados.
- Mantener los cambios pendientes de publicación en `Unreleased`.
- Clasificar las entradas según la naturaleza del cambio.
- Describir qué cambió en el producto, no el proceso utilizado para realizarlo.
- Evitar entradas redundantes correspondientes a iteraciones de una misma solución.
- Conservar las observaciones históricas de seguridad y problemas conocidos hasta que exista una resolución verificada.
- No modificar entradas históricas ajenas al alcance solicitado.

No incorporar identificadores de planificación, investigación, prototipado o seguimiento interno, incluidos identificadores CV-XXX, checkpoints de trabajo y códigos de implementación.

Las referencias metodológicas pertenecen a los instrumentos externos de planificación y seguimiento, no al historial funcional del producto.

El CHANGELOG se actualizará durante la consolidación de los incrementos aprobados, cuando sea solicitado por el responsable del proyecto.

### 12.2. Autorización de cambios documentales

Los agentes no crearán, modificarán, renombrarán ni eliminarán archivos de documentación sin autorización explícita en la solicitud de trabajo.

Esta restricción incluye:

- `CHANGELOG.md`.
- `README.md`.
- Documentación contenida en `docs/`.
- Otros documentos técnicos, funcionales o de mantenimiento.

La autorización para implementar cambios productivos no implica autorización para actualizar su documentación.

Cuando un cambio requiera actualizar documentación, el agente deberá informar esta necesidad o proponer el contenido correspondiente, sin modificar los archivos hasta recibir autorización.

La autorización de cambios documentales no se extiende a `AGENTS.md`, cuya protección se establece en la sección siguiente.

### 12.3. Protección de AGENTS.md

`AGENTS.md` constituye el documento normativo de ingeniería y colaboración del proyecto.

Su modificación está reservada exclusivamente al responsable del proyecto.

Los agentes tienen prohibido crear, modificar, sustituir, renombrar o eliminar este documento, así como introducir instrucciones alternativas destinadas a reemplazar, modificar o eludir sus políticas.

Cuando un agente detecte instrucciones ambiguas, contradictorias, desactualizadas o insuficientes, deberá informar el problema y podrá proponer una modificación para revisión humana.

La propuesta de modificación no autoriza su aplicación.

Las modificaciones de `AGENTS.md` serán evaluadas, aprobadas e integradas directamente por el responsable del proyecto.

## 13. Colaboración con agentes de IA

### 13.1. Responsabilidades y contexto

El responsable del proyecto establece el alcance, aprueba las decisiones y valida los resultados.

Los agentes podrán participar en actividades de análisis, diseño, prototipado, implementación o revisión según la responsabilidad asignada en cada solicitud.

No se asumirá que un agente dispone del contexto de conversaciones, investigaciones o decisiones realizadas fuera de su sesión.

Las especificaciones de implementación deberán proporcionar las referencias, restricciones y criterios de aceptación necesarios para ejecutar el trabajo.

Cuando un agente reciba una solución previamente aprobada, deberá implementarla respetando sus decisiones, sin iniciar un nuevo proceso de diseño ni proponer alternativas innecesarias.

### 13.2. Ejecución de tareas

Los agentes deberán:

- Leer estas instrucciones antes de realizar modificaciones.
- Comprobar la rama activa antes de realizar modificaciones. Si no corresponde a `develop` o a la rama expresamente autorizada, detenerse e informar al responsable del proyecto sin cambiar de rama por iniciativa propia.
- Leer únicamente los archivos necesarios para el alcance solicitado y evitar exploraciones repetidas o análisis generales del repositorio cuando el contexto sea suficiente.
- Respetar las decisiones arquitectónicas vigentes.
- Identificar supuestos y solicitar aclaraciones cuando sean necesarias.
- Exponer desacuerdos técnicos fundamentados.
- Implementar exclusivamente los cambios acordados e informar cualquier bloqueo o contradicción relevante sin ampliar unilateralmente el alcance.
- Preservar los cambios locales existentes que no pertenezcan a la tarea.
- Ejecutar únicamente las operaciones y comprobaciones autorizadas.
- Entregar únicamente los archivos nuevos o modificados cuando se utilicen entregas externas, preferentemente mediante ZIP.
- Entregar un resumen final de máximo cinco líneas con los cambios realizados, los archivos eliminados si los hubiera, las comprobaciones ejecutadas y sus resultados, las limitaciones y las verificaciones pendientes.
- Omitir archivos completos, diffs y registros de ejecución en la respuesta salvo solicitud explícita.
- Proponer mensajes de commit cuando corresponda.

### 13.3. Prototipos y referencias temporales

Los prototipos podrán utilizar HTML, CSS, JavaScript u otros recursos adecuados para validar una solución antes de integrarla en la arquitectura productiva.

Los recursos temporales deberán mantenerse separados del código productivo, preferentemente dentro de `temp/`, y excluidos del control de versiones.

Su organización deberá ser proporcional a su complejidad y propósito. No se crearán estructuras, dependencias o documentación innecesarias para reproducir artificialmente la arquitectura productiva.

Cuando se proporcione un prototipo aprobado:

- Utilizarlo como referencia visual o funcional.
- Adaptar su solución a los componentes, contratos y convenciones existentes.
- Conservar los datos y comportamientos productivos que no formen parte del cambio.
- No trasladar controles de experimentación, datos de muestra ni mecanismos temporales a producción.
- No establecer dependencias productivas respecto de los archivos temporales.
- No modificar ni eliminar el prototipo sin autorización.

### 13.4. Validación y autorizaciones

La autorización de una tarea se limita a las operaciones expresamente indicadas en la solicitud de trabajo.

Los agentes no deberán interpretar los objetivos generales, las convenciones documentadas o las prácticas habituales del proyecto como autorización implícita para ejecutar operaciones adicionales.

Sin autorización explícita, los agentes no deberán:

- Ampliar el alcance de una implementación.
- Modificar contratos existentes.
- Incorporar, eliminar o actualizar dependencias.
- Alterar configuraciones de infraestructura.
- Desactivar validaciones o comprobaciones.
- Ejecutar operaciones destructivas.
- Crear, modificar o eliminar pruebas automatizadas.
- Ejecutar pruebas, validaciones, comandos npm, builds o servidores.
- Utilizar navegadores, automatizaciones visuales o capturas de pantalla.
- Crear, modificar, renombrar o eliminar documentación, conforme a la sección 12.
- Ejecutar operaciones Git restringidas, conforme a la sección 11.4.
- Publicar información profesional o corporativa.
- Publicar o desplegar el producto.

La validación visual y funcional corresponde al responsable del proyecto, salvo delegación explícita.

La modificación de `AGENTS.md` está reservada al responsable del proyecto y se encuentra prohibida para los agentes conforme a la sección 12.3.

Cuando una operación necesaria no esté autorizada, el agente deberá informar su necesidad y esperar instrucciones.

Las decisiones finales, la aceptación de riesgos, la aprobación de cambios y el cierre de los incrementos corresponden al responsable del proyecto.

## 14. Evolución de estas instrucciones

Este documento deberá evolucionar cuando cambien las necesidades reales del proyecto.

Las modificaciones de las convenciones deberán ser explícitas, justificadas, aprobadas e integradas directamente por el responsable del proyecto.

Los agentes podrán identificar oportunidades de mejora y proponer modificaciones, pero no podrán aplicarlas.

Las instrucciones no deberán crecer mediante acumulación indiscriminada de reglas. Cuando una política sea reemplazada, deberá actualizarse o eliminarse su definición anterior.
