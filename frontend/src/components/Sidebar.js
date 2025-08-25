// src/components/Sidebar.js

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import './Sidebar.css'; // Import custom sidebar styles

const Sidebar = () => {
    const location = useLocation();
    const [projectName, setProjectName] = useState('');

    const projectSections = [
        { path: 'clientes', label: 'Clientes' },
        { path: 'tecnologias', label: 'Tecnologías' },
        { path: 'backend', label: 'Backend' },
        { path: 'frontend', label: 'Frontend' },
        { path: 'database', label: 'Database' },
        { path: 'licencias', label: 'Licencias' },
        { path: 'infraestructura', label: 'Infraestructura' },
        { path: 'staff', label: 'Equipo de trabajo' },
    ];

    const match = location.pathname.match(/\/proyectos\/detalles\/(\d+)/);
    const projectId = match ? match[1] : null;

    useEffect(() => {
        if (projectId) {
            const fetchProjectName = async () => {
                try {
                    const { data } = await axios.get(`${process.env.REACT_APP_API_URL}/api/proyectos/${projectId}`);
                    setProjectName(data.titulo_proyecto);
                } catch (error) {
                    console.error('Error fetching project name:', error);
                }
            };
            fetchProjectName();
        }
    }, [projectId]);

    return (
        <div className="sidebar-container">
            <div className="sidebar-logo">
                <img src="/sigma-02.svg" alt="Logo" />
                
            </div>
            <ul className="nav nav-pills flex-column mb-auto">
    <li className="nav-item">
        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : 'text-light'}`}>Inicio</Link>
    </li>
    <li className="nav-item">
        <Link to="/proyectos" className={`nav-link ${location.pathname === '/proyectos' ? 'active' : 'text-light'}`}>Proyectos</Link>
    </li>
    <li className="nav-item">
        <Link to="/staff" className={`nav-link ${location.pathname === '/staff' ? 'active' : 'text-light'}`}>Staff</Link>
    </li>
    <div style={{ borderBottom: '1px solid white', margin: '10px 0' }} /> {/* Separador */}
    <li className="nav-item">
        <Link to="/usuarios" className={`nav-link ${location.pathname.startsWith('/usuarios') ? 'active' : 'text-light'}`}>Admin</Link>
    </li>
    {/* Sub-secciones de Proyectos si estamos en un proyecto específico */}
    {projectId && (
        <li>
            <h6 className="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-light" style={{ backgroundColor: 'black', padding: '10px' }}>
    <span className="bold-text" style={{ color: 'yellow' }}>{projectName}</span>
</h6>
            <ul className="nav flex-column mb-2">
                {projectSections.map(section => (
                    <li className="nav-item" key={section.path}>
                        <a
                            href={`#${section.path}`}
                            className={`nav-link subsection-link`}
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById(section.path)?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            {section.label}
                        </a>
                    </li>
                ))}
            </ul>
        </li>
    )}
</ul>
        </div>
    );
};

export default Sidebar;
