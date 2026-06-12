const axios = require('axios');
const fs = require('fs');

// We need to test the logic inside engine.js, but it's not exported.
// So we will replicate the NEW function logic here exactly to verify it works 
// as a standalone unit before assuming engine.js works. This is safer than modifying engine exports.

async function verifyFix() {
    const matches = [];
    const seenIds = new Set();
    console.log("🧪 Verifying VLR Scraper Logic...");

    try {
        const response = await axios.get('https://www.vlr.gg/matches', {
            headers: { 'User-Agent': 'Mozilla/5.0' },
            timeout: 10000
        });

        if (response.status === 200) {
            const html = response.data;
            const dateChunks = html.split('class="wf-label mod-large">');

            for (let i = 1; i < dateChunks.length; i++) {
                const chunk = dateChunks[i];

                // Extract Date
                const dateEndIdx = chunk.indexOf('<');
                let dateStr = chunk.substring(0, dateEndIdx).trim();
                dateStr = dateStr.replace(/\s+/g, ' ').replace('Today', '').replace('Tomorrow', '').replace('Yesterday', '').trim();

                let baseDate = new Date(dateStr);
                if (isNaN(baseDate.getTime())) baseDate = new Date();

                const matchChunks = chunk.split('href="/');

                for (let j = 1; j < matchChunks.length; j++) {
                    const mChunk = matchChunks[j];
                    if (!mChunk.includes('match-item')) continue;

                    const idMatch = /^(\d+)/.exec(mChunk);
                    if (!idMatch) continue;
                    const id = idMatch[1];

                    if (seenIds.has(id)) continue;
                    seenIds.add(id);

                    // Extract Time
                    const timeMatch = /class="match-item-time">\s*([\s\S]*?)<\/div>/.exec(mChunk);
                    const timeText = timeMatch ? timeMatch[1].trim() : "00:00 AM";

                    let fullTime = baseDate.toISOString();
                    if (timeText && !timeText.includes('LIVE') && !timeText.includes('TBD')) {
                        const timeParts = timeText.match(/(\d+):(\d+)\s*(AM|PM)/);
                        if (timeParts) {
                            let hours = parseInt(timeParts[1]);
                            const minutes = parseInt(timeParts[2]);
                            const meridian = timeParts[3];
                            if (meridian === 'PM' && hours !== 12) hours += 12;
                            if (meridian === 'AM' && hours === 12) hours = 0;

                            const combinedDate = new Date(baseDate);
                            combinedDate.setHours(hours, minutes, 0, 0);
                            fullTime = combinedDate.toISOString();
                        }
                    }

                    // Extract Teams
                    const teams = [];
                    const teamRegex = /class="match-item-vs-team-name">[\s\S]*?class="text-of">([\s\S]*?)<\/div>/g;
                    let tMatch;
                    while ((tMatch = teamRegex.exec(mChunk)) !== null) {
                        let clean = tMatch[1].replace(/<[^>]*>/g, '').trim();
                        teams.push(clean);
                    }
                    if (teams.length < 2) continue;

                    matches.push({
                        id: `vlr-${id}`,
                        teams: teams,
                        date: dateStr,
                        isoTime: fullTime
                    });
                }
            }
        }
    } catch (e) {
        console.error("Scrape Failed:", e.message);
    }

    console.log(`✅ Scraped ${matches.length} matches.`);

    // Check for date diversity
    const dates = new Set(matches.map(m => m.date));
    console.log(`📅 Found matches for ${dates.size} different days.`);
    console.log("Sample Dates:", Array.from(dates).slice(0, 3));

    if (dates.size > 1) {
        console.log("✅ Dates are correctly diverse!");
    } else {
        console.warn("⚠️ Warning: All matches have the same date?");
    }

    console.log("Sample Match:", matches[0]);
}

verifyFix();
