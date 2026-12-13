
import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import cloudinary from "../config/cloudinary.js";

// REGISTER
export const register = async (req, res) => {
  try {
    const {
      fullname,
      email,
      phoneNumber,
      password,
      role,
    } = req.body;

    if (!fullname || !email || !phoneNumber || !password || !role) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }

    if (!["student", "recruiter"].includes(role)) {
      return res.status(400).json({
        message: "Invalid role",
        success: false,
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists with this email",
        success: false,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      fullname,
      email: normalizedEmail,
      phoneNumber,
      password: hashedPassword,
      role,
    });

    return res.status(201).json({
      message: "Account created successfully",
      success: true,
      user: {
        _id: newUser._id,
        fullname: newUser.fullname,
        email: newUser.email,
        phoneNumber: newUser.phoneNumber,
        role: newUser.role,
        profile: newUser.profile,
      },
    });

  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};


// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(400).json({
        message: "Incorrect email or password.",
        success: false,
      });
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "Incorrect email or password.",
        success: false,
      });
    }

    if (role !== user.role) {
      return res.status(400).json({
        message: "Account doesn't exist with current role.",
        success: false,
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
      },
      process.env.SECRET_KEY,
      {
        expiresIn: "1d",
      }
    );

    const safeUser = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "lax",
        secure: false,
      })
      .json({
        message: `Welcome back ${safeUser.fullname}`,
        user: safeUser,
        success: true,
      });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};


// LOGOUT
export const logout = async (req, res) => {
  try {
    return res
      .status(200)
      .cookie("token", "", {
        maxAge: 0,
        httpOnly: true,
        sameSite: "lax",
        secure: false,
      })
      .json({
        message: "Logged out successfully.",
        success: true,
      });

  } catch (error) {
    console.error("Logout error:", error);

    return res.status(500).json({
      message: "Logout failed.",
      success: false,
    });
  }
};


// PROFILE UPDATE
export const updateprofile = async (req, res) => {
  try {
    const {
      fullname,
      email,
      phoneNumber,
      bio,
      skills,
    } = req.body;

    const userId = req.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
        success: false,
      });
    }

    // UPDATE NAME
    if (fullname !== undefined) {
      if (!fullname.trim()) {
        return res.status(400).json({
          message: "Full name cannot be empty.",
          success: false,
        });
      }

      user.fullname = fullname.trim();
    }

    // UPDATE EMAIL
    if (email !== undefined) {
      const normalizedEmail = email.trim().toLowerCase();

      if (!normalizedEmail) {
        return res.status(400).json({
          message: "Email cannot be empty.",
          success: false,
        });
      }

      const existingUser = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: userId },
      });

      if (existingUser) {
        return res.status(400).json({
          message: "Email is already in use.",
          success: false,
        });
      }

      user.email = normalizedEmail;
    }

    // UPDATE PHONE
    if (phoneNumber !== undefined) {
      const parsedPhone = Number(phoneNumber);

      if (
        !Number.isSafeInteger(parsedPhone) ||
        parsedPhone <= 0
      ) {
        return res.status(400).json({
          message: "Invalid phone number.",
          success: false,
        });
      }

      user.phoneNumber = parsedPhone;
    }

    // UPDATE PROFILE
    if (bio !== undefined) {
      user.profile.bio = bio;
    }

    if (skills !== undefined) {
      user.profile.skills = skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);
    }

    // GET UPLOADED FILES
    const resumeFile = req.files?.file?.[0];

    const profilePhotoFile =
      req.files?.profilePhoto?.[0];

    // UPLOAD RESUME
    if (resumeFile) {
      if (resumeFile.mimetype !== "application/pdf") {
        return res.status(400).json({
          message: "Only PDF resumes are allowed.",
          success: false,
        });
      }

      const originalName = resumeFile.originalname;

      const safeName = originalName
        .replace(/\.pdf$/i, "")
        .replace(/[^a-zA-Z0-9_-]/g, "_");

      const resumeResult = await new Promise(
        (resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              resource_type: "raw",
              folder: "careernest/resumes",
              public_id: `${userId}_${Date.now()}_${safeName}.pdf`,
            },
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            }
          );

          stream.end(resumeFile.buffer);
        }
      );

      user.profile.resume = resumeResult.secure_url;

      user.profile.resumeOriginalName = originalName;
    }

    // UPLOAD PROFILE PHOTO
    if (profilePhotoFile) {
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
      ];

      if (!allowedTypes.includes(profilePhotoFile.mimetype)) {
        return res.status(400).json({
          message: "Only JPG, PNG and WEBP images are allowed.",
          success: false,
        });
      }

      if (profilePhotoFile.size > 2 * 1024 * 1024) {
        return res.status(400).json({
          message: "Profile photo must be smaller than 2 MB.",
          success: false,
        });
      }

      const photoResult = await new Promise(
        (resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              resource_type: "image",
              folder: "careernest/profile_photos",
              public_id: `${userId}_profile`,
              overwrite: true,
              transformation: [
                {
                  width: 500,
                  height: 500,
                  crop: "fill",
                },
              ],
            },
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            }
          );

          stream.end(profilePhotoFile.buffer);
        }
      );

      user.profile.profilePhoto = photoResult.secure_url;
    }

    // SAVE USER
    await user.save();

    // RETURN UPDATED USER
    const updatedUser = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    return res.status(200).json({
      message: "Profile updated successfully.",
      user: updatedUser,
      success: true,
    });

  } catch (error) {
    console.error("Profile update error:", error);

    return res.status(500).json({
      message: error.message || "Profile update failed.",
      success: false,
    });
  }
};
