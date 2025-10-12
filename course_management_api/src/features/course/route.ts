import { Router } from 'express';
import { courseController } from "./index";

const router = Router();

router.get('/', courseController.list.bind(courseController));
router.get('/:id', courseController.getById.bind(courseController));
router.post('/', courseController.create.bind(courseController));
router.put('/:id', courseController.update.bind(courseController));
router.delete('/:id', courseController.delete.bind(courseController));

export default router;
