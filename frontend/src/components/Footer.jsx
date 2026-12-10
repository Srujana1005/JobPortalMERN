
import React from "react";
import { Link } from "react-router-dom";
import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 py-12">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center">
                <BriefcaseBusiness className="w-5 h-5 text-white" />
              </div>

              <span className="font-sans text-xl font-bold tracking-tight text-slate-900">
                Career<span className="text-indigo-600">Nest</span>
              </span>
            </Link>

            <p className="font-sans text-sm text-slate-500 leading-relaxed max-w-xs">
              Connecting talented people with opportunities that help them
              build meaningful careers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-slate-900 mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 font-sans text-sm text-slate-500">
              <li>
                <Link to="/" className="hover:text-indigo-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="hover:text-indigo-600 transition-colors">
                  Find Jobs
                </Link>
              </li>
              <li>
                <Link to="/browse" className="hover:text-indigo-600 transition-colors">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-indigo-600 transition-colors">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Started */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-slate-900 mb-4">
              Start Your Journey
            </h3>

            <p className="font-sans text-sm text-slate-500 leading-relaxed mb-4 max-w-xs">
              Discover new opportunities and take the next step in your career.
            </p>

            <Link
              to="/signup"
              className="inline-flex items-center gap-2 font-sans text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors group"
            >
              Create an account
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-200 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-slate-500">
            © {new Date().getFullYear()} CareerNest. All rights reserved.
          </p>

          <p className="font-sans text-xs text-slate-400">
            Built to connect talent with opportunity.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
