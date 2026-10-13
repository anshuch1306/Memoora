const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');
const fetchuser = require('../middleware/fetchuser');

const JWT_SECRET = process.env.JWT_SECRET;

//Route 1: Create User
router.post(
    '/createuser',
    [
        body('name').trim().isLength({ min: 3 }),
        body('username').isLength({ min: 3 }),
        body('email').isEmail().normalizeEmail(),
        body('password').isLength({ min: 5 })
    ],
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        try {
            const salt = await bcrypt.genSalt(10);
            const setPass = await bcrypt.hash(req.body.password, salt);
            const user = await User.create({
                name: req.body.name,
                username: req.body.username,
                email: req.body.email,
                password: setPass
            });

            const data =
            {
                user: {
                    id: user.id
                }
            }

            const jwtData = jwt.sign(data, JWT_SECRET);

            res.status(201).json({
                message: 'User created successfully',
                token: jwtData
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




//Route 2: User authentication 

router.post(
    '/login',
    [
        body('email').isEmail(),
        body('password').exists(),
    ],
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        try {
            let user = await User.findOne({ email });
            if (!user) {
                return res.status(400).json({ error: "Invaild Credentials!!" });
            }

            const passwordCompare = await bcrypt.compare(password, user.password);
            if (!passwordCompare) {
                return res.status(400).json({ error: "Invaild Credentials!!" });
            }

            const data = {
                user: {
                    id: user.id
                }
            }

            const jwtdata = jwt.sign(data, JWT_SECRET);

            res.json({
                message: 'Login successful',
                token: jwtdata
            });

        } catch (error) {
            console.error(error.message);
            res.status(500).send("Server Error");
        }
    }
);

//Route 3: Get loggedin User details
router.post('/getuser', fetchuser, async (req, res) => {
        try {
            const userId = req.user.id;
            const user = await User.findById(userId).select("-password");
            res.send(user);
        } catch (error) {
            console.error(error.message);
            res.status(500).send("Server Error");
        }
    })


module.exports = router;