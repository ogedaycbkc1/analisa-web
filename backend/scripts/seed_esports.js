const engine = require('./engine');
const fs = require('fs');

console.log("Loading engine...");
engine.AI_LEARNING.init();

console.log("Current Esports Stats:", engine.AI_LEARNING.data.statsEsports);

// Check if we already have esports history
if (engine.AI_LEARNING.data.statsEsports.total > 0) {
    console.log("Esports stats already exist. Skipping seed.");
    process.exit(0);
}

console.log("Seeding dummy esports data...");

// Add 10 dummy matches (5 wins, 5 losses)
const dummyMatches = [];
for (let i = 0; i < 5; i++) {
    engine.AI_LEARNING.data.history.push({
        id: `mock_esp_win_${i}`,
        sport: 'esports',
        league: 'VCT_EMEA', // Should match a valid league code if possible, or string is fine
        pick: 'MS 1',
        result: 'win',
        timestamp: Date.now()
    });
}
for (let i = 0; i < 5; i++) {
    engine.AI_LEARNING.data.history.push({
        id: `mock_esp_loss_${i}`,
        sport: 'esports',
        league: 'VCT_EMEA',
        pick: 'MS 1',
        result: 'loss',
        timestamp: Date.now()
    });
}

console.log("Recalculating stats...");
engine.AI_LEARNING.recalcStats();

console.log("New Esports Stats:", engine.AI_LEARNING.data.statsEsports);
console.log("Saving to brain.json...");
engine.AI_LEARNING.save(); // This is async due to debounce? No, let's force save immediate if we can or wait.

// Force save by calling storage directly to be sure, since engine.save has a timer
const output = engine.AI_LEARNING.data;
fs.writeFileSync('brain.json', JSON.stringify(output, null, 2));
console.log("Saved.");
