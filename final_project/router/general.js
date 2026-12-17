

const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

const API_URL = "http://127.0.0.1:5000";

// Register a new user
public_users.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }

    if (isValid(username)) {
        return res.status(409).json({
            message: "User already exists"
        });
    }

    users.push({ username, password });

    return res.status(200).json({
        message: "User successfully registered"
    });
});

// Get all books
public_users.get('/', (req, res) => {
    Promise.resolve(books)
        .then(data => res.json(data))
        .catch(error => res.status(500).json({
            message: error.message
        }));
});

// Get book by ISBN using Axios
public_users.get('/isbn/:isbn', async (req, res) => {
    try {
        const response = await axios.get(API_URL + "/");
        const book = response.data[req.params.isbn];

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        return res.json(book);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Get books by author using Axios
public_users.get('/author/:author', async (req, res) => {
    try {
        const response = await axios.get(API_URL + "/");

        const result = Object.values(response.data).filter(book =>
            book.author.toLowerCase() === req.params.author.toLowerCase()
        );

        return res.json(result);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Get books by title using Axios
public_users.get('/title/:title', async (req, res) => {
    try {
        const response = await axios.get(API_URL + "/");

        const result = Object.values(response.data).filter(book =>
            book.title.toLowerCase().includes(req.params.title.toLowerCase())
        );

        return res.json(result);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

// Get book reviews
public_users.get('/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        return res.json(books[isbn].reviews);
    }

    return res.status(404).json({
        message: "Book not found"
    });
});

module.exports.general = public_users;
