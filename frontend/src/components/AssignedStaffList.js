// src/components/AssignedStaffList.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AssignedStaffList = ({ proyectoId }) => {
    const [staff, setStaff] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAssignedStaff = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/proyectos/${proyectoId}/staff`);
                setStaff(response.data);
            } catch (err) {
                console.error("Error al obtener el personal asignado:", err);
                setError('No se pudo cargar el personal asignado.');
            } finally {
                setLoading(false);
            }
        };

        if (proyectoId) {
            fetchAssignedStaff();
        }
    }, [proyectoId]);

    if (loading) {
        return <p>Cargando personal asignado...</p>;
    }

    if (error) {
        return <p className="error">{error}</p>;
    }

    if (staff.length === 0) {
        return <p>No hay personal asignado a este proyecto.</p>;
    }

    return (
        <div className="assigned-staff-list">
            <h3>Personal Asignado</h3>
            <ul className="list-group">
                {staff.map(member => (
                    <li key={member.id} className="list-group-item">
                        {member.nombre_completo} ({member.rol})
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AssignedStaffList;
