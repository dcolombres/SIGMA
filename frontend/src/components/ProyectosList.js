import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProyectosList = ({ proyectos, onDelete, currentPage, totalPages, onPageChange, onSearch, searchTerm }) => {
    const { hasPermission } = useAuth();

    const handleSearchChange = (e) => {
        onSearch(e.target.value);
    };

    return (
        <div className="card my-4">
            <div className="card-header">
                <h2>Proyectos</h2>
                <div className="row">
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Buscar proyectos..."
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
                            <th>Título del Proyecto</th>
                            <th>Dependencia</th>
                            <th>Activo</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {proyectos && proyectos.map(proyecto => (
                            <tr key={proyecto.id}>
                                <td>{proyecto.id}</td>
                                <td><Link to={`/proyectos/detalles/${proyecto.id}`}>{proyecto.titulo_proyecto}</Link></td>
                                <td>{proyecto.origen_dependencia}</td>
                                <td>{proyecto.proyecto_activo ? 'Sí' : 'No'}</td>
                                <td>
                                    {hasPermission('administracion') && (
                                        <Link to={`/proyectos/editar/${proyecto.id}`} className="btn btn-warning btn-sm me-2">Editar</Link>
                                    )}
                                    {hasPermission('administracion') && (
                                        <button onClick={() => onDelete(proyecto.id)} className="btn btn-danger btn-sm">Eliminar</button>
                                    )}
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

export default ProyectosList;
