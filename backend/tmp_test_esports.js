const http = require('http');

http.get('http://localhost:3000/api/matches?date=' + new Date().toISOString().slice(0,10).replace(/-/g,''), (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        try {
            const result = JSON.parse(data);
            const matches = result.data || result; // Adjust based on actual structure
            const esports = Array.isArray(matches) ? matches.filter(m => m.sport === 'esports') : [];
            
            if (esports.length > 0) {
                console.log("Found Esports Matches:", esports.length);
                const sample = esports[0];
                console.log("\n--- First Match ---");
                console.log(sample.home, "vs", sample.away);
                console.log("Traditional Pick:", sample.analysis?.traditional?.pick);
                console.log("Modern Pick:", sample.analysis?.modern?.pick);
                console.log("\n--- Advanced Stats ---");
                if (sample.analysis?.stats?.advanced) {
                    console.log(JSON.stringify(sample.analysis.stats.advanced, null, 2));
                } else {
                    console.log("No advanced stats found in response");
                    // log the whole analysis
                    console.log(JSON.stringify(sample.analysis, null, 2));
                }
            } else {
                console.log("No esports matches returned.");
            }
        } catch (e) {
            console.error("Error parsing JSON:", e);
        }
    });
}).on('error', (err) => {
    console.error("Server not reachable:", err);
});
