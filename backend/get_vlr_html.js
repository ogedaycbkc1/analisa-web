const axios = require('axios');
const fs = require('fs');

async function getHtml() {
    const url = "https://www.vlr.gg/matches";
    console.log(`Fetching: ${url}`);

    try {
        const res = await axios.get(url, {
            headers: { 'User-Agent': 'Mozilla/5.0' }
        });
        fs.writeFileSync('vlr_matches.html', res.data);
        console.log("Saved vlr_matches.html");
    } catch (e) {
        console.error(e.message);
    }
}

getHtml();
