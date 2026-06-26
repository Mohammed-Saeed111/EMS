import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";

// Admin Components
import AdminSummary from "./components/dashboard/AdminSummary";
import DepartmentList from "./components/department/DepartmentList";
import AddDepartment from "./components/department/AddDepartment";
import EditDepartment from "./components/department/EditDepartment";

// Pages
import DepartmentDetails from "./pages/DepartmentDetails";
import Employees from "./pages/Employees";
import Unauthorized from "./pages/Unauthorized";

// حماية
import PrivateRoutes from "./utils/PrivateRoutes.jsx";
import RoleBaseRoutes from "./utils/RoleBaseRoutes.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Redirect */}
                <Route path="/" element={<Navigate to="/admin-dashboard" />} />

                {/* Public */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Admin Routes */}
                <Route
                    path="/admin-dashboard"
                    element={
                        <PrivateRoutes>
                            <RoleBaseRoutes requiredRule={["admin"]}>
                                <AdminDashboard />
                            </RoleBaseRoutes>
                        </PrivateRoutes>
                    }
                >
                    {/* Dashboard Home */}
                    <Route index element={<AdminSummary />} />

                    {/* Departments */}
                    <Route path="departments" element={<DepartmentList />} />

                    {/* Add Department */}
                    <Route path="add-department" element={<AddDepartment />} />

                    {/* Employees */}
                    <Route path="employees" element={<Employees />} />

                    {/* Department Details */}
                    <Route path="department/:id" element={<DepartmentDetails />} />

                    {/* Edit Department */}
                    <Route path="department/:id/edit" element={<EditDepartment />} />
                </Route>

                {/* Unauthorized */}
                <Route path="/unauthorized" element={<Unauthorized />} />

                {/* Employee */}
                <Route
                    path="/employee-dashboard"
                    element={
                        <PrivateRoutes>
                            <EmployeeDashboard />
                        </PrivateRoutes>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;