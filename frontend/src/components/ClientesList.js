import React from 'react';
import { Link } from 'react-router-dom';

const ClientesList = ({ clientes, onDelete, proyectoId, currentPage, totalPages, onPageChange, onSearch, searchTerm }) => {
    const handleSearchChange = (e) => {
        onSearch(e.target.value);
    };

    return (
        <div className="card my-4">
            <div className="card-header">
                <h2>Clientes</h2>
                <div className="row">
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Buscar clientes..."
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
                            <th>Cliente</th>
                            <th>Email</th>
                            <th>Teléfono</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clientes && clientes.map(cliente => (
                            <tr key={cliente.id}>
                                <td>{cliente.id}</td>
                                <td>{cliente.cliente}</td>
                                <td>{cliente.mail_cliente}</td>
                                <td>{cliente.cel_cliente}</td>
                                <td>
                                    <Link to={`/proyectos/detalles/${proyectoId}/clientes/editar/${cliente.id}`} className="btn btn-warning btn-sm me-2">Editar</Link>
                                    <button onClick={() => onDelete(cliente.id)} className="btn btn-danger btn-sm">Eliminar</button>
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

export default ClientesList;