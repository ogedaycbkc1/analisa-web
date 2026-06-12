const http = require('http');

http.get('http://localhost:3000/api/matches?date=' + new Date().toISOString().slice(0,10).replace(/-/g,''), (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        try {
            const matches = JSON.parse(data);
            const esports = matches.filter(m => m.sport === 'esports');
            if (esports.length > 0) {
                console.log("First Esports Match:");
                console.log("Home:", esports[0].home);
                console.log("HomeLogo:", esports[0].homeLogo);
                console.log("AwayLogo:", esports[0].awayLogo);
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
