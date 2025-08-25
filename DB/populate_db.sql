-- Clear existing data from tables
DELETE FROM public.tecnologias;
DELETE FROM public.clientes;
DELETE FROM public.staff_proyectos;
DELETE FROM public.proyectos;
DELETE FROM public.staff;

-- Reset sequences for tables that have them, to start from 1 again
ALTER SEQUENCE staff_id_seq RESTART WITH 1;
ALTER SEQUENCE clientes_id_seq RESTART WITH 1;
ALTER SEQUENCE tecnologias_id_seq RESTART WITH 1;
ALTER SEQUENCE proyectos_id_seq RESTART WITH 1;

-- Insert sample projects with explicit IDs
INSERT INTO public.proyectos (id, titulo_proyecto, proyecto_activo, storyline, origen_dependencia, subsecretaria_direccion, categoria, subcategoria, tier, cantidad_recursos_asignados, recursos, urls, captura, caratula, ticketera_interna, ticketera_externa) VALUES
(1, 'Guns N Roses', true, 'we', 'we', null, null, null, null, null, null, null, null, null, null, null),
(2, 'qw', true, 'as', 'sd', null, null, null, null, null, null, null, null, null, null, null),
(3, 'Sistema de Gestión de Inventario', true, 'Sistema para gestionar el inventario de productos de la empresa.', 'Dirección de Modernización', 'Subsecretaría de Tecnología', 'Sistemas Internos', 'Inventario', 'Tier 1', 5, '2 Desarrolladores Backend, 2 Desarrolladores Frontend, 1 QA', 'http://inventario.example.com', 'captura_inventario.png', 'caratula_inventario.pdf', 'JIRA-123', 'ZENDESK-456'),
(4, 'Plataforma de E-commerce', true, 'Plataforma para vender productos en línea.', 'Dirección de Innovación', 'Subsecretaría de Comercio', 'Sistemas Externos', 'E-commerce', 'Tier 2', 8, '3 Desarrolladores Backend, 3 Desarrolladores Frontend, 2 QA', 'http://ecommerce.example.com', 'captura_ecommerce.png', 'caratula_ecommerce.pdf', 'JIRA-789', 'ZENDESK-101'),
(5, 'Aplicación Móvil de Noticias', false, 'Aplicación para leer noticias de último momento.', 'Dirección de Comunicaciones', 'Subsecretaría de Prensa', 'Aplicaciones Móviles', 'Noticias', 'Tier 3', 4, '1 Desarrollador Android, 1 Desarrollador iOS, 1 Diseñador UX/UI, 1 QA', 'http://noticias.example.com', 'captura_noticias.png', 'caratula_noticias.pdf', 'JIRA-246', 'ZENDESK-812');

-- Insert sample staff
INSERT INTO public.staff (nombre_completo, contrato, rol, nombres, apellidos, activo, comentario, modalidad, experiencia, origen, email, skills, desempeno_ley_dto, hhee, ur, coordinacion, presencialidad, cumpleanos, edad) VALUES
('Juan Perez', 'Full-time', 'Desarrollador Backend', 'Juan', 'Perez', true, 'Experto en Node.js y PostgreSQL.', 'Remoto', 'Senior', 'Interno', 'juan.perez@example.com', 'Node.js, PostgreSQL, Express.js', 'N/A', 'N/A', 'UR1', 'Coordinación de Desarrollo', 'Full-remoto', '1990-05-15', 34),
('Maria Garcia', 'Part-time', 'Desarrolladora Frontend', 'Maria', 'Garcia', true, 'Especialista en React y CSS.', 'Híbrido', 'Semi-Senior', 'Externo', 'maria.garcia@example.com', 'React, CSS, JavaScript, HTML', 'N/A', 'N/A', 'UR2', 'Coordinación de Diseño', '3 días oficina', '1995-10-20', 28),
('Pedro Rodriguez', 'Full-time', 'QA Tester', 'Pedro', 'Rodriguez', true, 'Experiencia en testing manual y automatizado.', 'Presencial', 'Junior', 'Interno', 'pedro.rodriguez@example.com', 'Selenium, Jest, Cypress', 'N/A', 'N/A', 'UR3', 'Coordinación de Calidad', 'Full-presencial', '2000-01-30', 24);

-- Insert sample clients
INSERT INTO public.clientes (proyecto_id, cliente, mail_cliente, cel_cliente, observacion_general, nombre_publico, nombre_interno, tipo, fecha_inicio_desarrollo, estado, dependencia_uso, uso_interno_ministerio, uso_interno_equipo_desarrollo) VALUES
(3, 'Ministerio de Producción', 'contacto@produccion.gob.ar', '+541122334455', 'Cliente gubernamental.', 'Sistema de Inventario', 'Inventario Interno', 'Gubernamental', '2023-01-10', 'En desarrollo', 'Subsecretaría de Tecnología', true, true),
(4, 'Tienda Online S.A.', 'ventas@tiendaonline.com', '+541166778899', 'Cliente privado.', 'Mi Tienda Online', 'E-commerce v2', 'Privado', '2023-03-15', 'En producción', 'Gerencia de Ventas', false, true),
(5, 'Noticias del Mundo', 'redaccion@noticiasdelmundo.com', '+541133445566', 'Medio de comunicación.', 'Noticias App', 'Noticias Móvil', 'Privado', '2023-05-20', 'Stand-by', 'Redacción Central', false, false);

-- Insert sample technologies
INSERT INTO public.tecnologias (proyecto_id, lenguaje_desarrollo, base_datos, control_versiones, tamano_bd, alojamiento_infra, label, mantenimiento_soporte, status_pmo, status_salud, changelog, ano_inicio_sistema, usuarios_internos, usuarios_externos) VALUES
(3, 'Java', 'PostgreSQL', 'Git', '10 GB', 'Servidor local', 'Inventario', 'Soporte 24/7', 'En tiempo', 'Saludable', 'v1.0', 2023, 100, 0),
(4, 'JavaScript', 'MongoDB', 'Git', '50 GB', 'AWS', 'E-commerce', 'Soporte 8/5', 'Retrasado', 'En riesgo', 'v2.1', 2023, 50, 10000),
(5, 'Kotlin', 'SQLite', 'Git', '1 GB', 'Google Play Store', 'Noticias', 'Sin soporte', 'Cancelado', 'No aplica', 'v0.5', 2023, 10, 1000);