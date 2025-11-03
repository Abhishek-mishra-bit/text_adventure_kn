const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Player = sequelize.define('Player', {
    name: {
        type: DataTypes.STRING,
        defaultValue: 'Unnamed Hero'
    },
    currentRoomId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'Rooms',
            key: 'id'
        }
    },
    oracleRiddleSolved: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    portalActivated: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
});

module.exports = Player;
