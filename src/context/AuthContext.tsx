/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';
import { api } from '../services/api';

interface AuthContextType {
    isAuthenticated: boolean;
    userRole: string | null;
    token: string | null;
    login: (jwt: string, role: string) => void;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [token, setToken] = useState<string | null>(() =>
        typeof window === 'undefined' ? null : localStorage.getItem('jwt')
    );
    const [userRole, setUserRole] = useState<string | null>(() =>
        typeof window === 'undefined' ? null : localStorage.getItem('role')
    );
    const [loading] = useState(false);

    useEffect(() => {
        if (token) {
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            delete api.defaults.headers.common['Authorization'];
        }
    }, [token]);

    const login = useCallback((jwt: string, role: string) => {
        localStorage.setItem('jwt', jwt);
        localStorage.setItem('role', role);
        setToken(jwt);
        setUserRole(role);
        api.defaults.headers.common['Authorization'] = `Bearer ${jwt}`;
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('jwt');
        localStorage.removeItem('role');
        setToken(null);
        setUserRole(null);
        delete api.defaults.headers.common['Authorization'];
    }, []);

    const value = useMemo(() => ({
        isAuthenticated: !!token,
        token,
        userRole,
        login,
        logout,
        loading
    }), [token, userRole, login, logout, loading]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
