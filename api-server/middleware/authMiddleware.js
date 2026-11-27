const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.send(401, {
            message: 'Access token is required'
        });
    }

    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
        return res.send(401, {
            message: 'Invalid authorization format'
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        return next();
    } catch (error) {
        return res.send(403, {
            message: 'Invalid or expired token'
        });
    }
}

module.exports = authenticateToken;