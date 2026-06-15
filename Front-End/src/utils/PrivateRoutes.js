import { Navigate } from 'react-router-dom';
// The hook used to access user state (likely from AuthContext)
import { useAuth } from 'context'; 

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