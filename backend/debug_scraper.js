const engine = require('./engine');

async function runDebug() {
    console.log("--- DEBUG STARTING ---");
    try {
        const matches = await engine.fetchEsportsData();
        console.log(`Total Matches Returned: ${matches.length}`);

        if (matches.length > 0) {
            console.log("--- First 3 Matches Review ---");
            matches.slice(0, 3).forEach((m, i) => {
                console.log(`\nMatch #${i + 1}: ${m.home} vs ${m.away}`);
                console.log(`   ID: ${m.id}`);
                console.log(`   Time (ISO): ${m.time}`);
                console.log(`   Status: ${m.status}`);
                console.log(`   League: ${m.league}`);

                if (m.data && m.data.players && m.data.players.home && m.data.players.home.length > 0) {
                    console.log(`   Players (Home): Found ${m.data.players.home.length}`);
                    console.log(`   First Player: ${JSON.stringify(m.data.players.home[0])}`);
                } else {
                    console.log("   Players: NOT FOUND / EMPTY");
                }
            });

            // Check for duplicate dates
            const times = matches.map(m => m.time);
            const uniqueTimes = new Set(times);
            console.log(`\nUnique Times Count: ${uniqueTimes.size} out of ${matches.length}`);
            if (uniqueTimes.size === 1) {
                console.error("!!! CRITICAL: ALL MATCHES HAVE THE SAME TIME !!!");
            }
        } else {
            console.error("No matches returned.");
        }

    } catch (e) {
        console.error("Execution Error:", e);
    }
}

runDebug();
