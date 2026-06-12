const engine = require('./engine');
const esportsService = require('./services/esports-service');

async function checkApi() {
    const db = esportsService.getDB();
    const esports = db.matches || [];
    
    // Simulate what server.js does
    const analyzed = esports.slice(0, 1).map(m => {
        try {
            return {
                ...m,
                analysis: engine.getFullAnalysis(m)
            };
        } catch (err) {
            console.error(err);
            return m;
        }
    });

    console.log(JSON.stringify(analyzed, null, 2));
}

checkApi();
