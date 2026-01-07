import React from "react";
import { Search as SearchIcon } from "lucide-react";

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="fixed top-6 left-1/2 z-50 w-full max-w-3xl -translate-x-1/2 px-4 mt-7">
      <div className="relative flex items-center w-full px-4 py-3 rounded-full liquid-glass-search">
        {/* Lucide Icon */}
        <SearchIcon className="absolute left-4 h-5 w-5 text-white/80" />

        <input
          type="text"
          placeholder="Search through thousands of movies"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent py-2 pl-10 pr-4 text-base text-white placeholder-gray-300 outline-none font-nunito"
        />
      </div>
    </div>
  );
};

export default Search;
