document.addEventListener("DOMContentLoaded", () => {
  const watchlistGrid = document.querySelector("#watchlist-grid");
  let watchlistMovies = JSON.parse(localStorage.getItem("WatchlistData")) || [];

  function createMovieCard(title, year, poster, imdbID) {
    const card = document.createElement("div");
    card.className = "movie-card bg-[#16213e] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-105";
    
    const posterUrl = poster !== "N/A" ? poster : "https://via.placeholder.com/300x450/0f3460/e4e4e4?text=No+Poster";
    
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
        <button class="remove-from-watchlist w-full bg-[#ff4757] text-white py-2 rounded-lg font-semibold hover:bg-[#ff3838] transition duration-300" data-imdb-id="${imdbID}">
          🗑️ Remove
        </button>
      </div>
    `;
    return card;
  }

  function removeFromWatchlist(imdbID) {
    watchlistMovies = watchlistMovies.filter(movie => movie.imdbID !== imdbID);
    localStorage.setItem("WatchlistData", JSON.stringify(watchlistMovies));
    renderWatchlist();
  }

  function renderWatchlist() {
    watchlistGrid.innerHTML = "";
    if (watchlistMovies.length === 0) {
      watchlistGrid.innerHTML = '<p class="text-[#94a1b2] text-center col-span-full text-xl">Your watchlist is empty. <a href="index.html" class="text-[#00d9ff] underline">Search for movies</a></p>';
      return;
    }
    
    watchlistMovies.forEach((movie) => {
      const card = createMovieCard(movie.Title, movie.Year, movie.Poster, movie.imdbID);
      watchlistGrid.appendChild(card);
    });

    // Attach event listeners after rendering
    document.querySelectorAll(".remove-from-watchlist").forEach(btn => {
      btn.addEventListener('click', () => {
        const imdbID = btn.getAttribute("data-imdb-id");
        removeFromWatchlist(imdbID);
      });
    });
  }

  renderWatchlist();
});