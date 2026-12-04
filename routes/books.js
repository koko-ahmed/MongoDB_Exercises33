const express = require('express');

const router = express.Router();

const {
    getBooks,
    getBook,
    createBook,
    updateBook,
    deleteBook,
    searchBooks
} = require('../controllers/bookscontroller');


// GET ALL BOOKS
router.get('/', getBooks);

// SEARCH BOOKS
router.get('/search', searchBooks);

// GET SINGLE BOOK
router.get('/:id', getBook);

// CREATE BOOK
router.post('/', createBook);

// UPDATE BOOK
router.put('/:id', updateBook);

// DELETE BOOK
router.delete('/:id', deleteBook);


module.exports = router;