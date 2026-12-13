
import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { toast } from "sonner";
import {
  IndianRupee,
  MapPin,
  BriefcaseBusiness,
  Users,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import axios from "axios";

import {
  JOB_API_END_POINT,
  APPLICATION_API_END_POINT,
} from "@/utils/constant";

import { setSingleJob } from "@/redux/jobSlice";

const JobDescription = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [isApplying, setIsApplying] = useState(false);

  const { user } = useSelector((state) => state.auth);
  const { singleJob } = useSelector((state) => state.jobs);

  // Fetch single job details
  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        setLoading(true);
        dispatch(setSingleJob(null));

        const res = await axios.get(
          `${JOB_API_END_POINT}/get/${id}`,
          { withCredentials: true }
        );

        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));
        } else {
          toast.error("Job not found");
        }
      } catch (error) {
        console.error("Fetch job error:", error);
        toast.error(
          error.response?.data?.message ||
            "Failed to fetch job details"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchSingleJob();
    }

    return () => {
      dispatch(setSingleJob(null));
    };
  }, [id, dispatch]);

  // Check whether current user has already applied
  const isApplied =
    singleJob?.applications?.some((application) => {
      const applicantId =
        application?.applicant?._id ||
        application?.applicant;

      return (
        String(applicantId) === String(user?._id)
      );
    }) || false;

  // Apply for job
  const handleApply = async () => {
    if (!user) {
      toast.error("Please login to apply for this job");
      return;
    }

    if (isApplied || isApplying) {
      return;
    }

    try {
      setIsApplying(true);

      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/apply/${id}`,
        {},
        { withCredentials: true }
      );

      if (res.data.success) {
        dispatch(
          setSingleJob({
            ...singleJob,
            applications: [
              ...(singleJob.applications || []),
              {
                applicant: user._id,
                status: "pending",
              },
            ],
          })
        );

        toast.success(
          res.data.message || "Job applied successfully"
        );
      }
    } catch (error) {
      console.error("Apply error:", error);

      const message =
        error.response?.data?.message ||
        "Failed to apply for this job";

      toast.error(message);

      // Refresh job details if backend reports duplicate application
      if (
        error.response?.status === 400 &&
        message.toLowerCase().includes("already")
      ) {
        try {
          const res = await axios.get(
            `${JOB_API_END_POINT}/get/${id}`,
            { withCredentials: true }
          );

          if (res.data.success) {
            dispatch(setSingleJob(res.data.job));
          }
        } catch (fetchError) {
          console.error("Refresh job error:", fetchError);
        }
      }
    } finally {
      setIsApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">
          Loading job details...
        </p>
      </div>
    );
  }

  if (!singleJob) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">
          Job not found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Job Header */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {singleJob.title || "Job Title"}
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                {singleJob.company?.name || "Company"} ·{" "}
                {singleJob.location || "Location not specified"}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">

                <Badge className="bg-indigo-50 text-indigo-700 border-0">
                  <Users size={13} className="mr-1" />
                  {singleJob.position ?? "Not specified"} Positions
                </Badge>

                <Badge className="bg-slate-100 text-slate-700 border-0">
                  <BriefcaseBusiness size={13} className="mr-1" />
                  {singleJob.jobType || "Not specified"}
                </Badge>

                <Badge className="bg-emerald-50 text-emerald-700 border-0">
                  <IndianRupee size={13} className="mr-1" />
                  {singleJob.salary ?? "Not specified"}
                </Badge>

                <Badge className="bg-orange-50 text-orange-700 border-0">
                  <MapPin size={13} className="mr-1" />
                  {singleJob.location || "Not specified"}
                </Badge>

              </div>
            </div>

            <Button
              onClick={handleApply}
              disabled={isApplied || isApplying}
              className={`rounded-lg px-6 ${
                isApplied
                  ? "bg-gray-100 text-gray-500 hover:bg-gray-100"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {isApplied
                ? "Already Applied"
                : isApplying
                ? "Please Wait..."
                : "Apply Now"}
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
              <p>{singleJob.title || "Not specified"}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Location
              </h3>
              <p>{singleJob.location || "Not specified"}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Salary
              </h3>
              <p>{singleJob.salary ?? "Not specified"}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Experience
              </h3>
              <p>
                {singleJob.experienceLevel ?? "Not specified"}
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Description
              </h3>
              <p className="leading-7 whitespace-pre-line">
                {singleJob.description || "No description available."}
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Required Skills
              </h3>

              <div className="flex flex-wrap gap-2">
                {(singleJob.requirements || []).map(
                  (skill, index) => (
                    <Badge
                      key={index}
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
