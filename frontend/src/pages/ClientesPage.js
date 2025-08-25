import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ClientesList from '../components/ClientesList';
import useDataFetcher from '../hooks/useDataFetcher';

const ClientesPage = ({ proyectoId }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const { data: clientes, error, loading, totalPages, handleDelete } = useDataFetcher('clientes', null, currentPage, 25, searchTerm, proyectoId ? { proyecto_id: proyectoId } : {});

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleSearch = (term) => {
        setSearchTerm(term);
        setCurrentPage(1); // Reset to first page on new search
    };

    return (
        <div className="container my-4">
            <h1 className="mb-4">Gestión de Clientes</h1>
            {error && <p className="error mb-4">{error}</p>}
            <div className="d-flex justify-content-start mb-3">
                <Link to={`/proyectos/detalles/${proyectoId}/clientes/nuevo`} className="btn btn-primary">Crear Nuevo Cliente</Link>
            </div>
            {loading ? (
                <p>Cargando clientes...</p>
            ) : (
                <ClientesList
                    clientes={clientes}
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

export default ClientesPage;