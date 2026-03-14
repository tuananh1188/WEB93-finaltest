import mongoose from "mongoose";
import TeacherModel from "../models/teacher.model.js";
import UserModel from "../models/user.model.js";

const generateUniqueCode = async () => {
  let code;
  let isExist = true;
  while (isExist) {
    code = Math.floor(1000000000 + Math.random() * 9000000000).toString();
    const check = await TeacherModel.findOne({ code });
    if (!check) isExist = false;
  }
  return code;
};

export const createTeacher = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const {
      name,
      email,
      phoneNumber,
      address,
      identity,
      dob,
      startDate,
      teacherPositionsId,
      degrees,
    } = req.body;
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      await session.abortTransaction();
      return res.status(400).send({
        message: "Email is existed !",
      });
    }
    const newUser = new UserModel({
      name,
      email,
      phoneNumber,
      address,
      identity,
      dob,
      role: "TEACHER",
    });
    const savedUser = await newUser.save({ session });

    const code = await generateUniqueCode();
    const newTeacher = new TeacherModel({
      userId: savedUser._id,
      code,
      startDate,
      teacherPositionsId,
      degrees,
    });
    const savedTeacher = await newTeacher.save({ session });
    await session.commitTransaction();
    session.endSession();
    const result = await TeacherModel.findById(savedTeacher._id).populate(
      "userId",
    );
    res.status(201).send({
      message: "Teacher is created successfully !",
      data: result,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(500).send({
      message: error.message,
    });
  }
};

export const getTeachers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const teachers = await TeacherModel.find({ isDeleted: false })
      .populate("userId", "name email phoneNumber address")
      .populate({
        path: "teacherPositionsId",
        select: "name code",
        model: "TeacherPosition",
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await TeacherModel.countDocuments({ isDeleted: false });
    res.status(200).send({
      data: teachers,
      pagination: {
        totalItems: total,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
        limit,
      },
    });
  } catch (error) {
    res.status(500).send({
      message: error.message,
    });
  }
};
