/* ========================================
   EGGARIA - MAIN APP LOGIC
   ======================================== */

// Game State
const gameState = {
    shell: 5420,
    eccoin: 1250,
    level: 5,
    xp: 450,
    maxXp: 1000,
    shellPerClick: 1,
    totalClicks: 12450,
    shellPerMinute: 150,
};

// DOM Elements
const elements = {
    shellCounter: document.getElementById('shellCounter'),
    eccoinCounter: document.getElementById('eccoinCounter'),
    levelDisplay: document.getElementById('levelDisplay'),
    xpDisplay: document.getElementById('xpDisplay'),
    xpFill: document.getElementById('xpFill'),
    eggButton: document.getElementById('eggButton'),
    clickFeedback: document.getElementById('clickFeedback'),
    currentClick: document.getElementById('currentClick'),
    totalClicks: document.getElementById('totalClicks'),
    shellPerMin: document.getElementById('shellPerMin'),

    // Tabs
    tabButtons: document.querySelectorAll('.tab-btn'),
    tabContents: document.querySelectorAll('.tab-content'),

    // Settings Modal
    settingsBtn: document.getElementById('settingsBtn'),
    settingsModal: document.getElementById('settingsModal'),
    modalOverlay: document.getElementById('modalOverlay'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    saveGameBtn: document.getElementById('saveGameBtn'),
    loadGameBtn: document.getElementById('loadGameBtn'),
    resetGameBtn: document.getElementById('resetGameBtn'),

    // Shop tabs
    shopTabButtons: document.querySelectorAll('.shop-tab-btn'),
    shopSections: document.querySelectorAll('.shop-section'),

    // Battle
    startBattleBtn: document.getElementById('startBattleBtn'),
};

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    loadGame();
    updateHUD();
});

function initializeApp() {
    // Tab switching
    elements.tabButtons.forEach(btn => {
        btn.addEventListener('click', handleTabSwitch);
    });

    // Egg clicking
    elements.eggButton.addEventListener('click', handleEggClick);

    // Settings modal
    elements.settingsBtn.addEventListener('click', openSettings);
    elements.closeModalBtn.addEventListener('click', closeSettings);
    elements.modalOverlay.addEventListener('click', closeSettings);

    // Settings buttons
    elements.saveGameBtn.addEventListener('click', saveGame);
    elements.loadGameBtn.addEventListener('click', loadGame);
    elements.resetGameBtn.addEventListener('click', resetGame);

    // Shop tabs
    elements.shopTabButtons.forEach(btn => {
        btn.addEventListener('click', handleShopTabSwitch);
    });

    // Battle
    elements.startBattleBtn.addEventListener('click', startBattle);

    // Auto-save every 30 seconds
    setInterval(autoSave, 30000);

    // Update passive income
    setInterval(updatePassiveIncome, 1000);

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
}

// ========================================
// TAB SWITCHING
// ========================================

function handleTabSwitch(e) {
    const targetTab = e.currentTarget.getAttribute('data-tab');
    const targetElement = document.getElementById(targetTab);

    if (!targetElement) return;

    // Remove active class from all tabs and contents
    elements.tabButtons.forEach(btn => btn.classList.remove('active'));
    elements.tabContents.forEach(content => content.classList.remove('active'));

    // Add active class to clicked tab
    e.currentTarget.classList.add('active');
    targetElement.classList.add('active');

    // Log tab switch
    console.log(`Switched to: ${targetTab}`);
}

// ========================================
// SHOP TAB SWITCHING
// ========================================

function handleShopTabSwitch(e) {
    const targetTab = e.currentTarget.getAttribute('data-shop-tab');
    const targetElement = document.getElementById(targetTab);

    if (!targetElement) return;

    // Remove active class from all shop tabs and sections
    elements.shopTabButtons.forEach(btn => btn.classList.remove('active'));
    elements.shopSections.forEach(section => section.classList.remove('active'));

    // Add active class
    e.currentTarget.classList.add('active');
    targetElement.classList.add('active');
}

// ========================================
// EGG CLICKING
// ========================================

function handleEggClick(e) {
    const eggButton = e.currentTarget;

    // Add click ripple effect
    addClickRipple(e);

    // Increase shell
    gameState.shell += gameState.shellPerClick;
    gameState.totalClicks += 1;

    // Add XP
    addXP(10);

    // Show floating feedback
    showClickFeedback(e.clientX, e.clientY);

    // Update display
    updateHUD();

    // Button animation
    eggButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        eggButton.style.transform = '';
    }, 100);
}

function showClickFeedback(x, y) {
    const feedback = elements.clickFeedback;
    const amount = gameState.shellPerClick;

    feedback.textContent = `+${amount} Shell`;
    feedback.style.left = x + 'px';
    feedback.style.top = y + 'px';
    feedback.classList.add('show');

    setTimeout(() => {
        feedback.classList.remove('show');
    }, 800);
}

function addClickRipple(e) {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '0';
    ripple.style.height = '0';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.pointerEvents = 'none';
    ripple.style.transform = 'translate(-50%, -50%)';

    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);

    const animation = ripple.animate(
        [
            { width: '0px', height: '0px', opacity: 1 },
            { width: '300px', height: '300px', opacity: 0 },
        ],
        {
            duration: 600,
            easing: 'ease-out',
        }
    );

    animation.onfinish = () => {
        ripple.remove();
    };
}

// ========================================
// XP SYSTEM
// ========================================

function addXP(amount) {
    gameState.xp += amount;

    // Check for level up
    if (gameState.xp >= gameState.maxXp) {
        levelUp();
    }
}

function levelUp() {
    gameState.level += 1;
    gameState.xp = 0;
    gameState.maxXp = Math.floor(gameState.maxXp * 1.15); // 15% increase per level

    // Bonus reward
    gameState.shell += 100;
    gameState.eccoin += 10;

    console.log(`🎉 Level Up! You are now level ${gameState.level}!`);

    // Show notification
    showNotification(`Level Up! Now Level ${gameState.level}`);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #FFD700, #40E0D0);
        color: #1a1a2e;
        padding: 1rem 2rem;
        border-radius: 1rem;
        font-weight: 700;
        font-size: 1.25rem;
        z-index: 999;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
        animation: slideDown 0.5s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideUp 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 2000);
}

// ========================================
// HUD UPDATES
// ========================================

function updateHUD() {
    // Update counters
    elements.shellCounter.textContent = formatNumber(gameState.shell);
    elements.eccoinCounter.textContent = formatNumber(gameState.eccoin);

    // Update level and XP
    elements.levelDisplay.textContent = `Level ${gameState.level}`;
    elements.xpDisplay.textContent = `${gameState.xp} / ${gameState.maxXp} XP`;

    // Update XP bar
    const xpPercent = (gameState.xp / gameState.maxXp) * 100;
    elements.xpFill.style.width = xpPercent + '%';

    // Update clicker stats
    elements.currentClick.textContent = gameState.shellPerClick;
    elements.totalClicks.textContent = formatNumber(gameState.totalClicks);
    elements.shellPerMin.textContent = formatNumber(gameState.shellPerMinute);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// ========================================
// PASSIVE INCOME
// ========================================

function updatePassiveIncome() {
    // Add passive income based on shell per minute
    const passiveShellPerSecond = gameState.shellPerMinute / 60;
    gameState.shell += passiveShellPerSecond;
    updateHUD();
}

// ========================================
// BATTLE SYSTEM
// ========================================

function startBattle() {
    console.log('Battle started!');

    // Simple battle simulation
    const playerDamage = Math.floor(Math.random() * 50) + 20;
    const enemyDamage = Math.floor(Math.random() * 30) + 10;

    const logEntries = [
        `Your Eggo attacks! (${playerDamage} damage)`,
        `Enemy defends! (${enemyDamage} damage reflected)`,
        `Victory! Gained 250 Shell & 50 XP`,
    ];

    // Update battle log
    const logContainer = document.querySelector('.log-entries');
    logContainer.innerHTML = '';

    logEntries.forEach((entry, index) => {
        setTimeout(() => {
            const logEntry = document.createElement('div');
            logEntry.className = 'log-entry';
            logEntry.textContent = entry;
            logContainer.appendChild(logEntry);
        }, index * 500);
    });

    // Award player
    setTimeout(() => {
        gameState.shell += 250;
        gameState.eccoin += 25;
        addXP(50);
        updateHUD();
    }, 1500);
}

// ========================================
// SETTINGS & MODAL
// ========================================

function openSettings() {
    elements.settingsModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeSettings() {
    elements.settingsModal.classList.add('hidden');
    document.body.style.overflow = '';
}

// ========================================
// SAVE & LOAD SYSTEM
// ========================================

function saveGame() {
    const gameData = JSON.stringify(gameState);
    localStorage.setItem('eggaria_save', gameData);
    showNotification('Game Saved!');
    console.log('Game saved to localStorage');
}

function loadGame() {
    const savedData = localStorage.getItem('eggaria_save');
    if (savedData) {
        try {
            const parsed = JSON.parse(savedData);
            Object.assign(gameState, parsed);
            updateHUD();
            showNotification('Game Loaded!');
            console.log('Game loaded from localStorage');
        } catch (error) {
            console.error('Error loading game:', error);
        }
    }
}

function autoSave() {
    saveGame();
}

function resetGame() {
    const confirmed = confirm(
        'Are you sure you want to reset the game? This cannot be undone.'
    );

    if (confirmed) {
        localStorage.removeItem('eggaria_save');
        Object.assign(gameState, {
            shell: 0,
            eccoin: 0,
            level: 1,
            xp: 0,
            maxXp: 100,
            shellPerClick: 1,
            totalClicks: 0,
            shellPerMinute: 0,
        });
        updateHUD();
        showNotification('Game Reset!');
        console.log('Game reset');
    }
}

// ========================================
// KEYBOARD NAVIGATION
// ========================================

function handleKeyboardNavigation(e) {
    // Press S to save
    if (e.key === 's' && e.ctrlKey) {
        e.preventDefault();
        saveGame();
    }

    // Press Escape to close modal
    if (e.key === 'Escape' && !elements.settingsModal.classList.contains('hidden')) {
        closeSettings();
    }

    // Number keys to switch tabs (1-5)
    if (e.key >= '1' && e.key <= '5') {
        const tabIndex = parseInt(e.key) - 1;
        const targetBtn = elements.tabButtons[tabIndex];
        if (targetBtn) {
            targetBtn.click();
        }
    }
}

// ========================================
// UTILITIES
// ========================================

// Add animation styles dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translateX(-50%) translateY(-100px);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }

    @keyframes slideUp {
        from {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        to {
            transform: translateX(-50%) translateY(-100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('Eggaria Game initialized! 🥚');
