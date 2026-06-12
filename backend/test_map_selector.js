const axios = require('axios');
const cheerio = require('cheerio');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';

async function test() {
    // Test a finished match page
    const url = 'https://www.vlr.gg/644727/pcific-esports-vs-fnatic-vct-2026-emea-stage-1-w3';
    const res = await axios.get(url, { headers: { 'User-Agent': UA } });
    const $ = cheerio.load(res.data);
    
    console.log('--- vm-stats-gamesnav-item ---');
    $('.vm-stats-gamesnav-item').each((i, el) => {
        console.log(`  [${i}]`, $(el).text().trim().replace(/\s+/g,' ').substring(0, 60));
    });
    
    console.log('\n--- match-header-note ---');
    console.log($('.match-header-note').text().trim());

    console.log('\n--- .mh-map-name ---');
    $('.mh-map-name').each((i, el) => console.log(`  [${i}]`, $(el).text().trim()));
    
    console.log('\n--- .match-bet-item-inner --');
    $('.match-bet-item-inner').first().each((i, el) => console.log($(el).text().trim().substring(0,80)));
    
    // Try to find map names
    console.log('\n--- [class*="map-name"] ---');
    $('[class*="map-name"]').each((i, el) => {
        if (i>5) return false;
        console.log(`  [${i}] class="${$(el).attr('class')}" text="${$(el).text().trim()}"`);
    });
}

test().catch(console.error);
