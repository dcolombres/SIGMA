// src/pages/FrontendDetailFormPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const FrontendDetailFormPage = ({ proyectoId }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [frontendDetail, setFrontendDetail] = useState({
        proyecto_id: proyectoId || '',
        lenguaje_principal_frontend: '',
        framework_frontend: '',
        otras_librerias_requeridas: '',
        herramientas_desarrollo: '',
        ide_compiladores: '',
        version_ide_comp: '',
        modo_licenciamiento: ''
    });
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            const fetchFrontendDetail = async () => {
                try {
                    const { data } = await axios.get(`${process.env.REACT_APP_API_URL}/api/frontend_details/${id}`);
                    setFrontendDetail({
                        proyecto_id: data.proyecto_id || proyectoId || '',
                        lenguaje_principal_frontend: data.lenguaje_principal_frontend || '',
                        framework_frontend: data.framework_frontend || '',
                        otras_librerias_requeridas: data.otras_librerias_requeridas || '',
                        herramientas_desarrollo: data.herramientas_desarrollo || '',
                        ide_compiladores: data.ide_compiladores || '',
                        version_ide_comp: data.version_ide_comp || '',
                        modo_licenciamiento: data.modo_licenciamiento || ''
                    });
                } catch (err) {
                    console.error("Error al obtener el detalle de frontend:", err);
                    setError('No se pudo cargar el detalle de frontend para editar.');
                }
            };
            fetchFrontendDetail();
        } else {
            setFrontendDetail(prev => ({ ...prev, proyecto_id: proyectoId }));
        }
    }, [id, proyectoId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFrontendDetail(prevFrontendDetail => ({
            ...prevFrontendDetail,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await axios.put(`${process.env.REACT_APP_API_URL}/api/frontend_details/${id}`, frontendDetail);
            } else {
                await axios.post(`${process.env.REACT_APP_API_URL}/api/frontend_details`, frontendDetail);
            }
            navigate(`/proyectos/detalles/${proyectoId}`);
        } catch (err) {
            console.error("Error al guardar el detalle de frontend:", err);
            setError('No se pudo guardar el detalle de frontend.');
        }
    };

    return (
        <div className="container my-4 card p-4">
            <h2>{id ? 'Editar Detalle de Frontend' : 'Crear Detalle de Frontend'}</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="lenguaje_principal_frontend" className="form-label">Lenguaje Principal Frontend:</label>
                            <input type="text" className="form-control" id="lenguaje_principal_frontend" name="lenguaje_principal_frontend" value={frontendDetail.lenguaje_principal_frontend} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="framework_frontend" className="form-label">Framework Frontend:</label>
                            <input type="text" className="form-control" id="framework_frontend" name="framework_frontend" value={frontendDetail.framework_frontend} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="otras_librerias_requeridas" className="form-label">Otras Librerías Requeridas:</label>
                            <textarea className="form-control" id="otras_librerias_requeridas" name="otras_librerias_requeridas" value={frontendDetail.otras_librerias_requeridas} onChange={handleChange}></textarea>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="herramientas_desarrollo" className="form-label">Herramientas de Desarrollo:</label>
                            <input type="text" className="form-control" id="herramientas_desarrollo" name="herramientas_desarrollo" value={frontendDetail.herramientas_desarrollo} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="ide_compiladores" className="form-label">IDE Compiladores:</label>
                            <input type="text" className="form-control" id="ide_compiladores" name="ide_compiladores" value={frontendDetail.ide_compiladores} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="version_ide_comp" className="form-label">Versión IDE Compiladores:</label>
                            <input type="text" className="form-control" id="version_ide_comp" name="version_ide_comp" value={frontendDetail.version_ide_comp} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="modo_licenciamiento" className="form-label">Modo de Licenciamiento:</label>
                            <input type="text" className="form-control" id="modo_licenciamiento" name="modo_licenciamiento" value={frontendDetail.modo_licenciamiento} onChange={handleChange} />
                        </div>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary">{id ? 'Actualizar' : 'Crear'}</button>
            </form>
        </div>
    );
};

export default FrontendDetailFormPage;
