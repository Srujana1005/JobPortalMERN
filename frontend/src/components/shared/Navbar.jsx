
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  LogOut,
  UserRound,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "../ui/button";

const Navbar = () => {
  const user = false;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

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

            <span className="font-sans text-xl md:text-2xl font-bold tracking-tight text-gray-900">
              Career<span className="text-indigo-600">Nest</span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            <ul className="flex items-center gap-6 lg:gap-8 text-sm lg:text-[15px] font-medium text-gray-600">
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
            </ul>
          </div>

          {/* DESKTOP AUTH BUTTONS */}
          <div className="hidden md:flex items-center gap-3">
            {!user ? (
              <>
                <Link to="/login">
                  <Button
                    variant="outline"
                    className="font-sans border-gray-200 text-gray-700 hover:text-indigo-600 hover:border-indigo-300 rounded-lg px-5"
                  >
                    Login
                  </Button>
                </Link>

                <Link to="/signup">
                  <Button className="font-sans bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-5">
                    Sign Up
                  </Button>
                </Link>
              </>
            ) : (
              <Popover>
                <PopoverTrigger asChild>
                  <button className="flex items-center gap-2 outline-none">
                    <Avatar className="h-10 w-10 border border-gray-200">
                      <AvatarImage src="https://github.com/shadcn.png" />
                    </Avatar>

                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  </button>
                </PopoverTrigger>

                <PopoverContent className="font-sans w-72 p-4 mr-5">
                  <div className="flex items-center gap-3 pb-4 border-b">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="https://github.com/shadcn.png" />
                    </Avatar>

                    <div>
                      <p className="font-sans font-semibold text-gray-900">
                        Srujana MernStack
                      </p>

                      <p className="text-xs text-gray-500">
                        srujana@example.com
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 pt-3">
                    <Link
                      to="/profile"
                      className="flex items-center gap-3 p-2.5 rounded-lg text-sm text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      <UserRound size={18} />
                      View Profile
                    </Link>

                    <button className="flex items-center gap-3 p-2.5 rounded-lg text-sm text-gray-600 hover:bg-red-50 hover:text-red-600">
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
            {user && (
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://github.com/shadcn.png" />
              </Avatar>
            )}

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

        {/* MOBILE DROPDOWN MENU */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-5 animate-in slide-in-from-top-2 duration-200">

            {/* MOBILE NAV LINKS */}
            <ul className="flex flex-col gap-1 text-sm font-medium text-gray-700">
              <li>
                <Link
                  to="/"
                  onClick={closeMenu}
                  className="block px-4 py-3 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/jobs"
                  onClick={closeMenu}
                  className="block px-4 py-3 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  Jobs
                </Link>
              </li>

              <li>
                <Link
                  to="/browse"
                  onClick={closeMenu}
                  className="block px-4 py-3 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  Browse
                </Link>
              </li>
            </ul>

            {/* MOBILE AUTH */}
            {!user ? (
              <div className="flex flex-col gap-3 mt-4 px-4 pt-4 border-t border-gray-100">
                <Link to="/login" onClick={closeMenu}>
                  <Button
                    variant="outline"
                    className="font-sans w-full border-gray-200 rounded-lg"
                  >
                    Login
                  </Button>
                </Link>

                <Link to="/signup" onClick={closeMenu}>
                  <Button className="font-sans w-full bg-indigo-600 hover:bg-indigo-700 rounded-lg">
                    Sign Up
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="mt-4 pt-4 border-t border-gray-100 px-4 space-y-2">
                <Link
                  to="/profile"
                  onClick={closeMenu}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-indigo-50 text-sm"
                >
                  <UserRound size={18} />
                  View Profile
                </Link>

                <button
                  onClick={closeMenu}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-red-600 text-sm w-full"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
