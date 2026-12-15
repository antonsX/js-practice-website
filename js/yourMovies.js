const rentedMovieList = document.getElementById("rentedMovieList");

// Display rented movies

function displayYourMovies() {

    const yourMovies = getYourMovies();

    rentedMovieList.innerHTML = "";

    for (let movie of yourMovies) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${movie.name}</td>
            <td>${movie.genre}</td>

            <td>
                <div class="time-control">

                    <button
                        data-action="decrease"
                        data-id="${movie.id}"
                        ${movie.hours <= 12 ? "disabled" : ""}
                    >
                        &lt;
                    </button>

                    <span>${movie.hours}h</span>

                    <button
                        data-action="increase"
                        data-id="${movie.id}"
                        ${movie.hours >= 168 ? "disabled" : ""}
                    >
                        &gt;
                    </button>

                </div>
            </td>

            <td>
                $${(movie.price * movie.hours / 12).toFixed(2)}
            </td>

            <td>
                <button
                    class="btn btn-red"
                    data-action="remove"
                    data-id="${movie.id}"
                >
                    Remove
                </button>
            </td>
        `;

        rentedMovieList.appendChild(row);
    }
}

// Handle button clicks

rentedMovieList.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const yourMovies = getYourMovies();

    const movie = yourMovies.find(function(item) {
        return item.id === id;
    });

    if (!movie) {
        return;
    }

    // Increase time

    if (action === "increase" && movie.hours < 168) {
        movie.hours += 12;
    }

    // Decrease time

    if (action === "decrease" && movie.hours > 12) {
        movie.hours -= 12;
    }

    // Remove movie

    if (action === "remove") {

        const movies = getMovies();

        const originalMovie = movies.find(function(item) {
            return item.id === movie.movieId;
        });

        if (originalMovie) {
            originalMovie.stock++;
            saveMovies(movies);
        }

        const updatedMovies = yourMovies.filter(function(item) {
            return item.id !== id;
        });

        saveYourMovies(updatedMovies);

        displayYourMovies();

        return;
    }

    saveYourMovies(yourMovies);

    displayYourMovies();
});

// Initial display

displayYourMovies();