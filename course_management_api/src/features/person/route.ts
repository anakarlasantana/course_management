import { Router } from "express";
import { personController } from "./index"

const router = Router();

router.get("/pessoas", personController.list.bind(personController));
router.get("/pessoas/:id", personController.getById.bind(personController));
router.post("/pessoas", personController.create.bind(personController));
router.put("/pessoas/:id", personController.update.bind(personController));
router.delete("/pessoas/:id", personController.delete.bind(personController));

export default router;