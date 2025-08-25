// src/pages/LicenciaFormPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const LicenciaFormPage = ({ proyectoId }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [licencia, setLicencia] = useState({
        proyecto_id: proyectoId || '',
        herramientas_desarrollo: '',
        ide_compiladores: '',
        version_ide_comp: '',
        modo_licenciamiento_ide: '',
        base_datos_nombre_comercial: '',
        version_bd: '',
        modo_licencia_bd: '',
        tipo_licencia_bd: '',
        herramienta_desarrollo_bd: '',
        tamano_actual: '',
        tamano_max_permitido: '',
        servidor_que_aloja: '',
        mantenimiento: '',
        backup_periodico: false,
        depuracion_automatica: false,
        responsable_mantenimiento: '',
        contiene_store_procedure: false,
        servidor_ejecucion_so: '',
        version_so: ''
    });
    const [error, setError] = useState(null);

    useEffect(() => {
        if (id) {
            const fetchLicencia = async () => {
                try {
                    const { data } = await axios.get(`${process.env.REACT_APP_API_URL}/api/licencias/${id}`);
                    setLicencia({
                        proyecto_id: data.proyecto_id || proyectoId || '',
                        herramientas_desarrollo: data.herramientas_desarrollo || '',
                        ide_compiladores: data.ide_compiladores || '',
                        version_ide_comp: data.version_ide_comp || '',
                        modo_licenciamiento_ide: data.modo_licenciamiento_ide || '',
                        base_datos_nombre_comercial: data.base_datos_nombre_comercial || '',
                        version_bd: data.version_bd || '',
                        modo_licencia_bd: data.modo_licencia_bd || '',
                        tipo_licencia_bd: data.tipo_licencia_bd || '',
                        herramienta_desarrollo_bd: data.herramienta_desarrollo_bd || '',
                        tamano_actual: data.tamano_actual || '',
                        tamano_max_permitido: data.tamano_max_permitido || '',
                        servidor_que_aloja: data.servidor_que_aloja || '',
                        mantenimiento: data.mantenimiento || '',
                        backup_periodico: data.backup_periodico || false,
                        depuracion_automatica: data.depuracion_automatica || false,
                        responsable_mantenimiento: data.responsable_mantenimiento || '',
                        contiene_store_procedure: data.contiene_store_procedure || false,
                        servidor_ejecucion_so: data.servidor_ejecucion_so || '',
                        version_so: data.version_so || ''
                    });
                } catch (err) {
                    console.error("Error al obtener la licencia:", err);
                    setError('No se pudo cargar la licencia para editar.');
                }
            };
            fetchLicencia();
        } else {
            setLicencia(prev => ({ ...prev, proyecto_id: proyectoId }));
        }
    }, [id, proyectoId]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setLicencia(prevLicencia => ({
            ...prevLicencia,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await axios.put(`${process.env.REACT_APP_API_URL}/api/licencias/${id}`, licencia);
            } else {
                await axios.post(`${process.env.REACT_APP_API_URL}/api/licencias`, licencia);
            }
            navigate(`/proyectos/detalles/${proyectoId}`);
        } catch (err) {
            console.error("Error al guardar la licencia:", err);
            setError('No se pudo guardar la licencia.');
        }
    };

    return (
        <div className="container my-4 card p-4">
            <h2>{id ? 'Editar Licencia' : 'Crear Licencia'}</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="herramientas_desarrollo" className="form-label">Herramientas de Desarrollo:</label>
                            <input type="text" className="form-control" id="herramientas_desarrollo" name="herramientas_desarrollo" value={licencia.herramientas_desarrollo} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="ide_compiladores" className="form-label">IDE Compiladores:</label>
                            <input type="text" className="form-control" id="ide_compiladores" name="ide_compiladores" value={licencia.ide_compiladores} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="version_ide_comp" className="form-label">Versión IDE Compiladores:</label>
                            <input type="text" className="form-control" id="version_ide_comp" name="version_ide_comp" value={licencia.version_ide_comp} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="modo_licenciamiento_ide" className="form-label">Modo Licenciamiento IDE:</label>
                            <input type="text" className="form-control" id="modo_licenciamiento_ide" name="modo_licenciamiento_ide" value={licencia.modo_licenciamiento_ide} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="base_datos_nombre_comercial" className="form-label">Base de Datos Nombre Comercial:</label>
                            <input type="text" className="form-control" id="base_datos_nombre_comercial" name="base_datos_nombre_comercial" value={licencia.base_datos_nombre_comercial} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="version_bd" className="form-label">Versión BD:</label>
                            <input type="text" className="form-control" id="version_bd" name="version_bd" value={licencia.version_bd} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="modo_licencia_bd" className="form-label">Modo Licencia BD:</label>
                            <input type="text" className="form-control" id="modo_licencia_bd" name="modo_licencia_bd" value={licencia.modo_licencia_bd} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="tipo_licencia_bd" className="form-label">Tipo Licencia BD:</label>
                            <input type="text" className="form-control" id="tipo_licencia_bd" name="tipo_licencia_bd" value={licencia.tipo_licencia_bd} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="herramienta_desarrollo_bd" className="form-label">Herramienta Desarrollo BD:</label>
                            <input type="text" className="form-control" id="herramienta_desarrollo_bd" name="herramienta_desarrollo_bd" value={licencia.herramienta_desarrollo_bd} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="tamano_actual" className="form-label">Tamaño Actual:</label>
                            <input type="text" className="form-control" id="tamano_actual" name="tamano_actual" value={licencia.tamano_actual} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="tamano_max_permitido" className="form-label">Tamaño Máximo Permitido:</label>
                            <input type="text" className="form-control" id="tamano_max_permitido" name="tamano_max_permitido" value={licencia.tamano_max_permitido} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="servidor_que_aloja" className="form-label">Servidor que Aloja:</label>
                            <input type="text" className="form-control" id="servidor_que_aloja" name="servidor_que_aloja" value={licencia.servidor_que_aloja} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="responsable_mantenimiento" className="form-label">Responsable Mantenimiento:</label>
                            <input type="text" className="form-control" id="responsable_mantenimiento" name="responsable_mantenimiento" value={licencia.responsable_mantenimiento} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="servidor_ejecucion_so" className="form-label">Servidor Ejecución SO:</label>
                            <input type="text" className="form-control" id="servidor_ejecucion_so" name="servidor_ejecucion_so" value={licencia.servidor_ejecucion_so} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="version_so" className="form-label">Versión SO:</label>
                            <input type="text" className="form-control" id="version_so" name="version_so" value={licencia.version_so} onChange={handleChange} />
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="mantenimiento" className="form-label">Mantenimiento:</label>
                            <textarea className="form-control" id="mantenimiento" name="mantenimiento" value={licencia.mantenimiento} onChange={handleChange}></textarea>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="backup_periodico" name="backup_periodico" checked={licencia.backup_periodico} onChange={handleChange} />
                            <label htmlFor="backup_periodico" className="form-check-label">Backup Periódico</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="depuracion_automatica" name="depuracion_automatica" checked={licencia.depuracion_automatica} onChange={handleChange} />
                            <label htmlFor="depuracion_automatica" className="form-check-label">Depuración Automática</label>
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="contiene_store_procedure" name="contiene_store_procedure" checked={licencia.contiene_store_procedure} onChange={handleChange} />
                            <label htmlFor="contiene_store_procedure" className="form-check-label">Contiene Store Procedure</label>
                        </div>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary">{id ? 'Actualizar' : 'Crear'}</button>
            </form>
        </div>
    );
};

export default LicenciaFormPage;
