import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bar, Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const DashboardPage = () => {
    const [projectData, setProjectData] = useState({
        category: { labels: [], datasets: [] },
        tier: { labels: [], datasets: [] },
        active: { labels: [], datasets: [] },
    });
    const [error, setError] = useState(null);

    const fetchData = async () => {
        try {
            const proyectosRes = await axios.get(`${process.env.REACT_APP_API_URL}/api/proyectos`);
            const proyectos = proyectosRes.data;

            // Process data for Projects by Category
            const categoryCounts = {};
            proyectos.forEach(p => {
                const category = p.categoria || 'Sin Categoría';
                categoryCounts[category] = (categoryCounts[category] || 0) + 1;
            });
            setProjectData(prevData => ({
                ...prevData,
                category: {
                    labels: Object.keys(categoryCounts),
                    datasets: [{
                        label: 'Número de Proyectos',
                        data: Object.values(categoryCounts),
                        backgroundColor: 'rgba(75, 192, 192, 0.6)',
                    }],
                },
            }));

            // Process data for Projects by Tier
            const tierCounts = {};
            proyectos.forEach(p => {
                const tier = p.tier || 'Sin Tier';
                tierCounts[tier] = (tierCounts[tier] || 0) + 1;
            });
            setProjectData(prevData => ({
                ...prevData,
                tier: {
                    labels: Object.keys(tierCounts),
                    datasets: [{
                        label: 'Número de Proyectos',
                        data: Object.values(tierCounts),
                        backgroundColor: 'rgba(153, 102, 255, 0.6)',
                    }],
                },
            }));

            // Process data for Active vs. Inactive Projects
            const activeCounts = { 'Activo': 0, 'Inactivo': 0 };
            proyectos.forEach(p => {
                if (p.proyecto_activo === true) {
                    activeCounts['Activo']++;
                } else {
                    activeCounts['Inactivo']++;
                }
            });
            setProjectData(prevData => ({
                ...prevData,
                active: {
                    labels: Object.keys(activeCounts),
                    datasets: [{
                        data: Object.values(activeCounts),
                        backgroundColor: ['rgba(54, 162, 235, 0.6)', 'rgba(255, 99, 132, 0.6)'],
                    }],
                },
            }));

        } catch (err) {
            console.error("Error al obtener datos:", err);
            setError('No se pudieron cargar los datos. Asegúrate de que el servidor backend esté corriendo.');
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="container my-4">
            <h1 className="mb-4">Dashboard</h1>
            {error && <p className="error mb-4">{error}</p>}

            <div className="row mb-4">
                <div className="col-md-6">
                    <div className="card p-3">
                        <h3>Proyectos por Categoría</h3>
                        {projectData.category.labels.length > 0 ? (
                            <Bar data={projectData.category} />
                        ) : (
                            <p>Cargando datos o no hay datos disponibles.</p>
                        )}
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="card p-3">
                        <h3>Proyectos por Tier</h3>
                        {projectData.tier.labels.length > 0 ? (
                            <Bar data={projectData.tier} />
                        ) : (
                            <p>Cargando datos o no hay datos disponibles.</p>
                        )}
                    </div>
                </div>
            </div>
            <div className="row mb-4">
                <div className="col-md-6">
                    <div className="card p-3">
                        <h3>Proyectos Activos vs. Inactivos</h3>
                        {projectData.active.labels.length > 0 ? (
                            <Pie data={projectData.active} />
                        ) : (
                            <p>Cargando datos o no hay datos disponibles.</p>
                        )}
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="card p-3">
                        <h3>Otros Gráficos (Placeholder)</h3>
                        <p>Aquí se pueden añadir más gráficos según sea necesario.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;