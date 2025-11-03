document.addEventListener("DOMContentLoaded", () => {
  // Check authentication
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    window.location.href = "/auth.html";
    return;
  }

  // Display user name
  document.getElementById("user-name").textContent = `Welcome, ${user.name}!`;

  const gameOutput = document.getElementById("game-output");
  const commandInput = document.getElementById("command-input");
  const submitCommand = document.getElementById("submit-command");
  const roomName = document.getElementById("room-name");
  const roomExits = document.getElementById("room-exits");
  const roomItems = document.getElementById("room-items");
  const inventoryList = document.getElementById("inventory-list");
  const logoutBtn = document.getElementById("logout-btn");
  const createRoomBtn = document.getElementById("create-room-btn");
  const roomModal = document.getElementById("room-modal");
  const closeModal = document.querySelector(".close");
  const roomForm = document.getElementById("room-form");

  const printToScreen = (message) => {
    gameOutput.innerHTML += `<p>${message}</p>`;
    gameOutput.scrollTop = gameOutput.scrollHeight;
  };

  const updateUI = (gameState) => {
    if (!gameState) return;
    roomName.textContent = gameState.room.name;

    // Update exits
    if (gameState.room.exits && gameState.room.exits.length > 0) {
      roomExits.textContent = gameState.room.exits.join(", ");
    } else {
      roomExits.textContent = "None (You've reached the end!)";
    }

    // Update items
    if (gameState.room.items && gameState.room.items.length > 0) {
      roomItems.textContent = gameState.room.items.join(", ");
    } else {
      roomItems.textContent = "None";
    }

    // Update inventory
    inventoryList.innerHTML = "";
    if (gameState.inventory.length > 0) {
      gameState.inventory.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `📦 ${item}`;
        inventoryList.appendChild(li);
      });
    } else {
      const li = document.createElement("li");
      li.textContent = "Empty";
      li.style.fontStyle = "italic";
      li.style.color = "#888";
      inventoryList.appendChild(li);
    }
  };

  const handleCommand = async () => {
    const command = commandInput.value.trim();
    if (command === "") return;

    printToScreen(`> ${command}`);
    commandInput.value = "";

    try {
      const response = await fetch("/api/game", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ command }),
      });

      const data = await response.json();
      printToScreen(data.message);
      updateUI(data.gameState);
    } catch (error) {
      console.error("Error:", error);
      printToScreen("An error occurred. Please try again.");
    }
  };

  submitCommand.addEventListener("click", handleCommand);
  commandInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      handleCommand();
    }
  });

  // Initial game message
  const initializeGame = async () => {
    try {
      const response = await fetch("/api/game", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ command: "start" }),
      });
      const data = await response.json();
      printToScreen(data.message);
      updateUI(data.gameState);
    } catch (error) {
      console.error("Error:", error);
      printToScreen("An error occurred. Please try again.");
    }
  };

  initializeGame();

  // Logout functionality
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.href = "/auth.html";
  });

  // Room creation modal
  createRoomBtn.addEventListener("click", () => {
    roomModal.style.display = "block";
  });

  closeModal.addEventListener("click", () => {
    roomModal.style.display = "none";
    roomForm.reset();
    document.getElementById("room-message").textContent = "";
  });

  window.addEventListener("click", (e) => {
    if (e.target === roomModal) {
      roomModal.style.display = "none";
      roomForm.reset();
      document.getElementById("room-message").textContent = "";
    }
  });

  // Room creation form submission
  roomForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("room-nameee").value;
    const description = document.getElementById("room-description").value;
    const exits = {};

    const northExit = document.getElementById("exit-north").value.trim();
    const southExit = document.getElementById("exit-south").value.trim();
    const eastExit = document.getElementById("exit-east").value.trim();
    const westExit = document.getElementById("exit-west").value.trim();

    if (northExit) exits.north = northExit;
    if (southExit) exits.south = southExit;
    if (eastExit) exits.east = eastExit;
    if (westExit) exits.west = westExit;
    console.log("roomForm submit exits:", exits, name, description);

    try {
      const response = await fetch("/api/rooms/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description, exits, userId: user.id }),
      });

      const data = await response.json();
      const messageEl = document.getElementById("room-message");

      if (data.success) {
        messageEl.textContent = data.message;
        messageEl.className = "message success";
        roomForm.reset();

        setTimeout(() => {
          roomModal.style.display = "none";
          messageEl.textContent = "";
        }, 2000);
      } else {
        messageEl.textContent = data.message;
        messageEl.className = "message error";
      }
    } catch (error) {
      console.error("Error:", error);
      document.getElementById("room-message").textContent =
        "Error creating room";
      document.getElementById("room-message").className = "message error";
    }
  });
});
