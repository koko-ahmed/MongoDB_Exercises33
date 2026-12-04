const Book = require('../model/books');


// 1. GET ALL BOOKS + FILTER BY YEAR

exports.getBooks = async (req, res) => {
    try {
        const { year } = req.query;

        let filter = {};

        if (year) {
            filter.publishedYear = Number(year);

            if (!Number.isInteger(filter.publishedYear)) {
                return res.status(400).json({
                    message: 'Invalid year'
                });
            }
        }

        const books = await Book.find(filter);

        res.status(200).json(books);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};


// 2. GET SINGLE BOOK

exports.getBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json(book);

    } catch (err) {
        res.status(err.name === 'CastError' ? 400 : 500).json({
            message: err.message
        });
    }
};


// 3. CREATE BOOK + VALIDATION

exports.createBook = async (req, res) => {
    try {
        const { title, author } = req.body || {};

        if (!title || !author) {
            return res.status(400).json({
                message: 'Title and author are required'
            });
        }

        const newBook = await Book.create(req.body);

        res.status(201).json(newBook);

    } catch (err) {
        res.status(err.name === 'ValidationError' ? 400 : 500).json({
            message: err.message
        });
    }
};


// 4. UPDATE BOOK

exports.updateBook = async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBook) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json(updatedBook);

    } catch (err) {
        res.status(
            err.name === 'ValidationError' ||
            err.name === 'CastError' ? 400 : 500
        ).json({
            message: err.message
        });
    }
};


// 5. DELETE BOOK

exports.deleteBook = async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(
            req.params.id
        );

        if (!deletedBook) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            message: 'Book deleted successfully'
        });

    } catch (err) {
        res.status(err.name === 'CastError' ? 400 : 500).json({
            message: err.message
        });
    }
};


// 6. SEARCH BOOKS BY GENRE

exports.searchBooks = async (req, res) => {
    try {
        const { genre } = req.query;

        if (!genre || typeof genre !== 'string') {
            return res.status(400).json({
                message: 'Genre is required'
            });
        }

        const books = await Book.find({ genre });

        res.status(200).json(books);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};