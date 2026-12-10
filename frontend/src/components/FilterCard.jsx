
import React, { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

const jobCategories = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Science",
  "Data Analyst",
  "UI/UX Designer",
];

const jobTypes = [
  "Full Time",
  "Part Time",
  "Internship",
  "Remote",
  "Contract",
];

const metropolitanCities = [
  "Bengaluru",
  "Mumbai",
  "Delhi",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Noida",
  "Gurugram",
  "Kochi",
  "Jaipur",
  "Coimbatore",
  "Indore",
  "Lucknow",
];

const FilterCard = ({ onFilterChange }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedCities, setSelectedCities] = useState([]);

  const updateFilters = (categories, types, cities) => {
    onFilterChange?.({
      categories,
      jobTypes: types,
      locations: cities,
    });
  };

  const toggleSelection = (value, selected, setter, field) => {
    const updated = selected.includes(value)
      ? selected.filter((item) => item !== value)
      : [...selected, value];

    setter(updated);

    updateFilters(
      field === "category" ? updated : selectedCategories,
      field === "type" ? updated : selectedTypes,
      field === "city" ? updated : selectedCities
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedTypes([]);
    setSelectedCities([]);

    onFilterChange?.({
      categories: [],
      jobTypes: [],
      locations: [],
    });
  };

  const renderOptions = (items, selected, setter, field) => (
    <div className="space-y-3">
      {items.map((item) => (
        <label
          key={item}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <input
            type="checkbox"
            checked={selected.includes(item)}
            onChange={() =>
              toggleSelection(item, selected, setter, field)
            }
            className="h-4 w-4 accent-indigo-600 cursor-pointer"
          />

          <span className="text-sm text-slate-600 group-hover:text-indigo-700 transition-colors">
            {item}
          </span>
        </label>
      ))}
    </div>
  );

  return (
    <div className="font-sans">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-indigo-600" />
          <h2 className="text-base font-semibold text-slate-900">
            Filters
          </h2>
        </div>

        <button
          onClick={clearFilters}
          className="text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          Clear all
        </button>
      </div>

      {/* Location */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-slate-800">
            Location
          </h3>

          <span className="text-xs text-slate-400">
            {selectedCities.length} selected
          </span>
        </div>

        {renderOptions(
          metropolitanCities,
          selectedCities,
          setSelectedCities,
          "city"
        )}
      </div>

      <div className="border-t border-slate-200 my-5" />

      {/* Job Category */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-slate-800 mb-4">
          Job Category
        </h3>

        {renderOptions(
          jobCategories,
          selectedCategories,
          setSelectedCategories,
          "category"
        )}
      </div>

      <div className="border-t border-slate-200 my-5" />

      {/* Job Type */}
      <div>
        <h3 className="text-sm font-semibold text-slate-800 mb-4">
          Job Type
        </h3>

        {renderOptions(
          jobTypes,
          selectedTypes,
          setSelectedTypes,
          "type"
        )}
      </div>
    </div>
  );
};

export default FilterCard;
