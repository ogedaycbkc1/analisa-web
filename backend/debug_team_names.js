const axios = require('axios');

async function debugTeamNames() {
    const url = 'https://www.vlr.gg/matches';
    console.log(`Fetching ${url}...`);

    try {
        const res = await axios.get(url, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' }
        });
        const html = res.data;

        console.log("--- Match List HTML Sample ---");
        // Try to find a match link
        const matchLinkRegex = /<a href="(\/\d+\/[^"]+)"[^>]*class="wf-module-item match-item[^"]*"/;
        const match = matchLinkRegex.exec(html);

        if (!match) {
            console.log("No match link found!");
            return;
        }

        const matchUrl = `https://www.vlr.gg${match[1]}`;
        console.log(`Fetching match detail: ${matchUrl}`);

        const detailRes = await axios.get(matchUrl, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' }
        });
        const detailHtml = detailRes.data;

        console.log("--- Detail HTML Analysis ---");

        // Test 1: Current Regex
        console.log("Testing Regex 1 (Current): /class=\"wf-title-med\">\\s*([^<]+)\\s*<\\/div>/g");
        const regex1 = /class="wf-title-med">\s*([^<]+)\s*<\/div>/g;
        let m1;
        while ((m1 = regex1.exec(detailHtml)) !== null) {
            console.log(`  Match: "${m1[1].trim()}"`);
        }

        // Test 2: Broader Regex for Header
        console.log("Testing Regex 2 (Broader): /<div class=\"match-header-link-name mod-1\">([^<]+)<\\/div>/g");
        const regex2 = /<div class="match-header-link-name mod-1">\s*([^<]+)\s*<\/div>/g;
        let m2;
        while ((m2 = regex2.exec(detailHtml)) !== null) {
            console.log(`  Match: "${m2[1].trim()}"`);
        }

        // Dump a chunk of HTML around "match-header"
        // Look for common header start
        const headerIdx = detailHtml.indexOf('match-header-vs');
        if (headerIdx !== -1) {
            const snippet = detailHtml.substring(headerIdx - 500, headerIdx + 2000);
            const fs = require('fs');
            fs.writeFileSync(require('path').join(__dirname, 'vlr_header_snippet.html'), snippet);
            console.log(`Saved header snippet to 'vlr_header_snippet.html' for inspection.`);
        } else {
            console.log("❌ Could not find 'match-header-vs' in HTML");
            // Save first 2000 chars just in case
            require('fs').writeFileSync(path.join(__dirname, 'vlr_header_snippet.html'), detailHtml.substring(0, 5000));
        }

    } catch (e) {
        console.error(e);
    }
}

debugTeamNames();
