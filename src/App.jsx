import "./App.css";

const movies = [
  {
    title: "Pushpa 2",
    genre: "Action, Drama",
    duration: "3h 20m",
    rating: "8.2",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
  },
  {
    title: "Stree 2",
    genre: "Horror, Comedy",
    duration: "2h 15m",
    rating: "7.9",
    image:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c",
  },
  {
    title: "Kalki 2898 AD",
    genre: "Sci-Fi, Action",
    duration: "3h 0m",
    rating: "7.5",
    image:
      "https://images.unsplash.com/photo-1440404653325-ab127d49abc1",
  },
  {
    title: "Animal",
    genre: "Action, Thriller",
    duration: "3h 21m",
    rating: "7.1",
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26",
  },
];

function App() {
  return (
    <div className="app">
      <h1 className="heading">🎬 Now Showing</h1>

      <div className="movie-container">
        {movies.map((movie, index) => (
          <div className="card" key={index}>
            <img src={movie.image} alt={movie.title} />

            <div className="card-content">
              <h2>{movie.title}</h2>

              <p>{movie.genre}</p>

              <p>{movie.duration}</p>

              <span>⭐ {movie.rating}/10</span>

              <button>Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;