const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('.././models/User');
const express = require('express')
const authMiddleware = require('./../middleware/authMiddleware')
const router = express.Router()

router.post('/signup', async (req, res) => {
    const { email, password, name, phone } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ email, password: hashedPassword, name, phone });
        await newUser.save();
        res.status(201).json({ message: 'User created successfully', email: email });
    } catch (error) {
        res.status(400).json({ message: 'Error creating user', error });
    }
});

router.get('/verify', authMiddleware, (req, res) => {

    res.json({ message: 'User is authenticated', status: 'verified', user: req.user });
})

router.get('/user-details', authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id; // Assuming the userId is set by the verifyToken middleware
        const user = await User.findById(userId).select('-password'); // Exclude password from the result

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        console.log('lol', user)
        res.status(200).json(user);
    } catch (error) {
        console.error("Error fetching user details:", error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'User not found' });

        const isMatch = await bcrypt.compare(password, user.password);
        console.log(isMatch)
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user._id, email: email }, process.env.JWT_SECRET, { expiresIn: '24h' });
        res.status(200).json({ token: token, message: "Login Successful" });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error });
    }
});

router.post('/logout', (req, res) => {
    res.status(200).json({ message: 'Logout successful' });
});

module.exports = router;
