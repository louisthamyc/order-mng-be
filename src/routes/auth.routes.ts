import { Router } from "express";
import { profile, signin, signup } from "../controllers/auth.controller";
import { requireAuth } from "../middlewares/require-auth";

const router = Router();

router.post("/signin", signin);
router.post("/signup", signup);
router.post("/profile", requireAuth, profile);

export default router;
