import React, { useState } from "react";
import {
  Loader2,
  BriefcaseBusiness,
  Search,
  Building2,
  ArrowUpRight,
  CheckCircle2,
  UserRound,
  Mail,
  LockKeyhole,
  Phone,
  Upload,
  ArrowRight,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import Navbar from "../shared/Navbar";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";

const Signup = () => {
  // Form state
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "student",
    file: null,
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.auth);

  // Handle text inputs and radio buttons
  const changeEventHandler = (e) => {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle profile picture
  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];

    setInput((prev) => ({
      ...prev,
      file: file || null,
    }));
  };

  // Handle form submission
  const submitHandler = async (e) => {
    e.preventDefault();

    if (loading) return;

    const formData = new FormData();

    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);

    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      dispatch(setLoading(true));

      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message || "Account created successfully!");
        navigate("/login");
      } else {
        toast.error(res.data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Signup Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    } finally {
      dispatch(setLoading(false));
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      <Navbar />

      <main className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 py-5 sm:py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-gray-100">
          {/* LEFT SECTION */}
          <section className="relative bg-[#111827] p-6 sm:p-8 md:p-10 lg:p-12 xl:p-14 flex flex-col justify-between overflow-hidden">
            <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-indigo-600/20 blur-3xl -top-24 -right-20" />

            <div className="absolute w-60 h-60 rounded-full bg-blue-500/10 blur-3xl bottom-0 -left-20" />

            <div className="relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                  <BriefcaseBusiness className="text-white w-5 h-5" />
                </div>

                <span className="text-white text-xl sm:text-2xl font-bold">
                  CareerNest
                </span>
              </div>

              <div className="mt-8 sm:mt-12 lg:mt-16">
                <p className="text-indigo-400 text-xs sm:text-sm font-semibold uppercase tracking-[2px] sm:tracking-[3px]">
                  Your Career. Your Future.
                </p>

                <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold text-white leading-tight mt-4">
                  Discover
                  <br />
                  Opportunities.
                  <br />
                  <span className="text-indigo-400">Shape Your Future.</span>
                </h1>

                <p className="text-gray-400 mt-5 max-w-md leading-7 text-sm sm:text-base">
                  Find the right opportunity, connect with leading companies,
                  and take the next step towards your dream career.
                </p>
              </div>
            </div>

            {/* VISUAL CARDS */}
            <div className="relative z-10 mt-10 sm:mt-12 mb-5 sm:mb-8">
              <div className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-2xl p-4 sm:p-5 w-full max-w-sm mx-auto">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-gray-400 text-xs">
                      Career opportunities
                    </p>

                    <h3 className="text-white text-base sm:text-lg font-semibold mt-1">
                      Find your next role
                    </h3>
                  </div>

                  <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <Search className="text-indigo-400" size={22} />
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                      <BriefcaseBusiness
                        className="text-indigo-300"
                        size={20}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">
                        Software Developer
                      </p>

                      <p className="text-gray-400 text-xs mt-1">
                        Full-time · Technology
                      </p>
                    </div>

                    <ArrowUpRight
                      className="text-gray-400 shrink-0"
                      size={18}
                    />
                  </div>

                  <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <Building2 className="text-blue-300" size={20} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium">
                        Top Companies
                      </p>

                      <p className="text-gray-400 text-xs mt-1">
                        Explore new opportunities
                      </p>
                    </div>

                    <ArrowUpRight
                      className="text-gray-400 shrink-0"
                      size={18}
                    />
                  </div>
                </div>
              </div>
            </div>

            <p className="relative z-10 text-xs text-gray-500">
              © 2026 CareerNest. All rights reserved.
            </p>
          </section>

          {/* RIGHT SECTION */}
          <section className="flex items-center justify-center p-5 sm:p-8 md:p-10 lg:p-8 xl:p-12">
            {/* SIGNUP FORM */}
            <form onSubmit={submitHandler} className="w-full max-w-md py-3">
              <div className="mb-7 sm:mb-8">
                <p className="text-indigo-600 text-xs sm:text-sm font-semibold mb-2">
                  GET STARTED FOR FREE
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Create Account
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  Create your account and start exploring opportunities.
                </p>
              </div>

              {/* FULL NAME */}
              <div className="space-y-2 mb-4">
                <Label htmlFor="fullname">Full Name</Label>

                <div className="relative">
                  <UserRound className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                  <Input
                    id="fullname"
                    type="text"
                    name="fullname"
                    value={input.fullname}
                    onChange={changeEventHandler}
                    placeholder="Enter your full name"
                    className="pl-10 h-11 bg-gray-50 rounded-lg"
                    required
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div className="space-y-2 mb-4">
                <Label htmlFor="email">Email Address</Label>

                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                  <Input
                    id="email"
                    type="email"
                    name="email"
                    value={input.email}
                    onChange={changeEventHandler}
                    placeholder="you@example.com"
                    className="pl-10 h-11 bg-gray-50 rounded-lg"
                    required
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="space-y-2 mb-4">
                <Label htmlFor="password">Password</Label>

                <div className="relative">
                  <LockKeyhole className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                  <Input
                    id="password"
                    type="password"
                    name="password"
                    value={input.password}
                    onChange={changeEventHandler}
                    placeholder="Create a password"
                    className="pl-10 h-11 bg-gray-50 rounded-lg"
                    required
                  />
                </div>
              </div>

              {/* PHONE */}
              <div className="space-y-2 mb-4">
                <Label htmlFor="phone">Phone Number</Label>

                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                  <Input
                    id="phone"
                    type="tel"
                    name="phoneNumber"
                    value={input.phoneNumber}
                    onChange={changeEventHandler}
                    placeholder="Enter phone number"
                    className="pl-10 h-11 bg-gray-50 rounded-lg"
                    required
                  />
                </div>
              </div>

              {/* ROLE */}
              <div className="mb-5">
                <Label className="mb-3 block">Register As</Label>

                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <label className="flex items-center gap-2 border border-gray-200 rounded-lg p-2.5 sm:p-3 cursor-pointer hover:border-indigo-400 min-w-0">
                    <input
                      type="radio"
                      name="role"
                      value="student"
                      checked={input.role === "student"}
                      onChange={changeEventHandler}
                      className="accent-indigo-600 shrink-0"
                    />

                    <span className="text-xs sm:text-sm text-gray-700">
                      Student
                    </span>
                  </label>

                  <label className="flex items-center gap-2 border border-gray-200 rounded-lg p-2.5 sm:p-3 cursor-pointer hover:border-indigo-400 min-w-0">
                    <input
                      type="radio"
                      name="role"
                      value="recruiter"
                      checked={input.role === "recruiter"}
                      onChange={changeEventHandler}
                      className="accent-indigo-600 shrink-0"
                    />

                    <span className="text-xs sm:text-sm text-gray-700">
                      Recruiter
                    </span>
                  </label>
                </div>
              </div>

              {/* PROFILE PICTURE */}
              <div className="space-y-2 mb-6">
                <Label htmlFor="profile">Profile Picture</Label>

                <div className="relative">
                  <Upload className="absolute left-3 top-3 h-5 w-5 text-gray-400 pointer-events-none" />

                  <Input
                    id="profile"
                    type="file"
                    name="file"
                    accept="image/*"
                    onChange={changeFileHandler}
                    className="pl-10 h-11 bg-gray-50 rounded-lg cursor-pointer text-xs file:mr-2 file:border-0 file:bg-transparent"
                  />
                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 sm:h-12 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold"
              >
                {loading ? "Please Wait..." : "Create Account"}
              </Button>

              {/* LOGIN LINK */}
              <p className="text-center text-sm text-gray-500 mt-6">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  Login
                </Link>
              </p>

              <div className="flex items-center justify-center gap-2 mt-5 text-xs text-gray-400">
                <CheckCircle2 size={14} />
                Your information is securely handled.
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Signup;
