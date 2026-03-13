import UserModel from "../models/user.model.js";

export const createUser = async (req, res) => {
  try {
    const { name, email, phoneNumber, address, identity, dob, role } = req.body;
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).send({
        message: "Email already exsited",
      });
    }
    const newUser = new UserModel({
      name,
      email,
      phoneNumber,
      address,
      identity,
      dob,
      role,
    });
    await newUser.save();
    res.status(201).send({
      message: "User is created successfully !",
      user: newUser,
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};

