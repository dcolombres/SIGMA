// src/pages/TecnologiaFormPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const TecnologiaFormPage = ({ proyectoId }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [tecnologia, setTecnologia] = useState({
        proyecto_id: proyectoId || '',
        lenguaje_desarrollo: '',
        base_datos: '',
        control_versiones: '',
        tamano_bd: '',
        alojamiento_infra: '',
        label: '',
        mantenimiento_soporte: '',
        status_pmo: '',
        status_salud: '',
        changelog: '',
        ano_inicio_sistema: '',
        usuarios_internos: '',
        usuarios_externos: ''
    });
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            const fetchTecnologia = async () => {
                try {
                    const { data } = await axios.get(`${process.env.REACT_APP_API_URL}/api/tecnologias/${id}`);
                    setTecnologia({
                        proyecto_id: data.proyecto_id || proyectoId || '',
                        lenguaje_desarrollo: data.lenguaje_desarrollo || '',
                        base_datos: data.base_datos || '',
                        control_versiones: data.control_versiones || '',
                        tamano_bd: data.tamano_bd || '',
                        alojamiento_infra: data.alojamiento_infra || '',
                        label: data.label || '',
                        mantenimiento_soporte: data.mantenimiento_soporte || '',
                        status_pmo: data.status_pmo || '',
                        status_salud: data.status_salud || '',
                        changelog: data.changelog || '',
                        ano_inicio_sistema: data.ano_inicio_sistema || '',
                        usuarios_internos: data.usuarios_internos || '',
                        usuarios_externos: data.usuarios_externos || ''
                    });
                } catch (err) {
                    console.error("Error al obtener la tecnologia:", err);
                    setError('No se pudo cargar la tecnologia para editar.');
                }
            };
            fetchTecnologia();
        } else {
            setTecnologia(prev => ({ ...prev, proyecto_id: proyectoId }));
        }
    }, [id, proyectoId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTecnologia(prevTecnologia => ({
            ...prevTecnologia,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await axios.put(`${process.env.REACT_APP_API_URL}/api/tecnologias/${id}`, tecnologia);
            } else {
                await axios.post(`${process.env.REACT_APP_API_URL}/api/tecnologias`, tecnologia);
            }
            navigate(`/proyectos/detalles/${proyectoId}`);
        } catch (err) {
            console.error("Error al guardar la tecnologia:", err);
            setError('No se pudo guardar la tecnologia.');
        }
    };

    return (
        <div className="container my-4 card p-4">
            <h2>{id ? 'Editar Tecnologia' : 'Crear Tecnologia'}</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="lenguaje_desarrollo" className="form-label">Lenguaje de Desarrollo:</label>
                            <input type="text" className="form-control" id="lenguaje_desarrollo" name="lenguaje_desarrollo" value={tecnologia.lenguaje_desarrollo} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="base_datos" className="form-label">Base de Datos:</label>
                            <input type="text" className="form-control" id="base_datos" name="base_datos" value={tecnologia.base_datos} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="control_versiones" className="form-label">Control de Versiones:</label>
                            <input type="text" className="form-control" id="control_versiones" name="control_versiones" value={tecnologia.control_versiones} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="tamano_bd" className="form-label">Tamaño BD:</label>
                            <input type="text" className="form-control" id="tamano_bd" name="tamano_bd" value={tecnologia.tamano_bd} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="alojamiento_infra" className="form-label">Alojamiento Infraestructura:</label>
                            <input type="text" className="form-control" id="alojamiento_infra" name="alojamiento_infra" value={tecnologia.alojamiento_infra} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="label" className="form-label">Label:</label>
                            <input type="text" className="form-control" id="label" name="label" value={tecnologia.label} onChange={handleChange} />
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="mantenimiento_soporte" className="form-label">Mantenimiento Soporte:</label>
                            <textarea className="form-control" id="mantenimiento_soporte" name="mantenimiento_soporte" value={tecnologia.mantenimiento_soporte} onChange={handleChange}></textarea>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="status_pmo" className="form-label">Status PMO:</label>
                            <input type="text" className="form-control" id="status_pmo" name="status_pmo" value={tecnologia.status_pmo} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="status_salud" className="form-label">Status Salud:</label>
                            <input type="text" className="form-control" id="status_salud" name="status_salud" value={tecnologia.status_salud} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="changelog" className="form-label">Changelog:</label>
                            <input type="text" className="form-control" id="changelog" name="changelog" value={tecnologia.changelog} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="ano_inicio_sistema" className="form-label">Año Inicio Sistema:</label>
                            <input type="number" className="form-control" id="ano_inicio_sistema" name="ano_inicio_sistema" value={tecnologia.ano_inicio_sistema} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="usuarios_internos" className="form-label">Usuarios Internos:</label>
                            <input type="number" className="form-control" id="usuarios_internos" name="usuarios_internos" value={tecnologia.usuarios_internos} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="usuarios_externos" className="form-label">Usuarios Externos:</label>
                            <input type="number" className="form-control" id="usuarios_externos" name="usuarios_externos" value={tecnologia.usuarios_externos} onChange={handleChange} />
                        </div>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary">{id ? 'Actualizar' : 'Crear'}</button>
            </form>
        </div>
    );
};

export default TecnologiaFormPage;
