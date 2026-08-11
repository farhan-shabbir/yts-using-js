const BASE_URL = "https://movies-api.accel.li/api/v2/list_movies.json";
const Cards = document.getElementById("MovieCard");
const qualitySelect = document.getElementById("QualitySelect");
const genreSelect = document.getElementById("generSelect");
const ratingSelect = document.getElementById("ratingSelect");
const sortSelect = document.getElementById("sortSelect");
const orderSelect = document.getElementById("OrderSelect");
const limitSelect = document.getElementById("limitSelect");
const search = document.getElementById("input_value");
const searchBttn =document.getElementById("searchBtn")
const loader = document.getElementById("loader");

function showLoader() {
  loader.classList.remove("hidden");
}

function hideLoader() {
  loader.classList.add("hidden");
}


let currentPage = 1;
let totalPages = 1;
let currentLimit = 20;
let currentGenre = "All Genres";
let currentRating = 0;
let currentSearch = "";
let currentQuality = "";
let currentSortBy = "date_added";
let currentOrderBy = "desc";
let btnSearch = "";
let isFetching = false;

async function getMovies() {
  if (isFetching) return;
  isFetching = true;
  showLoader(); // Show loader before fetching

  try {
    let url = `${BASE_URL}?page=${currentPage}&limit=${currentLimit}`;

    if (currentGenre !== "All Genres") {
      url += `&genre=${encodeURIComponent(currentGenre)}`;
    }

    if (currentRating > 0) {
      url += `&minimum_rating=${currentRating}`;
    }

    if (currentQuality) {
      url += `&quality=${encodeURIComponent(currentQuality)}`;
    }

    if (currentSortBy) {
      url += `&sort_by=${encodeURIComponent(currentSortBy)}`;
    }

    if (currentOrderBy) {
      url += `&order_by=${encodeURIComponent(currentOrderBy)}`;
    }

    if (currentSearch) {
      url += `&query_term=${encodeURIComponent(currentSearch)}`;
    }

    const response = await fetch(url);
    const data = await response.json();
    const movies = data.data.movies || [];
    totalPages = data.data.movie_count
      ? Math.ceil(data.data.movie_count / currentLimit)
      : 1;

    return movies;
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  } finally {
    hideLoader(); // Hide loader after fetching
    isFetching = false;
  }
}


async function showMovies() {
  const movies = await getMovies();
  if (!movies.length) {
    Cards.innerHTML = `<p class="text-center text-gray-400">No movies found.</p>`;
    return;
  }

  const moviesHTML = movies
    .map((movie) => {
      const title = movie.title || "Untitled";
      const rating = movie.rating ? movie.rating.toFixed(1) : "N/A";
      const year = movie.year || "N/A";
      const cover =
        movie.medium_cover_image || movie.large_cover_image || "";

      return `
        <article class="group relative overflow-hidden rounded-xl bg-surface-container shadow-xl">
          <img
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            src="${cover}"
            alt="${title}"
          />
          <div class="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black via-black/50 to-transparent p-6">
            <div class="mb-4">
              <h3 class="mb-1 text-white">${title}</h3>
              <div class="flex items-center gap-2 text-sm">
                <span class="font-bold text-yellow-400">⭐ ${rating}</span>
                <span class="text-gray-400">• ${year}</span>
              </div>
            </div>
            <a href="detail.html?id=${movie.id}" 
              class="block w-full rounded-lg bg-yellow-400 py-2.5 text-center text-sm font-semibold text-black hover:brightness-110 transition">
              View Details
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  Cards.innerHTML = moviesHTML;
}

showMovies();

function extractGenres(movies) {
  const genreSet = new Set();
  movies.forEach((movie) => {
    if (movie.genres) {
      movie.genres.forEach((g) => genreSet.add(g));
    }
  });
  renderGenres([...genreSet]);
}

// Filters
if (qualitySelect) {
  qualitySelect.addEventListener("change", (e) => {

    console.log(e);

    currentQuality = e.target.value;
    currentPage = 1;
    showMovies();
  });
}


if (genreSelect) {
  genreSelect.addEventListener("change", (e) => {

    currentGenre = e.target.value;
    currentPage = 1;
    showMovies();
  });
}

if (ratingSelect) {
  ratingSelect.addEventListener("change", (e) => {

    currentRating = Number(e.target.value) || 0;
    currentPage = 1;
    showMovies();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", (e) => {
       console.log(e);

    currentSortBy = e.target.value;
    currentPage = 1;
    showMovies();
  });
}

if (orderSelect) {
  orderSelect.addEventListener("change", (e) => {

               console.log(e);
                   
    currentOrderBy = e.target.value;
    currentPage = 1;
    showMovies();
  });
}

if (limitSelect) {
  limitSelect.addEventListener("change", (e) => {
    currentLimit = Number(e.target.value) || 20;
    currentPage = 1;
    showMovies();
  });
}

if(searchBttn){
  searchBttn.addEventListener("click", (e) =>{

    console.log(e);
    
    currentSearch = search.value ;
    // console.log();

    currentPage = 1;
    showMovies();
  });
}

// if(searchBttn){
//   searchBttn.addEventListener("click", (e) =>{

//     console.log(e);
    
//     btnSearch = e.target.value ;
//     showMovies();
//   });
// }

//        search

