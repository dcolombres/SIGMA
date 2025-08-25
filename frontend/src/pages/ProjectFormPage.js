// src/pages/ProjectFormPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const ProjectFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { hasPermission } = useAuth();

    // Estado para guardar los datos del formulario
    const [projectData, setProjectData] = useState({
        titulo_proyecto: '',
        proyecto_activo: true,
        storyline: '',
        origen_dependencia: '',
        subsecretaria_direccion: '',
        categoria: '',
        subcategoria: '',
        tier: '',
        cantidad_recursos_asignados: '',
        recursos: '',
        urls: '',
        captura: '',
        caratula: '',
        ticketera_interna: '',
        ticketera_externa: '',
    });
    const [error, setError] = useState(null);

    // useEffect se ejecuta cuando el componente se monta o cuando el `id` cambia
    useEffect(() => {
        // Si hay un ID en la URL, significa que estamos editando.
        if (id) {
            const fetchProject = async () => {
                try {
                    const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/proyectos/${id}`);
                    // Rellenamos el estado del formulario con los datos del proyecto, asegurando que no haya valores nulos
                    const fetchedData = response.data;
                    setProjectData({
                        titulo_proyecto: fetchedData.titulo_proyecto || '',
                        proyecto_activo: fetchedData.proyecto_activo !== undefined ? fetchedData.proyecto_activo : true,
                        storyline: fetchedData.storyline || '',
                        origen_dependencia: fetchedData.origen_dependencia || '',
                        subsecretaria_direccion: fetchedData.subsecretaria_direccion || '',
                        categoria: fetchedData.categoria || '',
                        subcategoria: fetchedData.subcategoria || '',
                        tier: fetchedData.tier || '',
                        cantidad_recursos_asignados: fetchedData.cantidad_recursos_asignados || '',
                        recursos: fetchedData.recursos || '',
                        urls: fetchedData.urls || '',
                        captura: fetchedData.captura || '',
                        caratula: fetchedData.caratula || '',
                        ticketera_interna: fetchedData.ticketera_interna || '',
                        ticketera_externa: fetchedData.ticketera_externa || '',
                    });
                } catch (err) {
                    console.error("Error al obtener el proyecto:", err);
                    setError('No se pudo cargar el proyecto para editar.');
                }
            };
            fetchProject();
        }
        // Si no hay ID, el formulario se mantendrá con los valores iniciales (vacíos)
    }, [id]);

    // Manejador para actualizar el estado cuando el usuario escribe en un input
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setProjectData(prevData => ({
            ...prevData,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    // Manejador para cuando se envía el formulario
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevenimos el comportamiento por defecto del formulario
        setError(null); // Limpiamos errores anteriores

        try {
            if (id) {
                // Si estábamos editando (hay ID), hacemos una petición PUT
                await axios.put(`${process.env.REACT_APP_API_URL}/api/proyectos/${id}`, projectData);
            } else {
                // Si no, es un proyecto nuevo, hacemos una petición POST
                // Eliminamos el ID del objeto projectData para que la base de datos lo genere automáticamente
                const { id, ...dataToSend } = projectData; 
                await axios.post(`${process.env.REACT_APP_API_URL}/api/proyectos`, dataToSend);
            }
            // Después de una operación exitosa, redirigimos al usuario a la página principal
            navigate('/');
        } catch (err) {
            console.error("Error al guardar el proyecto:", err);
            setError('No se pudo guardar el proyecto. Revisa los datos.');
        }
    };

    return (
        <div className="container my-4 card p-4">
            <h2>{id ? 'Editar Proyecto' : 'Crear Nuevo Proyecto'}</h2>
            {error && <p className="error">{error}</p>}
            
            <form onSubmit={handleSubmit}>
                {id && (
                    <div className="mb-3">
                        <label htmlFor="id" className="form-label">ID del Proyecto</label>
                        <input 
                            type="number" 
                            className="form-control"
                            id="id"
                            name="id" 
                            value={id} // Usamos el ID de los params para mostrarlo
                            disabled 
                        />
                    </div>
                )}
                <div className="mb-3">
                    <label htmlFor="titulo_proyecto" className="form-label">Título del Proyecto</label>
                    <input 
                        type="text" 
                        className="form-control"
                        id="titulo_proyecto"
                        name="titulo_proyecto" 
                        value={projectData.titulo_proyecto}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="storyline" className="form-label">Storyline</label>
                    <textarea 
                        className="form-control"
                        id="storyline"
                        name="storyline" 
                        value={projectData.storyline}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="origen_dependencia" className="form-label">Dependencia de Origen</label>
                    <input 
                        type="text" 
                        className="form-control"
                        id="origen_dependencia"
                        name="origen_dependencia" 
                        value={projectData.origen_dependencia}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="subsecretaria_direccion" className="form-label">Subsecretaría/Dirección</label>
                    <input 
                        type="text" 
                        className="form-control"
                        id="subsecretaria_direccion"
                        name="subsecretaria_direccion" 
                        value={projectData.subsecretaria_direccion}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="categoria" className="form-label">Categoría</label>
                    <input 
                        type="text" 
                        className="form-control"
                        id="categoria"
                        name="categoria" 
                        value={projectData.categoria}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="subcategoria" className="form-label">Subcategoría</label>
                    <input 
                        type="text" 
                        className="form-control"
                        id="subcategoria"
                        name="subcategoria" 
                        value={projectData.subcategoria}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="tier" className="form-label">Tier</label>
                    <input 
                        type="text" 
                        className="form-control"
                        id="tier"
                        name="tier" 
                        value={projectData.tier}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="cantidad_recursos_asignados" className="form-label">Cantidad de Recursos Asignados</label>
                    <input 
                        type="number" 
                        className="form-control"
                        id="cantidad_recursos_asignados"
                        name="cantidad_recursos_asignados" 
                        value={projectData.cantidad_recursos_asignados}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="recursos" className="form-label">Recursos</label>
                    <textarea 
                        className="form-control"
                        id="recursos"
                        name="recursos" 
                        value={projectData.recursos}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="urls" className="form-label">URLs</label>
                    <textarea 
                        className="form-control"
                        id="urls"
                        name="urls" 
                        value={projectData.urls}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="captura" className="form-label">Captura (URL/Ruta)</label>
                    <input 
                        type="text" 
                        className="form-control"
                        id="captura"
                        name="captura" 
                        value={projectData.captura}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="caratula" className="form-label">Carátula (URL/Ruta)</label>
                    <input 
                        type="text" 
                        className="form-control"
                        id="caratula"
                        name="caratula" 
                        value={projectData.caratula}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="ticketera_interna" className="form-label">Ticketera Interna</label>
                    <textarea 
                        className="form-control"
                        id="ticketera_interna"
                        name="ticketera_interna" 
                        value={projectData.ticketera_interna}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="ticketera_externa" className="form-label">Ticketera Externa</label>
                    <textarea 
                        className="form-control"
                        id="ticketera_externa"
                        name="ticketera_externa" 
                        value={projectData.ticketera_externa}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-check mb-3">
                    <input 
                        type="checkbox" 
                        className="form-check-input"
                        id="proyecto_activo"
                        name="proyecto_activo" 
                        checked={projectData.proyecto_activo}
                        onChange={handleChange}
                    />
                    <label htmlFor="proyecto_activo" className="form-check-label">Proyecto Activo</label>
                </div>
                <div className="d-flex justify-content-end gap-2">
                    <button type="submit" className="btn btn-primary">Guardar</button>
                    <button type="button" onClick={() => navigate('/')} className="btn btn-secondary">Cancelar</button>
                </div>
            </form>
        </div>
    );
};

export default ProjectFormPage;
