const axios = require('axios');
const cheerio = require('cheerio');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';

async function test() {
    // Check /matches page for status indicators
    const res = await axios.get('https://www.vlr.gg/matches', { headers: { 'User-Agent': UA } });
    const $ = cheerio.load(res.data);

    let live = 0, upcoming = 0, completed = 0;
    $('a.wf-module-item.match-item').each((i, el) => {
        if (i >= 10) return false;
        const url = $(el).attr('href');
        const eta = $(el).find('.match-item-eta').text().trim();
        const status = $(el).find('.match-item-event-series').text().trim();
        const vs = $(el).find('.match-item-vs').text().trim();

        // Look for result/score
        const scoreEl = $(el).find('.match-item-vs-team-score');
        let scores = [];
        scoreEl.each((i, s) => scores.push($(s).text().trim()));

        const etaEl = $(el).find('[class*="eta"]').text().trim();
        const hasResult = scores.some(s => s && s !== '–' && !isNaN(s));
        if (hasResult) completed++;

        console.log(`[${i}] url=${url?.substring(0,50)} scores=${JSON.stringify(scores)} eta="${etaEl}"`);
    });

    // Also check /matches/results
    console.log('\n--- Checking /matches/results ---');
    const res2 = await axios.get('https://www.vlr.gg/matches/results', { headers: { 'User-Agent': UA } });
    const $2 = cheerio.load(res2.data);
    let count2 = 0;
    $2('a.wf-module-item.match-item').each((i, el) => {
        if (i >= 5) return false;
        const url = $2(el).attr('href');
        const scoreEl = $2(el).find('.match-item-vs-team-score');
        let scores = [];
        scoreEl.each((j, s) => scores.push($2(s).text().trim()));
        console.log(`  [${i}] url=${url?.substring(0,50)} scores=${JSON.stringify(scores)}`);
        count2++;
    });
    console.log(`Found ${count2} results on results page.`);
}

test().catch(console.error);
