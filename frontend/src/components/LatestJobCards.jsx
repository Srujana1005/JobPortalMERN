
import React from "react";
import {
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  ArrowUpRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const LatestJobCards = () => {
  return (
    <div
      className="group relative bg-slate-50 border border-slate-200 rounded-xl p-5
      transition-all duration-300 ease-out
      hover:-translate-y-1.5 hover:bg-indigo-50/50
      hover:border-indigo-200
      hover:shadow-[0_12px_30px_rgba(79,70,229,0.07)]"
    >
      {/* Company Details */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-lg bg-indigo-100/70
            flex items-center justify-center
            transition-all duration-300 group-hover:bg-indigo-600"
          >
            <BriefcaseBusiness
              className="w-5 h-5 text-indigo-600
              transition-colors duration-300 group-hover:text-white"
            />
          </div>

          <div>
            <h3 className="font-sans text-sm font-semibold text-slate-800">
              Company Name
            </h3>

            <p className="font-sans text-xs text-slate-500 flex items-center gap-1 mt-1">
              <MapPin size={13} />
              India
            </p>
          </div>
        </div>

        <ArrowUpRight
          className="w-5 h-5 text-slate-400
          transition-all duration-300
          group-hover:text-indigo-600
          group-hover:translate-x-0.5
          group-hover:-translate-y-0.5"
        />
      </div>

      {/* Job Details */}
      <div className="mb-6">
        <h2
          className="font-sans text-lg font-semibold text-slate-800 mb-2
          group-hover:text-indigo-700 transition-colors duration-300"
        >
          Full Stack Developer
        </h2>

        <p className="font-sans text-sm text-slate-500 leading-relaxed">
          Build scalable web applications and develop modern user experiences.
        </p>
      </div>

      {/* Job Tags */}
      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-200">
        <Badge
          variant="secondary"
          className="font-sans bg-indigo-100/70 text-indigo-700 hover:bg-indigo-100/70"
        >
          12 Positions
        </Badge>

        <Badge
          variant="secondary"
          className="font-sans bg-slate-200/70 text-slate-700 hover:bg-slate-200/70"
        >
          Full Time
        </Badge>

        <Badge
          variant="secondary"
          className="font-sans bg-emerald-100/70 text-emerald-700 hover:bg-emerald-100/70"
        >
          <IndianRupee size={12} className="mr-0.5" />
          12 LPA
        </Badge>
      </div>
    </div>
  );
};

export default LatestJobCards;
