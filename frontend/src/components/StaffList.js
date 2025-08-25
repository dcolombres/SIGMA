import React from 'react';
import { Link } from 'react-router-dom';

// Componente para mostrar la lista de personal.
const StaffList = ({ staff, onDelete, currentPage, totalPages, onPageChange, onSearch, searchTerm }) => {
    const handleSearchChange = (e) => {
        onSearch(e.target.value);
    };

    return (
        <div className="card my-4">
            <div className="card-header">
                <h2>Personal</h2>
                <div className="row">
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Buscar personal..."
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
                            <th>Nombre Completo</th>
                            <th>Nombres</th>
                            <th>Apellidos</th>
                            <th>Email</th>
                            <th>Contrato</th>
                            <th>Rol</th>
                            <th>Modalidad</th>
                            <th>Activo</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Mapeamos la lista de staff a filas de la tabla */}
                        {staff && staff.map(miembro => (
                            // Usamos el email como key única, ya que en la BD es UNIQUE.
                            <tr key={miembro.id}>
                                <td>{miembro.nombre_completo}</td>
                                <td>{miembro.nombres}</td>
                                <td>{miembro.apellidos}</td>
                                <td>{miembro.email}</td>
                                <td>{miembro.contrato}</td>
                                <td>{miembro.rol}</td>
                                <td>{miembro.modalidad}</td>
                                <td>{miembro.activo ? 'Sí' : 'No'}</td>
                                <td>
                                    <Link to={`/staff/editar/${miembro.id}`} className="btn btn-warning btn-sm me-2">Editar</Link>
                                    <button onClick={() => onDelete(miembro.id)} className="btn btn-danger btn-sm">Eliminar</button>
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

export default StaffList;