const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const moment = require('moment');
require('dotenv').config({ path: path.resolve(__dirname, './.env') });

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Database connection pool
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// Test database connection
pool.connect((err, client, release) => {
    if (err) {
        return console.error('Error acquiring client', err.stack);
    }
    client.query('SELECT NOW()', (err, result) => {
        release();
        if (err) {
            return console.error('Error executing query', err.stack);
        }
        console.log('Database connected at:', result.rows[0].now);
    });
});

const { authenticate } = require('./auth');

// Apply authentication middleware to all API routes
app.use('/api', authenticate);

app.get('/', (req, res) => {
    res.send('Hello from backend with DB connection!');
});

// Example endpoint to fetch data (you can expand this later)
app.get('/test-db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW() as currentTime');
        res.json({ message: 'Database connection successful!', currentTime: result.rows[0].currentTime });
    } catch (err) {
        console.error('Error executing query', err.stack);
        res.status(500).json({ error: 'Internal Server Error', details: err.message });
    }
});

// Routes for 'proyectos'
app.get('/api/proyectos', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 25;
        const searchTerm = req.query.search || '';
        const offset = (page - 1) * limit;

        let query = 'SELECT * FROM proyectos';
        let countQuery = 'SELECT COUNT(*) FROM proyectos';
        const params = [];
        const countParams = [];

        if (searchTerm) {
            query += ' WHERE titulo_proyecto ILIKE $1';
            countQuery += ' WHERE titulo_proyecto ILIKE $1';
            params.push(`%${searchTerm}%`);
            countParams.push(`%${searchTerm}%`);
        }

        query += ` ORDER BY id LIMIT ${params.length + 1} OFFSET ${params.length + 2}`;
        params.push(limit, offset);

        const result = await pool.query(query, params);
        const totalCountResult = await pool.query(countQuery, countParams);
        const totalItems = parseInt(totalCountResult.rows[0].count);
        const totalPages = Math.ceil(totalItems / limit);

        res.json({
            data: result.rows,
            totalPages: totalPages,
            currentPage: page,
            totalItems: totalItems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.get('/api/proyectos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM proyectos WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

// Crear un nuevo proyecto
app.post('/api/proyectos', async (req, res) => {
    // TODO: Add input validation
    const { 
        titulo_proyecto, 
        proyecto_activo, 
        storyline, 
        origen_dependencia, 
        subsecretaria_direccion, 
        categoria, 
        subcategoria, 
        tier, 
        cantidad_recursos_asignados, 
        recursos, 
        urls, 
        captura, 
        caratula, 
        ticketera_interna, 
        ticketera_externa 
    } = req.body;
    try {
        const newProyecto = await pool.query(
            "INSERT INTO proyectos (titulo_proyecto, proyecto_activo, storyline, origen_dependencia, subsecretaria_direccion, categoria, subcategoria, tier, cantidad_recursos_asignados, recursos, urls, captura, caratula, ticketera_interna, ticketera_externa) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15) RETURNING *",
            [titulo_proyecto, proyecto_activo, storyline, origen_dependencia, subsecretaria_direccion, categoria, subcategoria, tier, cantidad_recursos_asignados, recursos, urls, captura, caratula, ticketera_interna, ticketera_externa]
        );
        res.json(newProyecto.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.put('/api/proyectos/:id',
    [
        body('titulo_proyecto').not().isEmpty().withMessage('El título del proyecto es requerido'),
        body('proyecto_activo').isBoolean().withMessage('El estado del proyecto debe ser un booleano'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        // TODO: Add input validation
    try {
        const { id } = req.params;
        const {
            titulo_proyecto,
            proyecto_activo,
            storyline,
            origen_dependencia,
            subsecretaria_direccion,
            categoria,
            subcategoria,
            tier,
            cantidad_recursos_asignados,
            recursos,
            urls,
            captura,
            caratula,
            ticketera_interna,
            ticketera_externa
        } = req.body;
        const updatedProject = await pool.query(
            'UPDATE proyectos SET titulo_proyecto = $1, proyecto_activo = $2, storyline = $3, origen_dependencia = $4, subsecretaria_direccion = $5, categoria = $6, subcategoria = $7, tier = $8, cantidad_recursos_asignados = $9, recursos = $10, urls = $11, captura = $12, caratula = $13, ticketera_interna = $14, ticketera_externa = $15 WHERE id = $16 RETURNING *',
            [titulo_proyecto, proyecto_activo, storyline, origen_dependencia, subsecretaria_direccion, categoria, subcategoria, tier, cantidad_recursos_asignados, recursos, urls, captura, caratula, ticketera_interna, ticketera_externa, id]
        );
        res.json(updatedProject.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.delete('/api/proyectos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM proyectos WHERE id = $1', [id]);
        res.json({ msg: 'Project deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});


// Routes for 'staff'
app.get('/api/staff', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 25;
        const searchTerm = req.query.search || '';
        const offset = (page - 1) * limit;

        let query = 'SELECT * FROM staff';
        let countQuery = 'SELECT COUNT(*) FROM staff';
        const params = [];
        const countParams = [];

        if (searchTerm) {
            query += ' WHERE nombre_completo ILIKE $1 OR email ILIKE $2';
            countQuery += ' WHERE nombre_completo ILIKE $1 OR email ILIKE $2';
            params.push(`%${searchTerm}%`, `%${searchTerm}%`);
            countParams.push(`%${searchTerm}%`, `%${searchTerm}%`);
        }

        query += ` ORDER BY id LIMIT ${params.length + 1} OFFSET ${params.length + 2}`;
        params.push(limit, offset);

        const result = await pool.query(query, params);
        const totalCountResult = await pool.query(countQuery, countParams);
        const totalItems = parseInt(totalCountResult.rows[0].count);
        const totalPages = Math.ceil(totalItems / limit);

        res.json({
            data: result.rows,
            totalPages: totalPages,
            currentPage: page,
            totalItems: totalItems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.get('/api/staff/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM staff WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.post('/api/staff', async (req, res) => {
    // TODO: Add input validation
    try {
        const {
            contrato,
            rol,
            nombres,
            apellidos,
            activo,
            comentario,
            modalidad,
            experiencia,
            origen,
            email,
            skills,
            desempeno_ley_dto,
            hhee,
            ur,
            coordinacion,
            presencialidad,
            cumpleanos
        } = req.body;

        const nombre_completo = `${nombres || ''} ${apellidos || ''}`.trim();
        // TODO: Use a more robust library for age calculation (e.g., moment.js, date-fns)
        let edad = null;
        if (cumpleanos) {
            edad = moment().diff(cumpleanos, 'years');
        }

        const newStaff = await pool.query(
            'INSERT INTO staff (nombre_completo, contrato, rol, nombres, apellidos, activo, comentario, modalidad, experiencia, origen, email, skills, desempeno_ley_dto, hhee, ur, coordinacion, presencialidad, cumpleanos, edad) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19) RETURNING *',
            [nombre_completo, contrato, rol, nombres, apellidos, activo, comentario, modalidad, experiencia, origen, email, skills, desempeno_ley_dto, hhee, ur, coordinacion, presencialidad, cumpleanos, edad]
        );
        res.json(newStaff.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.put('/api/staff/:id',
    [
        body('nombres').not().isEmpty().withMessage('El nombre es requerido'),
        body('apellidos').not().isEmpty().withMessage('El apellido es requerido'),
        body('email').isEmail().withMessage('Debe ser un email válido'),
        body('activo').isBoolean().withMessage('El estado del staff debe ser un booleano'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        // TODO: Add input validation
    try {
        const { id } = req.params;
        const {
            contrato,
            rol,
            nombres,
            apellidos,
            activo,
            comentario,
            modalidad,
            experiencia,
            origen,
            email,
            skills,
            desempeno_ley_dto,
            hhee,
            ur,
            coordinacion,
            presencialidad,
            cumpleanos
        } = req.body;

        const nombre_completo = `${nombres || ''} ${apellidos || ''}`.trim();
        // TODO: Use a more robust library for age calculation (e.g., moment.js, date-fns)
        let edad = null;
        if (cumpleanos) {
            edad = moment().diff(cumpleanos, 'years');
        }

        const updatedStaff = await pool.query(
            'UPDATE staff SET nombre_completo = $1, contrato = $2, rol = $3, nombres = $4, apellidos = $5, activo = $6, comentario = $7, modalidad = $8, experiencia = $9, origen = $10, email = $11, skills = $12, desempeno_ley_dto = $13, hhee = $14, ur = $15, coordinacion = $16, presencialidad = $17, cumpleanos = $18, edad = $19 WHERE id = $20 RETURNING *',
            [nombre_completo, contrato, rol, nombres, apellidos, activo, comentario, modalidad, experiencia, origen, email, skills, desempeno_ley_dto, hhee, ur, coordinacion, presencialidad, cumpleanos, edad, id]
        );
        res.json(updatedStaff.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.delete('/api/staff/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM staff WHERE id = $1', [id]);
        res.json({ msg: 'Staff deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

// Routes for 'clientes'
app.get('/api/clientes', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 25;
        const searchTerm = req.query.search || '';
        const proyecto_id = req.query.proyecto_id; // Keep existing project_id filter
        const offset = (page - 1) * limit;

        let query = 'SELECT * FROM clientes';
        let countQuery = 'SELECT COUNT(*) FROM clientes';
        const params = [];
        const countParams = [];
        let whereClauses = [];
        let paramIndex = 1;

        if (proyecto_id) {
            whereClauses.push(`proyecto_id = ${paramIndex++}`);
            params.push(proyecto_id);
            countParams.push(proyecto_id);
        }

        if (searchTerm) {
            whereClauses.push(`(cliente ILIKE ${paramIndex} OR mail_cliente ILIKE ${paramIndex})`);
            params.push(`%${searchTerm}%`);
            countParams.push(`%${searchTerm}%`);
        }

        if (whereClauses.length > 0) {
            query += ' WHERE ' + whereClauses.join(' AND ');
            countQuery += ' WHERE ' + whereClauses.join(' AND ');
        }

        query += ` ORDER BY id LIMIT ${paramIndex++} OFFSET ${paramIndex++}`;
        params.push(limit, offset);

        const result = await pool.query(query, params);
        const totalCountResult = await pool.query(countQuery, countParams);
        const totalItems = parseInt(totalCountResult.rows[0].count);
        const totalPages = Math.ceil(totalItems / limit);

        res.json({
            data: result.rows,
            totalPages: totalPages,
            currentPage: page,
            totalItems: totalItems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.get('/api/clientes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM clientes WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.post('/api/clientes', async (req, res) => {
    // TODO: Add input validation
    try {
        const {
            proyecto_id,
            cliente,
            mail_cliente,
            cel_cliente,
            observacion_general,
            nombre_publico,
            nombre_interno,
            tipo,
            fecha_inicio_desarrollo,
            estado,
            dependencia_uso,
            uso_interno_ministerio,
            uso_interno_equipo_desarrollo,
            integraciones_afip_clave,
            integraciones_afip_otra,
            integraciones_renaper,
            integraciones_tad,
            integraciones_gde,
            integraciones_mi_argentina,
            integraciones_mectra,
            integraciones_mepre,
            integraciones_registro_pyme,
            integraciones_lufe,
            integraciones_otra
        } = req.body;
        const newCliente = await pool.query(
            'INSERT INTO clientes (proyecto_id, cliente, mail_cliente, cel_cliente, observacion_general, nombre_publico, nombre_interno, tipo, fecha_inicio_desarrollo, estado, dependencia_uso, uso_interno_ministerio, uso_interno_equipo_desarrollo, integraciones_afip_clave, integraciones_afip_otra, integraciones_renaper, integraciones_tad, integraciones_gde, integraciones_mi_argentina, integraciones_mectra, integraciones_mepre, integraciones_registro_pyme, integraciones_lufe, integraciones_otra) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24) RETURNING *',
            [proyecto_id, cliente, mail_cliente, cel_cliente, observacion_general, nombre_publico, nombre_interno, tipo, fecha_inicio_desarrollo, estado, dependencia_uso, uso_interno_ministerio, uso_interno_equipo_desarrollo, integraciones_afip_clave, integraciones_afip_otra, integraciones_renaper, integraciones_tad, integraciones_gde, integraciones_mi_argentina, integraciones_mectra, integraciones_mepre, integraciones_registro_pyme, integraciones_lufe, integraciones_otra]
        );
        res.json(newCliente.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.put('/api/clientes/:id',
    [
        body('cliente').not().isEmpty().withMessage('El nombre del cliente es requerido'),
        body('mail_cliente').isEmail().withMessage('Debe ser un email válido'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        // TODO: Add input validation
    try {
        const { id } = req.params;
        const {
            proyecto_id,
            cliente,
            mail_cliente,
            cel_cliente,
            observacion_general,
            nombre_publico,
            nombre_interno,
            tipo,
            fecha_inicio_desarrollo,
            estado,
            dependencia_uso,
            uso_interno_ministerio,
            uso_interno_equipo_desarrollo,
            integraciones_afip_clave,
            integraciones_afip_otra,
            integraciones_renaper,
            integraciones_tad,
            integraciones_gde,
            integraciones_mi_argentina,
            integraciones_mectra,
            integraciones_mepre,
            integraciones_registro_pyme,
            integraciones_lufe,
            integraciones_otra
        } = req.body;
        const updatedCliente = await pool.query(
            'UPDATE clientes SET proyecto_id = $1, cliente = $2, mail_cliente = $3, cel_cliente = $4, observacion_general = $5, nombre_publico = $6, nombre_interno = $7, tipo = $8, fecha_inicio_desarrollo = $9, estado = $10, dependencia_uso = $11, uso_interno_ministerio = $12, uso_interno_equipo_desarrollo = $13, integraciones_afip_clave = $14, integraciones_afip_otra = $15, integraciones_renaper = $16, integraciones_tad = $17, integraciones_gde = $18, integraciones_mi_argentina = $19, integraciones_mectra = $20, integraciones_mepre = $21, integraciones_registro_pyme = $22, integraciones_lufe = $23, integraciones_otra = $24 WHERE id = $25 RETURNING *',
            [proyecto_id, cliente, mail_cliente, cel_cliente, observacion_general, nombre_publico, nombre_interno, tipo, fecha_inicio_desarrollo, estado, dependencia_uso, uso_interno_ministerio, uso_interno_equipo_desarrollo, integraciones_afip_clave, integraciones_afip_otra, integraciones_renaper, integraciones_tad, integraciones_gde, integraciones_mi_argentina, integraciones_mectra, integraciones_mepre, integraciones_registro_pyme, integraciones_lufe, integraciones_otra, id]
        );
        res.json(updatedCliente.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.delete('/api/clientes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM clientes WHERE id = $1', [id]);
        res.json({ msg: 'Cliente deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

// Routes for 'tecnologias'
app.get('/api/tecnologias', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 25;
        const searchTerm = req.query.search || '';
        const proyecto_id = req.query.proyecto_id;
        const offset = (page - 1) * limit;

        let query = 'SELECT * FROM tecnologias';
        let countQuery = 'SELECT COUNT(*) FROM tecnologias';
        const params = [];
        const countParams = [];
        let whereClauses = [];
        let paramIndex = 1;

        if (proyecto_id) {
            whereClauses.push(`proyecto_id = ${paramIndex++}`);
            params.push(proyecto_id);
            countParams.push(proyecto_id);
        }

        if (searchTerm) {
            whereClauses.push(`(lenguaje_desarrollo ILIKE ${paramIndex} OR base_datos ILIKE ${paramIndex})`);
            params.push(`%${searchTerm}%`);
            countParams.push(`%${searchTerm}%`);
        }

        if (whereClauses.length > 0) {
            query += ' WHERE ' + whereClauses.join(' AND ');
            countQuery += ' WHERE ' + whereClauses.join(' AND ');
        }

        query += ` ORDER BY id LIMIT ${paramIndex++} OFFSET ${paramIndex++}`;
        params.push(limit, offset);

        const result = await pool.query(query, params);
        const totalCountResult = await pool.query(countQuery, countParams);
        const totalItems = parseInt(totalCountResult.rows[0].count);
        const totalPages = Math.ceil(totalItems / limit);

        res.json({
            data: result.rows,
            totalPages: totalPages,
            currentPage: page,
            totalItems: totalItems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.get('/api/tecnologias/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM tecnologias WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.post('/api/tecnologias', async (req, res) => {
    // TODO: Add input validation
    try {
        const {
            proyecto_id,
            lenguaje_desarrollo,
            base_datos,
            control_versiones,
            tamano_bd,
            alojamiento_infra,
            label,
            mantenimiento_soporte,
            status_pmo,
            status_salud,
            changelog,
            ano_inicio_sistema,
            usuarios_internos,
            usuarios_externos
        } = req.body;
        const newTecnologia = await pool.query(
            'INSERT INTO tecnologias (proyecto_id, lenguaje_desarrollo, base_datos, control_versiones, tamano_bd, alojamiento_infra, label, mantenimiento_soporte, status_pmo, status_salud, changelog, ano_inicio_sistema, usuarios_internos, usuarios_externos) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) RETURNING *',
            [proyecto_id, lenguaje_desarrollo, base_datos, control_versiones, tamano_bd, alojamiento_infra, label, mantenimiento_soporte, status_pmo, status_salud, changelog, ano_inicio_sistema, usuarios_internos, usuarios_externos]
        );
        res.json(newTecnologia.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.put('/api/tecnologias/:id',
    [
        body('proyecto_id').not().isEmpty().withMessage('El ID del proyecto es requerido'),
        body('lenguaje_desarrollo').not().isEmpty().withMessage('El lenguaje de desarrollo es requerido'),
        body('base_datos').not().isEmpty().withMessage('La base de datos es requerida'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        // TODO: Add input validation
    try {
        const { id } = req.params;
        const {
            proyecto_id,
            lenguaje_desarrollo,
            base_datos,
            control_versiones,
            tamano_bd,
            alojamiento_infra,
            label,
            mantenimiento_soporte,
            status_pmo,
            status_salud,
            changelog,
            ano_inicio_sistema,
            usuarios_internos,
            usuarios_externos
        } = req.body;
        const updatedTecnologia = await pool.query(
            'UPDATE tecnologias SET proyecto_id = $1, lenguaje_desarrollo = $2, base_datos = $3, control_versiones = $4, tamano_bd = $5, alojamiento_infra = $6, label = $7, mantenimiento_soporte = $8, status_pmo = $9, status_salud = $10, changelog = $11, ano_inicio_sistema = $12, usuarios_internos = $13, usuarios_externos = $14 WHERE id = $15 RETURNING *',
            [proyecto_id, lenguaje_desarrollo, base_datos, control_versiones, tamano_bd, alojamiento_infra, label, mantenimiento_soporte, status_pmo, status_salud, changelog, ano_inicio_sistema, usuarios_internos, usuarios_externos, id]
        );
        res.json(updatedTecnologia.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.delete('/api/tecnologias/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM tecnologias WHERE id = $1', [id]);
        res.json({ msg: 'Tecnologia deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

// Routes for 'backend_details'
app.get('/api/backend_details', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 25;
        const searchTerm = req.query.search || '';
        const proyecto_id = req.query.proyecto_id;
        const offset = (page - 1) * limit;

        let query = 'SELECT * FROM backend_details';
        let countQuery = 'SELECT COUNT(*) FROM backend_details';
        const params = [];
        const countParams = [];
        let whereClauses = [];
        let paramIndex = 1;

        if (proyecto_id) {
            whereClauses.push(`proyecto_id = ${paramIndex++}`);
            params.push(proyecto_id);
            countParams.push(proyecto_id);
        }

        if (searchTerm) {
            whereClauses.push(`(lenguaje_principal_bckend ILIKE ${paramIndex} OR framework_bckend ILIKE ${paramIndex})`);
            params.push(`%${searchTerm}%`);
            countParams.push(`%${searchTerm}%`);
        }

        if (whereClauses.length > 0) {
            query += ' WHERE ' + whereClauses.join(' AND ');
            countQuery += ' WHERE ' + whereClauses.join(' AND ');
        }

        query += ` ORDER BY id LIMIT ${paramIndex++} OFFSET ${paramIndex++}`;
        params.push(limit, offset);

        const result = await pool.query(query, params);
        const totalCountResult = await pool.query(countQuery, countParams);
        const totalItems = parseInt(totalCountResult.rows[0].count);
        const totalPages = Math.ceil(totalItems / limit);

        res.json({
            data: result.rows,
            totalPages: totalPages,
            currentPage: page,
            totalItems: totalItems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.get('/api/backend_details/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM backend_details WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.post('/api/backend_details', async (req, res) => {
    // TODO: Add input validation
    try {
        const {
            proyecto_id,
            lenguaje_principal_bckend,
            version_utilizada,
            lenguaje_secundario,
            framework_bckend,
            otras_librerias
        } = req.body;
        const newBackendDetail = await pool.query(
            'INSERT INTO backend_details (proyecto_id, lenguaje_principal_bckend, version_utilizada, lenguaje_secundario, framework_bckend, otras_librerias) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [proyecto_id, lenguaje_principal_bckend, version_utilizada, lenguaje_secundario, framework_bckend, otras_librerias]
        );
        res.json(newBackendDetail.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.put('/api/backend_details/:id',
    [
        body('proyecto_id').not().isEmpty().withMessage('El ID del proyecto es requerido'),
        body('lenguaje_principal_bckend').not().isEmpty().withMessage('El lenguaje principal del backend es requerido'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        // TODO: Add input validation
    try {
        const { id } = req.params;
        const {
            proyecto_id,
            lenguaje_principal_bckend,
            version_utilizada,
            lenguaje_secundario,
            framework_bckend,
            otras_librerias
        } = req.body;
        const updatedBackendDetail = await pool.query(
            'UPDATE backend_details SET proyecto_id = $1, lenguaje_principal_bckend = $2, version_utilizada = $3, lenguaje_secundario = $4, framework_bckend = $5, otras_librerias = $6 WHERE id = $7 RETURNING *',
            [proyecto_id, lenguaje_principal_bckend, version_utilizada, lenguaje_secundario, framework_bckend, otras_librerias, id]
        );
        res.json(updatedBackendDetail.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.delete('/api/backend_details/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM backend_details WHERE id = $1', [id]);
        res.json({ msg: 'Backend detail deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

// Routes for 'frontend_details'
app.get('/api/frontend_details', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 25;
        const searchTerm = req.query.search || '';
        const proyecto_id = req.query.proyecto_id;
        const offset = (page - 1) * limit;

        let query = 'SELECT * FROM frontend_details';
        let countQuery = 'SELECT COUNT(*) FROM frontend_details';
        const params = [];
        const countParams = [];
        let whereClauses = [];
        let paramIndex = 1;

        if (proyecto_id) {
            whereClauses.push(`proyecto_id = ${paramIndex++}`);
            params.push(proyecto_id);
            countParams.push(proyecto_id);
        }

        if (searchTerm) {
            whereClauses.push(`(lenguaje_principal_frontend ILIKE ${paramIndex} OR framework_frontend ILIKE ${paramIndex})`);
            params.push(`%${searchTerm}%`);
            countParams.push(`%${searchTerm}%`);
        }

        if (whereClauses.length > 0) {
            query += ' WHERE ' + whereClauses.join(' AND ');
            countQuery += ' WHERE ' + whereClauses.join(' AND ');
        }

        query += ` ORDER BY id LIMIT ${paramIndex++} OFFSET ${paramIndex++}`;
        params.push(limit, offset);

        const result = await pool.query(query, params);
        const totalCountResult = await pool.query(countQuery, countParams);
        const totalItems = parseInt(totalCountResult.rows[0].count);
        const totalPages = Math.ceil(totalItems / limit);

        res.json({
            data: result.rows,
            totalPages: totalPages,
            currentPage: page,
            totalItems: totalItems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.get('/api/frontend_details/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM frontend_details WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.post('/api/frontend_details', async (req, res) => {
    // TODO: Add input validation
    try {
        const {
            proyecto_id,
            lenguaje_principal_frontend,
            framework_frontend,
            otras_librerias_requeridas,
            herramientas_desarrollo,
            ide_compiladores,
            version_ide_comp,
            modo_licenciamiento
        } = req.body;
        const newFrontendDetail = await pool.query(
            'INSERT INTO frontend_details (proyecto_id, lenguaje_principal_frontend, framework_frontend, otras_librerias_requeridas, herramientas_desarrollo, ide_compiladores, version_ide_comp, modo_licenciamiento) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
            [proyecto_id, lenguaje_principal_frontend, framework_frontend, otras_librerias_requeridas, herramientas_desarrollo, ide_compiladores, version_ide_comp, modo_licenciamiento]
        );
        res.json(newFrontendDetail.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.put('/api/frontend_details/:id',
    [
        body('proyecto_id').not().isEmpty().withMessage('El ID del proyecto es requerido'),
        body('lenguaje_principal_frontend').not().isEmpty().withMessage('El lenguaje principal del frontend es requerido'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        // TODO: Add input validation
    try {
        const { id } = req.params;
        const {
            proyecto_id,
            lenguaje_principal_frontend,
            framework_frontend,
            otras_librerias_requeridas,
            herramientas_desarrollo,
            ide_compiladores,
            version_ide_comp,
            modo_licenciamiento
        } = req.body;
        const updatedFrontendDetail = await pool.query(
            'UPDATE frontend_details SET proyecto_id = $1, lenguaje_principal_frontend = $2, framework_frontend = $3, otras_librerias_requeridas = $4, herramientas_desarrollo = $5, ide_compiladores = $6, version_ide_comp = $7, modo_licenciamiento = $8 WHERE id = $9 RETURNING *',
            [proyecto_id, lenguaje_principal_frontend, framework_frontend, otras_librerias_requeridas, herramientas_desarrollo, ide_compiladores, version_ide_comp, modo_licenciamiento, id]
        );
        res.json(updatedFrontendDetail.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.delete('/api/frontend_details/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM frontend_details WHERE id = $1', [id]);
        res.json({ msg: 'Frontend detail deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

// Routes for 'database_details'
app.get('/api/database_details', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 25;
        const searchTerm = req.query.search || '';
        const proyecto_id = req.query.proyecto_id;
        const offset = (page - 1) * limit;

        let query = 'SELECT * FROM database_details';
        let countQuery = 'SELECT COUNT(*) FROM database_details';
        const params = [];
        const countParams = [];
        let whereClauses = [];
        let paramIndex = 1;

        if (proyecto_id) {
            whereClauses.push(`proyecto_id = ${paramIndex++}`);
            params.push(proyecto_id);
            countParams.push(proyecto_id);
        }

        if (searchTerm) {
            whereClauses.push(`(base_datos ILIKE ${paramIndex} OR alojamiento_infra ILIKE ${paramIndex})`);
            params.push(`%${searchTerm}%`);
            countParams.push(`%${searchTerm}%`);
        }

        if (whereClauses.length > 0) {
            query += ' WHERE ' + whereClauses.join(' AND ');
            countQuery += ' WHERE ' + whereClauses.join(' AND ');
        }

        query += ` ORDER BY id LIMIT ${paramIndex++} OFFSET ${paramIndex++}`;
        params.push(limit, offset);

        const result = await pool.query(query, params);
        const totalCountResult = await pool.query(countQuery, countParams);
        const totalItems = parseInt(totalCountResult.rows[0].count);
        const totalPages = Math.ceil(totalItems / limit);

        res.json({
            data: result.rows,
            totalPages: totalPages,
            currentPage: page,
            totalItems: totalItems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.get('/api/database_details/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM database_details WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.post('/api/database_details', async (req, res) => {
    // TODO: Add input validation
    try {
        const {
            proyecto_id,
            base_datos,
            control_versiones,
            tamano_bd,
            alojamiento_infra,
            label,
            usuarios_internos,
            usuarios_externos
        } = req.body;
        const newDatabaseDetail = await pool.query(
            'INSERT INTO database_details (proyecto_id, base_datos, control_versiones, tamano_bd, alojamiento_infra, label, usuarios_internos, usuarios_externos) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
            [proyecto_id, base_datos, control_versiones, tamano_bd, alojamiento_infra, label, usuarios_internos, usuarios_externos]
        );
        res.json(newDatabaseDetail.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.put('/api/database_details/:id',
    [
        body('proyecto_id').not().isEmpty().withMessage('El ID del proyecto es requerido'),
        body('base_datos').not().isEmpty().withMessage('La base de datos es requerida'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        // TODO: Add input validation
    try {
        const { id } = req.params;
        const {
            proyecto_id,
            base_datos,
            control_versiones,
            tamano_bd,
            alojamiento_infra,
            label,
            usuarios_internos,
            usuarios_externos
        } = req.body;
        const updatedDatabaseDetail = await pool.query(
            'UPDATE database_details SET proyecto_id = $1, base_datos = $2, control_versiones = $3, tamano_bd = $4, alojamiento_infra = $5, label = $6, usuarios_internos = $7, usuarios_externos = $8 WHERE id = $9 RETURNING *',
            [proyecto_id, base_datos, control_versiones, tamano_bd, alojamiento_infra, label, usuarios_internos, usuarios_externos, id]
        );
        res.json(updatedDatabaseDetail.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.delete('/api/database_details/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM database_details WHERE id = $1', [id]);
        res.json({ msg: 'Database detail deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

// Routes for 'licencias'
app.get('/api/licencias', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 25;
        const searchTerm = req.query.search || '';
        const proyecto_id = req.query.proyecto_id;
        const offset = (page - 1) * limit;

        let query = 'SELECT * FROM licencias';
        let countQuery = 'SELECT COUNT(*) FROM licencias';
        const params = [];
        const countParams = [];
        let whereClauses = [];
        let paramIndex = 1;

        if (proyecto_id) {
            whereClauses.push(`proyecto_id = ${paramIndex++}`);
            params.push(proyecto_id);
            countParams.push(proyecto_id);
        }

        if (searchTerm) {
            whereClauses.push(`(herramientas_desarrollo ILIKE ${paramIndex} OR base_datos_nombre_comercial ILIKE ${paramIndex})`);
            params.push(`%${searchTerm}%`);
            countParams.push(`%${searchTerm}%`);
        }

        if (whereClauses.length > 0) {
            query += ' WHERE ' + whereClauses.join(' AND ');
            countQuery += ' WHERE ' + whereClauses.join(' AND ');
        }

        query += ` ORDER BY id LIMIT ${paramIndex++} OFFSET ${paramIndex++}`;
        params.push(limit, offset);

        const result = await pool.query(query, params);
        const totalCountResult = await pool.query(countQuery, countParams);
        const totalItems = parseInt(totalCountResult.rows[0].count);
        const totalPages = Math.ceil(totalItems / limit);

        res.json({
            data: result.rows,
            totalPages: totalPages,
            currentPage: page,
            totalItems: totalItems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.get('/api/licencias/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM licencias WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.post('/api/licencias', async (req, res) => {
    // TODO: Add input validation
    try {
        const {
            proyecto_id,
            herramientas_desarrollo,
            ide_compiladores,
            version_ide_comp,
            modo_licenciamiento_ide,
            base_datos_nombre_comercial,
            version_bd,
            modo_licencia_bd,
            tipo_licencia_bd,
            herramienta_desarrollo_bd,
            tamano_actual,
            tamano_max_permitido,
            servidor_que_aloja,
            mantenimiento,
            backup_periodico,
            depuracion_automatica,
            responsable_mantenimiento,
            contiene_store_procedure,
            servidor_ejecucion_so,
            version_so
        } = req.body;
        const newLicencia = await pool.query(
            'INSERT INTO licencias (proyecto_id, herramientas_desarrollo, ide_compiladores, version_ide_comp, modo_licenciamiento_ide, base_datos_nombre_comercial, version_bd, modo_licencia_bd, tipo_licencia_bd, herramienta_desarrollo_bd, tamano_actual, tamano_max_permitido, servidor_que_aloja, mantenimiento, backup_periodico, depuracion_automatica, responsable_mantenimiento, contiene_store_procedure, servidor_ejecucion_so, version_so) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20) RETURNING *',
            [proyecto_id, herramientas_desarrollo, ide_compiladores, version_ide_comp, modo_licenciamiento_ide, base_datos_nombre_comercial, version_bd, modo_licencia_bd, tipo_licencia_bd, herramienta_desarrollo_bd, tamano_actual, tamano_max_permitido, servidor_que_aloja, mantenimiento, backup_periodico, depuracion_automatica, responsable_mantenimiento, contiene_store_procedure, servidor_ejecucion_so, version_so]
        );
        res.json(newLicencia.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.put('/api/licencias/:id',
    [
        body('proyecto_id').not().isEmpty().withMessage('El ID del proyecto es requerido'),
        body('herramientas_desarrollo').not().isEmpty().withMessage('Las herramientas de desarrollo son requeridas'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        // TODO: Add input validation
    try {
        const { id } = req.params;
        const {
            proyecto_id,
            herramientas_desarrollo,
            ide_compiladores,
            version_ide_comp,
            modo_licenciamiento_ide,
            base_datos_nombre_comercial,
            version_bd,
            modo_licencia_bd,
            tipo_licencia_bd,
            herramienta_desarrollo_bd,
            tamano_actual,
            tamano_max_permitido,
            servidor_que_aloja,
            mantenimiento,
            backup_periodico,
            depuracion_automatica,
            responsable_mantenimiento,
            contiene_store_procedure,
            servidor_ejecucion_so,
            version_so
        } = req.body;
        const updatedLicencia = await pool.query(
            'UPDATE licencias SET proyecto_id = $1, herramientas_desarrollo = $2, ide_compiladores = $3, version_ide_comp = $4, modo_licenciamiento_ide = $5, base_datos_nombre_comercial = $6, version_bd = $7, modo_licencia_bd = $8, tipo_licencia_bd = $9, herramienta_desarrollo_bd = $10, tamano_actual = $11, tamano_max_permitido = $12, servidor_que_aloja = $13, mantenimiento = $14, backup_periodico = $15, depuracion_automatica = $16, responsable_mantenimiento = $17, contiene_store_procedure = $18, servidor_ejecucion_so = $19, version_so = $20 WHERE id = $21 RETURNING *',
            [proyecto_id, herramientas_desarrollo, ide_compiladores, version_ide_comp, modo_licenciamiento_ide, base_datos_nombre_comercial, version_bd, modo_licencia_bd, tipo_licencia_bd, herramienta_desarrollo_bd, tamano_actual, tamano_max_permitido, servidor_que_aloja, mantenimiento, backup_periodico, depuracion_automatica, responsable_mantenimiento, contiene_store_procedure, servidor_ejecucion_so, version_so, id]
        );
        res.json(updatedLicencia.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.delete('/api/licencias/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM licencias WHERE id = $1', [id]);
        res.json({ msg: 'Licencia deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

// Routes for 'infraestructura'
app.get('/api/infraestructura', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 25;
        const searchTerm = req.query.search || '';
        const proyecto_id = req.query.proyecto_id;
        const offset = (page - 1) * limit;

        let query = 'SELECT * FROM infraestructura';
        let countQuery = 'SELECT COUNT(*) FROM infraestructura';
        const params = [];
        const countParams = [];
        let whereClauses = [];
        let paramIndex = 1;

        if (proyecto_id) {
            whereClauses.push(`proyecto_id = ${paramIndex++}`);
            params.push(proyecto_id);
            countParams.push(proyecto_id);
        }

        if (searchTerm) {
            whereClauses.push(`(arq_hardware ILIKE ${paramIndex} OR servidor_web ILIKE ${paramIndex})`);
            params.push(`%${searchTerm}%`);
            countParams.push(`%${searchTerm}%`);
        }

        if (whereClauses.length > 0) {
            query += ' WHERE ' + whereClauses.join(' AND ');
            countQuery += ' WHERE ' + whereClauses.join(' AND ');
        }

        query += ` ORDER BY id LIMIT ${paramIndex++} OFFSET ${paramIndex++}`; 
        params.push(limit, offset);

        const result = await pool.query(query, params);
        const totalCountResult = await pool.query(countQuery, countParams);
        const totalItems = parseInt(totalCountResult.rows[0].count);
        const totalPages = Math.ceil(totalItems / limit);

        res.json({
            data: result.rows,
            totalPages: totalPages,
            currentPage: page,
            totalItems: totalItems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.get('/api/infraestructura/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM infraestructura WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.post('/api/infraestructura', async (req, res) => {
    // TODO: Add input validation
    try {
        const {
            proyecto_id,
            arq_hardware,
            hosting_en_data_center,
            virtualizado,
            ubicacion_servidor,
            servidor_web,
            nombre_comercial_srv,
            version_srv,
            hosting_srv,
            virtualizado_srv,
            ubicacion_srv,
            escalado_srv,
            entorno_cliente_so_soportadas,
            navegadores_versiones,
            req_instalar_paq_adicionales,
            paquetes_adicionales_necesarios,
            modelo_seguridad,
            posee_entorno_test,
            test_automatico,
            ubicacion_doc_deploy
        } = req.body;
        const newInfraestructura = await pool.query(
            'INSERT INTO infraestructura (proyecto_id, arq_hardware, hosting_en_data_center, virtualizado, ubicacion_servidor, servidor_web, nombre_comercial_srv, version_srv, hosting_srv, virtualizado_srv, ubicacion_srv, escalado_srv, entorno_cliente_so_soportadas, navegadores_versiones, req_instalar_paq_adicionales, paquetes_adicionales_necesarios, modelo_seguridad, posee_entorno_test, test_automatico, ubicacion_doc_deploy) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20) RETURNING *',
            [proyecto_id, arq_hardware, hosting_en_data_center, virtualizado, ubicacion_servidor, servidor_web, nombre_comercial_srv, version_srv, hosting_srv, virtualizado_srv, ubicacion_srv, escalado_srv, entorno_cliente_so_soportadas, navegadores_versiones, req_instalar_paq_adicionales, paquetes_adicionales_necesarios, modelo_seguridad, posee_entorno_test, test_automatico, ubicacion_doc_deploy]
        );
        res.json(newInfraestructura.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.put('/api/infraestructura/:id',
    [
        body('proyecto_id').not().isEmpty().withMessage('El ID del proyecto es requerido'),
        body('arq_hardware').not().isEmpty().withMessage('La arquitectura de hardware es requerida'),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        // TODO: Add input validation
    try {
        const { id } = req.params;
        const {
            proyecto_id,
            arq_hardware,
            hosting_en_data_center,
            virtualizado,
            ubicacion_servidor,
            servidor_web,
            nombre_comercial_srv,
            version_srv,
            hosting_srv,
            virtualizado_srv,
            ubicacion_srv,
            escalado_srv,
            entorno_cliente_so_soportadas,
            navegadores_versiones,
            req_instalar_paq_adicionales,
            paquetes_adicionales_necesarios,
            modelo_seguridad,
            posee_entorno_test,
            test_automatico,
            ubicacion_doc_deploy
        } = req.body;
        const updatedInfraestructura = await pool.query(
            'UPDATE infraestructura SET proyecto_id = $1, arq_hardware = $2, hosting_en_data_center = $3, virtualizado = $4, ubicacion_servidor = $5, servidor_web = $6, nombre_comercial_srv = $7, version_srv = $8, hosting_srv = $9, virtualizado_srv = $10, ubicacion_srv = $11, escalado_srv = $12, entorno_cliente_so_soportadas = $13, navegadores_versiones = $14, req_instalar_paq_adicionales = $15, paquetes_adicionales_necesarios = $16, modelo_seguridad = $17, posee_entorno_test = $18, test_automatico = $19, ubicacion_doc_deploy = $20 WHERE id = $21 RETURNING *',
            [proyecto_id, arq_hardware, hosting_en_data_center, virtualizado, ubicacion_servidor, servidor_web, nombre_comercial_srv, version_srv, hosting_srv, virtualizado_srv, ubicacion_srv, escalado_srv, entorno_cliente_so_soportadas, navegadores_versiones, req_instalar_paq_adicionales, paquetes_adicionales_necesarios, modelo_seguridad, posee_entorno_test, test_automatico, ubicacion_doc_deploy, id]
        );
        res.json(updatedInfraestructura.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.delete('/api/infraestructura/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM infraestructura WHERE id = $1', [id]);
        res.json({ msg: 'Infraestructura deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

// Routes for 'staff_proyectos'
app.get('/api/proyectos/:id/staff', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'SELECT s.* FROM staff s JOIN staff_proyectos sp ON s.id = sp.staff_id WHERE sp.proyecto_id = $1',
            [id]
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

// Routes for 'usuarios'
app.post('/api/register', async (req, res) => {
    // TODO: Add input validation
    try {
        const { nombre, email, password, role } = req.body;
        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(password, salt);
        const newUsuario = await pool.query(
            'INSERT INTO usuarios (nombre, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING *',
            [nombre, email, password_hash, role]
        );
        res.json(newUsuario.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.post('/api/login',
    [
        body('email', 'Debe ser un email válido').isEmail(),
        body('password', 'La contraseña es requerida').exists()
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        try {
            const { email, password } = req.body;
            const user = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
            if (user.rows.length === 0) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }
            const validPassword = await bcrypt.compare(password, user.rows[0].password_hash);
            if (!validPassword) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }
            const token = jwt.sign({ id: user.rows[0].id, role: user.rows[0].role }, process.env.JWT_SECRET, { expiresIn: '1h' });
            res.json({ token });
        } catch (err) {
            console.error(err.message);
            res.status(500).json({ error: 'Server Error', details: err.message });
        }
    });

app.get('/api/usuarios', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 25;
        const searchTerm = req.query.search || '';
        const offset = (page - 1) * limit;

        let query = 'SELECT * FROM usuarios';
        let countQuery = 'SELECT COUNT(*) FROM usuarios';
        const params = [];
        const countParams = [];

        if (searchTerm) {
            query += ' WHERE nombre ILIKE $1 OR email ILIKE $2';
            countQuery += ' WHERE nombre ILIKE $1 OR email ILIKE $2';
            params.push(`%${searchTerm}%`, `%${searchTerm}%`);
            countParams.push(`%${searchTerm}%`, `%${searchTerm}%`);
        }

        query += ` ORDER BY id LIMIT ${params.length + 1} OFFSET ${params.length + 2}`;
        params.push(limit, offset);

        const result = await pool.query(query, params);
        const totalCountResult = await pool.query(countQuery, countParams);
        const totalItems = parseInt(totalCountResult.rows[0].count);
        const totalPages = Math.ceil(totalItems / limit);

        res.json({
            data: result.rows,
            totalPages: totalPages,
            currentPage: page,
            totalItems: totalItems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.get('/api/usuarios/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM usuarios WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.post('/api/usuarios', async (req, res) => {
    // TODO: Add input validation and password hashing
    try {
        const {
            nombre,
            email,
            password_hash,
            role // Add role
        } = req.body;
        const newUsuario = await pool.query(
            'INSERT INTO usuarios (nombre, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING *',
            [nombre, email, password_hash, role] // Add role
        );
        res.json(newUsuario.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.put('/api/usuarios/:id', async (req, res) => {
    // TODO: Add input validation and password hashing
    try {
        const { id } = req.params;
        const {
            nombre,
            email,
            password_hash,
            role // Add role
        } = req.body;
        const updatedUsuario = await pool.query(
            'UPDATE usuarios SET nombre = $1, email = $2, password_hash = $3, role = $4 WHERE id = $5 RETURNING *',
            [nombre, email, password_hash, role, id] // Add role
        );
        res.json(updatedUsuario.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.delete('/api/usuarios/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM usuarios WHERE id = $1', [id]);
        res.json({ msg: 'Usuario deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server Error', details: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server listening on port ${PORT}`);
});
