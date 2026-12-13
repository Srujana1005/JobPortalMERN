
import React from "react";
import {
  Bookmark,
  MapPin,
  Clock3,
  ArrowUpRight,
  IndianRupee,
} from "lucide-react";

import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

import { useNavigate } from "react-router-dom";

const Job = ({ job }) => {
  const navigate = useNavigate();
 
  

  const postedDaysAgo = job?.createdAt
    ? Math.max(
        0,
        Math.floor(
          (Date.now() - new Date(job.createdAt).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      )
    : null;

  const companyName = job?.company?.name || "Company";

  const companyInitials = companyName
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="group bg-slate-50 border border-slate-200 rounded-xl p-5
      transition-all duration-300 ease-out
      hover:-translate-y-1 hover:bg-indigo-50/30
      hover:border-indigo-200
      hover:shadow-[0_10px_25px_rgba(79,70,229,0.06)]"
    >
      {/* Top Section */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Clock3 size={14} />
          <span>
            {postedDaysAgo !== null
              ? postedDaysAgo === 0
                ? "Today"
                : `${postedDaysAgo} days ago`
              : "Recently posted"}
          </span>
        </div>

        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 rounded-lg border-slate-200 bg-white
          text-slate-500 hover:text-indigo-600 hover:border-indigo-200
          hover:bg-indigo-50 transition-all duration-200"
          aria-label="Bookmark job"
        >
          <Bookmark size={17} />
        </Button>
      </div>

      {/* Company Details */}
      <div className="flex items-center gap-3 mb-5">
        <Avatar className="h-12 w-12 rounded-xl border border-slate-200 bg-indigo-50">
          <AvatarFallback className="rounded-xl bg-indigo-100 text-indigo-700 font-sans font-semibold">
            {companyInitials}
          </AvatarFallback>
        </Avatar>

        <div>
          <h3 className="font-sans text-sm font-semibold text-slate-800">
            {companyName}
          </h3>

          <p className="font-sans text-xs text-slate-500 flex items-center gap-1 mt-1">
            <MapPin size={13} />
            {job?.location || "Location not specified"}
          </p>
        </div>
      </div>

      {/* Job Information */}
      <div className="mb-5">
        <h2
          className="font-sans text-lg font-semibold text-slate-900 mb-2
          group-hover:text-indigo-700 transition-colors duration-200"
        >
          {job?.title}
        </h2>

        <p className="font-sans text-sm text-slate-500 leading-relaxed line-clamp-3">
          {job?.description}
        </p>
      </div>

      {/* Job Tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        <Badge
          variant="secondary"
          className="font-sans bg-indigo-100/70 text-indigo-700 hover:bg-indigo-100/70"
        >
          {job?.position} Positions
        </Badge>

        <Badge
          variant="secondary"
          className="font-sans bg-slate-200/70 text-slate-700 hover:bg-slate-200/70"
        >
          {job?.jobType}
        </Badge>

        <Badge
          variant="secondary"
          className="font-sans bg-emerald-100/70 text-emerald-700 hover:bg-emerald-100/70"
        >
          <IndianRupee size={12} className="mr-0.5" />
          {job?.salary} LPA
        </Badge>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
        <Button
          onClick={() => navigate(`/description/${job?._id}`)}
          className="font-sans flex-1 bg-indigo-600 hover:bg-indigo-700
          text-white rounded-lg transition-all duration-200"
        >
          Details
          <ArrowUpRight size={15} className="ml-1" />
        </Button>

        <Button
          variant="outline"
          className="font-sans flex-1 border-slate-200 bg-white
          text-slate-700 hover:bg-indigo-50 hover:text-indigo-600
          hover:border-indigo-200 rounded-lg transition-all duration-200"
        >
          <Bookmark size={15} className="mr-1.5" />
          Save for later
        </Button>
      </div>
    </div>
  );
};

export default Job;
