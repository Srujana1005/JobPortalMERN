
import React from "react";
import Navbar from "../shared/Navbar";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Search, Plus } from "lucide-react";
import CompaniesTable from "./CompaniesTable";
import { useNavigate } from "react-router-dom";

const Companies = () => {
    const navigate=useNavigate();
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">

        {/* PAGE HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
              Companies
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Manage and keep track of your registered companies.
            </p>
          </div>

          <Button onClick={()=>navigate("/admin/companies/create")} className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg h-10 px-4">
            <Plus size={17} className="mr-2" />
            New Company
          </Button>
        </div>

        {/* SEARCH */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 mb-5">
          <div className="relative max-w-sm">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <Input
              placeholder="Search companies..."
              className="pl-9 h-10 border-gray-200 rounded-lg focus-visible:ring-indigo-500"
            />
          </div>
        </div>

        {/* COMPANIES TABLE */}
        <CompaniesTable />

      </main>
    </div>
  );
};

export default Companies;
