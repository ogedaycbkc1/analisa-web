const axios = require('axios');

async function testVlr() {
    try {
        const url = 'https://www.vlr.gg/626540/bbl-esports-vs-nrg-valorant-masters-santiago-2026-ubqf';
        const res = await axios.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const html = res.data;

        // Try to find the team names
        console.log("--- TEAM NAMES ---");
        const tMatches = [...html.matchAll(/<div class="wf-title-med[^>]*>([^<]+)<\/div>/g)];
        tMatches.forEach(m => console.log(m[1].trim()));

        console.log("--- LOGOS ---");
        const lMatches = [...html.matchAll(/<img[^>]+src="([^"]+owcdn\.net[^"]+)"/g)];
        lMatches.forEach(m => console.log(m[1]));

    } catch(e) { console.log(e); }
}
testVlr();
