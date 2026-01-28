import React, { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MovieContext } from "../context/RatingContext";
import RatingStars from "../components/RatingStars";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { fetchMovieDetails, MovieDetails, loading, ratings, setMovieRating } =
    useContext(MovieContext);

  useEffect(() => {
    fetchMovieDetails(id);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f111a] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!MovieDetails) return null;

  const {
    title,
    overview,
    backdrop_path,
    poster_path,
    release_date,
    vote_average,
    runtime,
    original_language,
    videos,
  } = MovieDetails;

  const trailer = videos?.results?.find(
    (vid) => vid.type === "Trailer" && vid.site === "YouTube",
  );

  //  Current user rating
  const userRating = ratings[id] || 0;   // id will be get by useParams
//   console.log(userRating);
  

  return (
    <section className="min-h-screen bg-[#0f111a] text-white">
      {/* HERO SECTION */}
      <div className="relative h-[80vh] w-full">
        {/* Back Button */}
        <div className="absolute top-6 left-6 z-20">
          <button
            className="flex items-center gap-2 px-5 py-2.5 rounded-full
                       bg-white/10 backdrop-blur-md border border-white/20
                       text-white text-sm font-medium hover:bg-white/20 transition"
            onClick={() => navigate("/")}
          >
            ← Back
          </button>
        </div>

        <img
          src={`https://image.tmdb.org/t/p/original${backdrop_path}`}
          alt={title}
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f111a] via-black/70 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-10 left-0 right-0 px-6 md:px-16 flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <img
            src={`https://image.tmdb.org/t/p/w500${poster_path}`}
            alt={title}
            className="w-56 rounded-2xl shadow-2xl object-contain"
          />

          {/* Info */}
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>

            <div className="flex flex-wrap gap-4 text-gray-300 text-sm mb-3">
              <span>⭐ TMDB {vote_average?.toFixed(1)}</span>
              <span>{release_date?.split("-")[0]}</span>
              <span>{runtime} min</span>
              <span className="uppercase">{original_language}</span>
            </div>

            {/*  USER RATING */}
            <div className="flex items-center gap-3 mb-4">
              <RatingStars
                value={userRating}
                clickedStar={(stars) => setMovieRating(id, stars)}
              />
              {userRating > 0 && (
                <span className="text-sm text-gray-300">
                  Your Rating: {userRating}/5
                </span>
              )}
            </div>

            <p className="text-gray-300 leading-relaxed">{overview}</p>

            {/* Trailer Button */}
            <div className="mt-6">
              {trailer && (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block bg-indigo-600 hover:bg-indigo-700
                             px-6 py-3 rounded-xl font-semibold transition"
                >
                  ▶ Watch Trailer
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* TRAILER SECTION */}
      <div className="max-w-6xl mx-auto px-6 md:px-16 py-16">
        <h2 className="text-2xl font-semibold mb-6">Official Trailer</h2>

        {trailer ? (
          <div className="aspect-video rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title="Movie Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        ) : (
          <div className="h-[300px] flex items-center justify-center rounded-2xl bg-white/5 border border-white/10">
            <p className="text-gray-400 text-lg">
              🎬 Trailer not available for this movie
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MovieDetails;
