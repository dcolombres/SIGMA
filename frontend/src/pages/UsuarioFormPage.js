// src/pages/UsuarioFormPage.js

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';



const UsuarioFormPage = () => {
    const [usuario, setUsuario] = useState({
        nombre: '',
        email: '',
        password_hash: '',
        role: 'invitado' // Add role with default value
    });
    const [error, setError] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            const fetchUsuario = async () => {
                try {
                    const { data } = await axios.get(`${process.env.REACT_APP_API_URL}/api/usuarios/${id}`);
                    setUsuario({
                        nombre: data.nombre || '',
                        email: data.email || '',
                        password_hash: data.password_hash || '',
                        role: data.role || 'invitado'
                    });
                } catch (err) {
                    console.error("Error al obtener el usuario:", err);
                    setError('No se pudo cargar el usuario para editar.');
                }
            };
            fetchUsuario();
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUsuario(prevUsuario => ({
            ...prevUsuario,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await axios.put(`${process.env.REACT_APP_API_URL}/api/usuarios/${id}`, usuario);
            } else {
                await axios.post(`${process.env.REACT_APP_API_URL}/api/usuarios`, usuario);
            }
            navigate('/usuarios');
        } catch (err) {
            console.error("Error al guardar el usuario:", err);
            setError('No se pudo guardar el usuario.');
        }
    };

    return (
        <div className="container my-4 card p-4">
            <h2>{id ? 'Editar Usuario' : 'Crear Usuario'}</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6">
                        <div className="mb-3">
                            <label htmlFor="nombre" className="form-label">Nombre:</label>
                            <input type="text" className="form-control" id="nombre" name="nombre" value={usuario.nombre} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email:</label>
                            <input type="email" className="form-control" id="email" name="email" value={usuario.email} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="password_hash" className="form-label">Contraseña (Hash):</label>
                            <input type="text" className="form-control" id="password_hash" name="password_hash" value={usuario.password_hash} onChange={handleChange} />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="role" className="form-label">Rol:</label>
                            <select className="form-select" id="role" name="role" value={usuario.role} onChange={handleChange}>
                                <option value="administracion">Administración</option>
                                <option value="analista">Analista</option>
                                <option value="invitado">Invitado</option>
                            </select>
                        </div>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary">{id ? 'Actualizar' : 'Crear'}</button>
            </form>
        </div>
    );
};

export default UsuarioFormPage;
