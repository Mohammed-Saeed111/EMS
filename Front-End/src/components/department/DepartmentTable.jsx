import { useMemo } from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';

const DepartmentTable = ({ departments, onEdit, onDelete, onView }) => {
  const rows = useMemo(
    () =>
      departments.map((department) => (
        <tr key={department._id} className="border-t last:border-b hover:bg-slate-50">
          <td className="px-4 py-4 text-sm font-medium text-slate-900">{department.name}</td>
          <td className="px-4 py-4 text-sm text-slate-600">{department.description || 'No description'}</td>
          <td className="px-4 py-4 text-sm text-slate-600">{department.manager || '-'}</td>
          <td className="px-4 py-4 text-sm text-slate-500">{new Date(department.createdAt).toLocaleDateString()}</td>
          <td className="px-4 py-4 text-sm text-slate-700">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onEdit(department._id)}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-3 py-2 text-white transition hover:bg-amber-600"
              >
                <FaEdit /> Edit
              </button>
              <button
                onClick={() => onView(department._id)}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-700 px-3 py-2 text-white transition hover:bg-slate-800"
              >
                View
              </button>
              <button
                onClick={() => onDelete(department._id)}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-3 py-2 text-white transition hover:bg-rose-600"
              >
                <FaTrash /> Delete
              </button>
            </div>
          </td>
        </tr>
      )),
    [departments, onDelete, onEdit, onView]
  );

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-100 text-slate-500">
          <tr>
            <th className="px-4 py-4 font-semibold">Name</th>
            <th className="px-4 py-4 font-semibold">Description</th>
            <th className="px-4 py-4 font-semibold">Manager</th>
            <th className="px-4 py-4 font-semibold">Created</th>
            <th className="px-4 py-4 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">{rows.length ? rows : (
          <tr>
            <td colSpan="5" className="px-4 py-10 text-center text-sm text-slate-500">
              No departments found. Add a department to get started.
            </td>
          </tr>
        )}</tbody>
      </table>
    </div>
  );
};

export default DepartmentTable;
