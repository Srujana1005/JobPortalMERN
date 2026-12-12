
import React from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { IndianRupee, MapPin, BriefcaseBusiness, Users } from "lucide-react";

const JobDescription = () => {
 

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Job Header */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8">

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Frontend Developer
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                Company Name · Bengaluru, Karnataka
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                <Badge className="bg-indigo-50 text-indigo-700 hover:bg-indigo-50 border-0">
                  <Users size={13} className="mr-1" />
                  12 Positions
                </Badge>

                <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-100 border-0">
                  <BriefcaseBusiness size={13} className="mr-1" />
                  Full Time
                </Badge>

                <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-0">
                  <IndianRupee size={13} className="mr-0.5" />
                  12 LPA
                </Badge>

                <Badge className="bg-orange-50 text-orange-700 hover:bg-orange-50 border-0">
                  <MapPin size={13} className="mr-1" />
                  Bengaluru
                </Badge>
              </div>
            </div>

            <Button
              disabled={isApplied}
              className={`rounded-lg px-6 ${
                isApplied
                  ? "bg-gray-100 text-gray-500 hover:bg-gray-100"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {isApplied ? "Already Applied" : "Apply Now"}
            </Button>
          </div>
        </div>

        {/* Job Description */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 mt-5">

          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            Job Description
          </h2>

          <div className="space-y-5 text-sm text-gray-600">

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Role
              </h3>
              <p>Frontend Developer</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Location
              </h3>
              <p>Bengaluru, Karnataka</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Salary
              </h3>
              <p>12 LPA</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Experience
              </h3>
              <p>Fresher</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Description
              </h3>
              <p className="leading-7">
                We are looking for a skilled Frontend Developer to build
                responsive and user-friendly web applications. The ideal
                candidate should have knowledge of React.js, JavaScript,
                HTML, CSS, and modern frontend development practices.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Required Skills
              </h3>

              <div className="flex flex-wrap gap-2">
                {["React.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"].map(
                  (skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="font-normal text-gray-600 border-gray-200 px-3 py-1"
                    >
                      {skill}
                    </Badge>
                  )
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default JobDescription;
