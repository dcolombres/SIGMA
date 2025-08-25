// src/context/AuthContext.js

import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    // Para propósitos de desarrollo, podemos simular un usuario logueado
    // con un rol específico. En una aplicación real, esto vendría de un login.
    const [user, setUser] = useState({
        id: 1,
        name: 'Admin User',
        role: 'administracion' // 'administracion', 'analista', 'invitado'
    });

    // Función para simular el cambio de rol (solo para desarrollo/pruebas)
    const changeRole = (newRole) => {
        setUser(prevUser => ({ ...prevUser, role: newRole }));
    };

    const hasPermission = (requiredRole) => {
        if (!user || !user.role) return false;

        switch (requiredRole) {
            case 'administracion':
                return user.role === 'administracion';
            case 'analista':
                return user.role === 'administracion' || user.role === 'analista';
            case 'invitado':
                return user.role === 'administracion' || user.role === 'analista' || user.role === 'invitado';
            default:
                return false;
        }
    };

    return (
        <AuthContext.Provider value={{ user, changeRole, hasPermission }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
