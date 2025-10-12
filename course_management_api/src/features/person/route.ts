import { Router } from "express";
import { personController } from "./index"

const router = Router();

router.get("/", personController.list.bind(personController));
router.get("/:id", personController.getById.bind(personController));
router.post("/", personController.create.bind(personController));
router.put("/:id", personController.update.bind(personController));
router.delete("/:id", personController.delete.bind(personController));

export default router;