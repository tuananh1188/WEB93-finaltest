export const validateTeacher = (req, res, next) => {
  try {
    const {
      name,
      email,
      phoneNumber,
      identity,
      dob,
      degrees,
      teacherPositionsId,
    } = req.body;
    if (!name) {
      return res.status(400).send({
        message: "Name is required !",
      });
    }
    if (!email) {
      return res.status(400).send({
        message: "Email is required !",
      });
    }
    if (!phoneNumber) {
      return res.status(400).send({
        message: "Phone number is required !",
      });
    }
    if (!identity) {
      return res.status(400).send({
        message: "Identity is required !",
      });
    }
    if (!dob) {
      return res.status(400).send({
        message: "Dob is required !",
      });
    }
    if (!degrees) {
      return res.status(400).send({
        message: "Degrees is required !",
      });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      return res.status(400).send({
        message: "Email invalid !",
      });
    }
    if (!Array.isArray(teacherPositionsId) || teacherPositionsId.lenght === 0) {
      return res.status(400).send({
        message: "degrees is required !",
      });
    }
    next();
  } catch (error) {
    res.status(500).send({
      message: error.message,
    });
  }
};
