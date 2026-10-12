
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { body, validationResult } = require('express-validator');

router.post(
    '/createuser',
    [
        body('name').trim().isLength({ min: 3 }),
        body('username').isLength({ min: 3 }),
        body('email').isEmail(),
        body('password').isLength({ min: 5 })
    ],
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        try {
        const user = await User.create({
            name: req.body.name,
            username: req.body.username,
            email: req.body.email,
            password: req.body.password
        });
          res.status(201).json({
            message: 'User created successfully',
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email
            }
        });
        } 
        catch (error) {
            if (error.code === 11000) {
                return res.status(409).json({
                    error: 'Username or email already exists'
                });
            }

            console.error(error);
            res.status(500).json({ error: 'Server error' });
        }
    }
);

module.exports = router;
