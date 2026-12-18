
import React, { useState } from "react";
import axios from "axios";
import Navbar from "../shared/Navbar";
import { ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { COMPANY_API_END_POINT } from "@/utils/constant";

const CompanySetup = () => {
  const navigate = useNavigate();
  const params = useParams();

  const [loading, setLoading] = useState(false);

  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });

  // Handle text input changes
  const changeEventHandler = (e) => {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle logo selection
  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];

    if (file && !file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    setInput((prev) => ({
      ...prev,
      file,
    }));
  };

  // Update company details
  const submitHandler = async (e) => {
    e.preventDefault();

    if (!params.id) {
      toast.error("Company ID is missing.");
      return;
    }

    if (!input.name.trim()) {
      toast.error("Company name is required.");
      return;
    }

    const formData = new FormData();

    formData.append("name", input.name.trim());
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);

    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true);

      const res = await axios.put(
        `${COMPANY_API_END_POINT}/update/${params.id}`,
        formData,
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success(res.data.message || "Company updated successfully.");
        navigate("/admin/companies");
      } else {
        toast.error(res.data.message || "Company update failed.");
      }
    } catch (error) {
      console.error("Company update error:", error);

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Failed to update company."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-3xl mx-auto p-6">
        <form
          onSubmit={submitHandler}
          className="space-y-6 bg-white p-6 rounded-xl shadow-sm border"
        >
          {/* Back Button */}
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admin/companies")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          {/* Heading */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Company Setup
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Update your company information and logo.
            </p>
          </div>

          {/* Company Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Company Name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Enter company name"
              value={input.name}
              onChange={changeEventHandler}
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              name="description"
              type="text"
              placeholder="Enter company description"
              value={input.description}
              onChange={changeEventHandler}
            />
          </div>

          {/* Website */}
          <div className="space-y-2">
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              name="website"
              type="url"
              placeholder="https://example.com"
              value={input.website}
              onChange={changeEventHandler}
            />
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              name="location"
              type="text"
              placeholder="Enter company location"
              value={input.location}
              onChange={changeEventHandler}
            />
          </div>

          {/* Company Logo */}
          <div className="space-y-2">
            <Label htmlFor="file">Company Logo</Label>
            <Input
              id="file"
              type="file"
              accept="image/*"
              onChange={changeFileHandler}
            />

            {input.file && (
              <p className="text-sm text-gray-500">
                Selected file: {input.file.name}
              </p>
            )}
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full"
          >
            {loading ? "Updating..." : "Update Company"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CompanySetup;
