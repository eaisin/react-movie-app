import React, { useState, useEffect } from "react";
import axios from "axios";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
import { useDebounce } from "react-use";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
});

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

  useDebounce(
    () => {
      setDebouncedSearchTerm(searchTerm);
    },
    500,
    [searchTerm]
  );

  const fetchMovies = async (query = "") => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const endpoint = query ? "/search/movie" : "/discover/movie";
      const response = await apiClient.get(endpoint, {
        params: {
          query: query || undefined,
          sort_by: query ? undefined : "popularity.desc",
        },
      });

      const data = response.data;

      console.log(response.data);

      setMovieList(data.results || []);
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage("Error fetching Movies, Please try again later");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-primary">
      {/* bg moving orbs style */}
      <div className="absolute inset-0 w-full h-full z-0">
        <div className="absolute inset-0 bg-primary" />

        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-violet-600/40 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />

        <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-teal-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />

        <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-rose-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000" />

        <div className="absolute bottom-[-10%] right-[20%] w-80 h-80 bg-blue-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />

        <div className="absolute top-[10%] left-[30%] w-72 h-72 bg-amber-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-5000" />

        <div className="absolute top-[40%] right-[-5%] w-80 h-80 bg-indigo-500/30 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
      </div>
      {/* bg end */}

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-5 pb-12 xs:p-10">
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <header className="mt-36 sm:mt-40">
          <h1 className="mx-auto max-w-4xl text-center text-5xl font-bold leading-tight tracking-[-1%] text-white sm:text-[64px] sm:leading-19">
            Find <span className="text-gradient">Movies</span> with your Heart
          </h1>
        </header>

        <section className="space-y-9 mt-12 min-h-screen">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            {searchTerm ? "Search Results" : "All Movies"}
          </h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul className="grid grid-cols-1 gap-6 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default App;
