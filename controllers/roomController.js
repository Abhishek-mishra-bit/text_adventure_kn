const { Room, User } = require("../models");

const createRoom = async (req, res) => {
  try {
    const { name, description, exits, userId } = req.body;
    console.log("Create Room Request Body:", req.body);

    // Validate user
    const user = await User.findByPk(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found!" });
    }

    // Create custom room
    const room = await Room.create({
      name,
      description,
      exits: exits || {},
      isCustom: true,
      createdBy: userId,
    });

    res.json({
      success: true,
      message: "Room created successfully!",
      room: {
        id: room.id,
        name: room.name,
        description: room.description,
        exits: room.exits,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error creating room" });
  }
};

const getUserRooms = async (req, res) => {
  try {
    const { userId } = req.params;

    const rooms = await Room.findAll({
      where: { createdBy: userId, isCustom: true },
    });

    res.json({ success: true, rooms });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching rooms" });
  }
};

const getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.findAll({
      include: [{ model: User, as: "creator", attributes: ["name"] }],
    });

    res.json({ success: true, rooms });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching rooms" });
  }
};

module.exports = { createRoom, getUserRooms, getAllRooms };
