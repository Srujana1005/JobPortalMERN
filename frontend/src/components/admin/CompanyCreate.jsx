
import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import Navbar from "../shared/Navbar";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { Building2, ArrowLeft } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSingleCompany } from "@/redux/companySlice";
import { COMPANY_API_END_POINT } from "@/utils/constant";

const CompanyCreate = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);

  const registerNewCompany = async () => {
    if (!companyName.trim()) {
      toast.error("Company name is required");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${COMPANY_API_END_POINT}/register`,
        {
          companyName: companyName.trim(),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setSingleCompany(res.data.company));

        toast.success(res.data.message);

        const companyId = res.data.company._id;

        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
  console.error("Status:", error.response?.status);
  console.error("Backend message:", error.response?.data?.message);
  console.error("Full response:", error.response?.data);

  toast.error(
    error.response?.data?.message || "Company registration failed"
  );
} finally {
  setLoading(false);
}
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">

        <button
          onClick={() => navigate("/admin/companies")}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition-colors mb-8"
        >
          <ArrowLeft size={17} />
          Back to Companies
        </button>

        <div className="max-w-xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">

          <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-6">
            <Building2 className="w-6 h-6 text-indigo-600" />
          </div>

          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
              Create Your Company
            </h1>

            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              What would you like to name your company? You can always update
              this information later.
            </p>
          </div>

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
              onKeyDown={(e) => {
                if (e.key === "Enter" && !loading) {
                  registerNewCompany();
                }
              }}
              placeholder="e.g. Microsoft, Google"
              className="h-11 rounded-lg border-gray-200 focus-visible:ring-indigo-500"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-8 pt-6 border-t border-gray-100">

            <Button
              variant="outline"
              onClick={() => navigate("/admin/companies")}
              disabled={loading}
              className="rounded-lg border-gray-200 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>

            <Button
              onClick={registerNewCompany}
              disabled={!companyName.trim() || loading}
              className="rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              {loading ? "Creating..." : "Continue"}
            </Button>

          </div>
        </div>
      </main>
    </div>
  );
};

export default CompanyCreate;
