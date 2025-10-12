import { Router } from "express";
import { registrationController } from "./index";

const router = Router();

router.get('/', registrationController.list.bind(registrationController));
router.post('/', registrationController.create.bind(registrationController));
router.put('/:id', registrationController.updateStatus.bind(registrationController));
router.delete(':id', registrationController.delete.bind(registrationController));

export default router;