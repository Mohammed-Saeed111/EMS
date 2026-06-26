import { Link } from 'react-router-dom';

const Unauthorized = () => {
    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded shadow-lg text-center max-w-md">
                <h1 className="text-3xl font-bold mb-4">Access Denied</h1>
                <p className="text-gray-600 mb-6">
                    You do not have permission to view this page.
                </p>
                <Link
                    to="/login"
                    className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Go to Login
                </Link>
            </div>
        </div>
    );
};

export default Unauthorized;
