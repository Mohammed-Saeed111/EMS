import { Navigate } from 'react-router-dom';
import useAuth from '../context/useAuth.js';

const RoleBaseRoutes = ({ children, requiredRule }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div>loading</div>;
    }

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (!requiredRule.includes(user.role)) {
        return <Navigate to="/unauthorized" />;
    }

    return children;
}

export default RoleBaseRoutes;
