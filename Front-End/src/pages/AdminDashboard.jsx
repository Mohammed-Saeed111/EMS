
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar'; 
import Navbar from './Navbar'; 

const AdminDashboard = () => {
    return (
        // Main container taking up the full screen height
        <div className="flex bg-gray-100 h-screen"> 
            
            {/* The Sidebar is rendered on the left */}
            <AdminSidebar /> 

            {/* Right side content area taking up the remaining space and pushed right by 64 units to account for the sidebar */}
            <div className="flex-1 ml-64"> 
                
                {/* The Navbar sits at the top of the main content area */}
                <Navbar /> 

                {/* Outlet is used to dynamically render child routes */}
                <Outlet /> 
            </div>
        </div>
    );
}

export default AdminDashboard;