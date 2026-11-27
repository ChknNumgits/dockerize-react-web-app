
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const userModel = require('../models/userModel');

function registerAuthRoutes(server) {
    server.post('/login', async function(req, res) {
        const { username, password } = req.body || {};

        // Validate input
        if (!username || !password) {
            return res.send(400, {
                message: 'Username and password are required'
            });
        }

        try {
            // Find user in database
            const user = await userModel.findUserByUsername(username);

            if (!user) {
                return res.send(401, {
                    message: 'Invalid username or password'
                });
            }

            // Compare password with stored hash
            const isPasswordValid = await bcrypt.compare(
                password,
                user.password_hash
            );

            if (!isPasswordValid) {
                return res.send(401, {
                    message: 'Invalid username or password'
                });
            }

            // Check JWT secret
            if (!process.env.JWT_SECRET) {
                console.error('JWT_SECRET is not configured');

                return res.send(500, {
                    message: 'Internal server error'
                });
            }

            // Generate JWT
            const token = jwt.sign(
                {
                    userId: user.user_id,
                    username: user.username
                },
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );

            return res.send(200, {
                message: 'Login successful',
                user: {
                    user_id: user.user_id,
                    username: user.username
                },
                token: token
            });

        } catch (error) {
            console.error('Login error:', error);

            return res.send(500, {
                message: 'Internal server error'
            });
        }
    });
}

module.exports = registerAuthRoutes;
