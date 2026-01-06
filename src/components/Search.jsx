import React from "react";

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="fixed top-6 left-1/2 z-50 w-full max-w-3xl -translate-x-1/2 px-4 mt-7">
      <div
        className="relative flex items-center w-full px-4 py-3 
        rounded-full
        bg-gradient-to-br from-white/20 to-white/5 
        backdrop-blur-[6px] 
        border-1 border-[#ffffff26]"
      >
        <img
          src="search.svg"
          alt="search"
          className="absolute left-4 h-5 w-5 opacity-80 brightness-0 invert"
        />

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
