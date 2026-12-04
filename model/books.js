const mongoose = require('mongoose');

const booksSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    author: {
        type: String,
        required: true
    },

    publishedYear: {
        type: Number,
        required: false
    },

    genre: {
        type: String,
        required: false
    }

});

const Book = mongoose.model('Book', booksSchema);

module.exports = Book;