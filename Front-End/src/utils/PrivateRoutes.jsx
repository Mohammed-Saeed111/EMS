import { Navigate } from 'react-router-dom';
import useAuth from '../context/useAuth.js';
const PrivateRoutes = ({ children }) => {
    const { user, loading } = useAuth(); // [1, 2]

    // By default, show a loading div while verifying the user
    if (loading) {
        return <div>loading</div>; // [2-4]
    }

    // If the user data is available (not null), render the children components
    if (user) {
        return children; // [5]
    } else {
        // If the user is null, navigate them back to the login page
        return <Navigate to="/login" />; // [5]
    }
}

export default PrivateRoutes;