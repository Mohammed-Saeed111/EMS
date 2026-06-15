import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";

// Admin Components
import AdminSummary from "./components/dashboard/AdminSummary";
import DepartmentList from "./components/department/DepartmentList";
import AddDepartment from "./components/department/AddDepartment";
import EditDepartment from "./components/department/EditDepartment";

// حماية
import PrivateRoutes from "./utils/PrivateRoutes";
import RoleBaseRoutes from "./utils/RoleBaseRoutes";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Redirect */}
                <Route path="/" element={<Navigate to="/admin-dashboard" />} />

                {/* Public */}
                <Route path="/login" element={<Login />} />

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

                    {/* Edit Department */}
                    <Route path="department/:id" element={<EditDepartment />} />
                </Route>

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