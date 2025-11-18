/**
 * EGGARIA - Clicker System
 * Handles Golden Egg clicking mechanics
 */

const Clicker = {
    // DOM elements
    eggElement: null,
    feedbackElement: null,

    /**
     * Initialize clicker system
     */
    init() {
        this.eggElement = document.getElementById('golden-egg');
        this.feedbackElement = document.getElementById('click-feedback');

        // Setup click handler
        this.eggElement.addEventListener('click', (e) => this.handleClick(e));

        // Prevent text selection on double-click
        this.eggElement.addEventListener('selectstart', (e) => e.preventDefault());

        console.log('🖱️ Clicker system initialized');
    },

    /**
     * Handle egg click
     */
    handleClick(event) {
        // Add shells based on current click power
        Economy.addShells(Economy.clickPower);

        // Visual feedback
        this.playClickAnimation();
        this.showFloatingText(event);

        // Update UI
        Game.updateUI();
    },

    /**
     * Play click animation on the egg
     */
    playClickAnimation() {
        // Add click class for animation
        this.eggElement.classList.add('clicked');

        // Remove class after animation completes
        setTimeout(() => {
            this.eggElement.classList.remove('clicked');
        }, 150);
    },

    /**
     * Show floating "+X" text on click
     */
    showFloatingText(event) {
        const text = document.createElement('div');
        text.className = 'floating-text';
        text.textContent = `+${Economy.clickPower}`;

        // Position near click location
        const rect = this.eggElement.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        text.style.left = `${x}px`;
        text.style.top = `${y}px`;

        this.feedbackElement.appendChild(text);

        // Remove after animation
        setTimeout(() => {
            text.remove();
        }, 1000);
    }
};
