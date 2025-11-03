const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');

router.post('/create', roomController.createRoom);
router.get('/user/:userId', roomController.getUserRooms);
router.get('/all', roomController.getAllRooms);

module.exports = router;
