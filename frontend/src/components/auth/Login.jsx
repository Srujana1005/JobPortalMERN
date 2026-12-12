
import React, { useState } from "react";
import {
  Loader2,
  BriefcaseBusiness,
  Mail,
  LockKeyhole,
  Search,
  Building2,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import Navbar from "../shared/Navbar";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { USER_API_END_POINT } from "../../utils/constant";
import { setLoading ,setAuthUser} from "@/redux/authSlice";
import { useDispatch, useSelector } from "react-redux";
import store from "@/redux/store";

const Login = () => {
  const { loading } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Login form state
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "student",
  });

  // Handle input changes
  const changeEventHandler = (e) => {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle login submission
  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      dispatch(setLoading(true));

      const res = await axios.post(
        `${USER_API_END_POINT}/login`,
        input,
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setAuthUser(res.data.user))
        toast.success(res.data.message);
        navigate("/");
      }
    } catch (error) {
      console.log("Status:", error.response?.status);
      console.log(
        "Backend message:",
        error.response?.data?.message
      );
      console.log("Login error:", error);

      toast.error(
        error.response?.data?.message || "Login failed"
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
                  Welcome Back
                </p>

                <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold text-white leading-tight mt-4">
                  Your Next
                  <br />
                  Opportunity
                  <br />
                  <span className="text-indigo-400">
                    Awaits You.
                  </span>
                </h1>

                <p className="text-gray-400 mt-5 max-w-md leading-7 text-sm sm:text-base">
                  Sign in to explore new opportunities, connect with
                  recruiters, and continue building your career.
                </p>

              </div>
            </div>

            {/* VISUAL CARDS */}
            <div className="relative z-10 mt-10 sm:mt-12 mb-5 sm:mb-8">

              <div className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-2xl p-4 sm:p-5 w-full max-w-sm mx-auto">

                <div className="flex items-center justify-between gap-3">

                  <div>
                    <p className="text-gray-400 text-xs">
                      Discover opportunities
                    </p>

                    <h3 className="text-white text-base sm:text-lg font-semibold mt-1">
                      Find your perfect role
                    </h3>
                  </div>

                  <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <Search className="text-indigo-400" size={22} />
                  </div>

                </div>

                <div className="mt-4 space-y-3">

                  <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3 min-w-0">

                    <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                      <BriefcaseBusiness className="text-indigo-300" size={20} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">
                        Software Developer
                      </p>

                      <p className="text-gray-400 text-xs mt-1">
                        Full-time · Technology
                      </p>
                    </div>

                    <ArrowUpRight className="text-gray-400 shrink-0" size={18} />

                  </div>

                  <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3 min-w-0">

                    <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <Building2 className="text-blue-300" size={20} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium">
                        Leading Companies
                      </p>

                      <p className="text-gray-400 text-xs mt-1">
                        Connect with recruiters
                      </p>
                    </div>

                    <ArrowUpRight className="text-gray-400 shrink-0" size={18} />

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

            {/* LOGIN FORM */}
            <form
              onSubmit={submitHandler}
              className="w-full max-w-md py-5"
            >

              <div className="mb-8">

                <p className="text-indigo-600 text-xs sm:text-sm font-semibold mb-2">
                  WELCOME TO CAREERNEST
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Login to your account
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  Enter your credentials to continue.
                </p>

              </div>

              {/* EMAIL */}
              <div className="space-y-2 mb-6">

                <Label htmlFor="email">
                  Email Address
                </Label>

                <div className="relative">

                  <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                  <Input
                    id="email"
                    type="email"
                    name="email"
                    value={input.email}
                    onChange={changeEventHandler}
                    placeholder="you@example.com"
                    className="pl-10 h-12 bg-gray-50 rounded-lg"
                    required
                  />

                </div>
              </div>

              {/* PASSWORD */}
              <div className="space-y-2 mb-6">

                <div className="flex items-center justify-between gap-2">

                  <Label htmlFor="password">
                    Password
                  </Label>

                  <Link
                    to="/forgot-password"
                    className="text-xs font-medium text-indigo-600 hover:underline"
                  >
                    Forgot password?
                  </Link>

                </div>

                <div className="relative">

                  <LockKeyhole className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                  <Input
                    id="password"
                    type="password"
                    name="password"
                    value={input.password}
                    onChange={changeEventHandler}
                    placeholder="Enter your password"
                    className="pl-10 h-12 bg-gray-50 rounded-lg"
                    required
                  />

                </div>
              </div>

              {/* ROLE */}
              <div className="mb-7">

                <Label className="mb-3 block">
                  Login As
                </Label>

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

              {/* LOGIN BUTTON */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Please Wait...
                  </>
                ) : (
                  <>
                    Login
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>

              {/* SIGNUP LINK */}
              <p className="text-center text-sm text-gray-500 mt-7">

                Don't have an account?{" "}

                <Link
                  to="/signup"
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  Sign Up
                </Link>

              </p>

              <div className="flex items-center justify-center gap-2 mt-7 text-xs text-gray-400">
                <ShieldCheck size={15} />
                Secure access to your CareerNest account.
              </div>

            </form>
          </section>

        </div>
      </main>
    </div>
  );
};

export default Login;
