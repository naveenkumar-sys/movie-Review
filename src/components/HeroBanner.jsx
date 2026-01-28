import React, { useEffect, useState } from "react";

const HeroBanner = ({ movies }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  //  Always call hooks
  useEffect(() => {
    if (!movies || movies.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === movies.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, [movies]);

  // Conditional return AFTER hooks
  if (!movies || movies.length === 0) return null;

  const currentMovie = movies[currentIndex];

  const bannerImage = currentMovie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${currentMovie.backdrop_path}`
    : `https://image.tmdb.org/t/p/original${currentMovie.poster_path}`;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === movies.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? movies.length - 1 : prev - 1));
  };

  return (
    <div className="relative w-full h-[450px] rounded-3xl overflow-hidden mb-12">
      <img
        src={bannerImage}
        alt={currentMovie.title}
        className="w-full h-full object-cover transition-opacity duration-700"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

      <div className="absolute inset-0 flex items-center">
        <div className="px-8 max-w-xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            {currentMovie.title}
          </h1>

          <p className="text-gray-300 mt-4 line-clamp-3">
            {currentMovie.overview}
          </p>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full text-white"
      >
        ❮
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 p-3 rounded-full text-white"
      >
        ❯
      </button>
    </div>
  );
};

export default HeroBanner;
