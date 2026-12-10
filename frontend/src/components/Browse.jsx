
import React from "react";
import Navbar from "./shared/Navbar";
import Job from "./Job";
import { Search, BriefcaseBusiness } from "lucide-react";

const randomJobs = [1, 2, 3];

const Browse = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Page Header */}
        <div className="mb-8">
          <p className="font-sans text-sm font-medium text-indigo-600 mb-2">
             Browse Jobs
          </p>

          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-slate-900">
            Explore Job Opportunities
          </h1>

          <p className="font-sans text-sm text-slate-500 mt-2">
            Discover opportunities that match your skills and career goals.
          </p>
        </div>

        {/* Results Container */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">

          {/* Results Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="font-sans text-lg font-semibold text-slate-900">
                Search Results
              </h2>

              <p className="font-sans text-sm text-slate-500 mt-1">
                {randomJobs.length} opportunities available
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Search size={16} className="text-indigo-600" />
              Latest opportunities
            </div>
          </div>

          {/* Job Listings */}
          {randomJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {randomJobs.map((item, index) => (
                <div
                  key={item}
                  className="animate-[fadeUp_0.5s_ease-out_both]"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Job />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <BriefcaseBusiness
                size={36}
                className="mx-auto text-slate-400 mb-3"
              />

              <h3 className="font-sans text-base font-semibold text-slate-800">
                No jobs found
              </h3>

              <p className="font-sans text-sm text-slate-500 mt-2">
                Try searching with different keywords.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Browse;
