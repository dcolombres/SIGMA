// src/pages/ClienteFormPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ClienteFormPage = ({ proyectoId }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [cliente, setCliente] = useState({
        proyecto_id: proyectoId || '',
        cliente: '',
        mail_cliente: '',
        cel_cliente: '',
        observacion_general: '',
        nombre_publico: '',
        nombre_interno: '',
        tipo: '',
        fecha_inicio_desarrollo: '',
        estado: '',
        dependencia_uso: '',
        uso_interno_ministerio: false,
        uso_interno_equipo_desarrollo: false,
        integraciones_afip_clave: false,
        integraciones_afip_otra: false,
        integraciones_renaper: false,
        integraciones_tad: false,
        integraciones_gde: false,
        integraciones_mi_argentina: false,
        integraciones_mectra: false,
        integraciones_mepre: false,
        integraciones_registro_pyme: false,
        integraciones_lufe: false,
        integraciones_otra: ''
    });
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            const fetchCliente = async () => {
                try {
                    const { data } = await axios.get(`${process.env.REACT_APP_API_URL}/api/clientes/${id}`);
                    setCliente({
                        proyecto_id: data.proyecto_id || proyectoId || '',
                        cliente: data.cliente || '',
                        mail_cliente: data.mail_cliente || '',
                        cel_cliente: data.cel_cliente || '',
                        observacion_general: data.observacion_general || '',
                        nombre_publico: data.nombre_publico || '',
                        nombre_interno: data.nombre_interno || '',
                        tipo: data.tipo || '',
                        fecha_inicio_desarrollo: data.fecha_inicio_desarrollo ? new Date(data.fecha_inicio_desarrollo).toISOString().split('T')[0] : '',
                        estado: data.estado || '',
                        dependencia_uso: data.dependencia_uso || '',
                        uso_interno_ministerio: data.uso_interno_ministerio || false,
                        uso_interno_equipo_desarrollo: data.uso_interno_equipo_desarrollo || false,
                        integraciones_afip_clave: data.integraciones_afip_clave || false,
                        integraciones_afip_otra: data.integraciones_afip_otra || false,
                        integraciones_renaper: data.integraciones_renaper || false,
                        integraciones_tad: data.integraciones_tad || false,
                        integraciones_gde: data.integraciones_gde || false,
                        integraciones_mi_argentina: data.integraciones_mi_argentina || false,
                        integraciones_mectra: data.integraciones_mectra || false,
                        integraciones_mepre: data.integraciones_mepre || false,
                        integraciones_registro_pyme: data.integraciones_registro_pyme || false,
                        integraciones_lufe: data.integraciones_lufe || false,
                        integraciones_otra: data.integraciones_otra || ''
                    });
                } catch (err) {
                    console.error("Error al obtener el cliente:", err);
                    setError('No se pudo cargar el cliente para editar.');
                }
            };
            fetchCliente();
        } else {
            // Si es un formulario nuevo, nos aseguramos que el proyecto_id esté seteado
            setCliente(prev => ({ ...prev, proyecto_id: proyectoId }));
        }
    }, [id, proyectoId]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setCliente(prevCliente => ({
            ...prevCliente,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await axios.put(`${process.env.REACT_APP_API_URL}/api/clientes/${id}`, cliente);
            } else {
                await axios.post(`${process.env.REACT_APP_API_URL}/api/clientes`, cliente);
            }
            navigate(`/proyectos/detalles/${proyectoId}`);
        } catch (err) {
            console.error("Error al guardar el cliente:", err);
            setError('No se pudo guardar el cliente.');
        }
    };

    return (
        <div className="container my-4 card p-4">
            <h2>{id ? 'Editar Cliente' : 'Crear Cliente'}</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="cliente" className="form-label">Cliente:</label>
                            <input type="text" className="form-control" id="cliente" name="cliente" value={cliente.cliente} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="mail_cliente" className="form-label">Email Cliente:</label>
                            <input type="email" className="form-control" id="mail_cliente" name="mail_cliente" value={cliente.mail_cliente} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="cel_cliente" className="form-label">Celular Cliente:</label>
                            <input type="text" className="form-control" id="cel_cliente" name="cel_cliente" value={cliente.cel_cliente} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="nombre_publico" className="form-label">Nombre Público:</label>
                            <input type="text" className="form-control" id="nombre_publico" name="nombre_publico" value={cliente.nombre_publico} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="nombre_interno" className="form-label">Nombre Interno:</label>
                            <input type="text" className="form-control" id="nombre_interno" name="nombre_interno" value={cliente.nombre_interno} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="tipo" className="form-label">Tipo:</label>
                            <input type="text" className="form-control" id="tipo" name="tipo" value={cliente.tipo} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="fecha_inicio_desarrollo" className="form-label">Fecha Inicio Desarrollo:</label>
                            <input type="date" className="form-control" id="fecha_inicio_desarrollo" name="fecha_inicio_desarrollo" value={cliente.fecha_inicio_desarrollo} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="estado" className="form-label">Estado:</label>
                            <input type="text" className="form-control" id="estado" name="estado" value={cliente.estado} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="dependencia_uso" className="form-label">Dependencia de Uso:</label>
                            <input type="text" className="form-control" id="dependencia_uso" name="dependencia_uso" value={cliente.dependencia_uso} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="observacion_general" className="form-label">Observación General:</label>
                            <textarea className="form-control" id="observacion_general" name="observacion_general" value={cliente.observacion_general} onChange={handleChange}></textarea>
                        </div>
                        
                        <div className="mb-3">
                            <label htmlFor="integraciones_otra" className="form-label">Integraciones Otra:</label>
                            <textarea className="form-control" id="integraciones_otra" name="integraciones_otra" value={cliente.integraciones_otra} onChange={handleChange}></textarea>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="uso_interno_ministerio" name="uso_interno_ministerio" checked={cliente.uso_interno_ministerio} onChange={handleChange} />
                            <label htmlFor="uso_interno_ministerio" className="form-check-label">Uso Interno Ministerio</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="uso_interno_equipo_desarrollo" name="uso_interno_equipo_desarrollo" checked={cliente.uso_interno_equipo_desarrollo} onChange={handleChange} />
                            <label htmlFor="uso_interno_equipo_desarrollo" className="form-check-label">Uso Interno Equipo Desarrollo</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="integraciones_afip_clave" name="integraciones_afip_clave" checked={cliente.integraciones_afip_clave} onChange={handleChange} />
                            <label htmlFor="integraciones_afip_clave" className="form-check-label">Integración AFIP Clave</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="integraciones_afip_otra" name="integraciones_afip_otra" checked={cliente.integraciones_afip_otra} onChange={handleChange} />
                            <label htmlFor="integraciones_afip_otra" className="form-check-label">Integración AFIP Otra</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="integraciones_renaper" name="integraciones_renaper" checked={cliente.integraciones_renaper} onChange={handleChange} />
                            <label htmlFor="integraciones_renaper" className="form-check-label">Integración RENAPER</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="integraciones_tad" name="integraciones_tad" checked={cliente.integraciones_tad} onChange={handleChange} />
                            <label htmlFor="integraciones_tad" className="form-check-label">Integración TAD</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="integraciones_gde" name="integraciones_gde" checked={cliente.integraciones_gde} onChange={handleChange} />
                            <label htmlFor="integraciones_gde" className="form-check-label">Integración GDE</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="integraciones_mi_argentina" name="integraciones_mi_argentina" checked={cliente.integraciones_mi_argentina} onChange={handleChange} />
                            <label htmlFor="integraciones_mi_argentina" className="form-check-label">Integración Mi Argentina</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="integraciones_mectra" name="integraciones_mectra" checked={cliente.integraciones_mectra} onChange={handleChange} />
                            <label htmlFor="integraciones_mectra" className="form-check-label">Integración MECTRA</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="integraciones_mepre" name="integraciones_mepre" checked={cliente.integraciones_mepre} onChange={handleChange} />
                            <label htmlFor="integraciones_mepre" className="form-check-label">Integración MEPRE</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="integraciones_registro_pyme" name="integraciones_registro_pyme" checked={cliente.integraciones_registro_pyme} onChange={handleChange} />
                            <label htmlFor="integraciones_registro_pyme" className="form-check-label">Integración Registro PYME</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="integraciones_lufe" name="integraciones_lufe" checked={cliente.integraciones_lufe} onChange={handleChange} />
                            <label htmlFor="integraciones_lufe" className="form-check-label">Integración LUFE</label>
                        </div>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary">{id ? 'Actualizar' : 'Crear'}</button>
            </form>
        </div>
    );
};

export default ClienteFormPage;
