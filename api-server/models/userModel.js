
const { Client } = require('pg');

function createDBClient() {
    return new Client({
        host: process.env.POSTGRES_HOST,
        port: process.env.POSTGRES_PORT,
        database: process.env.POSTGRES_DB,
        user: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD
    });
}

async function executeQuery(callback) {
    const client = createDBClient();

    try {
        await client.connect();
        return await callback(client);
    } finally {
        await client.end();
    }
}

// Find a user by username
async function findUserByUsername(username) {
    return executeQuery(async (client) => {
        const result = await client.query(
            `SELECT user_id, username, password_hash
             FROM users
             WHERE username = $1`,
            [username]
        );

        return result.rows[0] || null;
    });
}

module.exports = {
    findUserByUsername
};
