import { useState, useEffect } from 'react';
import API from '../api/axiosConfig.js';
import UserContext from './UserContext.js';

const AuthContext = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const verifyUser = async () => {
        try {
            const token = localStorage.getItem('token');

            if (!token) {
                setUser(null);
                return;
            }

            const response = await API.get('/auth/verify');

            if (response.data.success) {
                setUser(response.data.user);
            } else {
                setUser(null);
            }

        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const checkUser = async () => {
            await verifyUser();
        };
        checkUser();
    }, []);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
    };

    return (
        <UserContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </UserContext.Provider>
    );
};

export default AuthContext;