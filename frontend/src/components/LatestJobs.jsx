
import React from "react";
import LatestJobCards from "./LatestJobCards";

const randomJobs = [1, 2, 3, 4, 5, 6];

const LatestJobs = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Section Heading */}
      <div className="mb-9">
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-slate-900">
          Latest and Top Job Openings
        </h1>

        <p className="font-sans text-sm text-slate-500 mt-2">
          Explore opportunities from companies hiring right now.
        </p>
      </div>

      {/* Job Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {randomJobs.map((item, index) => (
          <div
            key={item}
            className="animate-[fadeUp_0.5s_ease-out_both]"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <LatestJobCards />
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestJobs;
