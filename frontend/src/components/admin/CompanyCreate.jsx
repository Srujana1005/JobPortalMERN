
import React, { useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import Navbar from "../shared/Navbar";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { Building2, ArrowLeft } from "lucide-react";

const CompanyCreate = () => {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");

  const handleContinue = () => {
    if (!companyName.trim()) return;

    // Company creation logic will be added here
    console.log("Company Name:", companyName);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate("/admin/companies")}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition-colors mb-8"
        >
          <ArrowLeft size={17} />
          Back to Companies
        </button>

        {/* FORM CARD */}
        <div className="max-w-xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">

          {/* ICON */}
          <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-6">
            <Building2 className="w-6 h-6 text-indigo-600" />
          </div>

          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
              Create Your Company
            </h1>

            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              What would you like to name your company? You can always update
              this information later.
            </p>
          </div>

          {/* FORM */}
          <div className="space-y-2">
            <Label
              htmlFor="companyName"
              className="text-sm font-medium text-gray-700"
            >
              Company Name
            </Label>

            <Input
              id="companyName"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Microsoft, Google"
              className="h-11 rounded-lg border-gray-200 focus-visible:ring-indigo-500"
            />
          </div>

          {/* ACTIONS */}
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-8 pt-6 border-t border-gray-100">
            <Button
              variant="outline"
              onClick={() => navigate("/admin/companies")}
              className="rounded-lg border-gray-200 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>

            <Button
              onClick={handleContinue}
              disabled={!companyName.trim()}
              className="rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              Continue
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CompanyCreate;
