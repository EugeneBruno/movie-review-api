const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    const statusCode = err.statusCode || 500;
    const message = err.message || 'An unexpected error occurred';
    res.status(500).json({ message: message,
    });
}

module.exports = errorHandler;