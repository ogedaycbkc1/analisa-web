const axios = require('axios');

async function testListScrape() {
    const url = "https://www.vlr.gg/matches";
    console.log(`Attempting to scrape: ${url}`);

    try {
        const res = await axios.get(url, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' },
            timeout: 10000
        });

        if (res.status === 200) {
            const html = res.data;

            // Matches are usually in <a href="/123456/..." class="match-item ...">
            // Inside the anchor, there are divs for teams, time, score.

            // Since we don't have cheerio, we have to be clever with regex or simple string parsing.
            // Splitting by "match-item" class might be easier.

            const items = html.split('class="match-item');
            const matches = [];

            // Skip the first split part as it's before the first match
            for (let i = 1; i < items.length; i++) {
                const item = items[i];
                // Check if it's a valid match item (href check)
                const hrefMatch = /href="\/(\d+)\/([^"]+)"/.exec(item);
                if (!hrefMatch) continue;

                const id = hrefMatch[1];
                const slug = hrefMatch[2];

                // Extract Teams
                // <div class="match-item-vs-team-name"> TeamName </div>
                const teamNameRegex = /class="match-item-vs-team-name">\s*([^<]+)\s*<\/div>/g;
                let t1Match = teamNameRegex.exec(item);
                let t2Match = teamNameRegex.exec(item);

                const team1 = t1Match ? t1Match[1].trim() : "TBD";
                const team2 = t2Match ? t2Match[1].trim() : "TBD";

                // Extract Status/Time
                // <div class="match-item-time"> 12:00 PM </div>  OR <div class="match-item-score"> 13-10 </div>
                const timeMatch = /class="match-item-time">\s*([^<]+)\s*<\/div>/.exec(item);
                const scoreMatch = /class="match-item-score">\s*([\d\-\:]+)\s*<\/div>/.exec(item);
                const etaMatch = /class="match-item-eta">\s*([^<]+)\s*<\/div>/.exec(item);

                let status = 'pre';
                if (scoreMatch) status = 'post'; // Or 'in' if eta says LIVE
                if (etaMatch && etaMatch[1].includes('LIVE')) status = 'in';

                matches.push({
                    id,
                    team1,
                    team2,
                    status,
                    timeDisplay: timeMatch ? timeMatch[1].trim() : 'TBD',
                    eta: etaMatch ? etaMatch[1].trim() : ''
                });

                if (matches.length >= 5) break; // Just sample 5
            }

            console.log("Extracted Matches Sample:", JSON.stringify(matches, null, 2));
        }
    } catch (e) {
        console.error("Scrape failed:", e.message);
    }
}

testListScrape();
