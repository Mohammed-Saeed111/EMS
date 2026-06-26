import Employee from '../models/Employee.js';

const createEmployee = async (req, res) => {
  try {
    const { 
      name, 
      email, 
      phone, 
      position, 
      department, 
      salary, 
      joiningDate,
      dateOfBirth,
      address,
      city,
      state,
      zipCode,
      country,
      maritalStatus,
      emergencyContact,
      emergencyPhone,
      status
    } = req.body;

    // Validation
    if (!name || !email || !position || !department || !salary || !joiningDate) {
      return res.status(400).json({ 
        success: false, 
        error: 'Name, email, position, department, salary, and joining date are required' 
      });
    }

    // Check if email already exists
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ 
        success: false, 
        error: 'Email already exists' 
      });
    }

    const employee = await Employee.create({
      name,
      email,
      phone,
      position,
      department,
      salary,
      joiningDate,
      dateOfBirth,
      address,
      city,
      state,
      zipCode,
      country,
      maritalStatus,
      emergencyContact,
      emergencyPhone,
      status: status || 'active'
    });

    await employee.populate('department', 'name');

    return res.status(201).json({ success: true, employee });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const getEmployees = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      order = 'desc',
      search = '',
      department = '',
      position = '',
      status = '',
      joiningDateFrom = '',
      joiningDateTo = '',
    } = req.query;

    const pageNumber = parseInt(page, 10);
    const pageSize = parseInt(limit, 10);
    const sortOrder = order === 'asc' ? 1 : -1;

    const filter = {
      ...(search
        ? {
            $or: [
              { name: { $regex: search, $options: 'i' } },
              { email: { $regex: search, $options: 'i' } },
              { phone: { $regex: search, $options: 'i' } },
              { position: { $regex: search, $options: 'i' } },
              { city: { $regex: search, $options: 'i' } },
            ],
          }
        : {}),
      ...(department ? { department: department } : {}),
      ...(position ? { position: { $regex: position, $options: 'i' } } : {}),
      ...(status ? { status: status } : {}),
      ...(joiningDateFrom || joiningDateTo
        ? {
            joiningDate: {
              ...(joiningDateFrom ? { $gte: new Date(joiningDateFrom) } : {}),
              ...(joiningDateTo 
                ? { $lte: new Date(`${joiningDateTo}T23:59:59.999Z`) } 
                : {}),
            },
          }
        : {}),
    };

    const total = await Employee.countDocuments(filter);
    const employees = await Employee.find(filter)
      .populate('department', 'name')
      .sort({ [sortBy]: sortOrder })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize);

    return res.status(200).json({
      success: true,
      employees,
      total,
      page: pageNumber,
      pages: Math.ceil(total / pageSize),
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id).populate('department', 'name');

    if (!employee) {
      return res.status(404).json({ 
        success: false, 
        error: 'Employee not found' 
      });
    }

    return res.status(200).json({ success: true, employee });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // If email is being updated, check if it already exists
    if (updateData.email) {
      const existingEmployee = await Employee.findOne({ 
        email: updateData.email,
        _id: { $ne: id }
      });
      if (existingEmployee) {
        return res.status(400).json({ 
          success: false, 
          error: 'Email already exists' 
        });
      }
    }

    const employee = await Employee.findByIdAndUpdate(
      id,
      { ...updateData, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('department', 'name');

    if (!employee) {
      return res.status(404).json({ 
        success: false, 
        error: 'Employee not found' 
      });
    }

    return res.status(200).json({ success: true, employee });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findByIdAndDelete(id);

    if (!employee) {
      return res.status(404).json({ 
        success: false, 
        error: 'Employee not found' 
      });
    }

    return res.status(200).json({ 
      success: true, 
      message: 'Employee deleted successfully' 
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const getEmployeesByDepartment = async (req, res) => {
  try {
    const { departmentId } = req.params;
    const employees = await Employee.find({ department: departmentId })
      .populate('department', 'name')
      .sort({ name: 1 });

    return res.status(200).json({ success: true, employees });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getEmployeesByDepartment,
};
