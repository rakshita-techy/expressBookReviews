
const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

// Register a new user
public_users.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
    }

    if (isValid(username)) {
        return res.status(409).json({ message: "User already exists" });
    }

    users.push({ username, password });
    return res.status(200).json({ message: "User successfully registered" });
});

// Promise to get all books
function getAllBooks() {
    return new Promise((resolve) => {
        resolve(books);
    });
}

public_users.get('/', (req, res) => {
    getAllBooks()
        .then(data => res.json(data))
        .catch(err => res.status(500).json({ message: err.message }));
});

// Promise to get a book by ISBN
function getBookByISBN(isbn) {
    return new Promise((resolve, reject) => {
        if (books[isbn]) {
            resolve(books[isbn]);
        } else {
            reject(new Error("Book not found"));
        }
    });
}

public_users.get('/isbn/:isbn', (req, res) => {
    getBookByISBN(req.params.isbn)
        .then(book => res.json(book))
        .catch(err => res.status(404).json({ message: err.message }));
});

// Promise to get books by author
function getBooksByAuthor(author) {
    return new Promise((resolve, reject) => {
        const result = Object.values(books).filter(book =>
            book.author.toLowerCase() === author.toLowerCase()
        );

        if (result.length > 0) {
            resolve(result);
        } else {
            reject(new Error("Book not found"));
        }
    });
}

public_users.get('/author/:author', (req, res) => {
    getBooksByAuthor(req.params.author)
        .then(data => res.json(data))
        .catch(err => res.status(404).json({ message: err.message }));
});

// Promise to get books by title
function getBooksByTitle(title) {
    return new Promise((resolve, reject) => {
        const result = Object.values(books).filter(book =>
            book.title.toLowerCase().includes(title.toLowerCase())
        );

        if (result.length > 0) {
            resolve(result);
        } else {
            reject(new Error("Book not found"));
        }
    });
}

public_users.get('/title/:title', (req, res) => {
    getBooksByTitle(req.params.title)
        .then(data => res.json(data))
        .catch(err => res.status(404).json({ message: err.message }));
});

// Get book reviews
public_users.get('/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        return res.json(books[isbn].reviews);
    }

    return res.status(404).json({ message: "Book not found" });
});

module.exports.general = public_users;
