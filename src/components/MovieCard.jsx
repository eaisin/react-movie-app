import React from "react";

const MovieCard = ({
  movie: { title, poster_path, vote_average, release_date, original_language },
}) => {
  return (
    <div
      className="relative flex flex-col overflow-hidden cursor-pointer 
      rounded-[1.5em] 
      bg-gradient-to-br from-white/20 to-white/5 
      backdrop-blur-[6px] 
      border-1 border-[#ffffff32]"
    >
      <div className="relative aspect-[2/3] w-full p-2 pb-0">
        <div className="h-full w-full overflow-hidden rounded-[1em]">
          <img
            className="h-full w-full object-cover"
            src={
              poster_path
                ? `https://image.tmdb.org/t/p/w500/${poster_path}`
                : "/no-movie.png"
            }
            alt={title}
            loading="lazy"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between flex-1 p-4 pt-3">
        <h3 className="line-clamp-1 text-lg font-bold tracking-tight text-white drop-shadow-sm">
          {title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
          <div className="flex items-center gap-1.5 rounded-full bg-black/20 px-2.5 py-1 text-white border border-white/10">
            <img
              className="size-3.5 object-contain"
              src="star.svg"
              alt="star icon"
            />
            <p className="text-white font-bold">
              {vote_average ? vote_average.toFixed(1) : "N/A"}
            </p>
          </div>

          <div className="flex items-center gap-2 text-gray-200">
            <p className="capitalize">{original_language}</p>
            <span className="text-gray-400">•</span>
            <p>{release_date ? release_date.split("-")[0] : "N/A"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
