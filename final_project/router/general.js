const express = require('express');
const axios = require('axios');

let books = require('./booksdb.js');

const public_users = express.Router();

// 1. Get all books
public_users.get('/', function (req, res) {
    res.status(200).json(books);
});

// 2. Get book by ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        return res.status(200).json(books[isbn]);
    }

    const book = Object.values(books).find(
        b => String(b.isbn) === isbn
    );

    if (book) {
        return res.status(200).json(book);
    }

    res.status(404).json({ message: 'Book not found' });
});

// 3. Get books by author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author.toLowerCase();

    const result = Object.values(books).filter(
        book => book.author.toLowerCase() === author
    );

    res.status(200).json(result);
});

// 4. Get books by title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title.toLowerCase();

    const result = Object.values(books).filter(
        book => book.title.toLowerCase().includes(title)
    );

    res.status(200).json(result);
});

// 5. Get book reviews
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        return res.status(200).json(books[isbn].reviews);
    }

    res.status(404).json({ message: 'Book not found' });
});


// AXIOS IMPLEMENTATION USING ASYNC/AWAIT

const BASE_URL = 'http://localhost:5000';

// Get all books using Axios
async function getAllBooks() {
    try {
        const response = await axios.get(BASE_URL + '/');
        console.log(response.data);
    } catch (error) {
        console.log(error.message);
    }
}

// Get book by ISBN using Axios
async function getBooksByISBN(isbn) {
    try {
        const response = await axios.get(
            BASE_URL + '/isbn/' + isbn
        );
        console.log(response.data);
    } catch (error) {
        console.log(error.message);
    }
}

// Get books by author using Axios
async function getBooksByAuthor(author) {
    try {
        const response = await axios.get(
            BASE_URL + '/author/' + encodeURIComponent(author)
        );
        console.log(response.data);
    } catch (error) {
        console.log(error.message);
    }
}

// Get books by title using Axios
async function getBooksByTitle(title) {
    try {
        const response = await axios.get(
            BASE_URL + '/title/' + encodeURIComponent(title)
        );
        console.log(response.data);
    } catch (error) {
        console.log(error.message);
    }
}

module.exports.general = public_users;

module.exports.getAllBooks = getAllBooks;
module.exports.getBooksByISBN = getBooksByISBN;
module.exports.getBooksByAuthor = getBooksByAuthor;
module.exports.getBooksByTitle = getBooksByTitle;