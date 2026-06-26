import { FaTimes } from 'react-icons/fa';

const EmployeeDetails = ({ isOpen, onClose, employee }) => {
  if (!isOpen || !employee) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white p-6 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Employee Details</h2>
          <button
            onClick={onClose}
            className="rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700"
          >
            <FaTimes size={20} />
          </button>
        </div>

        <div className="space-y-6">
          {/* Basic Information */}
          <div>
            <h3 className="mb-4 border-b pb-2 text-lg font-semibold text-slate-900">
              Basic Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-600">Name</label>
                <p className="mt-1 text-slate-900">{employee.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Email</label>
                <p className="mt-1 text-slate-900">{employee.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Phone</label>
                <p className="mt-1 text-slate-900">{employee.phone || 'N/A'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Date of Birth</label>
                <p className="mt-1 text-slate-900">
                  {employee.dateOfBirth 
                    ? new Date(employee.dateOfBirth).toLocaleDateString() 
                    : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          {/* Job Information */}
          <div>
            <h3 className="mb-4 border-b pb-2 text-lg font-semibold text-slate-900">
              Job Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-600">Position</label>
                <p className="mt-1 text-slate-900">{employee.position}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Department</label>
                <p className="mt-1 text-slate-900">{employee.department?.name || 'N/A'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Salary</label>
                <p className="mt-1 text-slate-900">
                  ${employee.salary?.toLocaleString() || '0'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Joining Date</label>
                <p className="mt-1 text-slate-900">
                  {new Date(employee.joiningDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Status</label>
                <p className="mt-1">
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                    employee.status === 'active' 
                      ? 'bg-green-100 text-green-700' 
                      : employee.status === 'inactive'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {employee.status}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div>
            <h3 className="mb-4 border-b pb-2 text-lg font-semibold text-slate-900">
              Address Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-600">Address</label>
                <p className="mt-1 text-slate-900">{employee.address || 'N/A'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">City</label>
                <p className="mt-1 text-slate-900">{employee.city || 'N/A'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">State</label>
                <p className="mt-1 text-slate-900">{employee.state || 'N/A'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Zip Code</label>
                <p className="mt-1 text-slate-900">{employee.zipCode || 'N/A'}</p>
              </div>
              <div className="col-span-2">
                <label className="text-sm font-medium text-slate-600">Country</label>
                <p className="mt-1 text-slate-900">{employee.country || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div>
            <h3 className="mb-4 border-b pb-2 text-lg font-semibold text-slate-900">
              Emergency Contact
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-600">Contact Name</label>
                <p className="mt-1 text-slate-900">{employee.emergencyContact || 'N/A'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Contact Phone</label>
                <p className="mt-1 text-slate-900">{employee.emergencyPhone || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div>
            <h3 className="mb-4 border-b pb-2 text-lg font-semibold text-slate-900">
              Additional Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-600">Marital Status</label>
                <p className="mt-1 text-slate-900">
                  {employee.maritalStatus 
                    ? employee.maritalStatus.charAt(0).toUpperCase() + employee.maritalStatus.slice(1) 
                    : 'N/A'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Created Date</label>
                <p className="mt-1 text-slate-900">
                  {new Date(employee.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Last Updated</label>
                <p className="mt-1 text-slate-900">
                  {new Date(employee.updatedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* Close Button */}
          <div className="border-t pt-4">
            <button
              onClick={onClose}
              className="w-full rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;
