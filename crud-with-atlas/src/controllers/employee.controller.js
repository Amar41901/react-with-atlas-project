import Employee from '../models/employee.model.js';
import Department from '../models/department.model.js';

const fields = 'name code location';

const notFound = (res, name) =>
  res.status(404).json({ success: false, message: `${name} not found` });

export const createEmployee = async (req, res) => {
  const departmentId = req.body?.department;
  if (departmentId && !(await Department.exists({ _id: departmentId }))) {
    return notFound(res, 'Department');
  }
  const employee = await Employee.create(req.body);
  res.status(201).json({ success: true, data: employee });
};

export const getEmployees = async (req, res) => {
  const employees = await Employee.find().populate('department', fields);
  res.status(200).json({ success: true, count: employees.length, data: employees });
};

export const getEmployeeById = async (req, res) => {
  const employee = await Employee.findById(req.params.id).populate('department', fields);
  if (!employee) return notFound(res, 'Employee');
  res.status(200).json({ success: true, data: employee });
};

export const updateEmployee = async (req, res) => {
  const departmentId = req.body?.department;
  if (departmentId && !(await Department.exists({ _id: departmentId }))) {
    return notFound(res, 'Department');
  }
  const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!employee) return notFound(res, 'Employee');
  res.status(200).json({ success: true, data: employee });
};

export const deleteEmployee = async (req, res) => {
  const employee = await Employee.findByIdAndDelete(req.params.id);
  if (!employee) return notFound(res, 'Employee');
  res.status(200).json({ success: true, message: 'Employee deleted' });
};