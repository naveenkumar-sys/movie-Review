import React, { useState } from "react";

const RatingStars = ({ value = 0, clickedStar }) => {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = hover ? star <= hover : star <= value; // condition for color for the star   case 1: “If the star number is ≤ value, it will be yellow.”  2.“When I hover up to a star, stars up to hover will be yellow.” 3.“When I click a star, that number is sent to the function and stored in localStorage.”
        // console.log(star);
        return (
          <button
            key={star}
            type="button"
            onClick={() => clickedStar(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            className="text-2xl transition transform hover:scale-110"
          >
            <span className={filled ? "text-yellow-400" : "text-gray-500"}>
              ★
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default RatingStars;
