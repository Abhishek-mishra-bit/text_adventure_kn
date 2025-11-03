# Text Adventure KN

Welcome to Text Adventure KN, a console-based text adventure game brought to life as a modern web application. Explore a strange, witty world where you'll move through rooms, pick up items, solve puzzles, and try to escape.

## Features

- **User Authentication**: Sign up and sign in with your name, mobile number, and password
- **Personalized Experience**: Each user has their own game progress and can create custom rooms
- **Room Creation**: Users can create their own custom rooms with unique descriptions and exits
- **Dynamic World**: The game world, including rooms and items, is loaded from a JSON file, making it easy to expand.
- **Persistent State**: Your game progress is automatically saved. You can leave and come back later to continue your adventure.
- **Interactive UI**: A modern, user-friendly interface with:
  - Beautiful gradient header with user info
  - Dedicated panels for room details, available exits, and inventory
  - Real-time game state updates
  - Smooth animations and visual feedback
  - Modal dialogs for room creation
- **Three Puzzles**: 
  1. A locked door requiring a key
  2. A riddle from a mysterious Oracle
  3. A portal that needs a magical mushroom to activate
- **Multiple Rooms**: Explore 8 different locations including the Entrance, Main Hall, Kitchen, Cellar, Library, Oracle's Chamber, Secret Room, and Freedom!
- **Humorous Dialogue**: Witty and sarcastic responses to keep you entertained.
- **Help System**: Type `help` anytime to see available commands.
- **Reset Feature**: Start a fresh adventure with the `reset` command.

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MySQL with Sequelize ORM

## Setup and Installation

Follow these steps to get the game running on your local machine.

### 1. Prerequisites

- **Node.js**: Make sure you have Node.js installed. You can download it from [nodejs.org](https://nodejs.org/).
- **MySQL**: You need a running MySQL server. You can install it from the [official MySQL website](https://dev.mysql.com/downloads/installer/).

### 2. Install Dependencies

Open your terminal in the project's root directory and run the following command to install all the necessary packages:

```bash
npm install
```

### 3. Set Up the Database

1.  **Create a Database**: In your MySQL server, create a new database. You can name it whatever you like, for example, `text_adventure`.

2.  **Create a `.env` file**: In the root of the project, create a new file named `.env`. Copy the contents of `.env.example` into it and fill in your database details:

    ```
    DB_HOST=localhost
    DB_USER=your_mysql_username
    DB_PASS=your_mysql_password
    DB_NAME=text_adventure
    PORT=3000
    ```

## Running the Application

Once you've completed the setup, you can start the game server by running this command in your terminal:

```bash
node app.js
```

The server will start, and you'll see a message like `Server is running on port 3000`.

## How to Play

1.  Open your web browser and go to `http://localhost:3000`.
2.  **Sign Up/Sign In**: 
    - If you're a new user, click the "Sign Up" tab and create an account with your name, mobile number, and password
    - If you already have an account, sign in with your mobile number and password
3.  Once logged in, the game will start automatically.
4.  Type commands into the input box at the bottom of the screen and press `Enter` or click `Submit`.
5.  **Create Custom Rooms**: Click the "Create Custom Room" button in the sidebar to add your own rooms to the game world!

### Basic Commands

- `look`: See a description of your current room
- `go [direction]`: Move to another room (e.g., `go north`, `go down`, `go portal`)
- `take [item]`: Pick up an item (e.g., `take key`, `take mushroom`)
- `use [item]`: Use an item from your inventory (e.g., `use mushroom`)
- `inventory` or `i`: Check the items you are carrying
- `answer [your answer]`: Answer a riddle (e.g., `answer echo`)
- `help`: Display all available commands
- `reset`: Start a new game from the beginning
- `quit`: Save and exit the game

### Gameplay Tips

1. Start by exploring all the rooms to find items
2. Pay attention to room descriptions - they often contain hints
3. The Oracle's riddle is crucial to progressing
4. You'll need to collect specific items to solve puzzles
5. Check your inventory often to see what you're carrying
6. Use the sidebar to see available exits and items in each room

## Project Structure

```
text_adventure_kn/
├── config/             # Database configuration
├── controllers/        # Core game logic
├── data/               # Game world data (rooms, items)
├── models/             # Sequelize database models
├── node_modules/       # Project dependencies
├── public/             # Frontend files (HTML, CSS, JS)
│   ├── index.html
│   ├── script.js
│   └── style.css
├── routes/             # API routes
├── .env.example        # Example environment variables
├── app.js              # Main application entry point
├── package.json        # Project metadata and dependencies
└── README.md           # This file
```
