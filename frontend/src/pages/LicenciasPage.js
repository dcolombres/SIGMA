import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LicenciasList from '../components/LicenciasList';
import useDataFetcher from '../hooks/useDataFetcher';

const LicenciasPage = ({ proyectoId }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const { data: licencias, error, loading, totalPages, handleDelete } = useDataFetcher('licencias', null, currentPage, 25, searchTerm, proyectoId ? { proyecto_id: proyectoId } : {});

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleSearch = (term) => {
        setSearchTerm(term);
        setCurrentPage(1); // Reset to first page on new search
    };

    return (
        <div className="container my-4">
            <h1 className="mb-4">Gestión de Licencias</h1>
            {error && <p className="error mb-4">{error}</p>}
            <div className="d-flex justify-content-start mb-3">
                <Link to={`/proyectos/detalles/${proyectoId}/licencias/nuevo`} className="btn btn-primary">Crear Nueva Licencia</Link>
            </div>
            {loading ? (
                <p>Cargando licencias...</p>
            ) : (
                <LicenciasList
                    licencias={licencias}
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

export default LicenciasPage;