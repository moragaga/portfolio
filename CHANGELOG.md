# Changelog

Todos los cambios relevantes del proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto adopta [Semantic Versioning](https://semver.org/lang/es/).

## [Unreleased]

### Added

- Fundación del proyecto mediante Astro y TypeScript.
- Configuración de generación estática.
- Configuración estricta de TypeScript.
- Gestión reproducible de dependencias mediante npm y su lockfile.
- Convenciones de edición, normalización y exclusión de archivos.
- Página inicial para validación del entorno de desarrollo.
- Comandos de desarrollo, comprobación de tipos, compilación y previsualización.
- Repositorio Git sincronizado con GitHub.
- Convenciones de ingeniería y colaboración con agentes de IA mediante `AGENTS.md`.
- Registro de evolución del proyecto mediante `CHANGELOG.md`.
- Incorporación de Zod 4.6.7 como dependencia directa para la definición y validación de contratos de información.
- Incorporación de contratos primitivos compartidos y fechas parciales del calendario gregoriano mediante Zod.
- Incorporación de contratos auxiliares para enlaces externos, información de contacto, contribuciones y resultados de proyectos.
- Incorporación del contrato de aplicación de capacidades técnicas, con validación condicional del contexto profesional.
- Incorporación de los contratos de información para el perfil profesional, el catálogo de tecnologías y las capacidades técnicas, mediante composición de esquemas Zod.
- Incorporación de los contratos de experiencia profesional y formación, con validación de estados y coherencia cronológica.
- Incorporación del contrato de proyectos, con validación de contribuciones profesionales, estados independientes de desarrollo y operación, y relaciones entre proyectos.
- Incorporación del contrato de selección editorial para definir el contenido y orden de los productos profesionales.
- Incorporación del contrato raíz ProfessionalData mediante composición de los siete contratos principales.
- Incorporación de la validación de integridad de la información profesional, incluyendo unicidad de identificadores, referencias entre entidades, coherencia de aplicaciones de capacidades y contenido editorial requerido.
- Incorporación de las fuentes JSON independientes para las siete entidades del modelo de información profesional.
- Incorporación del servicio de información profesional con inicialización única por instancia del módulo, validación estructural y referencial, y recuperación mediante copias independientes.
- Materialización del inventario profesional mediante archivos JSON, incluyendo perfil, experiencias, proyectos, tecnologías, formación y capacidades técnicas.
- Incorporación de aplicaciones de capacidades vinculadas a contextos profesionales, académicos y experimentales.
- Incorporación de selecciones editoriales declarativas para el CV profesional, el CV técnico y el portfolio.
- Incorporación de consultas de relaciones profesionales entre experiencias, proyectos, capacidades y tecnologías mediante funciones puras e independientes del origen de los datos.
- Incorporación del cálculo de duración individual de experiencias y experiencia profesional acumulada con precisión mensual, considerando periodos superpuestos, fechas de referencia y exclusión de prácticas profesionales del acumulado.
- Incorporación de la resolución de selecciones editoriales para los distintos productos profesionales, preservando el orden de las secciones y entidades seleccionadas a partir de una fuente de información compartida.
- Incorporación de la integración del núcleo de información profesional con Astro, mediante la resolución editorial, el cálculo de experiencia acumulada y las consultas de relaciones profesionales durante la generación estática.
- Incorporación de la fundación visual del portfolio mediante tokens semánticos, estilos globales y un layout base, con una identidad inspirada en Catppuccin Macchiato y temas claro y oscuro. Incluye un encabezado adaptable que permanece visible durante el desplazamiento, navegación por anclas y persistencia de la preferencia de tema. Incorpora un Hero profesional, un diagrama interactivo, indicadores basados en la información profesional e iconografía Lucide. La composición se adapta a móviles, tablets y escritorios, incluidos los viewports horizontales de poca altura.
- Incorporación de la trayectoria profesional mediante una línea temporal interactiva, con períodos y duraciones calculados, identificación de experiencias vigentes, contribuciones profesionales y proyectos relacionados obtenidos de la información profesional.
- Incorporación de la categoría de mensajería e integración al contrato de tecnologías.
- Incorporación de un buscador de Conocimiento profesional basado en nombres, palabras clave editoriales y relaciones explícitas entre capacidades y tecnologías.
- Incorporación de filtros combinados de búsqueda y contexto de aplicación, con actualización dinámica de resultados y contadores.
- Filtrado contextual de aplicaciones, tecnologías y relaciones profesionales y académicas, conservando la navegación y el acceso a la información sin JavaScript.
- Incorporación de estados sin resultados y acciones para limpiar búsquedas y restablecer filtros.
- Navegación bidireccional entre capacidades y tecnologías mediante sus relaciones profesionales.
- Retorno al origen de la navegación cruzada con recuperación de filtros, entidad activa y foco.
- Catálogo de presentación e iconografía semántica para los dominios de capacidades y las categorías tecnológicas.
- Apertura del explorador mediante enlaces directos a vistas, dominios, categorías, capacidades y detalles tecnológicos.
- Controles adaptables para copiar enlaces directos a capacidades y tecnologías individuales, con confirmación temporal y accesible.

### Changed

- Simplificación del modelo temporal a precisión anual y mensual, eliminando la precisión diaria y sus validaciones asociadas.
- Simplificación de las relaciones entre capacidades, experiencias y proyectos, utilizando las aplicaciones de capacidades como fuente única de dichas asociaciones.
- Refinamiento del diagrama profesional mediante una retícula de puntos difuminada en ambos ejes, eliminación de los halos y ajuste del nodo Ingeniería.
- Compactación del interlineado de los valores de los indicadores profesionales y alineación de sus descripciones al pie de cada fila.
- Separación del resumen profesional en un bloque propio y distribución de las contribuciones en una o dos columnas según el espacio disponible.
- Presentación de los proyectos relacionados mediante etiquetas compactas que se ajustan al ancho disponible.
- Consolidación del inventario profesional y académico, incluyendo herramientas de desarrollo, aplicaciones de capacidades y depuración editorial de conocimientos de incidencia limitada. El inventario reúne 110 tecnologías, 75 capacidades y 267 aplicaciones.
- Reclasificación de Azure Service Bus como mensajería e integración, reservando Cloud para proveedores de plataformas.
- Refinamiento de la presentación responsive del explorador de Conocimiento profesional, con selectores nativos uniformes y estados interactivos para etiquetas, enlaces y controles de retorno.
- Mejora de la jerarquía visual del detalle tecnológico mediante divisores entre secciones visibles y una cuadrícula compacta de capacidades relacionadas.
- Normalización al inglés de los identificadores técnicos y fragmentos URL del portfolio, conservando la interfaz en español.

### Fixed

- Corrección del fondo al pasar el cursor sobre los encabezados de experiencias para respetar las esquinas y mantener visible el borde en los estados abierto y cerrado.
- Corrección del desplazamiento al seleccionar dominios y categorías cuyo encabezado queda fuera del área visible.
- Corrección de la alineación y adaptación responsive de los controles de retorno de la navegación cruzada.
- Localización del indicador de foco de los destinos documentales del explorador en sus encabezados representativos.

### Security

- Identificadas vulnerabilidades transitivas de severidad moderada relacionadas con `css-what`, `css-select` y `svgo`.
- Aceptado temporalmente el riesgo asociado, considerando la arquitectura estática y el procesamiento exclusivo de contenido confiable.
- Pendiente revisar las actualizaciones compatibles antes de la primera publicación.

### Known Issues

- npm identifica `@img/sharp-wasm32@0.35.6` como dependencia `extraneous`.
- La anomalía persiste después de una reinstalación mediante `npm ci`.
- La carga de Sharp ha sido validada correctamente en macOS ARM64.
- Pendiente determinar el origen de la anomalía y validar el procesamiento efectivo de imágenes.
- La resolución y el posicionamiento al cambiar el fragmento de la URL dentro de un documento ya cargado aún presentan inconsistencias.
- Los controles de copia están disponibles en capacidades y tecnologías individuales. La copia de enlaces de dominios y categorías está pendiente.
