// src/pages/UsuariosPage.js

import React from 'react';
import { Link } from 'react-router-dom';
import UsuariosList from '../components/UsuariosList';
import useDataFetcher from '../hooks/useDataFetcher';

const UsuariosPage = () => {
    const { data: usuarios, error, handleDelete } = useDataFetcher('usuarios');

    return (
        <div className="container my-4">
            <h1 className="mb-4">Gestión de Usuarios</h1>
            {error && <p className="error mb-4">{error}</p>}
            <div className="d-flex justify-content-start mb-3">
                <Link to="/usuarios/nuevo" className="btn btn-primary">Crear Nuevo Usuario</Link>
            </div>
            <UsuariosList usuarios={usuarios} onDelete={handleDelete} />
        </div>
    );
};

export default UsuariosPage;
