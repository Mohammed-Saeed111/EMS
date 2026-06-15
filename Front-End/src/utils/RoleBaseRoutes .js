import { Navigate } from 'react-router-dom';
import { useAuth } from 'context';

const RoleBaseRoutes = ({ children, requiredRole }) => {
    const { user, loading } = useAuth(); // [5]

    if (loading) {
        return <div>loading</div>; // [4, 5]
    }

    // Navigate to unauthorized if the required role is not met
    if (!requiredRule.includes(user.role)) {
        return <Navigate to="/unauthorized" />; // [6, 7]
    }

    // Return to login if user object is not found
    if (!user) {
        return <Navigate to="/login" />; // [7]
    }

    return children; // [7]
}