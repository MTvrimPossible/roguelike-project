// player.js
// Handles all player-related data, logic, and input.

// --- 1. INITIALIZE PLAYER ---
// Finds the '@' on the map and sets the player's starting position
// in the global gameState object.
function initPlayer() {
    const map = worldMaps[gameState.currentMap];
    for (let y = 0; y < map.length; y++) {
        const x = map[y].indexOf(gameState.player.char);
        if (x !== -1) {
            gameState.player.x = x;
            gameState.player.y = y;
            return; // Found player, exit
        }
    }
    console.error("Player start '@' not found on map!");
}

// --- 2. INPUT HANDLER ---
// Listens for key presses
document.addEventListener('keydown', (event) => {
    // Get new potential position
    let newX = gameState.player.x;
    let newY = gameState.player.y;

    switch(event.key) {
        case 'ArrowUp':    newY--; break;
        case 'ArrowDown':  newY++; break;
        case 'ArrowLeft':  newX--; break;
        case 'ArrowRight': newX++; break;
        default: return; // Not a key we care about
    }

    // --- Collision Detection ---
    // Get the character at the target tile from the *static* map
    const targetChar = worldMaps[gameState.currentMap][newY][newX];

    // Check the tile's properties in our data
    if (tileData[targetChar] && !tileData[targetChar].solid) {
        // Tile is not solid! Update player's position in the gameState
        gameState.player.x = newX;
        gameState.player.y = newY;
    } else {
        // It's a solid tile, just log a "bump"
        console.log(`Bump! Hit solid tile: ${targetChar}`);
    }

    // --- 4. RE-RENDER ---
    // After any action, tell the engine to re-draw the screen
    render(); 
});
