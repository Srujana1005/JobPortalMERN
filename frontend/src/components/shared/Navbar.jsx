import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  BriefcaseBusiness,
  LogOut,
  UserRound,
  ChevronDown,
  Menu,
  X,
  FileText,
  PlusCircle,
} from "lucide-react";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Button } from "../ui/button";

import { useDispatch, useSelector } from "react-redux";
import { setAuthUser } from "@/redux/authSlice";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_END_POINT } from "../../utils/constant";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const closeMenu = () => setIsMenuOpen(false);

  // LOGOUT HANDLER
  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setAuthUser(null));

        toast.success(res.data.message || "Logged out successfully");

        navigate("/login");
      }
    } catch (error) {
      console.error("Logout error:", error);

      toast.error(error.response?.data?.message || "Logout failed");
    } finally {
      closeMenu();
    }
  };

  // USER DETAILS
  const fullName = user?.fullname || "User";
  const email = user?.email || "";

  const profilePhoto = user?.profile?.profilePhoto || "";

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isRecruiter = user?.role === "recruiter";

  // REUSABLE AVATAR
  const UserAvatar = ({ size = "h-10 w-10" }) => (
    <Avatar className={`${size} border border-gray-200`}>
      <AvatarImage src={profilePhoto || undefined} alt={fullName} />

      <AvatarFallback className="bg-indigo-100 text-indigo-700 font-semibold">
        {initials || "U"}
      </AvatarFallback>
    </Avatar>
  );

  return (
    <nav className="font-sans w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MAIN NAVBAR */}
        <div className="h-16 md:h-[76px] flex items-center justify-between">
          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 shrink-0"
          >
            <div className="w-9 h-9 md:w-10 md:h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <BriefcaseBusiness className="text-white w-5 h-5" />
            </div>

            <span className="text-xl md:text-2xl font-bold tracking-tight text-gray-900">
              Career<span className="text-indigo-600">Nest</span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:flex items-center">
            <ul className="flex items-center gap-6 lg:gap-8 text-sm lg:text-[15px] font-medium text-gray-600">
              {user && user.role === "recruiter" ? (
                <>
                  <li>
                    <Link
                      to="/"
                      className="hover:text-indigo-600 transition-colors"
                    >
                      Companies
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/admin/jobs"
                      className="hover:text-indigo-600 transition-colors"
                    >
                      Jobs
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link
                      to="/"
                      className="hover:text-indigo-600 transition-colors"
                    >
                      Home
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/jobs"
                      className="hover:text-indigo-600 transition-colors"
                    >
                      Jobs
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/browse"
                      className="hover:text-indigo-600 transition-colors"
                    >
                      Browse
                    </Link>
                  </li>
                </>
              )}
              
            </ul>
          </div>

          {/* DESKTOP AUTH */}
          <div className="hidden md:flex items-center gap-3">
            {!user ? (
              <>
                <Link to="/login">
                  <Button
                    variant="outline"
                    className="border-gray-200 text-gray-700 hover:text-indigo-600 hover:border-indigo-300 rounded-lg px-5"
                  >
                    Login
                  </Button>
                </Link>

                <Link to="/signup">
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-5">
                    Sign Up
                  </Button>
                </Link>
              </>
            ) : (
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    className="flex items-center gap-2 outline-none rounded-full hover:bg-gray-50 p-1.5 transition-colors"
                    aria-label="Open user menu"
                  >
                    <UserAvatar />

                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  </button>
                </PopoverTrigger>

                <PopoverContent align="end" className="w-72 p-4 mr-2">
                  {/* USER DETAILS */}
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
                    <UserAvatar size="h-12 w-12" />

                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 truncate">
                        {fullName}
                      </p>

                      <p className="text-xs text-gray-500 truncate">{email}</p>

                      <p className="text-xs text-indigo-600 capitalize mt-1">
                        {user.role}
                      </p>
                    </div>
                  </div>

                  {/* PROFILE OPTIONS */}
                  <div className="flex flex-col gap-1 pt-3">
                    {user && user.role === "student" && (
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 p-2.5 rounded-lg text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                      >
                        <UserRound size={18} />
                        View Profile
                      </Link>
                    )}

                    {isRecruiter ? (
                      <Link
                        to="/admin/jobs/create"
                        className="flex items-center gap-3 p-2.5 rounded-lg text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                      >
                        <PlusCircle size={18} />
                        Post a Job
                      </Link>
                    ) : (
                      <Link
                        to="/my-applications"
                        className="flex items-center gap-3 p-2.5 rounded-lg text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                      >
                        <FileText size={18} />
                        My Applications
                      </Link>
                    )}

                    <button
                      onClick={logoutHandler}
                      className="flex items-center gap-3 p-2.5 rounded-lg text-sm text-red-600 hover:bg-red-50 transition-colors w-full"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                </PopoverContent>
              </Popover>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="flex items-center gap-3 md:hidden">
            {user && <UserAvatar size="h-9 w-9" />}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white py-4">
            {/* USER DETAILS */}
            {user && (
              <>
                <div className="flex items-center gap-3 px-4 pb-5">
                  <UserAvatar size="h-12 w-12" />

                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900 truncate">
                      {fullName}
                    </p>

                    <p className="text-sm text-gray-500 truncate">{email}</p>

                    <p className="text-sm text-indigo-600 capitalize mt-1">
                      {user.role}
                    </p>
                  </div>
                </div>

                {/* PROFILE ACTIONS */}
                <div className="border-t border-gray-100 py-3 px-4 space-y-1">
                  <Link
                    to="/profile"
                    onClick={closeMenu}
                    className="flex items-center gap-4 px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <UserRound size={20} />
                    <span className="text-sm font-medium">View Profile</span>
                  </Link>

                  {isRecruiter ? (
                    <Link
                      to="/admin/jobs/create"
                      onClick={closeMenu}
                      className="flex items-center gap-4 px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <PlusCircle size={20} />
                      <span className="text-sm font-medium">Post a Job</span>
                    </Link>
                  ) : (
                    <Link
                      to="/my-applications"
                      onClick={closeMenu}
                      className="flex items-center gap-4 px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <FileText size={20} />
                      <span className="text-sm font-medium">
                        My Applications
                      </span>
                    </Link>
                  )}

                  <button
                    onClick={logoutHandler}
                    className="flex items-center gap-4 w-full px-3 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={20} />
                    <span className="text-sm font-medium">Logout</span>
                  </button>
                </div>

                <div className="border-t border-gray-100 my-2" />
              </>
            )}

            {/* MAIN NAVIGATION */}
            <ul className="flex flex-col gap-1 px-4 py-2 text-sm font-medium text-gray-700">
              <li>
                <Link
                  to="/"
                  onClick={closeMenu}
                  className="block px-3 py-3 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/jobs"
                  onClick={closeMenu}
                  className="block px-3 py-3 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  Jobs
                </Link>
              </li>

              <li>
                <Link
                  to="/browse"
                  onClick={closeMenu}
                  className="block px-3 py-3 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  Browse
                </Link>
              </li>
            </ul>

            {/* MOBILE AUTH */}
            {!user && (
              <div className="flex flex-col gap-3 mt-3 px-4 pt-4 border-t border-gray-100">
                <Link to="/login" onClick={closeMenu}>
                  <Button
                    variant="outline"
                    className="w-full border-gray-200 rounded-lg"
                  >
                    Login
                  </Button>
                </Link>

                <Link to="/signup" onClick={closeMenu}>
                  <Button className="w-full bg-indigo-600 hover:bg-indigo-700 rounded-lg">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
