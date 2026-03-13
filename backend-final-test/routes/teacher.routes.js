import { Router } from "express";
import { createTeacher, getTeachers } from "../controllers/teacher.controller.js";
import { validateTeacher } from "../middlewares/teacher.middleware.js";

const TeacherRouter = Router();

TeacherRouter.get("/", getTeachers);
TeacherRouter.post("/", validateTeacher, createTeacher);

export default TeacherRouter;
