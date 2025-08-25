// src/components/UsuariosList.js

import React from 'react';
import { Link } from 'react-router-dom';

const UsuariosList = ({ usuarios, onDelete }) => {
    return (
        <div className="card my-4">
            <div className="card-header">
                <h2>Usuarios</h2>
            </div>
            <div className="card-body">
                <table className="table table-striped table-hover">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Email</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios && usuarios.map(usuario => (
                            <tr key={usuario.id}>
                                <td>{usuario.id}</td>
                                <td>{usuario.nombre}</td>
                                <td>{usuario.email}</td>
                                <td>
                                    <Link to={`/usuarios/editar/${usuario.id}`} className="btn btn-warning btn-sm me-2">Editar</Link>
                                    <button onClick={() => onDelete(usuario.id)} className="btn btn-danger btn-sm">Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UsuariosList;
