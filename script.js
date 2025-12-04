
const movies = [
    { id: 1, title: "Inception", cast: "Leonardo DiCaprio", director: "Nolan", rating: 4.8, plot: "Dream inside dream thriller." },
    { id: 2, title: "The Matrix", cast: "Keanu Reeves", director: "Wachowski", rating: 4.7, plot: "Simulation vs reality sci-fi." },
    { id: 3, title: "Interstellar", cast: "Matthew McConaughey", director: "Nolan", rating: 4.6, plot: "Saving humanity through space travel." },
    { id: 4, title: "Avengers Endgame", cast: "Robert Downey Jr.", director: "Russo Brothers", rating: 4.5, plot: "Heroes unite vs Thanos." },
    { id: 5, title: "Joker", cast: "Joaquin Phoenix", director: "Todd Phillips", rating: 4.4, plot: "Clown becomes criminal mastermind." },
    { id: 6, title: "The Dark Knight", cast: "Christian Bale", director: "Nolan", rating: 4.9, plot: "Batman vs Joker chaos." },
    { id: 7, title: "Avatar", cast: "Sam Worthington", director: "James Cameron", rating: 4.2, plot: "Life on Pandora planet." },
    { id: 8, title: "Titanic", cast: "Leonardo DiCaprio", director: "James Cameron", rating: 4.3, plot: "Romance on sinking ship." },
    { id: 9, title: "Spider-Man No Way Home", cast: "Tom Holland", director: "Jon Watts", rating: 4.6, plot: "Multiverse Spider-Men adventure." },
    { id: 10, title: "Iron Man", cast: "Robert Downey Jr.", director: "Jon Favreau", rating: 4.5, plot: "Billionaire creates Iron suit." }
];

let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

if (document.getElementById("movie-list")) {
    loadMovies(movies);
    renderWatchlist();
    document.getElementById("search").addEventListener("keyup", searchMovies);
}

function loadMovies(list) {
    const c = document.getElementById("movie-list");
    c.innerHTML = "";
    list.forEach(m => {
        c.innerHTML += `
        <div class="movie-card" onclick="openDetails(${m.id})">
            <h3>${m.title}</h3>
            <p>⭐ ${m.rating}</p>
            <p>${m.cast}</p>
        </div>`;
    });
}


function searchMovies() {
    const text = search.value.toLowerCase();
    const result = movies.filter(m =>
        m.title.toLowerCase().includes(text) ||
        m.cast.toLowerCase().includes(text) ||
        m.director.toLowerCase().includes(text) ||
        m.rating.toString().includes(text)
    );
    loadMovies(result);
}

function openDetails(id) {
    localStorage.setItem("movieId", id);
    window.location.href = "details.html";
}


function renderWatchlist() {
    const list = document.getElementById("watchlist-items");
    list.innerHTML = "";
    watchlist.forEach(m => {
        list.innerHTML += `
        <li>${m.title}
            <span class="remove" onclick="removeWatchlist(${m.id})">✖</span>
        </li>`;
    });
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
}

function addWatchlist(movie) {
    if (!watchlist.some(m => m.id === movie.id)) {
        watchlist.push(movie);
        renderWatchlist();
        alert("Added to Watchlist!");
    } else {
        alert("Already in Watchlist!");
    }
}

function removeWatchlist(id) {
    watchlist = watchlist.filter(m => m.id !== id);
    renderWatchlist();
}


if (document.getElementById("movie-title")) {
    const movieId = localStorage.getItem("movieId");
    const movie = movies.find(m => m.id == movieId);

    document.getElementById("movie-title").textContent = movie.title;
    document.getElementById("movie-cast").textContent = "Cast: " + movie.cast;
    document.getElementById("movie-director").textContent = "Director: " + movie.director;
    document.getElementById("movie-rating").textContent = "Rating: ⭐ " + movie.rating;
    document.getElementById("movie-plot").textContent = movie.plot;

    document.getElementById("book-btn").onclick = () =>
        document.getElementById("success-msg").textContent = "🎉 Ticket booked successfully!";

    document.getElementById("watchlist-btn").onclick = () =>
        addWatchlist(movie);
}
