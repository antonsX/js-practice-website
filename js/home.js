const movieList = document.getElementById("movieList");

let movies = getMovies();

// Display movies
function displayMovies() {

    movieList.innerHTML = "";

    for (let movie of movies) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${movie.name}</td>
            <td>${movie.genre}</td>
            <td>$${movie.price.toFixed(2)}</td>

            <td>
                <span class="${movie.stock > 0 ? "available" : "unavailable"}">
                    ${movie.stock > 0 ? "✓" : "✕"}
                </span>
            </td>

            <td>
                <button
                    class="btn btn-dark"
                    ${movie.stock === 0 ? "disabled" : ""}
                >
                    Rent
                </button>
            </td>
        `;

        const button = row.querySelector("button");

        button.addEventListener("click", function() {
            rentMovie(movie.id);
        });

        movieList.appendChild(row);
    }
}

// Rent movie
function rentMovie(id) {

    const movie = movies.find(function(movie) {
        return movie.id === id;
    });

    if (!movie || movie.stock <= 0) {
        return;
    }

    let yourMovies = getYourMovies();

    yourMovies.push({
        id: Date.now() + Math.random(),
        movieId: movie.id,
        name: movie.name,
        genre: movie.genre,
        price: movie.price,
        hours: 12
    });

    movie.stock--;

    saveMovies(movies);
    saveYourMovies(yourMovies);

    displayMovies();
}

// Initial display
displayMovies();