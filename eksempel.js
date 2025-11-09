const mysql = require('mysql2/promise')

const pool = mysql.createPool({
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE
})

const movieFragment = document.createDocumentFragment();
const movieList = document.querySelector('.movie-list')

function updateMovieFragment(data) {
    const newMovieElement = document.createElement('li')

    const movieTitle = document.createElement('h1')
    movieTitle.textContent = `${data.title}`

    const movieYear = document.createElement('h2')
    movieYear.textContent = `${data.year}`

    newMovieElement.appendChild(movieTitle)
    newMovieElement.appendChild(movieYear)

    movieFragment.appendChild(newMovieElement)
}

async function printJsonMovies() {
    const [listOfMovies] = await pool.query('SELECT * FROM movies')

    for (const movie of listOfMovies) {
        updateMovieFragment(movie);
    }

    movieList.appendChild(movieFragment)
    console.log(`Total antal film: ${listOfMovies.length}`)
}

printJsonMovies();