
import React, { useState, useEffect } from "react";
import Navbar from "./shared/Navbar";

import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "@/redux/authSlice";

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "./ui/avatar";

import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

import {
  Pen,
  Mail,
  Phone,
  FileText,
  UserRound,
  BriefcaseBusiness,
  X,
  Upload,
  Save,
  Camera,
} from "lucide-react";

import AppliedJobTable from "./AppliedJobTable";
import { toast } from "sonner";

const Profile = () => {
  const dispatch = useDispatch();

  const { user, profileUpdateLoading } = useSelector(
    (state) => state.auth
  );

  const [open, setOpen] = useState(false);

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [skillsInput, setSkillsInput] = useState("");

  const [resumeFile, setResumeFile] = useState(null);
  const [profilePhotoFile, setProfilePhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");

  const skills = user?.profile?.skills || [];
  const isResume = user?.profile?.resume;

  const fullName = user?.fullname || "Your Name";

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Clean up temporary image preview URL
  useEffect(() => {
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  // Open edit modal
  const handleEdit = () => {
    setFullname(user?.fullname || "");
    setEmail(user?.email || "");
    setPhoneNumber(user?.phoneNumber || "");
    setSkillsInput(user?.profile?.skills?.join(", ") || "");

    setResumeFile(null);
    setProfilePhotoFile(null);
    setPhotoPreview("");

    setOpen(true);
  };

  // Handle profile photo selection
  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please select JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Profile photo must be smaller than 2 MB.");
      e.target.value = "";
      return;
    }

    setProfilePhotoFile(file);

    const previewURL = URL.createObjectURL(file);
    setPhotoPreview(previewURL);
  };

  // Handle resume selection
  const handleResumeChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Please select a PDF file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Resume must be smaller than 5 MB.");
      e.target.value = "";
      return;
    }

    setResumeFile(file);
  };

  // Submit profile update
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("fullname", fullname.trim());
    formData.append("email", email.trim());
    formData.append("phoneNumber", phoneNumber);
    formData.append("skills", skillsInput);

    if (resumeFile) {
      formData.append("file", resumeFile);
    }

    if (profilePhotoFile) {
      formData.append("profilePhoto", profilePhotoFile);
    }

    try {
      const res = await dispatch(updateProfile(formData)).unwrap();

      toast.success(
        res.message || "Profile updated successfully!"
      );

      setResumeFile(null);
      setProfilePhotoFile(null);
      setPhotoPreview("");
      setOpen(false);
    } catch (error) {
      toast.error(error || "Profile update failed.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12">

        {/* PAGE HEADER */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            My Profile
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Manage your personal information and career details.
          </p>
        </div>

        {/* PROFILE CARD */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

            <div className="flex items-center gap-4 min-w-0">
              <Avatar className="h-16 w-16 sm:h-20 sm:w-20 border border-gray-200">
                <AvatarImage
                  src={user?.profile?.profilePhoto}
                  alt={fullName}
                />

                <AvatarFallback className="bg-indigo-100 text-indigo-700 text-xl font-semibold">
                  {initials || "U"}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 truncate">
                  {fullName}
                </h2>

                <p className="text-sm text-gray-500 mt-1 capitalize">
                  {user?.role || "Student"}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  CareerNest Member
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={handleEdit}
              className="rounded-lg border-gray-200 hover:border-indigo-300 hover:text-indigo-600"
            >
              <Pen size={15} className="mr-2" />
              Edit Profile
            </Button>
          </div>

          {/* CONTACT DETAILS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-gray-100 mt-7 pt-6">

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center">
                <Mail size={18} className="text-indigo-600" />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-gray-400">
                  Email Address
                </p>

                <p className="text-sm font-medium text-gray-700 truncate">
                  {user?.email || "Not provided"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center">
                <Phone size={18} className="text-indigo-600" />
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Phone Number
                </p>

                <p className="text-sm font-medium text-gray-700">
                  {user?.phoneNumber || "Not provided"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SKILLS & RESUME */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">

          {/* SKILLS */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-5">
              <UserRound size={18} className="text-indigo-600" />

              <h2 className="font-semibold text-gray-900">
                Skills
              </h2>
            </div>

            {skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge
                    key={`${skill}-${index}`}
                    variant="secondary"
                    className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-0 px-3 py-1.5 rounded-md font-medium"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">
                No skills added yet.
              </p>
            )}
          </div>

          {/* RESUME */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-5">
              <FileText size={18} className="text-indigo-600" />

              <h2 className="font-semibold text-gray-900">
                Resume
              </h2>
            </div>

            {isResume ? (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                    <FileText size={19} className="text-indigo-600" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {user?.profile?.resumeOriginalName || "My Resume"}
                    </p>

                    <p className="text-xs text-gray-400">
                      Uploaded resume
                    </p>
                  </div>
                </div>

                <a
                  href={isResume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-700 shrink-0"
                >
                  View
                </a>
              </div>
            ) : (
              <p className="text-sm text-gray-400">
                No resume uploaded yet.
              </p>
            )}
          </div>
        </div>

        {/* APPLIED JOBS */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm mt-6">
          <div className="flex items-center gap-2 mb-2">
            <BriefcaseBusiness size={18} className="text-indigo-600" />

            <h2 className="font-semibold text-gray-900">
              Applied Jobs
            </h2>
          </div>

          <p className="text-xs text-gray-400 mb-5">
            Track the status of your job applications.
          </p>

          <AppliedJobTable />
        </div>
      </main>

      {/* EDIT PROFILE MODAL */}
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4 py-6">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Edit Profile
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Update your personal and career details.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={profileUpdateLoading}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-50"
                aria-label="Close edit profile"
              >
                <X size={20} />
              </button>
            </div>

            {/* EDIT FORM */}
            <form onSubmit={handleSubmit} className="p-5 space-y-4">

              {/* PROFILE PHOTO UPLOAD */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Profile Photo
                </label>

                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20 border border-gray-200">
                    <AvatarImage
                      src={
                        photoPreview ||
                        user?.profile?.profilePhoto
                      }
                      alt="Profile preview"
                    />

                    <AvatarFallback className="bg-indigo-100 text-indigo-700 font-semibold text-xl">
                      {initials || "U"}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 hover:border-indigo-400 hover:text-indigo-600 cursor-pointer text-sm font-medium transition-colors">
                      <Camera size={16} />
                      Change Photo

                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={handlePhotoChange}
                      />
                    </label>

                    <p className="text-xs text-gray-400 mt-2">
                      JPG, PNG or WEBP · Maximum 2 MB
                    </p>

                    {profilePhotoFile && (
                      <p className="text-xs text-green-600 mt-1">
                        Photo selected successfully.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* FULL NAME */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Full Name
                </label>

                <input
                  type="text"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full h-11 px-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  required
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full h-11 px-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  required
                />
              </div>

              {/* PHONE */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Phone Number
                </label>

                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Enter your phone number"
                  className="w-full h-11 px-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  required
                />
              </div>

              {/* SKILLS */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Skills
                </label>

                <textarea
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  placeholder="Example: React, JavaScript, HTML, CSS"
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm outline-none resize-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

                <p className="text-xs text-gray-400 mt-1">
                  Separate each skill with a comma.
                </p>
              </div>

              {/* RESUME UPLOAD */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Update Resume
                </label>

                <label className="flex items-center gap-3 p-3 rounded-lg border border-dashed border-gray-300 hover:border-indigo-400 cursor-pointer transition-colors">
                  <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                    <Upload size={18} className="text-indigo-600" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">
                      {resumeFile?.name || "Choose a PDF resume"}
                    </p>

                    <p className="text-xs text-gray-400">
                      PDF only · Maximum 5 MB
                    </p>
                  </div>

                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    className="hidden"
                    onChange={handleResumeChange}
                  />
                </label>

                {resumeFile && (
                  <p className="text-xs text-green-600 mt-2">
                    PDF selected successfully.
                  </p>
                )}
              </div>

              {/* FORM ACTIONS */}
              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  disabled={profileUpdateLoading}
                  className="rounded-lg"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={profileUpdateLoading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg min-w-28"
                >
                  {profileUpdateLoading ? (
                    "Saving..."
                  ) : (
                    <>
                      <Save size={16} className="mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
