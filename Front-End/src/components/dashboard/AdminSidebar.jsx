import { NavLink } from 'react-router-dom';
import { FaTachometerAlt, FaUsers, FaBuilding, FaCalendarAlt, FaMoneyBillWave, FaCog } from 'react-icons/fa'; 

const AdminSidebar = () => {
    return (
        // The parent div classes dictate a fixed sidebar on the left, full screen height, with a width of 64
        <div className="bg-gray-800 text-white h-screen fixed left-0 top-0 bottom-0 space-y-2 w-64"> 
            
            {/* Header section */}
            <div>
                <h3>Employee MS</h3> 
            </div>

            {/* Navigation Links wrapped in a div */}
            <div>
                {/* 
                  Dashboard Link: 
                  Uses the 'end' property to ensure it only highlights when on the exact route, 
                  preventing both it and child routes (like departments) from being active simultaneously. 
                */}
                <NavLink 
                    to="/admin-dashboard" 
                    end 
                    className={({ isActive }) => `${isActive ? 'bg-teal-500' : ''} flex items-center gap-2 p-2`}
                >
                    <FaTachometerAlt />
                    <span>Dashboard</span>
                </NavLink>

                {/* Employees Link */}
                <NavLink 
                    to="/admin-dashboard/employees" 
                    className={({ isActive }) => `${isActive ? 'bg-teal-500' : ''} flex items-center gap-2 p-2`}
                >
                    <FaUsers />
                    <span>Employees</span>
                </NavLink>

                {/* Departments Link */}
                <NavLink 
                    to="/admin-dashboard/departments" 
                    className={({ isActive }) => `${isActive ? 'bg-teal-500' : ''} flex items-center gap-2 p-2`}
                >
                    <FaBuilding />
                    <span>Departments</span>
                </NavLink>
                
                {/* 
                  Other links mentioned in the source material for Leave, Salary, and Settings 
                  would follow the exact same <NavLink> structure above.
                */}
            </div>
        </div>
    );
}

export default AdminSidebar;