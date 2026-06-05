const db= require('../config/db');
const generateToken = require('../utils/generateToken');
const loginUser = (req, res) => {
    const { email, password } = req.body;

    const query = 'SELECT * FROM users WHERE email = ? AND password = ?';
    db.query(query, [email, password], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Database error' });
        }
        if (results.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        const user = results[0];
        const token = generateToken(user);
        res.status(200).json({
            message: 'Login successful',
            token,
            user: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        })
    });
};
module.exports = { 
    loginUser
};