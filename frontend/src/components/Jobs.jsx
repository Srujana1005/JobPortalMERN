
import React from "react";
import Navbar from "./shared/Navbar";
import FilterCard from "./FilterCard";
import Job from "./Job";
import { BriefcaseBusiness } from "lucide-react";
import { useSelector } from "react-redux";

const Jobs = () => {
  const { allJobs = [] } = useSelector((state) => state.jobs);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-slate-900">
            Explore Opportunities
          </h1>

          <p className="font-sans text-sm text-slate-500 mt-2">
            Find jobs that match your skills and career goals.
          </p>
        </div>

        {/* Main Layout */}
        <div className="flex flex-col lg:flex-row gap-7">
          {/* Filter Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <FilterCard />
            </div>
          </aside>

          {/* Job Listings */}
          <section className="flex-1 min-w-0">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-sans text-lg font-semibold text-slate-900">
                  Available Jobs
                </h2>

                <p className="font-sans text-xs text-slate-500 mt-1">
                  Explore the latest opportunities
                </p>
              </div>

              <span className="font-sans text-sm text-slate-500">
                {allJobs.length} jobs found
              </span>
            </div>

            {/* Job Cards */}
            {allJobs.length === 0 ? (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-12 text-center">
                <BriefcaseBusiness className="w-10 h-10 text-slate-400 mx-auto mb-3" />

                <h3 className="font-sans font-semibold text-slate-800">
                  No jobs found
                </h3>

                <p className="font-sans text-sm text-slate-500 mt-2">
                  Try changing your filters to find more opportunities.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {allJobs.map((item, index) => (
                  <div
                    key={item._id}
                    className="animate-[fadeUp_0.5s_ease-out_both]"
                    style={{
                      animationDelay: `${index * 80}ms`,
                    }}
                  >
                    <Job job={item} />
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default Jobs;
