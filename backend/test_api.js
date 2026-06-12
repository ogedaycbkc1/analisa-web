const axios = require('axios');
async function test() {
    try {
        const res = await axios.get('http://localhost:3000/api/matches?date=20260307');
        console.log(`Received ${res.data.length} matches.`);
        const esports = res.data.filter(x => x.sport === 'esports');
        console.log(`Esports matches: ${esports.length}`);
        if(esports.length > 0) {
            console.log("Sample Esports match:", JSON.stringify(esports[0], null, 2));
        }
    } catch(e) {
        console.error(e.message);
    }
}
test();
