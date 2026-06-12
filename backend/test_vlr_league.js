const axios = require('axios');
const cheerio = require('cheerio');

async function test() {
    const res = await axios.get('https://www.vlr.gg/matches');
    const $ = cheerio.load(res.data);
    const link = $('.match-item').first().attr('href');
    console.log("Match Link:", link);
    
    const mRes = await axios.get('https://www.vlr.gg' + link);
    const m$ = cheerio.load(mRes.data);
    
    console.log("Series:", m$('.match-header-super .match-header-event-series').text().trim());
    console.log("Event:", m$('.match-header-super .match-header-event').text().trim().replace(/\s+/g, ' '));
    console.log("Logo:", m$('.match-header-super .match-header-event img').attr('src'));
    
    // Check how we get the real league name
    console.log("Real League Name (tooltip):", m$('.match-header-event-tooltip').text().trim());
    
    // Specifically looking for the text that usually says "Champions Tour 2024: EMEA..."
    console.log("Real League Name div:", m$('.match-header-super .match-header-event > div > div:first-child').text().trim());
}

test();
