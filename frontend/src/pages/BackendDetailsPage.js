import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BackendDetailsList from '../components/BackendDetailsList';
import useDataFetcher from '../hooks/useDataFetcher';

const BackendDetailsPage = ({ proyectoId }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const { data: backendDetails, error, loading, totalPages, handleDelete } = useDataFetcher('backend_details', null, currentPage, 25, searchTerm, proyectoId ? { proyecto_id: proyectoId } : {});

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleSearch = (term) => {
        setSearchTerm(term);
        setCurrentPage(1); // Reset to first page on new search
    };

    return (
        <div className="container my-4">
            <h1 className="mb-4">Gestión de Detalles de Backend</h1>
            {error && <p className="error mb-4">{error}</p>}
            <div className="d-flex justify-content-start mb-3">
                <Link to={`/proyectos/detalles/${proyectoId}/backend/nuevo`} className="btn btn-primary">Crear Nuevo Detalle de Backend</Link>
            </div>
            {loading ? (
                <p>Cargando detalles de backend...</p>
            ) : (
                <BackendDetailsList
                    backendDetails={backendDetails}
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

export default BackendDetailsPage;