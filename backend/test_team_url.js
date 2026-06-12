const fs = require('fs');
const html = fs.readFileSync('temp_match.html', 'utf8');

const regex = /<a class="match-header-link[^>]*href="(\/team\/[^"]+)"/g;
const teams = [];
let m;
while ((m = regex.exec(html)) !== null) {
    teams.push(m[1]);
}

console.log("Found Team URLs:", teams);
