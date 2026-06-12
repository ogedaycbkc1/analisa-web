const axios = require('axios');
const cheerio = require('cheerio');

async function test() {
    const res = await axios.get('https://www.vlr.gg/644726/fut-esports-vs-team-liquid-vct-2026-emea-stage-1-w3');
    const $ = cheerio.load(res.data);
    
    console.log("OLD mod-1 logo:", $('.match-header-vs .match-header-logo img').first().attr('src'));
    console.log("OLD mod-2 logo:", $('.match-header-vs .match-header-logo img').last().attr('src'));
    
    console.log("NEW mod-1 logo:", $('.match-header-vs .match-header-link.mod-1 .match-header-logo img').attr('src'));
    console.log("NEW mod-2 logo:", $('.match-header-vs .match-header-link.mod-2 .match-header-logo img').attr('src'));
    
    console.log("Just mod-1 img:", $('.match-header-link.mod-1 img').attr('src'));
    console.log("Just mod-2 img:", $('.match-header-link.mod-2 img').attr('src'));
}
test();
