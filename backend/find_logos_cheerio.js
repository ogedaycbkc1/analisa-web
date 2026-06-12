const cheerio = require('cheerio');
const fs = require('fs');

const html = fs.readFileSync('vlr_match.html', 'utf8');
const $ = cheerio.load(html);

console.log("Looking for match-header-link...");
$('.match-header-link').each((i, el) => {
    const text = $(el).text().trim().replace(/\s+/g, ' ');
    const imgSrc = $(el).find('img').attr('src');
    console.log(`Team: ${text}`);
    console.log(`Image: ${imgSrc}`);
});

console.log("\nLooking for any img tags in match-header...");
$('.match-header img').each((i, el) => {
    console.log(`IMG in header: ${$(el).attr('src')}`);
});
