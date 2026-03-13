import TeacherPositionModel from "../models/teacherPosition.model.js";

export const getTeacherPositions = async (req, res) => {
  try {
    const teacherPosition = await TeacherPositionModel.find({
      isDeleted: false,
    }).sort({ createdAt: -1 });
    res.status(200).send({
      message: "List Teacher Positions",
      data: teacherPosition,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message,
    });
  }
};

export const createTeacherPosition = async (req, res) => {
  try {
    const { name, code, des, isActive } = req.body;
    const newTeacherPosition = new TeacherPositionModel({
      name: name.trim(),
      code: code.trim(),
      des: des ? des.trim() : "",
      isActive: isActive !== undefined ? isActive : true,
      isDeleted: false,
    });

    const saveTeacherPosition = await newTeacherPosition.save();

    res.status(201).send({
      message: "Teacher Position is created successfully !",
      data: saveTeacherPosition,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message,
    });
  }
};
