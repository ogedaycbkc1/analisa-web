const axios = require('axios');

const BASE_API = "https://site.api.espn.com/apis/site/v2/sports/soccer/";
// Guessing codes
const LEAGUES = [
    { code: 'uefa.conference', name: 'Conference Ligi (Try 1)' },
    { code: 'uefa.europa_conference_league', name: 'Conference Ligi (Try 2)' }
];

async function run() {
    const dateStr = "20241128";
    console.log(`Checking codes for date: ${dateStr}`);

    for (const league of LEAGUES) {
        const url = `${BASE_API}${league.code}/scoreboard?dates=${dateStr}`;
        try {
            await axios.get(url);
            console.log(`SUCCESS: ${league.code} is valid.`);
        } catch (e) {
            console.log(`FAIL: ${league.code} - ${e.message}`);
        }
    }
}

run();
