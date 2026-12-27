import { Router } from 'express';
import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from '../controllers/employee.controller.js';

const router = Router();

router.route('/').post(createEmployee).get(getEmployees);

router
  .route('/:id')
  .get(getEmployeeById)
  .patch(updateEmployee)
  .delete(deleteEmployee);

export default router;