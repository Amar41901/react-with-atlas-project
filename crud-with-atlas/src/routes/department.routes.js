import { Router } from 'express';
import {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} from '../controllers/department.controller.js';

const router = Router();

router.route('/').post(createDepartment).get(getDepartments);

router
  .route('/:id')
  .get(getDepartmentById)
  .patch(updateDepartment)
  .delete(deleteDepartment);

export default router;