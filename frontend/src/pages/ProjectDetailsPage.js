// src/pages/ProjectDetailsPage.js

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

// Importar los componentes de las sub-secciones
import ClientesPage from './ClientesPage';
import TecnologiasPage from './TecnologiasPage';
import BackendDetailsPage from './BackendDetailsPage';
import FrontendDetailsPage from './FrontendDetailsPage';
import DatabaseDetailsPage from './DatabaseDetailsPage';
import LicenciasPage from './LicenciasPage';
import InfraestructuraPage from './InfraestructuraPage';
import ClienteFormPage from './ClienteFormPage';
import TecnologiaFormPage from './TecnologiaFormPage';
import BackendDetailFormPage from './BackendDetailFormPage';
import FrontendDetailFormPage from './FrontendDetailFormPage';
import DatabaseDetailFormPage from './DatabaseDetailFormPage';
import LicenciaFormPage from './LicenciaFormPage';
import InfraestructuraFormPage from './InfraestructuraFormPage';
import AssignedStaffList from '../components/AssignedStaffList';


const ProjectDetailsPage = () => {
    const { id } = useParams(); // Obtener el ID del proyecto de la URL
    const [project, setProject] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/proyectos/${id}`);
                setProject(response.data);
            } catch (err) {
                console.error("Error al obtener los detalles del proyecto:", err);
                setError('No se pudo cargar el proyecto.');
            }
        };
        fetchProject();
    }, [id]);

    if (error) {
        return <p className="error">{error}</p>;
    }

    if (!project) {
        return <p>Cargando proyecto...</p>;
    }

    return (
        <div className="container my-4">
            <h1 className="mb-3">Detalles del Proyecto: {project.titulo_proyecto}</h1>
            <p className="mb-2"><strong>ID:</strong> {project.id}</p>
            <p className="mb-4"><strong>Descripción:</strong> {project.storyline}</p>
            
            <div id="clientes" className="card p-4 mb-4">
                <h2>Clientes</h2>
                <ClientesPage proyectoId={id} />
            </div>

            <div id="tecnologias" className="card p-4 mb-4">
                <h2>Tecnologías</h2>
                <TecnologiasPage proyectoId={id} />
            </div>

            <div id="backend" className="card p-4 mb-4">
                <h2>Backend</h2>
                <BackendDetailsPage proyectoId={id} />
            </div>

            <div id="frontend" className="card p-4 mb-4">
                <h2>Frontend</h2>
                <FrontendDetailsPage proyectoId={id} />
            </div>

            <div id="database" className="card p-4 mb-4">
                <h2>Base de Datos</h2>
                <DatabaseDetailsPage proyectoId={id} />
            </div>

            <div id="licencias" className="card p-4 mb-4">
                <h2>Licencias</h2>
                <LicenciasPage proyectoId={id} />
            </div>

            <div id="infraestructura" className="card p-4 mb-4">
                <h2>Infraestructura</h2>
                <InfraestructuraPage proyectoId={id} />
            </div>

            <div id="staff" className="card p-4 mb-4">
                <h2>Equipo de trabajo</h2>
                <AssignedStaffList proyectoId={id} />
            </div>
        </div>
    );
};

export default ProjectDetailsPage;
