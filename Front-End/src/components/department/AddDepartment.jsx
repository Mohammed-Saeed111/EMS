import { useState } from 'react';
import API from '../../api/axiosConfig.js';
import { useNavigate } from 'react-router-dom';

const AddDepartment = () => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        manager: '',
    });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        if (!formData.name.trim()) {
            setError('Department name is required');
            setLoading(false);
            return;
        }

        try {
            await API.post('/departments', formData);
            navigate('/admin-dashboard/departments');
        } catch (err) {
            setError(err.response?.data?.error || 'Unable to create department');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Add Department</h2>
            <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow">
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Department Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                        rows="4"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Manager</label>
                    <input
                        type="text"
                        name="manager"
                        value={formData.manager}
                        onChange={handleChange}
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>
                {error && <p className="text-red-500 mb-4">{error}</p>}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
                >
                    {loading ? 'Saving...' : 'Add Department'}
                </button>
            </form>
        </div>
    );
};

export default AddDepartment;
