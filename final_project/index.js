const express = require('express');
const session = require('express-session');
const jwt = require('jsonwebtoken');

const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use('/customer', session({
    secret: 'onlineBookReviewSecret',
    resave: false,
    saveUninitialized: false
}));

// Authentication middleware
app.use('/customer/auth', (req, res, next) => {

    if (!req.session.authorization) {
        return res.status(403).json({
            message: 'User not logged in'
        });
    }

    const token = req.session.authorization.accessToken;

    jwt.verify(token, 'access', (err, user) => {

        if (err) {
            return res.status(403).json({
                message: 'Invalid or expired token'
            });
        }

        req.user = user;
        next();
    });
});

// Customer routes
app.use('/customer', customer_routes);

// General book routes
app.use('/', genl_routes);

// Home route
app.get('/home', (req, res) => {
    res.send('Welcome to Online Book Review Application');
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

module.exports = app;