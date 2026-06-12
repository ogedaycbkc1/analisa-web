const engine = require('./engine');
engine.AI_LEARNING.init();

console.log("Football Stats:", JSON.stringify(engine.AI_LEARNING.data.stats));
console.log("Esports Stats:", JSON.stringify(engine.AI_LEARNING.data.statsEsports));

// Check if there are any esports matches in history
const esportsHistory = engine.AI_LEARNING.data.history.filter(h => h.sport === 'esports');
console.log("Esports History Count:", esportsHistory.length);
