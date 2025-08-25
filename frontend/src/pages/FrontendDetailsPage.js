import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import FrontendDetailsList from '../components/FrontendDetailsList';
import useDataFetcher from '../hooks/useDataFetcher';

const FrontendDetailsPage = ({ proyectoId }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const { data: frontendDetails, error, loading, totalPages, handleDelete } = useDataFetcher('frontend_details', null, currentPage, 25, searchTerm, proyectoId ? { proyecto_id: proyectoId } : {});

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleSearch = (term) => {
        setSearchTerm(term);
        setCurrentPage(1); // Reset to first page on new search
    };

    return (
        <div className="container my-4">
            <h1 className="mb-4">Gestión de Detalles de Frontend</h1>
            {error && <p className="error mb-4">{error}</p>}
            <div className="d-flex justify-content-start mb-3">
                <Link to={`/proyectos/detalles/${proyectoId}/frontend/nuevo`} className="btn btn-primary">Crear Nuevo Detalle de Frontend</Link>
            </div>
            {loading ? (
                <p>Cargando detalles de frontend...</p>
            ) : (
                <FrontendDetailsList
                    frontendDetails={frontendDetails}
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

export default FrontendDetailsPage;