import TeacherPositionModel from "../models/teacherPosition.model.js";

export const validateTeacherPosition = async (req, res, next) => {
  try {
    const { name, code, des } = req.body;
    if (!name || name.trim() === "") {
      return res.status(400).send({
        message: "Name is required !",
      });
    }
    if (!code || code.trim() === "") {
      return res.status(400).send({
        message: "Code is required !",
      });
    }
    if (!des || des.trim() === "") {
      return res.status(400).send({
        message: "Des is required !",
      });
    }
    if (code) {
      const existingPosition = await TeacherPositionModel.findOne({
        code: code.trim(),
        isDeleted: false,
      });
      if (existingPosition) {
        return res.status(400).send({
          message: "Code is exsited !",
        });
      }
    }
    next();
  } catch (error) {
    res.status(500).send({
      message: error.message,
    });
  }
};
