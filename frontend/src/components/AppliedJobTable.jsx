
import React from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "./ui/table";
import { Badge } from "./ui/badge";

const appliedJobs = [
  {
    id: 1,
    date: "17 Jul, 2026",
    role: "Frontend Developer",
    company: "Google",
    status: "Selected",
  },
  {
    id: 2,
    date: "15 Jul, 2026",
    role: "Java Developer",
    company: "Microsoft",
    status: "Pending",
  },
  {
    id: 3,
    date: "12 Jul, 2026",
    role: "Full Stack Developer",
    company: "Amazon",
    status: "Rejected",
  },
  {
    id: 4,
    date: "10 Jul, 2026",
    role: "React Developer",
    company: "Infosys",
    status: "Pending",
  },
];

const getStatusStyle = (status) => {
  switch (status.toLowerCase()) {
    case "selected":
      return "bg-green-50 text-green-700 border-green-100";

    case "pending":
      return "bg-amber-50 text-amber-700 border-amber-100";

    case "rejected":
      return "bg-red-50 text-red-700 border-red-100";

    default:
      return "bg-gray-50 text-gray-600 border-gray-200";
  }
};

const AppliedJobTable = () => {
  return (
    <div className="w-full">

      {/* TABLE */}
      <div className="w-full overflow-x-auto">

        <Table>
          <TableCaption className="text-xs text-gray-400 pb-3">
            A list of your recent job applications.
          </TableCaption>

          <TableHeader>
            <TableRow className="border-gray-100 hover:bg-transparent">

              <TableHead className="text-xs font-semibold text-gray-500 whitespace-nowrap">
                DATE
              </TableHead>

              <TableHead className="text-xs font-semibold text-gray-500 whitespace-nowrap">
                JOB ROLE
              </TableHead>

              <TableHead className="text-xs font-semibold text-gray-500 whitespace-nowrap">
                COMPANY
              </TableHead>

              <TableHead className="text-xs font-semibold text-gray-500 whitespace-nowrap">
                STATUS
              </TableHead>

            </TableRow>
          </TableHeader>

          <TableBody>
            {appliedJobs.length > 0 ? (
              appliedJobs.map((job) => (
                <TableRow
                  key={job.id}
                  className="border-gray-100 hover:bg-slate-50/70 transition-colors"
                >

                  <TableCell className="text-sm text-gray-500 whitespace-nowrap">
                    {job.date}
                  </TableCell>

                  <TableCell className="text-sm font-medium text-gray-800 whitespace-nowrap">
                    {job.role}
                  </TableCell>

                  <TableCell className="text-sm text-gray-600 whitespace-nowrap">
                    {job.company}
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`rounded-md px-2.5 py-1 text-xs font-medium border ${getStatusStyle(job.status)}`}
                    >
                      {job.status}
                    </Badge>
                  </TableCell>

                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="h-28 text-center text-sm text-gray-400"
                >
                  You haven't applied for any jobs yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

      </div>
    </div>
  );
};

export default AppliedJobTable;
