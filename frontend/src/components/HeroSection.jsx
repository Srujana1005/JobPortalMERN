
import React from "react";
import { Search, ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import { Button } from "./ui/button";

const HeroSection = () => {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12">
      <div className="max-w-7xl mx-auto">

        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#f7f7fb] border border-gray-100 min-h-[480px] flex items-center justify-center">

          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/70 via-transparent to-blue-50/60" />

          <div className="absolute top-20 left-10 w-64 h-64 bg-indigo-200/20 rounded-full blur-[100px]" />
          <div className="absolute top-32 right-10 w-72 h-72 bg-blue-200/20 rounded-full blur-[100px]" />

          {/* Hero Content */}
          <div className="relative z-10 text-center max-w-3xl mx-auto px-5 py-20">

            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
                <BriefcaseBusiness className="text-white" size={23} />
              </div>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-gray-900 leading-[1.12] tracking-tight">
              Find a career that
              <br />
              <span className="text-indigo-600">
                moves you forward.
              </span>
            </h1>

            <p className="mt-6 text-gray-500 text-sm sm:text-base leading-7 max-w-xl mx-auto">
              Explore opportunities, discover companies, and find the
              right role for your skills and ambitions.
            </p>

            {/* Search Bar */}
            <div className="mt-9 max-w-xl mx-auto">
              <div className="flex flex-col sm:flex-row items-center bg-white border border-gray-200 rounded-xl p-2 shadow-sm">

                <div className="flex items-center gap-3 px-3 w-full flex-1">
                  <Search size={20} className="text-gray-400 shrink-0" />

                  <input
                    type="text"
                    placeholder="Job title, skill or company"
                    className="w-full h-11 bg-transparent outline-none text-sm text-gray-800 placeholder:text-gray-400"
                  />
                </div>

                <Button className="w-full sm:w-auto h-11 px-7 rounded-lg bg-gray-900 hover:bg-indigo-600 text-white font-medium">
                  Search Jobs
                  <ArrowUpRight size={17} className="ml-2" />
                </Button>

              </div>
            </div>

            <p className="mt-5 text-xs text-gray-400">
              Your next opportunity is one search away.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
