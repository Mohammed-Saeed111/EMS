import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getEmployeesByDepartment,
} from '../controllers/employeeController.js';

const router = express.Router();

const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ success: false, error: 'Access denied. Admin only.' });
  }
  next();
};

router.use(authMiddleware);
router.use(adminOnly);

// Create a new employee
router.post('/', createEmployee);

// Get all employees with pagination, sorting, and filtering
router.get('/', getEmployees);

// Get employees by department
router.get('/department/:departmentId', getEmployeesByDepartment);

// Get a specific employee by ID
router.get('/:id', getEmployeeById);

// Update an employee
router.put('/:id', updateEmployee);

// Delete an employee
router.delete('/:id', deleteEmployee);

export default router;
