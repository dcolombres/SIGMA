# Diagrama de Entidad-Relación (DER) - Versión Detallada

Este documento describe la estructura completa de la base de datos del sistema de inventario de proyectos y recursos.

## 1. Tabla `proyectos`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | INT | **Clave Primaria.** Identificador único del proyecto. |
| `titulo_proyecto` | VARCHAR(255) | Nombre oficial del proyecto. |
| `proyecto_activo` | BOOLEAN | Indica si el proyecto está activo. |
| `storyline` | TEXT | Descripción o resumen del proyecto. |
| `origen_dependencia` | VARCHAR(255) | Dependencia de origen. |
| `subsecretaria_direccion`| VARCHAR(255) | Subsecretaría o Dirección a la que pertenece. |
| `categoria` | VARCHAR(255) | Categoría del proyecto. |
| `subcategoria` | VARCHAR(255) | Subcategoría del proyecto. |
| `tier` | VARCHAR(50) | Nivel o TIER del proyecto. |
| `cantidad_recursos_asignados` | INT | Número de recursos humanos asignados. |
| `recursos` | TEXT | Nombres o IDs de los recursos (campo a normalizar). |
| `urls` | TEXT | URLs relacionadas al proyecto. |
| `captura` | VARCHAR(255) | Ruta o URL a una imagen de captura. |
| `caratula` | VARCHAR(255) | Ruta o URL al documento de carátula. |
| `ticketera_interna` | VARCHAR(255) | URL al sistema de tickets interno. |
| `ticketera_externa` | VARCHAR(255) | URL al sistema de tickets externo. |

## 2. Tabla `staff`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL | **Clave Primaria.** Identificador único del miembro del staff. |
| `nombre_completo` | VARCHAR(255) | Nombre y apellido. |
| `contrato` | VARCHAR(100) | Tipo de contrato. |
| `rol` | VARCHAR(100) | Rol principal (Ej: Developer, PM, Analista). |
| `nombres` | VARCHAR(255) | Nombre/s de pila. |
| `apellidos` | VARCHAR(255) | Apellido/s. |
| `activo` | BOOLEAN | Indica si el miembro está activo. |
| `comentario` | TEXT | Notas o comentarios adicionales. |
| `modalidad` | VARCHAR(100) | Modalidad de trabajo (Ej: Remoto, Híbrido). |
| `experiencia` | VARCHAR(100) | Nivel de seniority (Ej: Jr, SSr, Sr). |
| `origen` | VARCHAR(100) | Origen del recurso. |
| `email` | VARCHAR(255) | **Único.** Correo electrónico. |
| `skills` | TEXT | Listado de habilidades o tecnologías. |
| `desempeno_ley_dto` | VARCHAR(255) | Información de desempeño. |
| `hhee` | VARCHAR(50) | Horas extras. |
| `ur` | VARCHAR(50) | Unidad Retributiva. |
| `coordinacion` | VARCHAR(255) | Coordinación a la que pertenece. |
| `presencialidad` | VARCHAR(100) | Días o modo de presencialidad. |
| `cumpleanos` | VARCHAR(50) | Fecha de cumpleaños. |
| `edad` | INT | Edad del miembro del staff. |

## 3. Tabla `staff_proyectos`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `staff_id` | INT | **Clave Foránea** que referencia a `staff(id)`. |
| `proyecto_id` | INT | **Clave Foránea** que referencia a `proyectos(id)`. |

## 4. Tabla `clientes`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL | **Clave Primaria.** |
| `proyecto_id` | INT | **Único. Clave Foránea** que referencia a `proyectos(id)`. |
| `cliente` | VARCHAR(255) | Nombre del cliente o área. |
| `mail_cliente` | VARCHAR(255) | Email de contacto del cliente. |
| `cel_cliente` | VARCHAR(50) | Celular de contacto del cliente. |
| `observacion_general` | TEXT | Notas sobre el cliente. |
| `nombre_publico` | VARCHAR(255) | Nombre público del sistema/proyecto. |
| `nombre_interno` | VARCHAR(255) | Nombre interno del sistema/proyecto. |
| `tipo` | VARCHAR(100) | Tipo de proyecto/servicio. |
| `fecha_inicio_desarrollo` | DATE | Fecha de inicio del desarrollo. |
| `estado` | VARCHAR(100) | Estado actual del proyecto. |
| `dependencia_uso` | VARCHAR(255) | Dependencia que utiliza el sistema. |
| `uso_interno_ministerio` | BOOLEAN | Si es de uso interno del ministerio. |
| `uso_interno_equipo_desarrollo` | BOOLEAN | Si es de uso interno del equipo. |
| `integraciones_afip_clave` | BOOLEAN | Si se integra con AFIP (Clave Fiscal). |
| `integraciones_afip_otra` | BOOLEAN | Si se integra con AFIP (Otro servicio). |
| `integraciones_renaper` | BOOLEAN | Si se integra con RENAPER. |
| `integraciones_tad` | BOOLEAN | Si se integra con TAD. |
| `integraciones_gde` | BOOLEAN | Si se integra con GDE. |
| `integraciones_mi_argentina` | BOOLEAN | Si se integra con Mi Argentina. |
| `integraciones_mectra` | BOOLEAN | Si se integra con MECTRA. |
| `integraciones_mepre` | BOOLEAN | Si se integra con MEPRE. |
| `integraciones_registro_pyme` | BOOLEAN | Si se integra con Registro PYME. |
| `integraciones_lufe` | BOOLEAN | Si se integra con LUFE. |
| `integraciones_otra` | TEXT | Detalle de otras integraciones. |

## 5. Tabla `tecnologias`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL | **Clave Primaria.** |
| `proyecto_id` | INT | **Único. Clave Foránea** que referencia a `proyectos(id)`. |
| `lenguaje_desarrollo` | VARCHAR(255) | Lenguaje principal de desarrollo. |
| `base_datos` | VARCHAR(255) | Base de datos principal. |
| `control_versiones` | VARCHAR(100) | Sistema de control de versiones (Ej: Git). |
| `tamano_bd` | VARCHAR(50) | Tamaño de la base de datos. |
| `alojamiento_infra` | VARCHAR(255) | Dónde está alojada la infraestructura. |
| `label` | VARCHAR(255) | Etiquetas o tags tecnológicos. |
| `mantenimiento_soporte` | TEXT | Detalles sobre el mantenimiento y soporte. |
| `status_pmo` | VARCHAR(100) | Estado según la PMO. |
| `status_salud` | VARCHAR(100) | Salud general del proyecto (Ej: Buena, Regular). |
| `changelog` | VARCHAR(255) | URL al log de cambios. |
| `ano_inicio_sistema` | INT | Año de inicio del sistema. |
| `usuarios_internos` | INT | Cantidad de usuarios internos. |
| `usuarios_externos` | INT | Cantidad de usuarios externos. |

## 6. Tabla `backend_details`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL | **Clave Primaria.** |
| `proyecto_id` | INT | **Único. Clave Foránea** que referencia a `proyectos(id)`. |
| `lenguaje_principal_bckend` | VARCHAR(100) | Lenguaje principal del backend. |
| `version_utilizada` | VARCHAR(50) | Versión del lenguaje de backend. |
| `lenguaje_secundario` | VARCHAR(100) | Lenguaje secundario del backend. |
| `framework_bckend` | VARCHAR(100) | Framework de backend. |
| `otras_librerias` | TEXT | Otras librerías o dependencias de backend. |

## 7. Tabla `frontend_details`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL | **Clave Primaria.** |
| `proyecto_id` | INT | **Único. Clave Foránea** que referencia a `proyectos(id)`. |
| `lenguaje_principal_frontend` | VARCHAR(100) | Lenguaje principal del frontend. |
| `framework_frontend` | VARCHAR(100) | Framework de frontend. |
| `otras_librerias_requeridas` | TEXT | Otras librerías o dependencias de frontend. |
| `herramientas_desarrollo` | VARCHAR(255) | Herramientas de desarrollo (Ej: Webpack, Babel). |
| `ide_compiladores` | VARCHAR(255) | IDEs o compiladores utilizados. |
| `version_ide_comp` | VARCHAR(50) | Versión de los IDEs/compiladores. |
| `modo_licenciamiento` | VARCHAR(100) | Modo de licenciamiento de las herramientas. |

## 8. Tabla `database_details`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL | **Clave Primaria.** |
| `proyecto_id` | INT | **Único. Clave Foránea** que referencia a `proyectos(id)`. |
| `base_datos` | VARCHAR(100) | Nombre de la base de datos. |
| `control_versiones` | VARCHAR(100) | Sistema de control de versiones para la BD. |
| `tamano_bd` | VARCHAR(50) | Tamaño de la base de datos. |
| `alojamiento_infra` | VARCHAR(255) | Dónde está alojada la BD. |
| `label` | VARCHAR(100) | Etiquetas o tags. |
| `usuarios_internos` | INT | Cantidad de usuarios internos de la BD. |
| `usuarios_externos` | INT | Cantidad de usuarios externos de la BD. |

## 9. Tabla `licencias`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL | **Clave Primaria.** |
| `proyecto_id` | INT | **Único. Clave Foránea** que referencia a `proyectos(id)`. |
| `herramientas_desarrollo` | VARCHAR(255) | Herramientas de desarrollo con licencia. |
| `ide_compiladores` | VARCHAR(255) | IDEs o compiladores con licencia. |
| `version_ide_comp` | VARCHAR(50) | Versión de los IDEs/compiladores. |
| `modo_licenciamiento_ide` | VARCHAR(100) | Modo de licenciamiento de los IDEs. |
| `base_datos_nombre_comercial` | VARCHAR(100) | Nombre comercial de la BD licenciada. |
| `version_bd` | VARCHAR(50) | Versión de la BD licenciada. |
| `modo_licencia_bd` | VARCHAR(100) | Modo de licenciamiento de la BD. |
| `tipo_licencia_bd` | VARCHAR(100) | Tipo de licencia de la BD. |
| `herramienta_desarrollo_bd` | VARCHAR(255) | Herramientas de desarrollo de BD con licencia. |
| `tamano_actual` | VARCHAR(50) | Tamaño actual de la BD. |
| `tamano_max_permitido` | VARCHAR(50) | Tamaño máximo permitido por la licencia. |
| `servidor_que_aloja` | VARCHAR(255) | Servidor que aloja la BD. |
| `mantenimiento` | TEXT | Detalles del contrato de mantenimiento. |
| `backup_periodico` | BOOLEAN | Si se realiza backup periódico. |
| `depuracion_automatica` | BOOLEAN | Si hay depuración automática de datos. |
| `responsable_mantenimiento` | VARCHAR(255) | Persona o área responsable. |
| `contiene_store_procedure` | BOOLEAN | Si la BD utiliza Stored Procedures. |
| `servidor_ejecucion_so` | VARCHAR(100) | Sistema Operativo del servidor de BD. |
| `version_so` | VARCHAR(50) | Versión del SO. |

## 10. Tabla `infraestructura`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL | **Clave Primaria.** |
| `proyecto_id` | INT | **Único. Clave Foránea** que referencia a `proyectos(id)`. |
| `arq_hardware` | VARCHAR(255) | Arquitectura de hardware. |
| `hosting_en_data_center` | BOOLEAN | Si el hosting es en un data center. |
| `virtualizado` | BOOLEAN | Si el servidor está virtualizado. |
| `ubicacion_servidor` | VARCHAR(255) | Ubicación física o lógica del servidor. |
| `servidor_web` | VARCHAR(100) | Software del servidor web (Ej: Nginx, Apache). |
| `nombre_comercial_srv` | VARCHAR(100) | Nombre comercial del servicio de hosting. |
| `version_srv` | VARCHAR(50) | Versión del software del servidor web. |
| `hosting_srv` | BOOLEAN | Si el servidor web está en un hosting. |
| `virtualizado_srv` | BOOLEAN | Si el servidor web está virtualizado. |
| `ubicacion_srv` | VARCHAR(255) | Ubicación del servidor web. |
| `escalado_srv` | VARCHAR(100) | Capacidad de escalado del servidor web. |
| `entorno_cliente_so_soportadas` | TEXT | SOs soportados en el cliente. |
| `navegadores_versiones` | TEXT | Navegadores y versiones soportadas. |
| `req_instalar_paq_adicionales` | BOOLEAN | Si el cliente necesita instalar paquetes adicionales. |
| `paquetes_adicionales_necesarios` | TEXT | Lista de paquetes adicionales. |
| `modelo_seguridad` | TEXT | Descripción del modelo de seguridad. |
| `posee_entorno_test` | BOOLEAN | Si posee un entorno de testing. |
| `test_automatico` | BOOLEAN | Si tiene tests automáticos. |
| `ubicacion_doc_deploy` | VARCHAR(255) | Dónde está la documentación de despliegue. |

## 11. Tabla `usuarios`

| Columna | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | SERIAL | **Clave Primaria.** |
| `nombre` | VARCHAR(255) | Nombre del usuario. |
| `email` | VARCHAR(255) | **Único.** Email para el login. |
| `password_hash` | TEXT | **IMPORTANTE:** Hash de la contraseña. Nunca guardar en texto plano. |