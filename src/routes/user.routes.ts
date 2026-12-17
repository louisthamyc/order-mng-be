import { Router } from "express";
import { getWorkers } from "../controllers/user.controller";
import { requireAuth } from "../middlewares/require-auth";
import { requireRole } from "../middlewares/require-role";

const router = Router();

router.use(requireAuth);
router.get("/workers", requireRole("admin"), getWorkers);

export default router;
