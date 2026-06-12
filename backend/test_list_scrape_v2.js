const fs = require('fs');

function parseMatches() {
    // Read the saved HTML instead of fetching to save time/bandwidth
    // If you want to fetch live, uncomment the axios part.
    let html;
    try {
        html = fs.readFileSync('vlr_matches.html', 'utf8');
    } catch (e) {
        console.log("No local file, please run get_vlr_html.js first or ensure file exists.");
        return;
    }

    // Split by Date Headers
    // <div class="wf-label mod-large"> ... date ... </div>
    const dateChunks = html.split('class="wf-label mod-large">');

    // First chunk is usually header garbage before first date
    const allMatches = [];

    for (let i = 1; i < dateChunks.length; i++) {
        const chunk = dateChunks[i];

        // Extract Date
        // Wed, February 18, 2026 <span...
        const dateEndIdx = chunk.indexOf('<');
        let dateStr = chunk.substring(0, dateEndIdx).trim();
        // dateStr might look like "Wed, February 18, 2026" or "Today" check?
        // Actually VLR usually puts the date text directly.

        // Clean up newlines/tabs
        dateStr = dateStr.replace(/\s+/g, ' ').trim();

        // Now find matches in this chunk
        // Matches are <a> tags with class "match-item"
        const matchChunks = chunk.split('href="/');

        for (let j = 1; j < matchChunks.length; j++) {
            const mChunk = matchChunks[j];
            // Check if this href belongs to a match-item
            // it starts with ID/slug... then class="wf-module-item match-item..."

            // Just quick check if it has match-item class
            if (!mChunk.includes('match-item')) continue;

            // Extract ID
            const idMatch = /^(\d+)/.exec(mChunk);
            if (!idMatch) continue;
            const id = idMatch[1];

            // Extract Time
            const timeMatch = /class="match-item-time">\s*([\s\S]*?)<\/div>/.exec(mChunk);
            let time = timeMatch ? timeMatch[1].trim() : "TBD";

            // Extract Teams
            // match-item-vs-team-name ... text-of ... (Team Name)
            // Note: Use a loop or global regex for 2 teams
            const teams = [];
            const teamRegex = /class="match-item-vs-team-name">[\s\S]*?class="text-of">([\s\S]*?)<\/div>/g;
            let tMatch;
            while ((tMatch = teamRegex.exec(mChunk)) !== null) {
                // remove <span> tags if any
                let raw = tMatch[1]; // e.g. <span class="flag..."></span> TeamName
                let clean = raw.replace(/<[^>]*>/g, '').trim();
                teams.push(clean);
            }

            if (teams.length < 2) continue; // Not a valid match block?

            // Score/Status
            // If score exists, it's post/live. 
            // Check for "Upcoming" or "LIVE" text in eta
            const etaMatch = /class="ml-status">([^<]+)</.exec(mChunk);
            let status = 'pre';
            if (etaMatch) {
                const s = etaMatch[1].toLowerCase();
                if (s.includes('live')) status = 'in';
                if (s.includes('upcoming')) status = 'pre';
            }
            // Check score for 'post'
            const scoreCheck = /class="match-item-vs-team-score[^"]*">\s*(\d+)\s*</.exec(mChunk);
            if (scoreCheck) status = 'post'; // If we see specific scores

            allMatches.push({
                id,
                date: dateStr,
                time,
                team1: teams[0],
                team2: teams[1],
                status
            });
        }
    }

    console.log(`Parsed ${allMatches.length} matches.`);
    console.log("Sample:", JSON.stringify(allMatches.slice(0, 3), null, 2));
}

parseMatches();
