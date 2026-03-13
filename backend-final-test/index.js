import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import UserRouter from "./routes/user.routes.js";
import TeacherRouter from "./routes/teacher.routes.js";
import TeacherPositionRouter from "./routes/teacherPosition.routes.js";

dotenv.config();
const app = express();
app.use(express.json());
const dbUri = process.env.DATABASE_URL || "";
const port = process.env.PORT || 3000;
mongoose.connect(dbUri);

app.get("/", (req, res) => {
  res.send({
    message: "Final Test Web93 !",
  });
});
app.use("/users", UserRouter);
app.use("/teachers", TeacherRouter);
app.use("/teacher-positions", TeacherPositionRouter);
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
