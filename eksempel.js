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
    const url = "https://gist.githubusercontent.com/pankaj28843/08f397fcea7c760a99206bcb0ae8d0a4/raw/02d8bc9ec9a73e463b13c44df77a87255def5ab9/movies.json"

    fetch(url)
        .then(response => response.json())
        .then(listOfMovies => {

            for (const movie of listOfMovies) {
                updateMovieFragment(movie);
            }

            movieList.appendChild(movieFragment)
            console.log(`Total antal film: ${listOfMovies.length}`)
        });
}

printJsonMovies();