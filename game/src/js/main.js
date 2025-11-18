/**
 * EGGARIA - Main Game Controller
 * Entry point and game loop management
 */

const Game = {
    // Game state
    lastUpdate: Date.now(),
    saveInterval: 10000, // Auto-save every 10 seconds
    lastSave: Date.now(),

    /**
     * Initialize the game
     */
    init() {
        console.log('🥚 EGGARIA - Initializing...');

        // Load saved game data
        this.loadGame();

        // Initialize all systems
        Economy.init();
        Upgrades.init();
        Clicker.init();

        // Start game loop
        this.startGameLoop();

        // Setup UI event handlers
        this.setupEventHandlers();

        // Initial UI update
        this.updateUI();

        console.log('✅ EGGARIA - Ready to play!');
    },

    /**
     * Main game loop - handles idle generation and auto-save
     */
    startGameLoop() {
        setInterval(() => {
            const now = Date.now();
            const deltaTime = (now - this.lastUpdate) / 1000; // Convert to seconds
            this.lastUpdate = now;

            // Generate idle shells
            const idleShells = Economy.shellsPerSecond * deltaTime;
            if (idleShells > 0) {
                Economy.addShells(idleShells);
                this.updateUI();
            }

            // Auto-save check
            if (now - this.lastSave >= this.saveInterval) {
                this.saveGame();
                this.lastSave = now;
                this.showSaveNotification();
            }
        }, 100); // Run at 10 FPS for smooth idle generation
    },

    /**
     * Update all UI elements
     */
    updateUI() {
        // Update resource displays
        document.getElementById('shells-display').textContent = Math.floor(Economy.shells).toLocaleString();
        document.getElementById('eccoins-display').textContent = Economy.eccoins.toLocaleString();
        document.getElementById('click-power-display').textContent = Economy.clickPower.toLocaleString();
        document.getElementById('shells-per-second-display').textContent = Economy.shellsPerSecond.toFixed(1);

        // Update upgrades UI
        Upgrades.updateUI();
    },

    /**
     * Setup event handlers for UI buttons
     */
    setupEventHandlers() {
        // Manual save button
        document.getElementById('manual-save-btn').addEventListener('click', () => {
            this.saveGame();
            this.showSaveNotification('Game saved manually!');
        });

        // Reset button with confirmation
        document.getElementById('reset-btn').addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all progress? This cannot be undone!')) {
                this.resetGame();
            }
        });

        // Conversion button
        document.getElementById('convert-btn').addEventListener('click', () => {
            Economy.convertToECcoins();
            this.updateUI();
        });
    },

    /**
     * Save game state to localStorage
     */
    saveGame() {
        const saveData = {
            shells: Economy.shells,
            eccoins: Economy.eccoins,
            clickPower: Economy.clickPower,
            shellsPerSecond: Economy.shellsPerSecond,
            upgrades: Upgrades.purchased,
            timestamp: Date.now()
        };

        localStorage.setItem('eggaria_save', JSON.stringify(saveData));
        console.log('💾 Game saved');
    },

    /**
     * Load game state from localStorage
     */
    loadGame() {
        const savedData = localStorage.getItem('eggaria_save');

        if (savedData) {
            try {
                const data = JSON.parse(savedData);

                // Restore economy state
                Economy.shells = data.shells || 0;
                Economy.eccoins = data.eccoins || 0;
                Economy.clickPower = data.clickPower || 1;
                Economy.shellsPerSecond = data.shellsPerSecond || 0;

                // Restore upgrades
                Upgrades.purchased = data.upgrades || {};

                console.log('📂 Game loaded from save');

                // Calculate offline progress (shells generated while away)
                if (data.timestamp && Economy.shellsPerSecond > 0) {
                    const offlineTime = (Date.now() - data.timestamp) / 1000; // seconds
                    const offlineShells = Economy.shellsPerSecond * Math.min(offlineTime, 3600); // Cap at 1 hour

                    if (offlineShells > 0) {
                        Economy.addShells(offlineShells);
                        console.log(`⏰ Offline progress: +${Math.floor(offlineShells)} Shells`);
                    }
                }
            } catch (error) {
                console.error('Failed to load save data:', error);
            }
        } else {
            console.log('🆕 New game started');
        }
    },

    /**
     * Reset game to initial state
     */
    resetGame() {
        localStorage.removeItem('eggaria_save');
        location.reload();
    },

    /**
     * Show save notification
     */
    showSaveNotification(message = 'Auto-saved') {
        const footer = document.querySelector('.game-footer p');
        const originalText = footer.textContent;
        footer.textContent = `💾 ${message}`;
        footer.style.color = '#4CAF50';

        setTimeout(() => {
            footer.textContent = originalText;
            footer.style.color = '';
        }, 2000);
    }
};

// Start game when page loads
window.addEventListener('DOMContentLoaded', () => {
    Game.init();
});
