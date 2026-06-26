import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axiosConfig.js';

const DepartmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        const response = await API.get(`/departments/${id}`);
        setDepartment(response.data.department);
      } catch (err) {
        setError(err.response?.data?.error || 'Unable to load department');
      } finally {
        setLoading(false);
      }
    };

    fetchDepartment();
  }, [id]);

  if (loading) {
    return <div className="p-6 text-center text-slate-500">Loading department details...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-red-500">{error}</div>;
  }

  return (
    <div className="p-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Department Info</p>
            <h1 className="text-3xl font-semibold text-slate-900">{department.name}</h1>
            <p className="mt-2 text-slate-600">Full details for this department record.</p>
          </div>
          <button
            onClick={() => navigate(`/admin-dashboard/department/${id}/edit`)}
            className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Edit Department
          </button>
        </div>

        <dl className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Description</dt>
            <dd className="mt-3 text-sm leading-7 text-slate-700">{department.description || 'No description provided.'}</dd>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Manager</dt>
            <dd className="mt-3 text-sm leading-7 text-slate-700">{department.manager || 'No manager assigned'}</dd>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Created At</dt>
            <dd className="mt-3 text-sm leading-7 text-slate-700">{new Date(department.createdAt).toLocaleString()}</dd>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Updated At</dt>
            <dd className="mt-3 text-sm leading-7 text-slate-700">{new Date(department.updatedAt).toLocaleString()}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default DepartmentDetails;
