import Department from '../models/department.model.js';

const notFound = (res) =>
  res.status(404).json({ success: false, message: 'Department not found' });

export const createDepartment = async (req, res) => {
  const department = await Department.create(req.body);
  res.status(201).json({ success: true, data: department });
};

export const getDepartments = async (req, res) => {
  const departments = await Department.find();
  res.status(200).json({ success: true, count: departments.length, data: departments });
};

export const getDepartmentById = async (req, res) => {
  const department = await Department.findById(req.params.id);
  if (!department) return notFound(res);
  res.status(200).json({ success: true, data: department });
};

export const updateDepartment = async (req, res) => {
  const department = await Department.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!department) return notFound(res);
  res.status(200).json({ success: true, data: department });
};

export const deleteDepartment = async (req, res) => {
  const department = await Department.findByIdAndDelete(req.params.id);
  if (!department) return notFound(res);
  res.status(200).json({ success: true, message: 'Department deleted' });
};