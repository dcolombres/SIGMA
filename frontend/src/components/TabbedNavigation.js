// src/components/TabbedNavigation.js

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './TabbedNavigation.css'; // Para los estilos de las solapas

const TabbedNavigation = () => {
    const location = useLocation();

    const tabs = [
        { path: '/', label: 'Inicio' },
        { path: '/usuarios', label: 'Usuarios' },
    ];

    return (
        <nav className="tab-navigation">
            {
                tabs.map((tab) => (
                    <Link 
                        key={tab.path} 
                        to={tab.path} 
                        className={`tab-item ${location.pathname === tab.path ? 'active' : ''}`}
                    >
                        {tab.label}
                    </Link>
                ))
            }
        </nav>
    );
};

export default TabbedNavigation;
