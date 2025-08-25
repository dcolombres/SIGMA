// src/pages/BackendDetailFormPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BackendDetailFormPage = ({ proyectoId }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [backendDetail, setBackendDetail] = useState({
        proyecto_id: proyectoId || '',
        lenguaje_principal_bckend: '',
        version_utilizada: '',
        lenguaje_secundario: '',
        framework_bckend: '',
        otras_librerias: ''
    });
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            const fetchBackendDetail = async () => {
                try {
                    const { data } = await axios.get(`${process.env.REACT_APP_API_URL}/api/backend_details/${id}`);
                    setBackendDetail({
                        proyecto_id: data.proyecto_id || proyectoId || '',
                        lenguaje_principal_bckend: data.lenguaje_principal_bckend || '',
                        version_utilizada: data.version_utilizada || '',
                        lenguaje_secundario: data.lenguaje_secundario || '',
                        framework_bckend: data.framework_bckend || '',
                        otras_librerias: data.otras_librerias || ''
                    });
                } catch (err) {
                    console.error("Error al obtener el detalle de backend:", err);
                    setError('No se pudo cargar el detalle de backend para editar.');
                }
            };
            fetchBackendDetail();
        } else {
            setBackendDetail(prev => ({ ...prev, proyecto_id: proyectoId }));
        }
    }, [id, proyectoId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBackendDetail(prevBackendDetail => ({
            ...prevBackendDetail,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await axios.put(`${process.env.REACT_APP_API_URL}/api/backend_details/${id}`, backendDetail);
            } else {
                await axios.post(`${process.env.REACT_APP_API_URL}/api/backend_details`, backendDetail);
            }
            navigate(`/proyectos/detalles/${proyectoId}`);
        } catch (err) {
            console.error("Error al guardar el detalle de backend:", err);
            setError('No se pudo guardar el detalle de backend.');
        }
    };

    return (
        <div className="container my-4 card p-4">
            <h2>{id ? 'Editar Detalle de Backend' : 'Crear Detalle de Backend'}</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="lenguaje_principal_bckend" className="form-label">Lenguaje Principal Backend:</label>
                            <input type="text" className="form-control" id="lenguaje_principal_bckend" name="lenguaje_principal_bckend" value={backendDetail.lenguaje_principal_bckend} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="version_utilizada" className="form-label">Versión Utilizada:</label>
                            <input type="text" className="form-control" id="version_utilizada" name="version_utilizada" value={backendDetail.version_utilizada} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="lenguaje_secundario" className="form-label">Lenguaje Secundario:</label>
                            <input type="text" className="form-control" id="lenguaje_secundario" name="lenguaje_secundario" value={backendDetail.lenguaje_secundario} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="framework_bckend" className="form-label">Framework Backend:</label>
                            <input type="text" className="form-control" id="framework_bckend" name="framework_bckend" value={backendDetail.framework_bckend} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="otras_librerias" className="form-label">Otras Librerías:</label>
                            <textarea className="form-control" id="otras_librerias" name="otras_librerias" value={backendDetail.otras_librerias} onChange={handleChange}></textarea>
                        </div>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary">{id ? 'Actualizar' : 'Crear'}</button>
            </form>
        </div>
    );
};

export default BackendDetailFormPage;
