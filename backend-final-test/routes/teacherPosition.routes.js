import { Router } from "express";
import {
  createTeacherPosition,
  getTeacherPositions,
} from "../controllers/teacherPosition.controller.js";
import { validateTeacherPosition } from "../middlewares/teacherPosition.middleware.js";

const TeacherPositionRouter = Router();
TeacherPositionRouter.get("/", getTeacherPositions);
TeacherPositionRouter.post("/", validateTeacherPosition, createTeacherPosition);

export default TeacherPositionRouter;
