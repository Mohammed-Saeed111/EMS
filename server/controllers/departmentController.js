import Department from '../models/Department.js';

const createDepartment = async (req, res) => {
  try {
    const { name, description, manager } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, error: 'Department name is required' });
    }

    const department = await Department.create({ name, description, manager });
    return res.status(201).json({ success: true, department });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const getDepartments = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      order = 'desc',
      search = '',
      manager = '',
      createdFrom = '',
      createdTo = '',
    } = req.query;
    const pageNumber = parseInt(page, 10);
    const pageSize = parseInt(limit, 10);
    const sortOrder = order === 'asc' ? 1 : -1;

    const filter = {
      ...(search
      ? {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { manager: { $regex: search, $options: 'i' } },
          ],
        }
      : {}),
      ...(manager ? { manager: { $regex: manager, $options: 'i' } } : {}),
      ...(createdFrom || createdTo
        ? {
            createdAt: {
              ...(createdFrom ? { $gte: new Date(createdFrom) } : {}),
              ...(createdTo ? { $lte: new Date(`${createdTo}T23:59:59.999Z`) } : {}),
            },
          }
        : {}),
    };

    const total = await Department.countDocuments(filter);
    const departments = await Department.find(filter)
      .sort({ [sortBy]: sortOrder })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize);

    return res.status(200).json({
      success: true,
      departments,
      total,
      page: pageNumber,
      pages: Math.ceil(total / pageSize),
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const getDepartmentById = async (req, res) => {
  try {
    const { id } = req.params;
    const department = await Department.findById(id);

    if (!department) {
      return res.status(404).json({ success: false, error: 'Department not found' });
    }

    return res.status(200).json({ success: true, department });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, manager } = req.body;

    const department = await Department.findByIdAndUpdate(
      id,
      { name, description, manager, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    if (!department) {
      return res.status(404).json({ success: false, error: 'Department not found' });
    }

    return res.status(200).json({ success: true, department });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const department = await Department.findByIdAndDelete(id);

    if (!department) {
      return res.status(404).json({ success: false, error: 'Department not found' });
    }

    return res.status(200).json({ success: true, message: 'Department deleted successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
};
