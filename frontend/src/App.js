// src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import ProjectFormPage from './pages/ProjectFormPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import ProyectosPage from './pages/ProyectosPage';
import ClientesPage from './pages/ClientesPage';
import ClienteFormPage from './pages/ClienteFormPage';
import TecnologiasPage from './pages/TecnologiasPage';
import TecnologiaFormPage from './pages/TecnologiaFormPage';
import BackendDetailsPage from './pages/BackendDetailsPage';
import BackendDetailFormPage from './pages/BackendDetailFormPage';
import FrontendDetailsPage from './pages/FrontendDetailsPage';
import FrontendDetailFormPage from './pages/FrontendDetailFormPage';
import DatabaseDetailsPage from './pages/DatabaseDetailsPage';
import DatabaseDetailFormPage from './pages/DatabaseDetailFormPage';
import LicenciasPage from './pages/LicenciasPage';
import LicenciaFormPage from './pages/LicenciaFormPage';
import InfraestructuraPage from './pages/InfraestructuraPage';
import InfraestructuraFormPage from './pages/InfraestructuraFormPage';
import UsuariosPage from './pages/UsuariosPage';
import UsuarioFormPage from './pages/UsuarioFormPage';
import StaffPage from './pages/StaffPage';
import StaffFormPage from './pages/StaffFormPage';
import TabbedNavigation from './components/TabbedNavigation';
import Sidebar from './components/Sidebar'; /* Importar el nuevo componente Sidebar */
import './App.css';

function App() {
    return (
        <Router>
            <div className="App">
                
                <div className="container-fluid">
                    <div className="row">
                        <nav id="sidebarMenu" className="col-md-3 col-lg-2 d-md-block collapse">
                            <Sidebar />
                        </nav>
                        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
                            <Routes>
                                <Route path="/" element={<DashboardPage />} />
                                <Route path="/proyectos" element={<ProyectosPage />} />
                                <Route path="/proyectos/nuevo" element={<ProjectFormPage />} />
                                <Route path="/proyectos/editar/:id" element={<ProjectFormPage />} />
                                <Route path="/proyectos/detalles/:id/*" element={<ProjectDetailsPage />} />
                                <Route path="/usuarios" element={<UsuariosPage />} />
                                <Route path="/usuarios/nuevo" element={<UsuarioFormPage />} />
                                <Route path="/usuarios/editar/:id" element={<UsuarioFormPage />} />
                                <Route path="/staff" element={<StaffPage />} />
                                <Route path="/staff/nuevo" element={<StaffFormPage />} />
                                <Route path="/staff/editar/:id" element={<StaffFormPage />} />
                            </Routes>
                        </main>
                    </div>
                </div>
                <footer className="App-footer">
                    <p>SIGMA - Sistema Integral de Gestión y Monitoreo de Activos | Copyright 2025 | <a href="/changelog.md" target="_blank" rel="noopener noreferrer" style={{fontSize: '0.8rem', color: 'white'}}>version 0.0.3</a></p>
                </footer>
            </div>
        </Router>
    );
}

export default App;
