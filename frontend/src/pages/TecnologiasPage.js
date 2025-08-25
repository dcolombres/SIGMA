import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TecnologiasList from '../components/TecnologiasList';
import useDataFetcher from '../hooks/useDataFetcher';

const TecnologiasPage = ({ proyectoId }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const { data: tecnologias, error, loading, totalPages, handleDelete } = useDataFetcher('tecnologias', null, currentPage, 25, searchTerm, proyectoId ? { proyecto_id: proyectoId } : {});

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleSearch = (term) => {
        setSearchTerm(term);
        setCurrentPage(1); // Reset to first page on new search
    };

    return (
        <div className="container my-4">
            <h1 className="mb-4">Gestión de Tecnologias</h1>
            {error && <p className="error mb-4">{error}</p>}
            <div className="d-flex justify-content-start mb-3">
                <Link to={`/proyectos/detalles/${proyectoId}/tecnologias/nuevo`} className="btn btn-primary">Crear Nueva Tecnologia</Link>
            </div>
            {loading ? (
                <p>Cargando tecnologias...</p>
            ) : (
                <TecnologiasList
                    tecnologias={tecnologias}
                    onDelete={handleDelete}
                    proyectoId={proyectoId}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    onSearch={handleSearch}
                    searchTerm={searchTerm}
                />
            )}
        </div>
    );
};

export default TecnologiasPage;