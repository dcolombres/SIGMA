// src/components/InfraestructuraList.js

import React from 'react';
import { Link } from 'react-router-dom';

const InfraestructuraList = ({ infraestructura, onDelete, proyectoId }) => {
    return (
        <div className="card my-4">
            <div className="card-header">
                <h2>Infraestructura</h2>
            </div>
            <div className="card-body">
                <table className="table table-striped table-hover">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Arquitectura Hardware</th>
                            <th>Servidor Web</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {infraestructura && infraestructura.map(item => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.arq_hardware}</td>
                                <td>{item.servidor_web}</td>
                                <td>
                                    <Link to={`/proyectos/detalles/${proyectoId}/infraestructura/editar/${item.id}`} className="btn btn-warning btn-sm me-2">Editar</Link>
                                    <button onClick={() => onDelete(item.id)} className="btn btn-danger btn-sm">Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InfraestructuraList;
