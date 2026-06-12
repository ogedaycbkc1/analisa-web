const fs = require('fs');
const html = fs.readFileSync('vlr_match.html', 'utf8');

const imgRegex = /<img[^>]+src="([^"]+)"/g;
let match;
const srcSet = new Set();
while((match = imgRegex.exec(html)) !== null) {
    srcSet.add(match[1]);
}

console.log("Found Image SRCs:");
for(let src of srcSet) {
    if(!src.includes('nitro') && !src.includes('analytics')) {
        console.log(src);
    }
}
