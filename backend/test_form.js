const axios = require('axios');
const cheerio = require('cheerio');

async function test() {
    const res = await axios.get('https://www.vlr.gg/team/474/team-liquid', {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    const $ = cheerio.load(res.data);
    
    console.log("--- Testing .m-item-result ---");
    const form = [];
    $('.m-item-result').each((i, el) => {
        if (i >= 5) return false;
        const cls = $(el).attr('class') || '';
        console.log(`  [${i}] class="${cls.trim()}"`);
        form.push(cls.includes('mod-win') ? 'W' : cls.includes('mod-loss') ? 'L' : 'D');
    });
    console.log("Form result:", form);
    
    // Try alternative selectors
    console.log("\n--- Testing alternative selectors ---");
    console.log(".match-item-res count:", $('.match-item-res').length);
    console.log(".js-wf-card count:", $('.js-wf-card').length);
    console.log("a.wf-module-item count:", $('a.wf-module-item').length);
    
    // Try finding results via team page structure
    const alts = ['mod-win', 'mod-loss', 'mod-draw'];
    for (const alt of alts) {
        const count = $(`.${alt}`).length;
        console.log(`.${alt} count:`, count);
    }
    
    // Check a broader selector
    $('[class*="mod-win"], [class*="mod-loss"]').slice(0, 3).each((i, el) => {
        console.log(`\nAlt[${i}] tag=${el.tagName} class="${$(el).attr('class')?.trim()}"`);
    });
}

test().catch(console.error);
