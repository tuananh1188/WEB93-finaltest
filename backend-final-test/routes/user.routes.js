import { Router } from "express";
import { validateUser } from "../middlewares/user.middleware.js";
import { createUser } from "../controllers/user.controller.js";

const UserRouter = Router();

UserRouter.post("/", validateUser, createUser);

export default UserRouter;
