import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/dashboard/AdminSidebar.jsx';
import Navbar from '../components/dashboard/Navbar.jsx';

const AdminDashboard = () => {
    return (
        <div className="flex h-screen bg-gray-100">
            
            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Content */}
            <div className="flex-1 flex flex-col ml-64">
                
                {/* Navbar */}
                <div className="bg-white shadow">
                    <Navbar />
                </div>

                {/* Page Content */}
                <div className="p-6 overflow-auto flex-1">
                    <Outlet />
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;