const movieDetail_URL = "https://movies-api.accel.li/api/v2/movie_details.json";
const movieSuggestion_URL =
  "https://movies-api.accel.li/api/v2/movie_suggestions.json";

const title = document.querySelector("#title");
const img = document.getElementById("img");
const year = document.getElementById("Year");
const genre = document.getElementById("genres");
const rating = document.getElementById("Rating");
const card = document.getElementById("MovieCard");

// 1. Get the query string from the browser URL
const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const movieId = urlParams.get("id");

console.log(movieId);

async function getMoviesDetail(id) {
  try {
    const response = await fetch(`${movieDetail_URL}?movie_id=${id}`);
    const data = await response.json();
    const movie = data.data.movie;

    title.innerText = `${movie.title}`;
    img.src = img.src = movie.large_cover_image;
    year.innerText = `${movie.year}`;
    genre.innerHTML = movie.genres.join(", ");
    rating.innerText = movie.rating;
  } catch (error) {
    console.log(error);
  }
}
getMoviesDetail(movieId);

async function getMovieSuggestion(id) {
  try {
    const response = await fetch(`${movieSuggestion_URL}?movie_id=${id}`);
    const data = await response.json();
    console.log(data);
    const movie = data.data.movies;
    console.log(movie);
  
    let moviesHTML = movie.map((m) => {
     return `
        <div class="group relative overflow-hidden rounded-xl bg-surface-container shadow-xl">
           <img
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              src="${m.medium_cover_image || m.large_cover_image || ""}"
              alt="${m.title || "Untitled"}"
            />
            <div class="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black via-black/50 to-transparent p-6">
            <div class="mb-4">
                <h3 class="mb-1 text-white">${m.title || "Untitled"}</h3>
                <div class="flex items-center gap-2 text-sm">
                  <span class="font-bold text-yellow-400">⭐ ${m.rating ? m.rating.toFixed(1) : "N/A"}</span>
                  <span class="text-gray-400">• ${m.year || "N/A"}</span>
                </div>
              </div>
              <a href="details.html?id=${m.id}" 
                class="block w-full rounded-lg bg-yellow-400 py-2.5 text-center text-sm font-semibold text-black hover:brightness-110 transition">
                View Details
              </a>
            </div>
          </div>
        `;
    });

    card.innerHTML = moviesHTML.join('');
  } catch (error) {
    console.log(error);
  }
}
getMovieSuggestion(movieId);
