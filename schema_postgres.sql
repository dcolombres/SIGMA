CREATE TABLE proyectos (
    id SERIAL PRIMARY KEY,
    titulo_proyecto VARCHAR(255) NOT NULL,
    proyecto_activo BOOLEAN,
    storyline TEXT,
    origen_dependencia VARCHAR(255),
    subsecretaria_direccion VARCHAR(255),
    categoria VARCHAR(255),
    subcategoria VARCHAR(255),
    tier VARCHAR(50),
    cantidad_recursos_asignados INT,
    recursos TEXT, -- Podría ser JSON si la estructura es compleja
    urls TEXT,
    captura VARCHAR(255), -- Ruta o URL a la imagen
    caratula VARCHAR(255), -- Ruta o URL al doc
    ticketera_interna TEXT,
    ticketera_externa TEXT
);

-- Tabla de Staff
CREATE TABLE staff (
    id SERIAL PRIMARY KEY,
    nombre_completo VARCHAR(255) NOT NULL,
    contrato VARCHAR(100),
    rol VARCHAR(100),
    nombres VARCHAR(255),
    apellidos VARCHAR(255),
    activo BOOLEAN,
    comentario TEXT,
    modalidad VARCHAR(100),
    experiencia VARCHAR(100),
    origen VARCHAR(100),
    email VARCHAR(255) UNIQUE,
    skills TEXT,
    desempeno_ley_dto VARCHAR(255),
    hhee VARCHAR(50),
    ur VARCHAR(50),
    coordinacion VARCHAR(255),
    presencialidad VARCHAR(100),
    cumpleanos VARCHAR(50),
    edad INT
);

-- Tabla de Unión para Staff y Proyectos (Muchos a Muchos)
CREATE TABLE staff_proyectos (
    staff_id INT REFERENCES staff(id) ON DELETE CASCADE,
    proyecto_id INT REFERENCES proyectos(id) ON DELETE CASCADE,
    PRIMARY KEY (staff_id, proyecto_id)
);

-- Tablas de Detalles (Relación 1 a 1 con Proyectos)
CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    proyecto_id INT UNIQUE REFERENCES proyectos(id) ON DELETE CASCADE,
    cliente VARCHAR(255),
    mail_cliente VARCHAR(255),
    cel_cliente VARCHAR(50),
    observacion_general TEXT,
    nombre_publico VARCHAR(255),
    nombre_interno VARCHAR(255),
    tipo VARCHAR(100),
    fecha_inicio_desarrollo DATE,
    estado VARCHAR(100),
    dependencia_uso VARCHAR(255),
    uso_interno_ministerio BOOLEAN,
    uso_interno_equipo_desarrollo BOOLEAN,
    integraciones_afip_clave BOOLEAN,
    integraciones_afip_otra BOOLEAN,
    integraciones_renaper BOOLEAN,
    integraciones_tad BOOLEAN,
    integraciones_gde BOOLEAN,
    integraciones_mi_argentina BOOLEAN,
    integraciones_mectra BOOLEAN,
    integraciones_mepre BOOLEAN,
    integraciones_registro_pyme BOOLEAN,
    integraciones_lufe BOOLEAN,
    integraciones_otra TEXT
);

CREATE TABLE tecnologias (
    id SERIAL PRIMARY KEY,
    proyecto_id INT UNIQUE REFERENCES proyectos(id) ON DELETE CASCADE,
    lenguaje_desarrollo VARCHAR(255),
    base_datos VARCHAR(255),
    control_versiones VARCHAR(100),
    tamano_bd VARCHAR(50),
    alojamiento_infra VARCHAR(255),
    label VARCHAR(255),
    mantenimiento_soporte TEXT,
    status_pmo VARCHAR(100),
    status_salud VARCHAR(100),
    changelog VARCHAR(255),
    ano_inicio_sistema INT,
    usuarios_internos INT,
    usuarios_externos INT
);

CREATE TABLE backend_details (
    id SERIAL PRIMARY KEY,
    proyecto_id INT UNIQUE REFERENCES proyectos(id) ON DELETE CASCADE,
    lenguaje_principal_bckend VARCHAR(100),
    version_utilizada VARCHAR(50),
    lenguaje_secundario VARCHAR(100),
    framework_bckend VARCHAR(100),
    otras_librerias TEXT
);

CREATE TABLE frontend_details (
    id SERIAL PRIMARY KEY,
    proyecto_id INT UNIQUE REFERENCES proyectos(id) ON DELETE CASCADE,
    lenguaje_principal_frontend VARCHAR(100),
    framework_frontend VARCHAR(100),
    otras_librerias_requeridas TEXT,
    herramientas_desarrollo VARCHAR(255),
    ide_compiladores VARCHAR(255),
    version_ide_comp VARCHAR(50),
    modo_licenciamiento VARCHAR(100)
);

CREATE TABLE database_details (
    id SERIAL PRIMARY KEY,
    proyecto_id INT UNIQUE REFERENCES proyectos(id) ON DELETE CASCADE,
    base_datos VARCHAR(100),
    control_versiones VARCHAR(100),
    tamano_bd VARCHAR(50),
    alojamiento_infra VARCHAR(255),
    label VARCHAR(100),
    usuarios_internos INT,
    usuarios_externos INT
);

CREATE TABLE licencias (
    id SERIAL PRIMARY KEY,
    proyecto_id INT UNIQUE REFERENCES proyectos(id) ON DELETE CASCADE,
    herramientas_desarrollo VARCHAR(255),
    ide_compiladores VARCHAR(255),
    version_ide_comp VARCHAR(50),
    modo_licenciamiento_ide VARCHAR(100),
    base_datos_nombre_comercial VARCHAR(100),
    version_bd VARCHAR(50),
    modo_licencia_bd VARCHAR(100),
    tipo_licencia_bd VARCHAR(100),
    herramienta_desarrollo_bd VARCHAR(255),
    tamano_actual VARCHAR(50),
    tamano_max_permitido VARCHAR(50),
    servidor_que_aloja VARCHAR(255),
    mantenimiento TEXT,
    backup_periodico BOOLEAN,
    depuracion_automatica BOOLEAN,
    responsable_mantenimiento VARCHAR(255),
    contiene_store_procedure BOOLEAN,
    servidor_ejecucion_so VARCHAR(100),
    version_so VARCHAR(50)
);

CREATE TABLE infraestructura (
    id SERIAL PRIMARY KEY,
    proyecto_id INT UNIQUE REFERENCES proyectos(id) ON DELETE CASCADE,
    arq_hardware VARCHAR(255),
    hosting_en_data_center BOOLEAN,
    virtualizado BOOLEAN,
    ubicacion_servidor VARCHAR(255),
    servidor_web VARCHAR(100),
    nombre_comercial_srv VARCHAR(100),
    version_srv VARCHAR(50),
    hosting_srv BOOLEAN,
    virtualizado_srv BOOLEAN,
    ubicacion_srv VARCHAR(255),
    escalado_srv VARCHAR(100),
    entorno_cliente_so_soportadas TEXT,
    navegadores_versiones TEXT,
    req_instalar_paq_adicionales BOOLEAN,
    paquetes_adicionales_necesarios TEXT,
    modelo_seguridad TEXT,
    posee_entorno_test BOOLEAN,
    test_automatico BOOLEAN,
    ubicacion_doc_deploy VARCHAR(255)
);

-- Tabla de Usuarios para el sistema
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role VARCHAR(50) DEFAULT 'invitado'
);