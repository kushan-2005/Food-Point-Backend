import Admin from "../models/adminUserSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRETKEY = "lordkey";

// REGISTER
export const registerUser = async (req, res) => {
  try {
    const { username, useremail, userphone, userpassword, name, email, password } = req.body;
    console.log("Register Attempt Body:", req.body);

    const finalName = name || username;
    const finalEmail = email || useremail;
    const finalPassword = password || userpassword;

    if (!finalName || !finalEmail || !finalPassword) {
      return res.status(400).json({
        success: false,
        message: `Missing fields. Received: ${JSON.stringify(req.body)}`,
      });
    }

    // check existing user
    const existingUser = await Admin.findOne({ email: finalEmail });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Admin already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(finalPassword, salt);

    const newUser = await Admin.create({
      name: finalName,
      email: finalEmail,
      phone: userphone || "",
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      data: newUser,
    });
  } catch (error) {
    console.error("Register error:", error);

    res.status(500).json({
      success: false,
      message: "Error registering admin",
    });
  }
};

// LOGIN
export const loginUser = async (req, res) => {
  try {
    const { useremail, userpassword, email, password } = req.body;
    console.log("Login Attempt Body:", req.body);

    const finalEmail = email || useremail;
    const finalPassword = password || userpassword;

    if (!finalEmail || !finalPassword) {
      return res.status(400).json({
        success: false,
        message: `Credentials missing. Received: ${JSON.stringify(req.body)}`,
      });
    }

    const user = await Admin.findOne({ email: finalEmail });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(finalPassword, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const payload = {
      id: user._id,
      email: user.email,
      role: "admin",
    };

    const token = jwt.sign(payload, SECRETKEY, { expiresIn: "1h" });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      admin: user
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};  