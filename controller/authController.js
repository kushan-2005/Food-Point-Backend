import user from "../models/userSchema.js";
import bcrypt, { compare } from "bcrypt";
import jwt from 'jsonwebtoken'

const SECRETKEY = 'job_portal;'

export const registerUser = async (req, res) => {
  try {
    const { username, useremail, userphone, userpassword } = req.body;
    console.log("Registering user:", { username, useremail, userphone });

    // Explicit validation
    if (!username || !useremail || !userphone || !userpassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required (username, useremail, userphone, userpassword)",
      });
    }

    // Check if user already exists
    const existingUser = await user.findOne({ email: useremail });
    if (existingUser) {
      console.log("User already exists:", useremail);
      return res.status(400).json({
        success: false,
        message: "An account with this email already exists. Please login instead.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(userpassword, 10);

    const newUser = await user.create({
      name: username,
      email: useremail,
      phone: userphone,
      password: hashedPassword
    });

    console.log("User registered successfully:", newUser._id);
    res.status(200).json({
      success: true,
      message: "Registration successful! You can now login.",
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error during registration",
    });
  }
};

export const loginUser = async (req,res) => {
  try {
    const { useremail,userpassword } = req.body;

    const userData = await user.findOne({ email : useremail})
    if(!userData){
      return res.status(500).json({
        success:false,
        message:"User not found"
      })
    }
    const isPasswordMatch = await bcrypt.compare(userpassword, userData.password);
    if(!isPasswordMatch){
      return res.status(500).json({
        success:false,
        message:"Invalid Password"
      })
    }

    //token generate
    //to generate token we use sign
    //with {payload},secretkey,and {expiry} which is optional
    const payload = {
      id: userData._id,
      name: userData.name,
      role: 'user' // Add role for differentiation
    };
    const token = jwt.sign(payload, SECRETKEY, { expiresIn: "1d" });


    res.status(200).json({
      success:true,
      message:"User logged in Successfully",
      token:token
    })
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message:'Error in login'
    })
  }
}