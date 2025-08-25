import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DatabaseDetailsList from '../components/DatabaseDetailsList';
import useDataFetcher from '../hooks/useDataFetcher';

const DatabaseDetailsPage = ({ proyectoId }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const { data: databaseDetails, error, loading, totalPages, handleDelete } = useDataFetcher('database_details', null, currentPage, 25, searchTerm, proyectoId ? { proyecto_id: proyectoId } : {});

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleSearch = (term) => {
        setSearchTerm(term);
        setCurrentPage(1); // Reset to first page on new search
    };

    return (
        <div className="container my-4">
            <h1 className="mb-4">Gestión de Detalles de Base de Datos</h1>
            {error && <p className="error mb-4">{error}</p>}
            <div className="d-flex justify-content-start mb-3">
                <Link to={`/proyectos/detalles/${proyectoId}/database/nuevo`} className="btn btn-primary">Crear Nuevo Detalle de Base de Datos</Link>
            </div>
            {loading ? (
                <p>Cargando detalles de base de datos...</p>
            ) : (
                <DatabaseDetailsList
                    databaseDetails={databaseDetails}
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

export default DatabaseDetailsPage;