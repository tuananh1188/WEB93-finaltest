import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    code: {
      type: String,
      unique: true,
      required: true,
    },
    startDate: {
      type: Date,
    },
    endDate: {
      type: Date,
    },
    teacherPositionsId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TeacherPosition",
      },
    ],
    degrees: [
      {
        typeDegrees: {
          type: String,
        },
        school: String,
        major: String,
        year: Number,
        isGraduated: Boolean,
      },
    ],
  },
  { timestamps: true },
);

const TeacherModel = mongoose.model("Teacher", teacherSchema);
export default TeacherModel;
