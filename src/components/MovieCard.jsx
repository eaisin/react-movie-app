import React from "react";

const MovieCard = ({
  movie: { title, poster_path, vote_average, release_date, original_language },
}) => {
  return (
    <div className="bg-white/20 backdrop-blur-3xl border border-white/30 rounded-2xl p-6 shadow-lg shadow-gray-400/20 transition-transform duration-300 hover:scale-[1.02] cursor-pointer">
      <img
        className="w-full h-auto rounded-lg object-cover"
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : "/no-movie.png"
        }
        alt={title}
      />

      <div className="mt-4">
        <h3 className="text-black font-bold text-base line-clamp-1">{title}</h3>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            <img
              className="size-4 object-contain"
              src="star.svg"
              alt="star icon"
            />
            <p className="font-bold text-base text-black">
              {vote_average ? vote_average.toFixed(1) : "N/A"}
            </p>
          </div>

          <span className="text-sm text-gray-600">•</span>
          <p className="capitalize text-gray-700 font-medium text-base">
            {original_language}
          </p>

          <span className="text-sm text-gray-600">•</span>
          <p className="text-gray-700 font-medium text-base">
            {release_date ? release_date.split("-")[0] : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
