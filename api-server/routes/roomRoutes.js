
const roomModel = require('../models/roomModel');

function registerRoomRoutes(server, authenticateToken) {

    // GET ALL ROOMS
    server.get('/room', authenticateToken, async function(req, res) {
        try {
            const rooms = await roomModel.getAllRooms();

            return res.send({
                rooms: rooms
            });

        } catch (error) {
            console.error(error);

            return res.send(500, {
                message: 'Cannot retrieve rooms'
            });
        }
    });

    // GET ROOM BY ID
    server.get('/room/:id', authenticateToken, async function(req, res) {
        const roomId = Number(req.params.id);

        if (!Number.isInteger(roomId) || roomId <= 0) {
            return res.send(400, {
                message: 'Invalid room ID'
            });
        }

        try {
            const room = await roomModel.getRoomById(roomId);

            if (!room) {
                return res.send(404, {
                    message: 'Room not found'
                });
            }

            return res.send({
                room: room
            });

        } catch (error) {
            console.error(error);

            return res.send(500, {
                message: 'Cannot retrieve room'
            });
        }
    });

    // DELETE ROOM BY ID
    server.del('/room/:id', authenticateToken, async function(req, res) {
        const roomId = Number(req.params.id);

        if (!Number.isInteger(roomId) || roomId <= 0) {
            return res.send(400, {
                message: 'Invalid room ID'
            });
        }

        try {
            const room = await roomModel.deleteRoomById(roomId);

            if (!room) {
                return res.send(404, {
                    message: 'Room not found'
                });
            }

            return res.send(200, {
                message: 'Room deleted successfully',
                room: room
            });

        } catch (error) {
            console.error(error);

            return res.send(500, {
                message: 'Cannot delete room'
            });
        }
    });

    // PATCH ROOM BY ID
    server.patch('/room/:id', authenticateToken, async function(req, res) {
        const roomId = Number(req.params.id);
        const body = req.body || {};

        if (!Number.isInteger(roomId) || roomId <= 0) {
            return res.send(400, {
                message: 'Invalid room ID'
            });
        }

        const allowedFields = ['name', 'price'];
        const fields = Object.keys(body);

        if (fields.length === 0) {
            return res.send(400, {
                message: 'At least one field is required'
            });
        }

        if (fields.some(field => !allowedFields.includes(field))) {
            return res.send(400, {
                message: 'Only name and price can be updated'
            });
        }

        if (Object.prototype.hasOwnProperty.call(body, 'name')) {
            if (typeof body.name !== 'string' || !body.name.trim()) {
                return res.send(400, {
                    message: 'Name must be a non-empty string'
                });
            }
        }

        if (Object.prototype.hasOwnProperty.call(body, 'price')) {
            if (!Number.isInteger(body.price) || body.price <= 0) {
                return res.send(400, {
                    message: 'Price must be a positive integer'
                });
            }
        }

        // Normalize name before passing data to Model
        const updateData = { ...body };

        if (typeof updateData.name === 'string') {
            updateData.name = updateData.name.trim();
        }

        try {
            const room = await roomModel.updateRoomById(
                roomId,
                updateData
            );

            if (!room) {
                return res.send(404, {
                    message: 'Room not found'
                });
            }

            return res.send(200, {
                message: 'Room updated successfully',
                room: room
            });

        } catch (error) {
            console.error(error);

            return res.send(500, {
                message: 'Cannot update room'
            });
        }
    });
}

module.exports = registerRoomRoutes;
