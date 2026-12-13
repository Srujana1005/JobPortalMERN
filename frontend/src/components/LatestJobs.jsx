
import React from "react";
import LatestJobCards from "./LatestJobCards";
import { useSelector } from "react-redux";

const LatestJobs = () => {
  const { allJobs } = useSelector((state) => state.jobs);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-9">
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-slate-900">
          Latest and Top Job Openings
        </h1>

        <p className="font-sans text-sm text-slate-500 mt-2">
          Explore opportunities from companies hiring right now.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {allJobs?.length > 0 ? (
          allJobs.slice(0, 6).map((job, index) => (
            <div
              key={job._id}
              className="animate-[fadeUp_0.5s_ease-out_both]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <LatestJobCards job={job} />
            </div>
          ))
        ) : (
          <p className="text-gray-500 col-span-full">
            No jobs available right now.
          </p>
        )}
      </div>
    </section>
  );
};

export default LatestJobs;
