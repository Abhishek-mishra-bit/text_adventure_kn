const sequelize = require('../config/database');
const User = require('./User');
const Player = require('./Player');
const Room = require('./Room');
const Item = require('./Item');

// User associations
User.hasMany(Player, { foreignKey: 'UserId' });
Player.belongsTo(User, { foreignKey: 'UserId' });

User.hasMany(Room, { foreignKey: 'createdBy' });
Room.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });

// Player associations
Player.belongsTo(Room, { as: 'currentRoom', foreignKey: 'currentRoomId' });
Room.hasMany(Player, { foreignKey: 'currentRoomId' });

// Item associations
Room.hasMany(Item, { as: 'items' });
Item.belongsTo(Room);

Player.hasMany(Item, { as: 'inventory' });
Item.belongsTo(Player);

const db = {
    sequelize,
    User,
    Player,
    Room,
    Item
};

module.exports = db;
