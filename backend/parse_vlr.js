const fs = require('fs');
const html = fs.readFileSync('vlr_match.html', 'utf8');

const matches = Array.from(html.matchAll(/class="wf-title-med">\s*([^<]+)\s*<\/div>/g));
console.log("wf-title-med found:");
console.log(matches.map(m => m[1].trim()));

const matches2 = Array.from(html.matchAll(/<div class="match-header-link-name[^"]*">\s*<div[^>]*>([^<]+)<\/div>/g));
console.log("match-header-link-name found:");
console.log(matches2.map(m => m[1].trim()));

const eventMatches = Array.from(html.matchAll(/style="font-weight: 700;">([^<]+)<\/div>/g));
console.log("Tournaments found:");
console.log(eventMatches.map(m => m[1].trim()));

const divMatches = Array.from(html.matchAll(/<div[^>]*>([^<]+)<\/div>/g)).slice(0, 100);
// console.log(divMatches.map(m => m[1].trim()).filter(x => x));

