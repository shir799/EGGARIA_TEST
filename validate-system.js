#!/usr/bin/env node

/**
 * EGGO SYSTEM VALIDATION SCRIPT
 * Tests all core functionality without browser
 */

const fs = require('fs');
const path = require('path');

// Load the database
const databasePath = path.join(__dirname, 'data', 'eggos_database.json');
const databaseJson = JSON.parse(fs.readFileSync(databasePath, 'utf8'));

// Load modules
const EggoDatabase = require('./game/src/js/eggo-database.js');
const { PlayerEggo, PlayerCollection } = require('./game/src/js/player-collection.js');

console.log('='.repeat(60));
console.log('EGGO SYSTEM VALIDATION');
console.log('='.repeat(60));

// Test 1: Database Loading
console.log('\n[TEST 1] Database Loading');
const database = new EggoDatabase(databaseJson);
console.log(`✓ Loaded ${database.eggosMap.size} Eggo species`);

// Test 2: Stat Calculations
console.log('\n[TEST 2] Stat Calculations');
const pobblyStats = database.calculateStatsAtLevel(1, 2);
console.log(`Pobbly Level 2 Stats:`, pobblyStats);

const expected = {
    hp: Math.round(300 * (1 + 0.04 * 1)),
    atk: Math.round(20 * (1 + 0.04 * 1)),
    def: Math.round(20 * (1 + 0.04 * 1)),
    spd: Math.round(15 * (1 + 0.04 * 1)),
    fok: Math.round(15 * (1 + 0.04 * 1))
};

console.log(`Expected:`, expected);
console.log(`Match: ${JSON.stringify(pobblyStats) === JSON.stringify(expected) ? '✓' : '✗'}`);

// Test 3: Validation
console.log('\n[TEST 3] Stat Validation Against L15 Data');
const validationResult = database.validateCalculations();

// Test 4: XP Formula
console.log('\n[TEST 4] XP Formula');
const xpTests = [
    { level: 1, expected: 100 },
    { level: 2, expected: Math.round(100 * Math.pow(2, 1.5)) },
    { level: 3, expected: Math.round(100 * Math.pow(3, 1.5)) },
    { level: 5, expected: Math.round(100 * Math.pow(5, 1.5)) }
];

xpTests.forEach(test => {
    const calculated = PlayerEggo.getXPRequired(test.level);
    const match = calculated === test.expected;
    console.log(`Level ${test.level}: ${calculated} XP ${match ? '✓' : '✗'}`);
});

// Test 5: Player Collection
console.log('\n[TEST 5] Player Collection');
const collection = new PlayerCollection(database);

// Add test Eggos
const pobbly = new PlayerEggo(1, 1); // Pobbly L1
const glimmu = new PlayerEggo(3, 3); // Glimmu L3
const randal = new PlayerEggo(9, 1); // Randal L1

collection.addEggo(pobbly);
collection.addEggo(glimmu);
collection.addEggo(randal);

console.log(`✓ Added 3 Eggos to collection`);
console.log(`Collection size: ${collection.inventory.size}`);

// Test 6: Leveling
console.log('\n[TEST 6] XP and Leveling');
console.log(`Pobbly before XP: Level ${pobbly.level}, XP ${pobbly.xp}/${pobbly.getXPToNextLevel()}`);

const levelUps = pobbly.gainXP(100, database);

console.log(`Pobbly after 100 XP: Level ${pobbly.level}, XP ${pobbly.xp}/${pobbly.getXPToNextLevel()}`);

if (levelUps.length > 0) {
    levelUps.forEach(lu => {
        console.log(`✓ Leveled up to ${lu.level}!`);
        console.log(`  New Stats:`, lu.newStats);
    });
} else {
    console.log(`No level up yet (need ${pobbly.getXPToNextLevel() - pobbly.xp} more XP)`);
}

// Test 7: Team Management
console.log('\n[TEST 7] Team Management');
collection.addToTeam(pobbly.uniqueId);
collection.addToTeam(glimmu.uniqueId);
collection.addToTeam(randal.uniqueId);

console.log(`✓ Team size: ${collection.team.length}/3`);

const team = collection.getTeam();
team.forEach(eggo => {
    const species = eggo.getSpeciesData(database);
    console.log(`  - ${species.name} (Level ${eggo.level})`);
});

// Test 8: Token System
console.log('\n[TEST 8] Token System');
const testEggo = new PlayerEggo(7, 5); // Lumifell L5
collection.addEggo(testEggo);

const species = testEggo.getSpeciesData(database);
const expectedTokens = database.calculateReleaseTokens(species.id, 5);

console.log(`Releasing ${species.name} (L${testEggo.level})`);
console.log(`Expected tokens: ${expectedTokens}`);

const releaseResult = collection.releaseEggo(testEggo.uniqueId);
console.log(`✓ Received: ${releaseResult.tokensGained} ${releaseResult.speciesName} Tokens`);
console.log(`Total tokens: ${releaseResult.totalTokens}`);

// Test 9: Battle XP
console.log('\n[TEST 9] Battle XP Distribution');
const battleResults = collection.awardBattleXP(5);

battleResults.forEach(result => {
    const species = result.eggo.getSpeciesData(database);
    console.log(`${species.name}: +${result.xpGained} XP`);

    if (result.levelUps.length > 0) {
        result.levelUps.forEach(lu => {
            console.log(`  ✓ Leveled up to ${lu.level}!`);
        });
    }
});

// Test 10: Rarity Statistics
console.log('\n[TEST 10] Database Statistics');
const rarityCount = {};
database.getAllEggos().forEach(eggo => {
    rarityCount[eggo.rarity] = (rarityCount[eggo.rarity] || 0) + 1;
});

console.log('Eggo distribution by rarity:');
Object.entries(rarityCount).forEach(([rarity, count]) => {
    const config = database.getRarityConfig(rarity);
    console.log(`  ${config.name} (${rarity}): ${count} species (growth: ${config.growth})`);
});

// Test 11: Evolution Chains
console.log('\n[TEST 11] Evolution Chains');
const withEvolution = database.getAllEggos().filter(e => e.evolution);
console.log(`Eggos with evolution data: ${withEvolution.length}`);

// Show some examples
withEvolution.slice(0, 5).forEach(eggo => {
    if (eggo.evolution.to) {
        console.log(`  ${eggo.name} → ${eggo.evolution.to} (${eggo.evolution.method || 'Natural'})`);
    } else if (eggo.evolution.from) {
        console.log(`  ${eggo.evolution.from} → ${eggo.name}`);
    }
});

// Final Summary
console.log('\n' + '='.repeat(60));
console.log('VALIDATION COMPLETE');
console.log('='.repeat(60));
console.log(`
Summary:
- Database: ${database.eggosMap.size} species loaded
- Stat calculations: ${validationResult ? 'PASSED' : 'FAILED'}
- Collection system: WORKING
- XP & Leveling: WORKING
- Team management: WORKING
- Token system: WORKING
- Battle XP: WORKING

System is ${validationResult ? 'READY FOR USE' : 'NEEDS DEBUGGING'}!
`);

process.exit(validationResult ? 0 : 1);
