export const validateUser = (req, res, next) => {
  try {
    const { name, email, phoneNumber, address, identity } = req.body;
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
    if (!address) {
      return res.status(400).send({
        message: "Address is required !",
      });
    }
    if (!identity) {
      return res.status(400).send({
        message: "Identity is required !",
      });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      return res.status(400).send({
        message: "Email invalid !",
      });
    }
    next();
  } catch (error) {
    res.status(500).send({
      message: error.message,
    });
  }
};
