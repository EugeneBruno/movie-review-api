let movies = require('../data/movies');
const generateId = require('../utils/generateId');

const getAllMovies = (req, res) => {
    let filteredMovies = [...movies];

    const { genre, year, rating } = req.query;

    if (genre) {
        filteredMovies = filteredMovies.filter(m => m.genre === genre);
    }

    if (year) {
        filteredMovies = filteredMovies.filter(m => m.year === parseInt(year));
    }

    if (rating && rating.gte) {
        const minRating = parseFloat(rating.gte);
        filteredMovies = filteredMovies.filter(m => m.rating >= minRating);
    }

    const { sort } = req.query;
    if (sort) {
        filteredMovies.sort((a, b) => {
            if(a[sort] < b[sort]) return -1;
            if(a[sort] > b[sort]) return 1;
            return 0;
        });
    }

    const limit = parseInt(req.query.limit) || filteredMovies.length;
    const page = parseInt(req.query.page) || 1;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const paginatedMovies = filteredMovies.slice(startIndex, endIndex);

    res.json({
        totalMovies: filteredMovies.length,
        currentPage: page,
        totalPages: Math.ceil(filteredMovies.length / limit),
        movies: paginatedMovies
    });
};
    
const getMovieByID = (req, res) => {
    const id = parseInt(req.params.id);
    const movie = movies.find(m => m.id === id);
    if (movie) {
        res.json(movie);
    } else {    
        res.status(404).json({ message: 'Movie not found' });
    }
};

const createMovie = (req, res) => {
    const newMovie = {
        id: generateId(),
        ...req.body
    };
    movies.push(newMovie);
    res.status(201).json(newMovie);
};

const updateMovie = (req, res) => {
    const id = parseInt(req.params.id);
    const index = movies.findIndex(m => m.id === id);

    if (index !== -1) {
        const updateMovie = { id, ...req.body };
        movies[index] = updateMovie;
        res.json(updateMovie);
    } else {
        res.status(404).json({ message: 'Movie not found' });
    }
};

const patchMovie = (req, res) => {
    const id = parseInt(req.params.id);
    const index = movies.findIndex(m => m.id === id);

    if (index !== -1) {
        movies[index] = { ...movies[index], ...req.body };
        res.json(movies[index]);
    } else {
        res.status(404).json({ message: 'Movie not found' });
    };
};

const deleteMovie = (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = movies.length;

    movies = movies.filter(m => m.id !== id);

    if (movies.length < initialLength) {
        res.status(204).send();
    }  else {
        res.status(404).json({ message: 'Movie not found' });
    }
};

module.exports = {
    getAllMovies,
    getMovieByID,
    createMovie,
    updateMovie,
    patchMovie,
    deleteMovie
};