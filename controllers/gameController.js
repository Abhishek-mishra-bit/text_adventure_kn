const { Player, Room, Item } = require("../models");

let player;

const getGameState = async () => {
  if (!player) return null;
  const room = await Room.findByPk(player.currentRoomId, {
    include: ["items"],
  });
  const inventory = await Item.findAll({ where: { PlayerId: player.id } });
  return {
    room: {
      name: room.name,
      description: room.description,
      items: room.items.map((i) => i.name),
      exits: Object.keys(room.exits),
    },
    inventory: inventory.map((i) => i.name),
  };
};

const handleCommand = async (req, res) => {
  const { command } = req.body;
  const [action, ...args] = command.toLowerCase().split(" ");
  const arg = args.join(" ");

  if (!player && action !== "start") {
    return res.json({ message: "Type `start` to begin your adventure." });
  }

  let message;
  try {
    switch (action) {
      case "start":
        player = await startGame();
        const startRoom = await Room.findByPk(player.currentRoomId);
        message = `Welcome, ${player.name}!\n${startRoom.description}`;
        break;
      case "look":
        message = await look();
        break;
      case "go":
        message = await move(arg);
        break;
      case "take":
      case "pickup":
        message = await take(arg);
        break;
      case "inventory":
      case "i":
        message = await showInventory();
        break;
      case "quit":
        player = null;
        message = "Thanks for playing! Your game is saved.";
        break;
      case "answer":
        message = await answer(arg);
        break;
      case "use":
        message = await useItem(arg);
        break;
      case "help":
        message = getHelp();
        break;
      case "reset":
        message = await resetGame();
        break;
      default:
        message = `I'm not a mind reader. '${action}' is not a command I recognize. Try 'help' for a list of commands.`;
    }

    const gameState = await getGameState();
    res.json({ message, gameState });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "An error occurred in the game." });
  }
};

const startGame = async () => {
  const db = require("../models/index");
  await db.sequelize.sync();

  // Check if the world already exists
  const roomsExist = (await Room.count()) > 0;
  if (!roomsExist) {
    await createWorld();
  }

  // Find or create the player
  let playerInstance = await Player.findOne();
  if (!playerInstance) {
    const startingRoom = await Room.findOne({ where: { name: "Entrance" } });
    playerInstance = await Player.create({
      currentRoomId: startingRoom.id,
      oracleRiddleSolved: false,
    });
  } else {
    // Ensure oracleRiddleSolved is not null
    if (playerInstance.oracleRiddleSolved === null) {
      playerInstance.oracleRiddleSolved = false;
      await playerInstance.save();
    }
  }
  return playerInstance;
};

const fs = require("fs");
const path = require("path");

const createWorld = async () => {
  const worldDataPath = path.join(__dirname, "..", "data", "world.json");
  const worldData = JSON.parse(fs.readFileSync(worldDataPath, "utf8"));

  for (const roomData of worldData.rooms) {
    await Room.create(roomData);
  }

  for (const itemData of worldData.items) {
    const room = await Room.findOne({ where: { name: itemData.room } });
    if (room) {
      await Item.create({
        name: itemData.name,
        description: itemData.description,
        RoomId: room.id,
      });
    }
  }
};

const look = async () => {
  const room = await Room.findByPk(player.currentRoomId, {
    include: ["items"],
  });
  let message = room.description;
  if (room.items && room.items.length > 0) {
    message += `\nItems here: ${room.items.map((i) => i.name).join(", ")}`;
  }
  return message;
};

const move = async (direction) => {
  const room = await Room.findByPk(player.currentRoomId);
  const nextRoomName = room.exits[direction];

  if (!nextRoomName) {
    return "You walk into a wall. Smooth move.";
  }

  if (nextRoomName === "Secret Room" && !(await hasItem("key"))) {
    return "The door stares at you blankly. Perhaps it’s missing something — like a key?";
  }

  if (nextRoomName === "Secret Room" && !player.oracleRiddleSolved) {
    return "The door is sealed by a strange magic. The Oracle might know more.";
  }

  if (nextRoomName === "Freedom" && !player.portalActivated) {
    return "The portal shimmers but remains inactive. Perhaps it needs something to power it up?";
  }

  const nextRoom = await Room.findOne({ where: { name: nextRoomName } });
  player.currentRoomId = nextRoom.id;
  await player.save();

  if (nextRoomName === "Freedom") {
    return `${nextRoom.description}\n\n🎉 YOU WIN! 🎉\n\nYou've successfully escaped the mansion!`;
  }

  return await look();
};

const take = async (itemName) => {
  const room = await Room.findByPk(player.currentRoomId, {
    include: ["items"],
  });
  const item = room.items.find((i) => i.name.toLowerCase() === itemName);

  if (!item) {
    return `There is no ${itemName} here.`;
  }

  item.RoomId = null;
  item.PlayerId = player.id;
  await item.save();

  return `You picked up the ${item.name}.`;
};

const showInventory = async () => {
  const inventory = await Item.findAll({ where: { PlayerId: player.id } });
  if (inventory.length === 0) {
    return "Your inventory is empty.";
  }
  return `You are carrying: ${inventory.map((i) => i.name).join(", ")}`;
};

const hasItem = async (itemName) => {
  const inventory = await Item.findAll({ where: { PlayerId: player.id } });
  return inventory.some((i) => i.name.toLowerCase() === itemName);
};

const answer = async (riddleAnswer) => {
  const room = await Room.findByPk(player.currentRoomId);
  if (room.name !== "Oracles Chamber") {
    return "There's no one here to answer.";
  }

  if (riddleAnswer.toLowerCase() === "echo") {
    player.oracleRiddleSolved = true;
    await player.save();
    return 'The Oracle nods slowly. "Correct." A faint click echoes in the distance. The magical seal on the secret door in the library seems to have vanished.';
  } else {
    return 'The Oracle sighs. "Incorrect. Try again."';
  }
};

const useItem = async (itemName) => {
  const room = await Room.findByPk(player.currentRoomId);

  if (room.name === "Secret Room" && itemName === "mushroom") {
    if (!(await hasItem("mushroom"))) {
      return "You don't have a mushroom to use.";
    }
    if (!player.portalActivated) {
      player.portalActivated = true;
      await player.save();
      return "You place the glowing mushroom near the portal. It pulses with energy and the portal springs to life! You can now go through the portal.";
    } else {
      return "The portal is already activated.";
    }
  }

  return `You can't use ${itemName} here. Maybe try it somewhere else?`;
};

const getHelp = () => {
  return `Available Commands:
- look: Examine your surroundings
- go [direction]: Move in a direction (north, south, east, west, up, down, portal)
- take [item]: Pick up an item
- use [item]: Use an item in your inventory
- inventory (or i): Check what you're carrying
- answer [answer]: Answer a riddle
- help: Show this help message
- reset: Start a new game
- quit: Exit the game

Your goal: Explore the mansion, solve puzzles, and find a way to escape!`;
};

const resetGame = async () => {
  if (player) {
    await Item.update(
      { PlayerId: null, RoomId: null },
      { where: { PlayerId: player.id } }
    );
    await player.destroy();
    player = null;
  }

  await Room.destroy({ where: {} });
  await Item.destroy({ where: {} });
  await createWorld();

  player = await startGame();
  return "Game reset! Welcome back to the mansion...";
};

module.exports = { handleCommand };
