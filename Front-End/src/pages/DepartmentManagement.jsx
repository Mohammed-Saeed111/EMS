import { useState, useEffect, useCallback } from 'react';
import { FaSearch, FaSort, FaPlus, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import API from '../api/axiosConfig.js';
import { useNavigate } from 'react-router-dom';
import DepartmentTable from '../components/department/DepartmentTable.jsx';
import useAuth from '../context/useAuth.js';

const DepartmentManagement = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [managerFilter, setManagerFilter] = useState('');
  const [createdFrom, setCreatedFrom] = useState('');
  const [createdTo, setCreatedTo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDepartments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await API.get('/departments', {
        params: { search, manager: managerFilter, createdFrom, createdTo, page, limit, sortBy, order },
      });
      if (response.data.success) {
        setDepartments(response.data.departments);
        setTotal(response.data.total);
        setPages(response.data.pages);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Cannot load departments');
    } finally {
      setLoading(false);
    }
  }, [search, page, limit, sortBy, order]);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  const handleEdit = (id) => {
    navigate(`/admin-dashboard/department/${id}`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this department?')) return;
    try {
      await API.delete(`/departments/${id}`);
      fetchDepartments();
    } catch (err) {
      setError(err.response?.data?.error || 'Delete failed');
    }
  };

  const handleView = (id) => {
    navigate(`/admin-dashboard/department/${id}`);
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setOrder('asc');
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 rounded-3xl border border-gray-200 bg-white shadow-sm p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Administration</p>
            <h1 className="text-3xl font-semibold text-slate-900">Department Management</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Manage departments, search quickly, sort records, and navigate pages with ease.
            </p>
          </div>
          <button
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            onClick={() => navigate('/admin-dashboard/add-department')}
          >
            <FaPlus size={14} />
            Add Department
          </button>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.7fr_1fr_1fr]">
          <div className="relative rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
            <FaSearch className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
              placeholder="Search by name, description or manager"
              className="w-full border border-transparent bg-transparent pl-11 text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Rows per page</label>
            <select
              value={limit}
              onChange={(e) => {
                setPage(1);
                setLimit(Number(e.target.value));
              }}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none"
            >
              {[5, 10, 20, 50].map((size) => (
                <option key={size} value={size}>
                  {size} rows
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Sort by</label>
            <div className="mt-2 space-y-2">
              <button
                type="button"
                onClick={() => handleSort('name')}
                className={`inline-flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                  sortBy === 'name' ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>Name</span>
                <FaSort className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSort('createdAt')}
                className={`inline-flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                  sortBy === 'createdAt' ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>Created</span>
                <FaSort className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSort('manager')}
                className={`inline-flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                  sortBy === 'manager' ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>Manager</span>
                <FaSort className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Manager filter</label>
            <input
              value={managerFilter}
              onChange={(e) => {
                setPage(1);
                setManagerFilter(e.target.value);
              }}
              placeholder="Manager name"
              className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Created from</label>
                <input
                  type="date"
                  value={createdFrom}
                  onChange={(e) => {
                    setPage(1);
                    setCreatedFrom(e.target.value);
                  }}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Created to</label>
                <input
                  type="date"
                  value={createdTo}
                  onChange={(e) => {
                    setPage(1);
                    setCreatedTo(e.target.value);
                  }}
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {error && <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}
      {loading ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500 shadow-sm">
          Loading departments...
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <DepartmentTable departments={departments} onEdit={handleEdit} onDelete={handleDelete} onView={handleView} />
          </div>

          <div className="mt-5 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 shadow-sm md:flex-row md:items-center md:justify-between">
            <div>
              <span className="font-semibold text-slate-900">{total}</span> departments found
            </div>
            <div className="flex items-center gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition disabled:cursor-not-allowed disabled:opacity-50 hover:bg-slate-100"
              >
                <FaChevronLeft /> Previous
              </button>
              <span>
                Page <span className="font-semibold text-slate-900">{page}</span> of <span className="font-semibold text-slate-900">{pages}</span>
              </span>
              <button
                disabled={page === pages}
                onClick={() => setPage((prev) => Math.min(prev + 1, pages))}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition disabled:cursor-not-allowed disabled:opacity-50 hover:bg-slate-100"
              >
                Next <FaChevronRight />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DepartmentManagement;
