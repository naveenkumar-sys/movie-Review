import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { MovieContext } from "../context/RatingContext";

const MovieCard = ({ ele }) => {
  const navigate = useNavigate();
  const { ratings ={} } = useContext(MovieContext);

  const userRating = ratings[ele.id];

  return (
    <div
      onClick={() => navigate(`/movie/${ele.id}`)}
      className="relative cursor-pointer rounded-2xl overflow-hidden
                 bg-[#141628] hover:scale-105 transition-transform duration-300"
    >
      {/* Poster */}
      <img
        src={`https://image.tmdb.org/t/p/w500${ele.poster_path}`}
        alt={ele.title}
        className="w-full h-[320px] object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Info */}
      <div className="absolute bottom-0 p-4 w-full">
        <h3 className="text-white font-semibold text-sm truncate">
          {ele.title}
        </h3>

        {/* Rating */}
        <div className="mt-1 text-sm">
          {userRating ? (
            <span className="text-yellow-400">
              {"★".repeat(userRating)}
              <span className="text-gray-500">
                {"★".repeat(5 - userRating)}
              </span>
            </span>
          ) : (
            <span className="text-gray-400">Not rated</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
