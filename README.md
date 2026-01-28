# Movie Review Application

A modern, interactive web application for discovering, searching, and reviewing movies. Built with React and Vite, this application provides users with a seamless experience to explore movie details and rate their favorite films.

## Features

- **Movie Search**: Search for movies by title using an integrated search bar
- **Movie Details**: View comprehensive information about each movie
- **Movie Rating**: Rate movies with a 5-star rating system
- **Responsive Design**: Beautiful hero banner and card-based layout
- **Fast Performance**: Built with Vite for optimal development and production performance
- **Context API**: State management for ratings across the application

## Project Structure

```
movie-review/
├── src/
│   ├── components/
│   │   ├── HeroBanner.jsx         # Hero section banner
│   │   ├── MovieCard.jsx          # Individual movie card component
│   │   ├── RatingStars.jsx        # Star rating component
│   │   └── SearchBar.jsx          # Search functionality component
│   ├── context/
│   │   └── RatingContext.jsx      # Context API for rating state management
│   ├── pages/
│   │   ├── Home.jsx               # Home page with movie list
│   │   └── MovieDetails.jsx       # Detailed movie information page
│   ├── services/
│   │   └── movieApi.js            # API calls for fetching movie data
│   ├── App.jsx                    # Main application component
│   ├── main.jsx                   # Application entry point
│   ├── App.css                    # Application styles
│   └── index.css                  # Global styles
├── public/                        # Static assets
├── package.json                   # Project dependencies
├── vite.config.js                 # Vite configuration
├── eslint.config.js              # ESLint configuration
├── index.html                     # HTML entry point
└── README.md                      # This file
```

## Installation

1. **Clone the repository** (if applicable)
   ```bash
   git clone <repository-url>
   cd movie-review
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Usage

### Home Page
- Browse through featured movies displayed as cards
- Each card shows the movie title, poster image, and basic information
- Click on a movie card to view detailed information

### Search
- Use the search bar to find movies by title
- Real-time search results as you type

### Movie Details
- Click on any movie to view its complete details
- Rate the movie using the 5-star rating system
- Your ratings are saved in the application context

### Rating System
- Click on the stars to rate a movie (1-5 stars)
- Ratings are managed through Context API for global state management

## Technologies Used

- **React**: UI library for building interactive components
- **Vite**: Next-generation frontend build tool for fast development
- **JavaScript (ES6+)**: Modern JavaScript syntax
- **CSS**: Custom styling for responsive design
- **Context API**: State management for application-wide rating data

## API Integration

The application uses the `movieApi.js` service to fetch movie data. Update this service to connect with your preferred movie database API (TMDb, OMDb, etc.).

### Sample API Service Structure
```javascript
// movieApi.js
export const fetchMovies = async () => {
  // Implementation for fetching movies
};

export const searchMovies = async (query) => {
  // Implementation for searching movies
};

export const getMovieDetails = async (movieId) => {
  // Implementation for fetching movie details
};
```

## Components Overview

### HeroBanner
Displays a prominent banner at the top of the page to attract users' attention.

### MovieCard
Reusable component for displaying individual movie information in a card format. Shows title, image, and basic details with a click handler for navigation.

### RatingStars
Interactive star rating component allowing users to rate movies on a 1-5 scale.

### SearchBar
Search input component with real-time filtering capabilities for finding movies by title.

## Context API

The `RatingContext` manages movie ratings globally:
- Store and retrieve user ratings
- Update ratings when users interact with the rating system
- Persist ratings across different pages

## Styling

- **App.css**: Main application styles
- **index.css**: Global styles and resets
- Responsive design with CSS Grid and Flexbox

## Future Enhancements

- User authentication and profile management
- Movie watchlist/favorites feature
- Advanced filtering and sorting options
- Review comments and user discussions
- Dark mode support
- Mobile app version
- Backend integration for persistent data storage

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository or contact the development team.

---

**Happy movie reviewing!** 🎬⭐