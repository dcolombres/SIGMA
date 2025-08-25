import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import StaffList from '../components/StaffList';
import useDataFetcher from '../hooks/useDataFetcher';

const StaffPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const { data: staff, error, loading, totalPages, handleDelete } = useDataFetcher('staff', null, currentPage, 25, searchTerm);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleSearch = (term) => {
        setSearchTerm(term);
        setCurrentPage(1); // Reset to first page on new search
    };

    return (
        <div className="container my-4">
            <h1 className="mb-4">Gestión de Personal</h1>
            {error && <p className="error mb-4">{error}</p>}
            <div className="d-flex justify-content-start mb-3">
                <Link to="/staff/nuevo" className="btn btn-primary">Agregar Nuevo Personal</Link>
            </div>
            {loading ? (
                <p>Cargando personal...</p>
            ) : (
                <StaffList
                    staff={staff}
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

export default StaffPage;