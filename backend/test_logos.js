const { scrapeMatchDetails } = require('./services/esports-service');

async function test() {
    const details = await scrapeMatchDetails('https://www.vlr.gg/453185/bbl-esports-vs-nrg-esports-valorant-masters-santiago-2026-s');
    console.log("Extracted Home:", details.home);
    console.log("Extracted Home Logo:", details.homeLogo);
    console.log("Extracted Away:", details.away);
    console.log("Extracted Away Logo:", details.awayLogo);
}

test();
