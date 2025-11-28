import express from "express";
import {
  listUsers,
  getUser,
  updateUser,
  removeUser,
} from "../controllers/userController.js";
import { authenticate } from "../middleware/authMiddleware.js";
const router = express.Router();

router.use(authenticate); // all routes protected

router.get("/", listUsers);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id", removeUser);

export default router;
