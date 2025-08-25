import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const useDataFetcher = (endpoint, id = null, page = 1, limit = 25, searchTerm = '') => {
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [totalPages, setTotalPages] = useState(1); // New state for total pages

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            let url;
            if (id) {
                url = `${process.env.REACT_APP_API_URL}/api/${endpoint}/${id}`;
            } else {
                url = `${process.env.REACT_APP_API_URL}/api/${endpoint}?page=${page}&limit=${limit}&search=${searchTerm}`;
            }
            const response = await axios.get(url);
            setData(response.data.data); // Assuming backend returns { data: [], totalPages: N }
            setTotalPages(response.data.totalPages); // Set total pages
        } catch (err) {
            console.error(`Error al obtener datos de ${endpoint}:`, err);
            setError(err.response ? err.response.data.details : `No se pudieron cargar los datos de ${endpoint}.`);
        } finally {
            setLoading(false);
        }
    }, [endpoint, id, page, limit, searchTerm]); // Add new dependencies

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleDelete = async (deleteId) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar este elemento?')) {
            try {
                await axios.delete(`${process.env.REACT_APP_API_URL}/api/${endpoint}/${deleteId}`);
                setData(data.filter(item => item.id !== deleteId));
            } catch (err) {
                console.error(`Error al eliminar el elemento de ${endpoint}:`, err);
                setError(err.response ? err.response.data.details : `No se pudo eliminar el elemento de ${endpoint}.`);
            }
        }
    };

    return { data, error, loading, totalPages, handleDelete }; // Return totalPages
};

export default useDataFetcher;
