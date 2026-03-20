// file ada karana extension haku built in tool illada karana
import Admin from "../models/adminUserSchema.js";
import bcrypt from "bcrypt";

export const createUser = async (req, res) => {
  try {
    const { username, useremail, userphone, userpassword } = req.body;

    if (!username || !useremail || !userpassword) {
      return res.status(400).json({
        success: false,
        message: "Please provide username, email, and password.",
      });
    }

    const existingAdmin = await Admin.findOne({ email: useremail });
    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: "Admin with this email already exists.",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userpassword, salt);

    const newAdmin = await Admin.create({
      name: username,
      email: useremail,
      phone: userphone,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "Admin created successfully",
      data: newAdmin,
    });
  } catch (error) {
    console.error("Error in creating admin:", error);
    res.status(500).json({
      success: false,
      message: "Error in creating admin",
      error: error.message,
    });
  }
};

export const getUser = async (req, res) => {
  try {
    const adminData = await Admin.find().select("-password");
    res.status(200).json({
      success: true,
      message: "Admins fetched successfully",
      data: adminData,
    });
  } catch (error) {
    console.error("Error in fetching admins:", error);
    res.status(500).json({
      success: false,
      message: "Error in fetching admins",
      error: error.message,
    });
  }
};

export const singleView = async (req, res) => {
  try {
    const id = req.params.diplomo; //passing id in url
    const adminData = await Admin.findById(id).select("-password"); //mongodb function

    if (!adminData) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Admin data fetched successfully",
      data: adminData,
    })
  } catch (error) {
    console.error("Error in fetching single admin:", error);
    res.status(500).json({
      success: false,
      message: "Error in fetching data!",
    })
  }
};

//delete
export const deleteUser = async(req,res) => {
    try {
        const id=req.params.id;
        const deleteData = await Admin.findByIdAndDelete(id); //mongodb function

        if (!deleteData) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        res.status(200).json({
            success:true,
            message:"Admin deleted successfully"
        })
    } catch (error) {
        console.error("Error in deleting admin:", error);
        res.status(500).json({
            success:false,
            message:"Error in deleting admin",
            error: error.message
        })
    }
};

export const updateUser = async(req,res) => {
    try {
        const id = req.params.id;
        const updatePayload = req.body;

        // If password is being updated, hash it
        if (updatePayload.password) {
            const salt = await bcrypt.genSalt(10);
            updatePayload.password = await bcrypt.hash(updatePayload.password, salt);
        }

        const updatedAdmin = await Admin.findByIdAndUpdate(id, updatePayload, { new: true, runValidators: true }).select("-password");

        if (!updatedAdmin) {
            return res.status(404).json({ success: false, message: "Admin not found" });
        }

        res.status(200).json({
            success:true,
            message:"Admin updated successfully",
            data: updatedAdmin
        })
    } catch (error) {
        console.error("Error in updating admin:", error);
        res.status(500).json({
            success:false,
            message:"Error in updating admin",
            error: error.message
    })
}
}