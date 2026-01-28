import React, { useContext } from "react";
import { MovieContext } from "../context/RatingContext";

const SearchBar = () => {
  const { query, setQuery, category, setCategory, year, setYear } =
    useContext(MovieContext);

  return (
    <div className="bg-[#141628] rounded-2xl p-6 shadow-xl">
      <div className="flex flex-col lg:flex-row gap-4 items-center">
        {/* Search Input */}
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full lg:flex-1 bg-[#1f2337] text-white 
                     placeholder-gray-400 px-5 py-3 rounded-xl 
                     outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full lg:w-48 bg-[#1f2337] text-white px-4 py-3 rounded-xl"
        >
          <option value="all">All Categories</option>
          <option value="28">Action</option>
          <option value="18">Drama</option>
          <option value="35">Comedy</option>
          <option value="27">Horror</option>
        </select>

        {/* Year */}
        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="w-full lg:w-32 bg-[#1f2337] text-white px-4 py-3 rounded-xl"
        />

        {/* Search Button (UI only) */}
        <button
          className="w-full lg:w-auto bg-indigo-600 hover:bg-indigo-700 
                     text-white font-semibold px-8 py-3 rounded-xl 
                     transition-all"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
