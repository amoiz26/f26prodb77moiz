
var express = require('express');
var passport = require('passport');
var router = express.Router();
var Account = require('../models/account');

// LAB 13 - Home page
router.get('/', function(req, res) {
  res.render('index', {
    title: 'Web Apps Assignment 13',
    user: req.user
  });
});

// LAB 13 - Show registration page
router.get('/register', function(req, res) {
  res.render('register', {
    title: 'Product App Registration'
  });
});

// LAB 13 - Register a new user
router.post('/register', async function(req, res, next) {
  try {
    const username = req.body.username;
    const password = req.body.password;

    const existingUser = await Account.findOne({ username });

    if (existingUser) {
      return res.render('register', {
        title: 'Product App Registration',
        message: 'Existing User'
      });
    }

    const newAccount = new Account({ username });

    await Account.register(newAccount, password);

    res.redirect('/');
  } catch (err) {
    if (err.name === 'UserExistsError') {
      return res.render('register', {
        title: 'Product App Registration',
        message: 'Existing User'
      });
    }

    next(err);
  }
});

// LAB 13 - Show login page
router.get('/login', function(req, res) {
  res.render('login', {
    title: 'Product App Login',
    user: req.user
  });
});

// LAB 13 - Authenticate login
router.post('/login',
  passport.authenticate('local', {
    failureRedirect: '/login'
  }),
  function(req, res) {
    res.redirect('/');
  }
);

// LAB 13 - Logout
router.get('/logout', function(req, res, next) {
  req.logout(function(err) {
    if (err) {
      return next(err);
    }
    res.redirect('/');
  });
});

// LAB 13 - Ping test
router.get('/ping', function(req, res) {
  res.status(200).send('pong!');
});

module.exports = router;
