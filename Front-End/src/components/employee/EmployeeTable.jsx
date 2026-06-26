import { useMemo } from 'react';
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa';

const EmployeeTable = ({ employees, onEdit, onDelete, onView }) => {
  const rows = useMemo(
    () =>
      employees.map((employee) => (
        <tr key={employee._id} className="border-t last:border-b hover:bg-slate-50">
          <td className="px-4 py-4 text-sm font-medium text-slate-900">{employee.name}</td>
          <td className="px-4 py-4 text-sm text-slate-600">{employee.email}</td>
          <td className="px-4 py-4 text-sm text-slate-600">{employee.position}</td>
          <td className="px-4 py-4 text-sm text-slate-600">
            {employee.department?.name || 'N/A'}
          </td>
          <td className="px-4 py-4 text-sm text-slate-600">
            ${employee.salary?.toLocaleString() || '0'}
          </td>
          <td className="px-4 py-4 text-sm text-slate-600">
            {new Date(employee.joiningDate).toLocaleDateString()}
          </td>
          <td className="px-4 py-4 text-sm">
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
              employee.status === 'active' 
                ? 'bg-green-100 text-green-700' 
                : employee.status === 'inactive'
                ? 'bg-red-100 text-red-700'
                : 'bg-yellow-100 text-yellow-700'
            }`}>
              {employee.status}
            </span>
          </td>
          <td className="px-4 py-4 text-sm text-slate-700">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onView(employee._id)}
                title="View"
                className="inline-flex items-center gap-1 rounded-lg bg-blue-500 p-2 text-white transition hover:bg-blue-600"
              >
                <FaEye size={14} />
              </button>
              <button
                onClick={() => onEdit(employee._id)}
                title="Edit"
                className="inline-flex items-center gap-1 rounded-lg bg-amber-500 p-2 text-white transition hover:bg-amber-600"
              >
                <FaEdit size={14} />
              </button>
              <button
                onClick={() => onDelete(employee._id)}
                title="Delete"
                className="inline-flex items-center gap-1 rounded-lg bg-rose-500 p-2 text-white transition hover:bg-rose-600"
              >
                <FaTrash size={14} />
              </button>
            </div>
          </td>
        </tr>
      )),
    [employees, onDelete, onEdit, onView]
  );

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            <th className="px-4 py-4 font-semibold">Name</th>
            <th className="px-4 py-4 font-semibold">Email</th>
            <th className="px-4 py-4 font-semibold">Position</th>
            <th className="px-4 py-4 font-semibold">Department</th>
            <th className="px-4 py-4 font-semibold">Salary</th>
            <th className="px-4 py-4 font-semibold">Joining Date</th>
            <th className="px-4 py-4 font-semibold">Status</th>
            <th className="px-4 py-4 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {rows.length ? (
            rows
          ) : (
            <tr>
              <td colSpan="8" className="px-4 py-10 text-center text-sm text-slate-500">
                No employees found. Add an employee to get started.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
