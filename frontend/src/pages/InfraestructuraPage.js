// src/pages/InfraestructuraPage.js

import React from 'react';
import { Link } from 'react-router-dom';
import InfraestructuraList from '../components/InfraestructuraList';
import useDataFetcher from '../hooks/useDataFetcher';

const InfraestructuraPage = ({ proyectoId }) => {
    const { data: infraestructura, error, handleDelete } = useDataFetcher('infraestructura', proyectoId);

    return (
        <div className="container my-4">
            <h1 className="mb-4">Gestión de Infraestructura</h1>
            {error && <p className="error mb-4">{error}</p>}
            <div className="d-flex justify-content-start mb-3">
                <Link to={`/proyectos/detalles/${proyectoId}/infraestructura/nuevo`} className="btn btn-primary">Crear Nueva Infraestructura</Link>
            </div>
            <InfraestructuraList infraestructura={infraestructura} onDelete={handleDelete} proyectoId={proyectoId} />
        </div>
    );
};

export default InfraestructuraPage;
