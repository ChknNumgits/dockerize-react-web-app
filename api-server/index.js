
const restify = require('restify');
const { Client } = require('pg');
const corsMiddleware = require('restify-cors-middleware2');

const authenticateToken = require('./middleware/authMiddleware');
const registerAuthRoutes = require('./routes/authRoutes');
const registerRoomRoutes = require('./routes/roomRoutes');

const server = restify.createServer();

// ===============================
// 1. CORS CONFIGURATION
// ===============================

const cors = corsMiddleware({
    preflightMaxAge: 5,
    origins: ['*'],
    allowHeaders: [
        'X-App-Version',
        'Content-Type',
        'Authorization'
    ],
    exposeHeaders: []
});

server.pre(cors.preflight);
server.use(cors.actual);

// Parse JSON request body
server.use(restify.plugins.bodyParser());

// ===============================
// 2. DATABASE HEALTH CHECK
// ===============================

server.get('/', async function(req, res) {
    const client = new Client({
        host: process.env.POSTGRES_HOST,
        port: process.env.POSTGRES_PORT,
        database: process.env.POSTGRES_DB,
        user: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD
    });

    let dbInfo = 'Database is up & running';

    try {
        await client.connect();
    } catch (error) {
        dbInfo = 'Cannot connect to database';
        console.log(error);
    } finally {
        await client.end();
    }

    return res.send({
        Server: 'Server is working',
        Database: dbInfo
    });
});

// ===============================
// 3. REGISTER ROUTES
// ===============================

registerAuthRoutes(server);
registerRoomRoutes(server, authenticateToken);

// ===============================
// 4. START SERVER
// ===============================

const PORT = 8080;

server.listen(PORT, function() {
    console.log('%s listening at %s', server.name, server.url);
});
