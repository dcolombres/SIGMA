import React from 'react';
import { Link } from 'react-router-dom';

const DatabaseDetailsList = ({ databaseDetails, onDelete, proyectoId, currentPage, totalPages, onPageChange, onSearch, searchTerm }) => {
    const handleSearchChange = (e) => {
        onSearch(e.target.value);
    };

    return (
        <div className="card my-4">
            <div className="card-header">
                <h2>Detalles de Base de Datos</h2>
                <div className="row">
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Buscar detalles de base de datos..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                        />
                    </div>
                </div>
            </div>
            <div className="card-body">
                <table className="table table-striped table-hover">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Base de Datos</th>
                            <th>Control de Versiones</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {databaseDetails && databaseDetails.map(detail => (
                            <tr key={detail.id}>
                                <td>{detail.id}</td>
                                <td>{detail.base_datos}</td>
                                <td>{detail.control_versiones}</td>
                                <td>
                                    <Link to={`/proyectos/detalles/${proyectoId}/database/editar/${detail.id}`} className="btn btn-warning btn-sm me-2">Editar</Link>
                                    <button onClick={() => onDelete(detail.id)} className="btn btn-danger btn-sm">Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <nav>
                    <ul className="pagination justify-content-center">
                        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                            <button className="page-link" onClick={() => onPageChange(currentPage - 1)}>Anterior</button>
                        </li>
                        {[...Array(totalPages)].map((_, i) => (
                            <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                                <button className="page-link" onClick={() => onPageChange(i + 1)}>{i + 1}</button>
                            </li>
                        ))}
                        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                            <button className="page-link" onClick={() => onPageChange(currentPage + 1)}>Siguiente</button>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    );
};

export default DatabaseDetailsList;