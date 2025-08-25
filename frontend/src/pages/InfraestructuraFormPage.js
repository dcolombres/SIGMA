// src/pages/InfraestructuraFormPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const InfraestructuraFormPage = ({ proyectoId }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [infraestructura, setInfraestructura] = useState({
        proyecto_id: proyectoId || '',
        arq_hardware: '',
        hosting_en_data_center: false,
        virtualizado: false,
        ubicacion_servidor: '',
        servidor_web: '',
        nombre_comercial_srv: '',
        version_srv: '',
        hosting_srv: false,
        virtualizado_srv: false,
        ubicacion_srv: '',
        escalado_srv: '',
        entorno_cliente_so_soportadas: '',
        navegadores_versiones: '',
        req_instalar_paq_adicionales: false,
        paquetes_adicionales_necesarios: '',
        modelo_seguridad: '',
        posee_entorno_test: false,
        test_automatico: false,
        ubicacion_doc_deploy: ''
    });
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            const fetchInfraestructura = async () => {
                try {
                    const { data } = await axios.get(`${process.env.REACT_APP_API_URL}/api/infraestructura/${id}`);
                    setInfraestructura({
                        proyecto_id: data.proyecto_id || proyectoId || '',
                        arq_hardware: data.arq_hardware || '',
                        hosting_en_data_center: data.hosting_en_data_center || false,
                        virtualizado: data.virtualizado || false,
                        ubicacion_servidor: data.ubicacion_servidor || '',
                        servidor_web: data.servidor_web || '',
                        nombre_comercial_srv: data.nombre_comercial_srv || '',
                        version_srv: data.version_srv || '',
                        hosting_srv: data.hosting_srv || false,
                        virtualizado_srv: data.virtualizado_srv || false,
                        ubicacion_srv: data.ubicacion_srv || '',
                        escalado_srv: data.escalado_srv || '',
                        entorno_cliente_so_soportadas: data.entorno_cliente_so_soportadas || '',
                        navegadores_versiones: data.navegadores_versiones || '',
                        req_instalar_paq_adicionales: data.req_instalar_paq_adicionales || false,
                        paquetes_adicionales_necesarios: data.paquetes_adicionales_necesarios || '',
                        modelo_seguridad: data.modelo_seguridad || '',
                        posee_entorno_test: data.posee_entorno_test || false,
                        test_automatico: data.test_automatico || false,
                        ubicacion_doc_deploy: data.ubicacion_doc_deploy || ''
                    });
                } catch (err) {
                    console.error("Error al obtener la infraestructura:", err);
                    setError('No se pudo cargar la infraestructura para editar.');
                }
            };
            fetchInfraestructura();
        } else {
            setInfraestructura(prev => ({ ...prev, proyecto_id: proyectoId }));
        }
    }, [id, proyectoId]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setInfraestructura(prevInfraestructura => ({
            ...prevInfraestructura,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await axios.put(`${process.env.REACT_APP_API_URL}/api/infraestructura/${id}`, infraestructura);
            } else {
                await axios.post(`${process.env.REACT_APP_API_URL}/api/infraestructura`, infraestructura);
            }
            navigate(`/proyectos/detalles/${proyectoId}`);
        } catch (err) {
            console.error("Error al guardar la infraestructura:", err);
            setError('No se pudo guardar la infraestructura.');
        }
    };

    return (
        <div className="container my-4 card p-4">
            <h2>{id ? 'Editar Infraestructura' : 'Crear Infraestructura'}</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="arq_hardware" className="form-label">Arquitectura Hardware:</label>
                            <input type="text" className="form-control" id="arq_hardware" name="arq_hardware" value={infraestructura.arq_hardware} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="ubicacion_servidor" className="form-label">Ubicación Servidor:</label>
                            <input type="text" className="form-control" id="ubicacion_servidor" name="ubicacion_servidor" value={infraestructura.ubicacion_servidor} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="servidor_web" className="form-label">Servidor Web:</label>
                            <input type="text" className="form-control" id="servidor_web" name="servidor_web" value={infraestructura.servidor_web} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="nombre_comercial_srv" className="form-label">Nombre Comercial Servidor:</label>
                            <input type="text" className="form-control" id="nombre_comercial_srv" name="nombre_comercial_srv" value={infraestructura.nombre_comercial_srv} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="version_srv" className="form-label">Versión Servidor:</label>
                            <input type="text" className="form-control" id="version_srv" name="version_srv" value={infraestructura.version_srv} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="ubicacion_srv" className="form-label">Ubicación Servidor:</label>
                            <input type="text" className="form-control" id="ubicacion_srv" name="ubicacion_srv" value={infraestructura.ubicacion_srv} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="escalado_srv" className="form-label">Escalado Servidor:</label>
                            <input type="text" className="form-control" id="escalado_srv" name="escalado_srv" value={infraestructura.escalado_srv} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="ubicacion_doc_deploy" className="form-label">Ubicación Documentación Deploy:</label>
                            <input type="text" className="form-control" id="ubicacion_doc_deploy" name="ubicacion_doc_deploy" value={infraestructura.ubicacion_doc_deploy} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="entorno_cliente_so_soportadas" className="form-label">Entorno Cliente SO Soportadas:</label>
                            <textarea className="form-control" id="entorno_cliente_so_soportadas" name="entorno_cliente_so_soportadas" value={infraestructura.entorno_cliente_so_soportadas} onChange={handleChange}></textarea>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="navegadores_versiones" className="form-label">Navegadores y Versiones:</label>
                            <textarea className="form-control" id="navegadores_versiones" name="navegadores_versiones" value={infraestructura.navegadores_versiones} onChange={handleChange}></textarea>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="paquetes_adicionales_necesarios" className="form-label">Paquetes Adicionales Necesarios:</label>
                            <textarea className="form-control" id="paquetes_adicionales_necesarios" name="paquetes_adicionales_necesarios" value={infraestructura.paquetes_adicionales_necesarios} onChange={handleChange}></textarea>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="modelo_seguridad" className="form-label">Modelo de Seguridad:</label>
                            <textarea className="form-control" id="modelo_seguridad" name="modelo_seguridad" value={infraestructura.modelo_seguridad} onChange={handleChange}></textarea>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="hosting_en_data_center" name="hosting_en_data_center" checked={infraestructura.hosting_en_data_center} onChange={handleChange} />
                            <label htmlFor="hosting_en_data_center" className="form-check-label">Hosting en Data Center</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="virtualizado" name="virtualizado" checked={infraestructura.virtualizado} onChange={handleChange} />
                            <label htmlFor="virtualizado" className="form-check-label">Virtualizado</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="hosting_srv" name="hosting_srv" checked={infraestructura.hosting_srv} onChange={handleChange} />
                            <label htmlFor="hosting_srv" className="form-check-label">Hosting Servidor</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="virtualizado_srv" name="virtualizado_srv" checked={infraestructura.virtualizado_srv} onChange={handleChange} />
                            <label htmlFor="virtualizado_srv" className="form-check-label">Virtualizado Servidor</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="req_instalar_paq_adicionales" name="req_instalar_paq_adicionales" checked={infraestructura.req_instalar_paq_adicionales} onChange={handleChange} />
                            <label htmlFor="req_instalar_paq_adicionales" className="form-check-label">Requiere Instalar Paquetes Adicionales</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="posee_entorno_test" name="posee_entorno_test" checked={infraestructura.posee_entorno_test} onChange={handleChange} />
                            <label htmlFor="posee_entorno_test" className="form-check-label">Posee Entorno de Test</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="test_automatico" name="test_automatico" checked={infraestructura.test_automatico} onChange={handleChange} />
                            <label htmlFor="test_automatico" className="form-check-label">Test Automático</label>
                        </div>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary">{id ? 'Actualizar' : 'Crear'}</button>
            </form>
        </div>
    );
};

export default InfraestructuraFormPage;
