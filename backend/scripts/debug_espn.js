const axios = require('axios');

const BASE_API = "https://site.api.espn.com/apis/site/v2/sports/soccer/";
const LEAGUES = [
    { code: 'uefa.champions', name: 'Şampiyonlar Ligi' }
];

async function run() {
    const dateStr = "20241126";
    console.log(`Fetching for date: ${dateStr}`);

    for (const league of LEAGUES) {
        const url = `${BASE_API}${league.code}/scoreboard?dates=${dateStr}`;
        console.log(`Fetching ${league.name}: ${url}`);
        try {
            const res = await axios.get(url);
            if (res.data && res.data.events) {
                const finished = res.data.events.filter(e => e.status.type.state === 'post');
                console.log(`Found ${finished.length} finished matches in ${league.name}.`);

                finished.forEach(match => {
                    const home = match.competitions[0].competitors.find(c => c.homeAway === 'home');
                    const away = match.competitions[0].competitors.find(c => c.homeAway === 'away');

                    // Check for Bayern
                    if (home.team.displayName.includes('Bayern') || away.team.displayName.includes('Bayern')) {
                        console.log(`*** FOUND BAYERN MATCH ***`);
                        console.log(`[${league.name}] ${home.team.displayName} ${home.score} - ${away.score} ${away.team.displayName}`);
                        console.log("Home Score raw:", home.score);
                    } else {
                        console.log(`[${league.name}] ${home.team.displayName} ${home.score} - ${away.score} ${away.team.displayName}`);
                    }
                });
            } else {
                console.log(`No events for ${league.name}`);
            }
        } catch (e) {
            console.error(`Error fetching ${league.name}:`, e.message);
        }
    }
}

run();
