
const path = require('path');

// Load .env from the project root
require('dotenv').config({
    path: path.resolve(__dirname, '../.env')
});

module.exports = {
    development: {
        client: 'postgresql',
        connection: {
            // Knex runs directly from Codespaces, not inside Docker
            host: '127.0.0.1',
            port: Number(process.env.POSTGRES_PORT),
            database: process.env.POSTGRES_DB,
            user: process.env.POSTGRES_USER,
            password: process.env.POSTGRES_PASSWORD
        },
        migrations: {
            tableName: 'knex_migrations'
        }
    }
};
