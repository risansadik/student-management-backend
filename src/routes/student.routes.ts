import express from 'express';
import studentController from '../controllers/student.controller.ts';
const router = express.Router();

router.get('/',studentController.getAllStudents);
router.get('/:id',studentController.getStudent);
router.post('/',studentController.createStudent);
router.put('/:id',studentController.updateStudent);
router.delete('/:id',studentController.deleteStudent);

export default router;

