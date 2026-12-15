const defaultMovies = [
    {
        id: 1,
        name: "Batman",
        genre: "Action",
        price: 4.55,
        stock: 3
    },
    {
        id: 2,
        name: "Interstellar",
        genre: "Sci-Fi",
        price: 5.99,
        stock: 2
    },
    {
        id: 3,
        name: "Inception",
        genre: "Thriller",
        price: 4.99,
        stock: 4
    },
    {
        id: 4,
        name: "Avatar",
        genre: "Adventure",
        price: 6.50,
        stock: 0
    },
    {
        id: 5,
        name: "Titanic",
        genre: "Romance",
        price: 3.99,
        stock: 2
    },
    {
        id: 6,
        name: "The Matrix",
        genre: "Sci-Fi",
        price: 5.50,
        stock: 3
    },
    {
        id: 7,
        name: "Gladiator",
        genre: "Action",
        price: 4.75,
        stock: 1
    },
    {
        id: 8,
        name: "Joker",
        genre: "Drama",
        price: 4.25,
        stock: 2
    }
];

function getMovies() {
    const saved = localStorage.getItem("movies");

    if (saved !== null) {
        return JSON.parse(saved);
    }

    const movies = defaultMovies.map(movie => ({ ...movie }));

    localStorage.setItem("movies", JSON.stringify(movies));

    return movies;
}

function saveMovies(movies) {
    localStorage.setItem("movies", JSON.stringify(movies));
}

function getYourMovies() {
    return JSON.parse(
        localStorage.getItem("yourMovies") || "[]"
    );
}

function saveYourMovies(movies) {
    localStorage.setItem(
        "yourMovies",
        JSON.stringify(movies)
    );
}