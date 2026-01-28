import React, { useContext } from "react";
import { MovieContext } from "../context/RatingContext";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import HeroBanner from "../components/HeroBanner";

const Home = () => {
  const { movies, loading, page, setPage, totalPages, query } =
    useContext(MovieContext);

  return (
    <section className="min-h-screen bg-[#0f111a] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-6">Movie Explorer</h1>
        {!query.trim() && !loading && movies.length > 0 && (
          <HeroBanner movies={movies.slice(1, 6)} />
        )}

        <SearchBar />

        {loading && (
          <div className="flex justify-center mt-20">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!loading && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mt-10">
              {movies.map((movie) => (
                <MovieCard key={movie.id} ele={movie} />
              ))}
            </div>

            {/* PAGINATION */}
            <div className="flex justify-center items-center gap-6 mt-14">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="px-5 py-2 rounded-lg bg-white/10 disabled:opacity-30"
              >
                ← Prev
              </button>

              <span className="text-sm text-gray-300">
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="px-5 py-2 rounded-lg bg-white/10 disabled:opacity-30"
              >
                Next →
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Home;
