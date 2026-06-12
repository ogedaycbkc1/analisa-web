const axios = require('axios');
const fs = require('fs');
const path = require('path');

async function getMatchHtml() {
    try {
        const url = 'https://www.vlr.gg/625798';
        console.log(`Fetching ${url}...`);
        const res = await axios.get(url, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' }
        });

        const filePath = path.join(__dirname, 'temp_match.html');
        fs.writeFileSync(filePath, res.data);
        console.log(`Saved parsing HTML to ${filePath}`);
    } catch (e) {
        console.error(e);
    }
}

getMatchHtml();
