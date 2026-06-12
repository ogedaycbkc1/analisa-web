const fs = require('fs');
const html = fs.readFileSync('temp_team.html', 'utf8');

const form = [];
// Updated regex to find VLR team match results (W/L/D) in the team recent matches table
// "m-item-result" followed by a space or class name, then the W/L text
const formRegex = /class="m-item-result[^>]*>\s*(W|L|D)\s*<\/div>/g;
let m;
while ((m = formRegex.exec(html)) !== null) {
    form.push(m[1]);
}

console.log("Team Recent Form:", form.slice(0, 5));

const statsRegex = /class="color-sq[^>]*>\s*<span>(.*?)<\/span>/g;
const stats = [];
let sM;
while ((sM = statsRegex.exec(html)) !== null) {
    stats.push(sM[1]);
}
console.log("Some stat values:", stats.slice(0, 5));
