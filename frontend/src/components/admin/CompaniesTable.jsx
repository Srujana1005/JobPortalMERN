
import React from "react";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../ui/avatar";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";

import { Edit2, MoreHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CompaniesTable = ({ companies = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

      <Table>
        <TableCaption className="text-gray-500 text-xs py-4">
          List of your recently registered companies
        </TableCaption>

        <TableHeader>
          <TableRow className="bg-gray-50 hover:bg-gray-50">

            <TableHead className="text-gray-600 font-semibold pl-6">
              Logo
            </TableHead>

            <TableHead className="text-gray-600 font-semibold">
              Company Name
            </TableHead>

            <TableHead className="text-gray-600 font-semibold">
              Date Registered
            </TableHead>

            <TableHead className="text-gray-600 font-semibold text-right pr-6">
              Action
            </TableHead>

          </TableRow>
        </TableHeader>

        <TableBody>

          {companies.length > 0 ? (
            companies.map((company) => (

              <TableRow
                key={company._id}
                className="hover:bg-gray-50/70 transition-colors"
              >

                <TableCell className="pl-6 py-4">
                  <Avatar className="h-10 w-10 rounded-lg border border-gray-200">

                    <AvatarImage
                      src={company.logo}
                      alt={company.name}
                    />

                    <AvatarFallback className="rounded-lg bg-indigo-50 text-indigo-600 font-semibold">
                      {company.name?.charAt(0)?.toUpperCase()}
                    </AvatarFallback>

                  </Avatar>
                </TableCell>

                <TableCell className="font-medium text-gray-900">
                  {company.name}
                </TableCell>

                <TableCell className="text-gray-500 text-sm">
                  {company.createdAt
                    ? new Date(company.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                    : "—"}
                </TableCell>

                <TableCell className="text-right pr-6">

                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors">
                        <MoreHorizontal size={19} />
                      </button>
                    </PopoverTrigger>

                    <PopoverContent align="end" className="w-40 p-1.5">

                      <button
                        onClick={() =>
                          navigate(`/admin/companies/${company._id}`)
                        }
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 rounded-md hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                      >
                        <Edit2 size={15} />
                        Edit Company
                      </button>

                    </PopoverContent>
                  </Popover>

                </TableCell>

              </TableRow>

            ))
          ) : (

            <TableRow>
              <TableCell
                colSpan={4}
                className="h-28 text-center text-gray-500"
              >
                No companies registered yet.
              </TableCell>
            </TableRow>

          )}

        </TableBody>
      </Table>
    </div>
  );
};

export default CompaniesTable;
