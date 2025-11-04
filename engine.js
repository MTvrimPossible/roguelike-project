// engine.js
// Handles the main game state, rendering loop, and core systems.

// --- 1. GAME STATE ---
// This object will hold all *dynamic* information about the game.
// The player object, NPC lists, current map, etc.
const gameState = {
    player: {
        x: 0,
        y: 0,
        char: '@'
    },
    currentMap: 'townCenter', // Points to the key in worldMaps
    mapDisplay: [] // This will hold the "live" version of the map
};

// --- 2. DOM ELEMENTS ---
// Get references to our HTML elements
const gameWindow = document.getElementById('game-window');
const messageLog = document.getElementById('message-log');

// --- 3. RENDER FUNCTION ---
// This function draws the current game state to the screen.
function render() {
    // Get the static map data
    let staticMap = worldMaps[gameState.currentMap];
    
    // Create a "live" display by splitting strings into arrays
    // We do this so we can modify it (e.g., place the player)
    // We use slice() to create a *copy* so we don't alter the original data
    gameState.mapDisplay = staticMap.map(row => row.split(''));

    // Place the player onto the "live" map display
    const { x, y, char } = gameState.player;
    gameState.mapDisplay[y][x] = char;
    
    // TODO: Add loop here to render NPCs

    // Convert the 2D array back into a single string
    let output = gameState.mapDisplay.map(row => row.join('')).join('\n');

    // Update the HTML
    gameWindow.textContent = output;
}
