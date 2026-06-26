import { useState, useEffect } from 'react';
import { FaPlus, FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import EmployeeTable from './EmployeeTable';
import AddEmployee from './AddEmployee';
import EditEmployee from './EditEmployee';
import EmployeeDetails from './EmployeeDetails';
import axiosConfig from '../../api/axiosConfig';

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);
  const totalPages = Math.ceil(total / pageSize);

  // Filter and sort state
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [position, setPosition] = useState('');
  const [status, setStatus] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');

  // Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Fetch departments
  useEffect(() => {
    fetchDepartments();
  }, []);

  // Fetch employees
  useEffect(() => {
    fetchEmployees();
  }, [currentPage, pageSize, search, department, position, status, sortBy, order]);

  const fetchDepartments = async () => {
    try {
      const response = await axiosConfig.get('/departments', {
        params: { limit: 1000 }, // Get all departments
      });
      if (response.data.success) {
        setDepartments(response.data.departments);
      }
    } catch (err) {
      console.error('Error fetching departments:', err);
    }
  };

  const fetchEmployees = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axiosConfig.get('/employees', {
        params: {
          page: currentPage,
          limit: pageSize,
          search,
          department,
          position,
          status,
          sortBy,
          order,
        },
      });

      if (response.data.success) {
        setEmployees(response.data.employees);
        setTotal(response.data.total);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = async (formData) => {
    try {
      const response = await axiosConfig.post('/employees', formData);
      if (response.data.success) {
        setSuccess('Employee added successfully');
        setShowAddModal(false);
        setCurrentPage(1);
        fetchEmployees();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      throw new Error(err.response?.data?.error || 'Failed to add employee');
    }
  };

  const handleEditEmployee = async (employeeId, formData) => {
    try {
      const response = await axiosConfig.put(`/employees/${employeeId}`, formData);
      if (response.data.success) {
        setSuccess('Employee updated successfully');
        setShowEditModal(false);
        fetchEmployees();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      throw new Error(err.response?.data?.error || 'Failed to update employee');
    }
  };

  const handleDeleteEmployee = async (employeeId) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      try {
        const response = await axiosConfig.delete(`/employees/${employeeId}`);
        if (response.data.success) {
          setSuccess('Employee deleted successfully');
          fetchEmployees();
          setTimeout(() => setSuccess(''), 3000);
        }
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to delete employee');
      }
    }
  };

  const handleViewEmployee = async (employeeId) => {
    try {
      const response = await axiosConfig.get(`/employees/${employeeId}`);
      if (response.data.success) {
        setSelectedEmployee(response.data.employee);
        setShowDetailsModal(true);
      }
    } catch (err) {
      setError('Failed to fetch employee details');
    }
  };

  const handleEditClick = async (employeeId) => {
    try {
      const response = await axiosConfig.get(`/employees/${employeeId}`);
      if (response.data.success) {
        setSelectedEmployee(response.data.employee);
        setShowEditModal(true);
      }
    } catch (err) {
      setError('Failed to fetch employee details');
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setDepartment('');
    setPosition('');
    setStatus('');
    setSortBy('createdAt');
    setOrder('desc');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Employee Management</h1>
              <p className="mt-2 text-slate-600">Manage and organize your employee data</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              <FaPlus /> Add Employee
            </button>
          </div>
        </div>

        {/* Success/Error Messages */}
        {success && (
          <div className="mb-4 rounded-lg bg-green-100 p-4 text-green-700">
            {success}
          </div>
        )}
        {error && (
          <div className="mb-4 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Filters */}
        <div className="mb-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Filters & Search</h3>
            <button
              onClick={handleResetFilters}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              Reset Filters
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {/* Search */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-slate-700">Search</label>
              <div className="mt-1 flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2">
                <FaSearch className="text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name, email..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full border-0 outline-none"
                />
              </div>
            </div>

            {/* Department Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700">Department</label>
              <select
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  setCurrentPage(1);
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              >
                <option value="">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept._id} value={dept._id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Position Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700">Position</label>
              <input
                type="text"
                placeholder="Filter by position"
                value={position}
                onChange={(e) => {
                  setPosition(e.target.value);
                  setCurrentPage(1);
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700">Status</label>
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setCurrentPage(1);
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="on-leave">On Leave</option>
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-slate-700">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              >
                <option value="createdAt">Created Date</option>
                <option value="name">Name</option>
                <option value="salary">Salary</option>
                <option value="joiningDate">Joining Date</option>
              </select>
            </div>

            {/* Order */}
            <div>
              <label className="block text-sm font-medium text-slate-700">Order</label>
              <select
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-600">Total Employees</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{total}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-600">Current Page</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {currentPage} / {totalPages || 1}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-600">Items Per Page</p>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(parseInt(e.target.value));
                setCurrentPage(1);
              }}
              className="mt-1 rounded border border-slate-300 px-2 py-1"
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
            </select>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-600">Status</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {loading ? 'Loading...' : 'Ready'}
            </p>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex justify-center py-12">
            <p className="text-slate-600">Loading employees...</p>
          </div>
        ) : (
          <>
            <EmployeeTable
              employees={employees}
              onEdit={handleEditClick}
              onDelete={handleDeleteEmployee}
              onView={handleViewEmployee}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="rounded-lg border border-slate-300 px-3 py-2 hover:bg-slate-100 disabled:opacity-50"
                >
                  <FaChevronLeft />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`rounded-lg px-3 py-2 ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="rounded-lg border border-slate-300 px-3 py-2 hover:bg-slate-100 disabled:opacity-50"
                >
                  <FaChevronRight />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modals */}
      <AddEmployee
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddEmployee}
        departments={departments}
      />
      <EditEmployee
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onUpdate={handleEditEmployee}
        employee={selectedEmployee}
        departments={departments}
      />
      <EmployeeDetails
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        employee={selectedEmployee}
      />
    </div>
  );
};

export default EmployeeManagement;
