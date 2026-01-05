import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
import { useDebounce } from "react-use";
import React, { useState, useEffect } from "react";
import axios from "axios";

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

  // debounce the search term input (500ms)
  useDebounce(
    () => {
      setDebouncedSearchTerm(searchTerm);
    },
    500,
    [searchTerm]
  );

  console.log("Current API Key:", API_KEY);

  // fetch movies from the API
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

      // const data and set the data array
      const data = response.data;

      console.log(data);
      setMovieList(data.results);

      if (data.Response === "False") {
        setErrorMessage(data.Error || "Failed to fetch movies");
        setMovieList([]);
        return;
      }
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage("Error fetching Movies, Please try again later");
    } finally {
      setIsLoading(false);
    }
  };

  // fetch movies on initial render and when the debounced search term changes
  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);
  return (
    <main className="relative min-h-screen bg-[#f5f5f7]">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 bg-hero-pattern bg-cover bg-center" />

      {/* Main Wrapper */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-5 py-12 xs:p-10">
        <header className="mt-5 sm:mt-10">
          <h1 className="mx-auto max-w-4xl text-center text-5xl font-bold leading-tight tracking-[-1%] text-black sm:text-[64px] sm:leading-[76px]">
            Find <span className="text-gradient">Movies</span> with your Heart
          </h1>

          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        <section className="space-y-9">
          <h2 className="pt-8 text-2xl font-bold text-black sm:text-3xl">
            All Movies
          </h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">{errorMessage}</p>
          ) : (
            <ul className="grid grid-cols-1 gap-5 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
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
