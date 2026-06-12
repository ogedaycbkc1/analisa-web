const engine = require('./engine');
const fs = require('fs');

global.AI_LEARNING = {
    data: { h2h: {}, history: [] },
    getLockedAnalysis: () => null,
    getCachedAnalysis: () => null,
    lockPrediction: () => {}
};

const mockMatch = {
    id: "vlr-999999",
    sport: "esports",
    game: "valorant",
    home: "FUT Esports",
    away: "BBL Esports",
    status: "pre",
    data: {
        map: "TBD",
        homeWinRate: 60,
        awayWinRate: 50
    }
};

const result1 = engine.analyzeMatch(mockMatch);
const result2 = engine.analyzeMatch(mockMatch);

console.log("Result 1 Map:", result1.stats.map);
console.log("Result 2 Map:", result2.stats.map);
console.log("Result 1 Insight:", result1.final.learningNote);
console.log("Result 2 Insight:", result2.final.learningNote);
console.log("Result 1 Agents Home:", result1.stats.hAgent);
console.log("Result 2 Agents Home:", result2.stats.hAgent);

if (result1.final.learningNote === result2.final.learningNote) {
    console.log("SUCCESS: Deterministic output verified.");
} else {
    console.log("FAIL: Output is still random.");
}
