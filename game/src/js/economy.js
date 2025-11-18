/**
 * EGGARIA - Economy System
 * Manages Shells, ECcoins, and conversions
 */

const Economy = {
    // Resources
    shells: 0,
    eccoins: 0,

    // Production rates
    clickPower: 1, // Shells per click
    shellsPerSecond: 0, // Idle generation rate

    // Conversion rate
    SHELLS_PER_ECCOIN: 1000,

    /**
     * Initialize economy system
     */
    init() {
        console.log('💰 Economy system initialized');
    },

    /**
     * Add shells to the player's total
     * @param {number} amount - Amount of shells to add
     */
    addShells(amount) {
        this.shells += amount;
    },

    /**
     * Remove shells from the player's total
     * @param {number} amount - Amount of shells to remove
     * @returns {boolean} - True if successful, false if insufficient shells
     */
    spendShells(amount) {
        if (this.shells >= amount) {
            this.shells -= amount;
            return true;
        }
        return false;
    },

    /**
     * Check if player can afford a cost in shells
     * @param {number} cost - Cost in shells
     * @returns {boolean} - True if affordable
     */
    canAfford(cost) {
        return this.shells >= cost;
    },

    /**
     * Add ECcoins to the player's total
     * @param {number} amount - Amount of ECcoins to add
     */
    addECcoins(amount) {
        this.eccoins += amount;
    },

    /**
     * Convert Shells to ECcoins
     * 1000 Shells = 1 ECcoin
     */
    convertToECcoins() {
        const maxConversions = Math.floor(this.shells / this.SHELLS_PER_ECCOIN);

        if (maxConversions > 0) {
            const shellsToSpend = maxConversions * this.SHELLS_PER_ECCOIN;
            this.shells -= shellsToSpend;
            this.eccoins += maxConversions;

            // Show feedback
            this.showConversionFeedback(maxConversions);

            console.log(`💱 Converted ${shellsToSpend} Shells → ${maxConversions} ECcoins`);
        } else {
            this.showConversionError();
        }
    },

    /**
     * Increase click power
     * @param {number} amount - Amount to increase by
     */
    increaseClickPower(amount) {
        this.clickPower += amount;
        console.log(`⚡ Click power increased by ${amount} (Total: ${this.clickPower})`);
    },

    /**
     * Increase shells per second (idle generation)
     * @param {number} amount - Amount to increase by
     */
    increaseShellsPerSecond(amount) {
        this.shellsPerSecond += amount;
        console.log(`⏱️ Shells per second increased by ${amount} (Total: ${this.shellsPerSecond})`);
    },

    /**
     * Show conversion feedback
     */
    showConversionFeedback(amount) {
        const btn = document.getElementById('convert-btn');
        const originalText = btn.innerHTML;

        btn.innerHTML = `
            <div class="upgrade-info">
                <span class="upgrade-name">✅ Converted!</span>
                <span class="upgrade-desc">+${amount} ECcoin${amount > 1 ? 's' : ''}</span>
            </div>
        `;
        btn.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 1500);
    },

    /**
     * Show conversion error
     */
    showConversionError() {
        const btn = document.getElementById('convert-btn');
        const originalText = btn.innerHTML;

        btn.innerHTML = `
            <div class="upgrade-info">
                <span class="upgrade-name">❌ Not enough Shells!</span>
                <span class="upgrade-desc">Need 1000 Shells</span>
            </div>
        `;
        btn.style.background = 'linear-gradient(135deg, #f44336, #da190b)';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 1500);
    }
};
