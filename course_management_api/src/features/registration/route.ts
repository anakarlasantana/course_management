import { Router } from "express";
import { registrationController } from "./index";

const router = Router();

router.get('/inscricoes', registrationController.list.bind(registrationController));
router.post('/inscricoes', registrationController.create.bind(registrationController));
router.put('/inscricoes/:id', registrationController.updateStatus.bind(registrationController));
router.delete('/inscricoes/:id', registrationController.delete.bind(registrationController));

export default router;