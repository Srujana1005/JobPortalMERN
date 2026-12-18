
import { Company } from "../models/company.model.js";

// REGISTER COMPANY
export const registerCompany = async (req, res) => {
  try {
    const { companyName } = req.body;

    if (!companyName?.trim()) {
      return res.status(400).json({
        message: "Company name is required.",
        success: false,
      });
    }

    const existingCompany = await Company.findOne({
      name: companyName.trim(),
      userId: req.id,
    });

    if (existingCompany) {
      return res.status(400).json({
        message: "You have already registered this company.",
        success: false,
      });
    }

    const company = await Company.create({
      name: companyName.trim(),
      userId: req.id,
    });

    return res.status(201).json({
      message: "Company registered successfully.",
      company,
      success: true,
    });
  } catch (error) {
    console.error("Register company error:", error);

    return res.status(500).json({
      message: "Internal server error.",
      success: false,
    });
  }
};

// GET LOGGED-IN USER COMPANIES
export const getCompany = async (req, res) => {
  try {
    const userId = req.id;

    const companies = await Company.find({ userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      message: "Companies fetched successfully.",
      companies,
      success: true,
    });
  } catch (error) {
    console.error("Get companies error:", error);

    return res.status(500).json({
      message: "Internal server error.",
      success: false,
    });
  }
};

// GET COMPANY BY ID
export const getCompanyById = async (req, res) => {
  try {
    const companyId = req.params.id;

    const company = await Company.findOne({
      _id: companyId,
      userId: req.id,
    });

    if (!company) {
      return res.status(404).json({
        message: "Company not found.",
        success: false,
      });
    }

    return res.status(200).json({
      company,
      success: true,
    });
  } catch (error) {
    console.error("Get company by ID error:", error);

    return res.status(500).json({
      message: "Internal server error.",
      success: false,
    });
  }
};

// UPDATE COMPANY

export const updateCompany = async (req, res) => {
  try {
    console.log("Request body:", req.body);
    console.log("Uploaded file:", req.file);

    const { name, description, website, location } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({
        message: "Company name is required.",
        success: false,
      });
    }

    const updateData = {
      name: name.trim(),
      description,
      website,
      location,
    };

    const company = await Company.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.id,
      },
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!company) {
      return res.status(404).json({
        message: "Company not found.",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Company information updated successfully.",
      company,
      success: true,
    });

  } catch (error) {
    console.error("Update company error:", error);

    return res.status(500).json({
      message: error.message || "Internal server error.",
      success: false,
    });
  }
};
