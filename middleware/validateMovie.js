const validateMovie = (req, res, next) => {
    const {title, genre, year, rating} = req.body;
    const errors = [];

    if (!title || typeof title !== 'string'){
        errors.push("Title is required and must be a string");
    }

    if (!genre || typeof genre !== 'string') {
        errors.push("Genre is required and must be a string.");
    }

    if (!year || typeof year !== 'number' || !Number.isInteger(year)) {
        errors.push("Year is required and must be an integer number.");
    }

    if (rating !== undefined && (typeof rating !== 'number' || rating < 0 || rating > 5)) {
        errors.push("Rating must be a number between 0 and 5, if present.");
    }

    if (errors.length > 0) {
        return res.status(422).json({ message: "Validation failed", errors });
    }

    next();
}

module.exports = validateMovie;