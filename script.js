document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const searchInputField = document.querySelector("#search-movie");
  const moveToWatchListTab = document.querySelector("#watchlist");
  const movieGrid = document.querySelector("#movie-grid");
  const resultText = document.querySelector("#result-text");

  const apikey = "5645813e";

  // State
  let fetchedMovies = [];
  let watchlistMovies = JSON.parse(localStorage.getItem("WatchlistData")) || [];

  // Search functionality
  searchInputField.addEventListener("input", async () => {
    const enteredMovie = searchInputField.value.trim();
    
    if (enteredMovie) {
      const movieData = await fetchedMovieDetails(enteredMovie);
      displayMovieDetails(movieData);
      fetchedMovies = movieData;
    } else {
      movieGrid.innerHTML =
        '<div class="col-span-full text-center py-12"><p class="text-[#94a1b2] text-xl">🎬 Search for your favorite movies...</p></div>';
    }
  });

  // Fetch movies from API
  async function fetchedMovieDetails(movie) {
    try {
      const URL = `http://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(movie)}`;
      const response = await fetch(URL);
      const data = await response.json();
      
      if (data.Response === "False") {
        showError();
        return null;
      }
      
      return data.Search;
    } catch (error) {
      console.error("Error:", error);
      showError();
      return null;
    }
  }

  // Display search results
  function displayMovieDetails(movies) {
    if (!movies) return;
    
    movieGrid.innerHTML = "";
    resultText.classList.remove("hidden");
    movieGrid.classList.remove("hidden");

    movies.forEach((movie) => {
      const { Title, Year, Poster, imdbID } = movie;
      const movieCard = createMovieCard(Title, Year, Poster, imdbID);
      movieGrid.appendChild(movieCard);
    });

    // Attach event listeners to "Add to Watchlist" buttons
    document.querySelectorAll(".add-to-watchlist").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-imdb-id");
        addToWatchlist(id);
      });
    });
  }

  // Create movie card
  function createMovieCard(title, year, poster, imdbID) {
    const card = document.createElement("div");
    card.className =
      "movie-card bg-[#16213e] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-105";

    const posterUrl =
      poster !== "N/A"
        ? poster
        : "https://via.placeholder.com/300x450/0f3460/e4e4e4?text=No+Poster";

    card.innerHTML = `
      <div class="poster-container bg-[#0f3460] h-80 flex items-center justify-center overflow-hidden">
        <img src="${posterUrl}" alt="${title}" class="w-full h-full object-cover">
      </div>
      <div class="p-4">
        <h3 class="text-[#ffffff] text-lg font-semibold mb-2 truncate" title="${title}">${title}</h3>
        <div class="flex items-center justify-between mb-4 text-[#94a1b2]">
          <div class="flex items-center gap-1">
            <span class="text-[#ffd700]">🎬</span>
            <span class="font-medium">Movie</span>
          </div>
          <span class="text-sm">${year}</span>
        </div>
        <button class="add-to-watchlist w-full bg-[#00d9ff] text-[#1a1a2e] py-2 rounded-lg font-semibold hover:bg-[#00b8d4] transition duration-300" data-imdb-id="${imdbID}">
          + Add to Watchlist
        </button>
      </div>
    `;

    return card;
  }

  // Add movie to watchlist
  function addToWatchlist(imdbID) {
    const movie = fetchedMovies.find((m) => m.imdbID === imdbID);
    if (!movie) return;

    if (!watchlistMovies.some((m) => m.imdbID === imdbID)) {
      watchlistMovies.push(movie);
      localStorage.setItem("WatchlistData", JSON.stringify(watchlistMovies));
      alert(`${movie.Title} added to your watchlist!`);
    } else {
      alert(`${movie.Title} is already in your watchlist.`);
    }
  }

  // Show error message
  function showError() {
    movieGrid.innerHTML = `
      <div class="col-span-full text-center py-12">
        <p class="text-[#ff4757] text-xl">❌ No movies found. Try another search!</p>
      </div>
    `;
  }

  // Open watchlist in new tab
  moveToWatchListTab.addEventListener("click", () => {
    window.open('watchlist.html', '_blank');
  });
});