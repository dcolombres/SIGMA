import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ProyectosList from '../components/ProyectosList';
import { useAuth } from '../context/AuthContext';
import useDataFetcher from '../hooks/useDataFetcher';

const ProyectosPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const { data: proyectos, error, loading, totalPages, handleDelete } = useDataFetcher('proyectos', null, currentPage, 25, searchTerm);
    const { hasPermission } = useAuth();

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleSearch = (term) => {
        setSearchTerm(term);
        setCurrentPage(1); // Reset to first page on new search
    };

    return (
        <div className="container my-4">
            <h1 className="mb-4">Gestión de Proyectos</h1>
            {error && <p className="error mb-4">{error}</p>}
            
            <div className="d-flex justify-content-start mb-3">
                {hasPermission('administracion') && (
                    <Link to="/proyectos/nuevo" className="btn btn-primary">Crear Nuevo Proyecto</Link>
                )}
            </div>

            {loading ? (
                <p>Cargando proyectos...</p>
            ) : (
                <ProyectosList
                    proyectos={proyectos}
                    onDelete={handleDelete}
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

export default ProyectosPage;