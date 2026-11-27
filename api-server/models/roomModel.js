
const { Client } = require('pg');

// Create a database client
function createDBClient() {
    return new Client({
        host: process.env.POSTGRES_HOST,
        port: process.env.POSTGRES_PORT,
        database: process.env.POSTGRES_DB,
        user: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD
    });
}

// Execute a database operation
async function executeQuery(callback) {
    const client = createDBClient();

    try {
        await client.connect();
        return await callback(client);
    } finally {
        await client.end();
    }
}

// GET ALL ROOMS
async function getAllRooms() {
    return executeQuery(async (client) => {
        const result = await client.query(
            'SELECT * FROM room'
        );

        return result.rows;
    });
}

// GET ROOM BY ID
async function getRoomById(roomId) {
    return executeQuery(async (client) => {
        const result = await client.query(
            'SELECT * FROM room WHERE room_id = $1',
            [roomId]
        );

        return result.rows[0] || null;
    });
}

// DELETE ROOM BY ID
async function deleteRoomById(roomId) {
    return executeQuery(async (client) => {
        const result = await client.query(
            'DELETE FROM room WHERE room_id = $1 RETURNING *',
            [roomId]
        );

        return result.rows[0] || null;
    });
}

// UPDATE ROOM BY ID
async function updateRoomById(roomId, data) {
    return executeQuery(async (client) => {
        const values = [];
        const setClauses = [];

        if (Object.prototype.hasOwnProperty.call(data, 'name')) {
            values.push(data.name);
            setClauses.push(`name = $${values.length}`);
        }

        if (Object.prototype.hasOwnProperty.call(data, 'price')) {
            values.push(data.price);
            setClauses.push(`price = $${values.length}`);
        }

        values.push(roomId);

        const sql = `
            UPDATE room
            SET ${setClauses.join(', ')}
            WHERE room_id = $${values.length}
            RETURNING *
        `;

        const result = await client.query(sql, values);

        return result.rows[0] || null;
    });
}

module.exports = {
    getAllRooms,
    getRoomById,
    deleteRoomById,
    updateRoomById
};
