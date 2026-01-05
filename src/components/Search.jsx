import React from "react";

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="w-full max-w-3xl mx-auto mt-10">
      <div className="relative flex items-center w-full px-4 py-3 rounded-4xl bg-white/60 backdrop-blur-xl border border-gray-300 shadow-md shadow-gray-400/20 transition-transform duration-300 focus-within:scale-[1.03]">
        <img
          src="search.svg"
          alt="search"
          className="absolute left-4 h-5 w-5"
        />

        <input
          type="text"
          placeholder="Search through thousands of movies"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent py-2 pl-10 pr-4 text-base text-black placeholder-gray-500 outline-none"
        />
      </div>
    </div>
  );
};

export default Search;
