// src/pages/DatabaseDetailFormPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const DatabaseDetailFormPage = ({ proyectoId }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [databaseDetail, setDatabaseDetail] = useState({
        proyecto_id: proyectoId || '',
        base_datos: '',
        control_versiones: '',
        tamano_bd: '',
        alojamiento_infra: '',
        label: '',
        usuarios_internos: '',
        usuarios_externos: ''
    });
    const [error, setError] = useState(null);

        useEffect(() => {
        const fetchDatabaseDetail = async () => {
            if (id) {
                try {
                    const { data } = await axios.get(`${process.env.REACT_APP_API_URL}/api/database_details/${id}`);
                    setDatabaseDetail(data);
                } catch (err) {
                    console.error("Error al obtener el detalle de base de datos:", err);
                    setError('No se pudo cargar el detalle de base de datos para editar.');
                }
            } else {
                setDatabaseDetail(prev => ({ ...prev, proyecto_id: proyectoId }));
            }
        };

        fetchDatabaseDetail();
    }, [id, proyectoId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDatabaseDetail(prevDatabaseDetail => ({
            ...prevDatabaseDetail,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await axios.put(`${process.env.REACT_APP_API_URL}/api/database_details/${id}`, databaseDetail);
            } else {
                await axios.post(`${process.env.REACT_APP_API_URL}/api/database_details`, databaseDetail);
            }
            navigate(`/proyectos/detalles/${proyectoId}`);
        } catch (err) {
            console.error("Error al guardar el detalle de base de datos:", err);
            setError('No se pudo guardar el detalle de base de datos.');
        }
    };

    return (
        <div className="container my-4 card p-4">
            <h2>{id ? 'Editar Detalle de Base de Datos' : 'Crear Detalle de Base de Datos'}</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="base_datos" className="form-label">Base de Datos:</label>
                            <input type="text" className="form-control" id="base_datos" name="base_datos" value={databaseDetail.base_datos} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="control_versiones" className="form-label">Control de Versiones:</label>
                            <input type="text" className="form-control" id="control_versiones" name="control_versiones" value={databaseDetail.control_versiones} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="tamano_bd" className="form-label">Tamaño BD:</label>
                            <input type="text" className="form-control" id="tamano_bd" name="tamano_bd" value={databaseDetail.tamano_bd} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="alojamiento_infra" className="form-label">Alojamiento Infraestructura:</label>
                            <input type="text" className="form-control" id="alojamiento_infra" name="alojamiento_infra" value={databaseDetail.alojamiento_infra} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="label" className="form-label">Label:</label>
                            <input type="text" className="form-control" id="label" name="label" value={databaseDetail.label} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="usuarios_internos" className="form-label">Usuarios Internos:</label>
                            <input type="number" className="form-control" id="usuarios_internos" name="usuarios_internos" value={databaseDetail.usuarios_internos} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="usuarios_externos" className="form-label">Usuarios Externos:</label>
                            <input type="number" className="form-control" id="usuarios_externos" name="usuarios_externos" value={databaseDetail.usuarios_externos} onChange={handleChange} />
                        </div>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary">{id ? 'Actualizar' : 'Crear'}</button>
            </form>
        </div>
    );
};

export default DatabaseDetailFormPage;
