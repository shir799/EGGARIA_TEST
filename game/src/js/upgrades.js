/**
 * EGGARIA - Upgrades System
 * Manages upgrades, purchases, and progression
 */

const Upgrades = {
    // Track purchased upgrades
    purchased: {},

    // Upgrade definitions
    definitions: {
        // Click power upgrades
        click1: {
            id: 'click1',
            name: 'Basic Egg Training',
            description: '+1 Shell per click',
            cost: 0, // Free starter upgrade
            effect: { clickPower: 1 },
            type: 'click',
            maxPurchases: 1
        },
        click2: {
            id: 'click2',
            name: 'Enhanced Clicking',
            description: '+5 Shells per click',
            cost: 100,
            effect: { clickPower: 5 },
            type: 'click',
            maxPurchases: 1
        },
        click3: {
            id: 'click3',
            name: 'Golden Touch',
            description: '+10 Shells per click',
            cost: 500,
            effect: { clickPower: 10 },
            type: 'click',
            maxPurchases: 1
        },
        click4: {
            id: 'click4',
            name: 'Master Clicker',
            description: '+25 Shells per click',
            cost: 2000,
            effect: { clickPower: 25 },
            type: 'click',
            maxPurchases: 1
        },

        // Auto-clicker upgrades
        auto1: {
            id: 'auto1',
            name: 'Shell Sprinkler',
            description: '+1 Shell per second',
            cost: 500,
            effect: { shellsPerSecond: 1 },
            type: 'auto',
            maxPurchases: 1
        },
        auto2: {
            id: 'auto2',
            name: 'Shell Generator',
            description: '+5 Shells per second',
            cost: 2500,
            effect: { shellsPerSecond: 5 },
            type: 'auto',
            maxPurchases: 1
        },
        auto3: {
            id: 'auto3',
            name: 'Shell Factory',
            description: '+15 Shells per second',
            cost: 10000,
            effect: { shellsPerSecond: 15 },
            type: 'auto',
            maxPurchases: 1
        },
        auto4: {
            id: 'auto4',
            name: 'Shell Empire',
            description: '+50 Shells per second',
            cost: 50000,
            effect: { shellsPerSecond: 50 },
            type: 'auto',
            maxPurchases: 1
        }
    },

    /**
     * Initialize upgrades system
     */
    init() {
        this.renderUpgrades();
        console.log('⬆️ Upgrades system initialized');
    },

    /**
     * Render all upgrades to the UI
     */
    renderUpgrades() {
        const clickContainer = document.getElementById('click-upgrades');
        const autoContainer = document.getElementById('auto-upgrades');

        // Clear existing content
        clickContainer.innerHTML = '';
        autoContainer.innerHTML = '';

        // Render each upgrade
        Object.values(this.definitions).forEach(upgrade => {
            const upgradeElement = this.createUpgradeElement(upgrade);

            if (upgrade.type === 'click') {
                clickContainer.appendChild(upgradeElement);
            } else if (upgrade.type === 'auto') {
                autoContainer.appendChild(upgradeElement);
            }
        });
    },

    /**
     * Create an upgrade button element
     */
    createUpgradeElement(upgrade) {
        const button = document.createElement('button');
        button.className = 'upgrade-btn';
        button.id = `upgrade-${upgrade.id}`;

        const isPurchased = this.isPurchased(upgrade.id);
        const canAfford = Economy.canAfford(upgrade.cost);

        // Build upgrade display
        let statusText = '';
        if (isPurchased) {
            statusText = '✅ Owned';
            button.classList.add('purchased');
            button.disabled = true;
        } else if (upgrade.cost === 0) {
            statusText = '🎁 FREE';
        } else {
            statusText = `${upgrade.cost.toLocaleString()} 🐚`;
        }

        button.innerHTML = `
            <div class="upgrade-info">
                <span class="upgrade-name">${upgrade.name}</span>
                <span class="upgrade-desc">${upgrade.description}</span>
            </div>
            <div class="upgrade-cost">${statusText}</div>
        `;

        // Apply affordability styling
        if (!isPurchased) {
            if (canAfford) {
                button.classList.add('affordable');
            } else {
                button.classList.add('locked');
            }
        }

        // Click handler
        button.addEventListener('click', () => this.purchaseUpgrade(upgrade.id));

        return button;
    },

    /**
     * Purchase an upgrade
     */
    purchaseUpgrade(upgradeId) {
        const upgrade = this.definitions[upgradeId];

        if (!upgrade) {
            console.error(`Upgrade ${upgradeId} not found`);
            return;
        }

        // Check if already purchased
        if (this.isPurchased(upgradeId)) {
            console.log(`Upgrade ${upgradeId} already purchased`);
            return;
        }

        // Check if can afford
        if (!Economy.canAfford(upgrade.cost)) {
            this.showCannotAffordFeedback(upgradeId);
            return;
        }

        // Spend shells
        Economy.spendShells(upgrade.cost);

        // Apply upgrade effects
        this.applyUpgradeEffects(upgrade);

        // Mark as purchased
        this.purchased[upgradeId] = true;

        // Update UI
        this.updateUI();
        Game.updateUI();

        // Show feedback
        this.showPurchaseFeedback(upgradeId, upgrade);

        console.log(`✅ Purchased upgrade: ${upgrade.name}`);
    },

    /**
     * Apply upgrade effects to the economy
     */
    applyUpgradeEffects(upgrade) {
        if (upgrade.effect.clickPower) {
            Economy.increaseClickPower(upgrade.effect.clickPower);
        }

        if (upgrade.effect.shellsPerSecond) {
            Economy.increaseShellsPerSecond(upgrade.effect.shellsPerSecond);
        }
    },

    /**
     * Check if an upgrade is purchased
     */
    isPurchased(upgradeId) {
        return this.purchased[upgradeId] === true;
    },

    /**
     * Update upgrades UI
     */
    updateUI() {
        Object.values(this.definitions).forEach(upgrade => {
            const button = document.getElementById(`upgrade-${upgrade.id}`);
            if (!button) return;

            const isPurchased = this.isPurchased(upgrade.id);
            const canAfford = Economy.canAfford(upgrade.cost);

            // Update classes
            button.classList.remove('affordable', 'locked');

            if (isPurchased) {
                button.classList.add('purchased');
                button.disabled = true;
            } else {
                button.disabled = false;
                if (canAfford) {
                    button.classList.add('affordable');
                } else {
                    button.classList.add('locked');
                }
            }
        });
    },

    /**
     * Show purchase success feedback
     */
    showPurchaseFeedback(upgradeId, upgrade) {
        const button = document.getElementById(`upgrade-${upgradeId}`);

        button.innerHTML = `
            <div class="upgrade-info">
                <span class="upgrade-name">✨ ${upgrade.name}</span>
                <span class="upgrade-desc">Purchased!</span>
            </div>
            <div class="upgrade-cost">✅ Owned</div>
        `;

        setTimeout(() => {
            button.innerHTML = `
                <div class="upgrade-info">
                    <span class="upgrade-name">${upgrade.name}</span>
                    <span class="upgrade-desc">${upgrade.description}</span>
                </div>
                <div class="upgrade-cost">✅ Owned</div>
            `;
        }, 1000);
    },

    /**
     * Show cannot afford feedback
     */
    showCannotAffordFeedback(upgradeId) {
        const button = document.getElementById(`upgrade-${upgradeId}`);
        const originalHTML = button.innerHTML;

        button.style.animation = 'shake 0.3s';

        setTimeout(() => {
            button.style.animation = '';
        }, 300);
    }
};
