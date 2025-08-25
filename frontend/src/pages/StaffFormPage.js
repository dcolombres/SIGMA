// src/pages/StaffFormPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const StaffFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [staff, setStaff] = useState({
        nombre_completo: '',
        contrato: '',
        rol: '',
        nombres: '',
        apellidos: '',
        activo: true,
        comentario: '',
        modalidad: '',
        experiencia: '',
        origen: '',
        email: '',
        skills: '',
        desempeno_ley_dto: '',
        hhee: '',
        ur: '',
        coordinacion: '',
        presencialidad: '',
        cumpleanos: '',
        edad: '',
        proyectos_asignados: [] // Initialize proyectos_asignados as an empty array
    });
    const [allProjects, setAllProjects] = useState([]); // New state for all projects
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAllProjects = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/proyectos`);
                setAllProjects(response.data);
            } catch (err) {
                console.error("Error al obtener todos los proyectos:", err);
                setError('No se pudieron cargar los proyectos disponibles.');
            }
        };
        fetchAllProjects();

        if (id) {
            const fetchStaff = async () => {
                try {
                    const { data } = await axios.get(`${process.env.REACT_APP_API_URL}/api/staff/${id}`);
                    setStaff({
                        nombre_completo: data.nombre_completo || '',
                        contrato: data.contrato || '',
                        rol: data.rol || '',
                        nombres: data.nombres || '',
                        apellidos: data.apellidos || '',
                        activo: data.activo || false,
                        comentario: data.comentario || '',
                        modalidad: data.modalidad || '',
                        experiencia: data.experiencia || '',
                        origen: data.origen || '',
                        email: data.email || '',
                        skills: data.skills || '',
                        desempeno_ley_dto: data.desempeno_ley_dto || '',
                        hhee: data.hhee || '',
                        ur: data.ur || '',
                        coordinacion: data.coordinacion || '',
                        presencialidad: data.presencialidad || '',
                        cumpleanos: data.cumpleanos ? new Date(data.cumpleanos).toISOString().split('T')[0] : '',
                        edad: data.edad || '',
                        proyectos_asignados: data.proyectos_asignados || [] // Pre-fill assigned projects
                    });
                } catch (err) {
                    console.error("Error al obtener el personal:", err);
                    setError('No se pudo cargar el personal para editar.');
                }
            };
            fetchStaff();
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setStaff(prevStaff => ({
            ...prevStaff,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        const fullNombreCompleto = `${staff.nombres || ''} ${staff.apellidos || ''}`.trim();
        let calculatedEdad = '';
        if (staff.cumpleanos) {
            const birthDate = new Date(staff.cumpleanos);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            calculatedEdad = age;
        }

        const staffToSend = {
            ...staff,
            nombre_completo: fullNombreCompleto,
            edad: calculatedEdad,
        };

        try {
            if (id) {
                await axios.put(`${process.env.REACT_APP_API_URL}/api/staff/${id}`, staffToSend);
            } else {
                await axios.post(`${process.env.REACT_APP_API_URL}/api/staff`, staffToSend);
            }
            navigate('/staff');
        } catch (err) {
            console.error("Error al guardar el personal:", err);
            setError('No se pudo guardar el personal.');
        }
    };

    return (
        <div className="container my-4 card p-4">
            <h2>{id ? 'Editar Personal' : 'Agregar Personal'}</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="contrato" className="form-label">Contrato:</label>
                            <input type="text" className="form-control" id="contrato" name="contrato" value={staff.contrato} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="rol" className="form-label">Rol:</label>
                            <input type="text" className="form-control" id="rol" name="rol" value={staff.rol} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="nombres" className="form-label">Nombres:</label>
                            <input type="text" className="form-control" id="nombres" name="nombres" value={staff.nombres} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="apellidos" className="form-label">Apellidos:</label>
                            <input type="text" className="form-control" id="apellidos" name="apellidos" value={staff.apellidos} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="comentario" className="form-label">Comentario:</label>
                            <textarea className="form-control" id="comentario" name="comentario" value={staff.comentario} onChange={handleChange}></textarea>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="modalidad" className="form-label">Modalidad:</label>
                            <input type="text" className="form-control" id="modalidad" name="modalidad" value={staff.modalidad} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="experiencia" className="form-label">Experiencia:</label>
                            <input type="text" className="form-control" id="experiencia" name="experiencia" value={staff.experiencia} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="origen" className="form-label">Origen:</label>
                            <input type="text" className="form-control" id="origen" name="origen" value={staff.origen} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email:</label>
                            <input type="email" className="form-control" id="email" name="email" value={staff.email} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="skills" className="form-label">Skills:</label>
                            <textarea className="form-control" id="skills" name="skills" value={staff.skills} onChange={handleChange}></textarea>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="proyectos_asignados" className="form-label">Proyectos Asignados ({staff.proyectos_asignados.length} seleccionados):</label>
                            <select
                                multiple
                                className="form-control"
                                id="proyectos_asignados"
                                name="proyectos_asignados"
                                value={staff.proyectos_asignados}
                                onChange={(e) => {
                                    const selectedOptions = Array.from(e.target.options)
                                        .filter(option => option.selected)
                                        .map(option => parseInt(option.value));
                                    setStaff(prevStaff => ({
                                        ...prevStaff,
                                        proyectos_asignados: selectedOptions,
                                    }));
                                }}
                            >
                                {allProjects.map(project => (
                                    <option key={project.id} value={project.id}>
                                        {project.id} - {project.titulo_proyecto}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="desempeno_ley_dto" className="form-label">Desempeño Ley DTO:</label>
                            <input type="text" className="form-control" id="desempeno_ley_dto" name="desempeno_ley_dto" value={staff.desempeno_ley_dto} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="hhee" className="form-label">HH.EE.:</label>
                            <input type="text" className="form-control" id="hhee" name="hhee" value={staff.hhee} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="ur" className="form-label">UR:</label>
                            <input type="text" className="form-control" id="ur" name="ur" value={staff.ur} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="coordinacion" className="form-label">Coordinación:</label>
                            <input type="text" className="form-control" id="coordinacion" name="coordinacion" value={staff.coordinacion} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="presencialidad" className="form-label">Presencialidad:</label>
                            <input type="text" className="form-control" id="presencialidad" name="presencialidad" value={staff.presencialidad} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="cumpleanos" className="form-label">Cumpleaños:</label>
                            <input type="date" className="form-control" id="cumpleanos" name="cumpleanos" value={staff.cumpleanos} onChange={handleChange} />
                        </div>

                        <div className="form-check mb-3">
                            <input type="checkbox" className="form-check-input" id="activo" name="activo" checked={staff.activo} onChange={handleChange} />
                            <label htmlFor="activo" className="form-check-label">Activo</label>
                        </div>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary">{id ? 'Actualizar' : 'Crear'}</button>
            </form>
        </div>
    );
};

export default StaffFormPage;
