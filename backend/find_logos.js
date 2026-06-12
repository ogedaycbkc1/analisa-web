const axios = require('axios');
const fs = require('fs');
async function checkLogos() {
    try {
        const url = 'https://www.vlr.gg/453185/bbl-esports-vs-nrg-esports-valorant-masters-santiago-2026-s';
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0'
            }
        });
        fs.writeFileSync('vlr_match.html', response.data);
        console.log("Saved to vlr_match.html");
    } catch (e) {
        console.error(e.message);
    }
}
checkLogos();
