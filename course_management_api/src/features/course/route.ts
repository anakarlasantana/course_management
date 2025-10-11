import { Router } from 'express';
import { courseController } from "./index";

const router = Router();

router.get('/cursos', courseController.list.bind(courseController));
router.get('/cursos/:id', courseController.getById.bind(courseController));
router.post('/cursos', courseController.create.bind(courseController));
router.put('/cursos/:id', courseController.update.bind(courseController));
router.delete('/cursos/:id', courseController.delete.bind(courseController));

export default router;
