const axios = require('axios');
const fs = require('fs');

async function fetchHtml() {
    try {
        const listRes = await axios.get('https://www.vlr.gg/matches', {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
        });
        const match = /<a href="(\/\d+\/[^"]+)"[^>]*class="wf-module-item match-item[^"]*"/.exec(listRes.data);
        if (match) {
            const url = 'https://www.vlr.gg' + match[1];
            console.log("Fetching: " + url);
            const detailRes = await axios.get(url, {
                headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
            });
            fs.writeFileSync('vlr_match.html', detailRes.data);
            console.log("Saved to vlr_match.html");
        }
    } catch (e) {
        console.error(e.message);
    }
}
fetchHtml();
