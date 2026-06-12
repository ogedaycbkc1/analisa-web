const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('temp_team.html', 'utf8');
const $ = cheerio.load(html);

// 1. Get recent form
const form = [];
$('.m-item-result').each((i, el) => {
    const text = $(el).text().replace(/\s+/g, '').trim();
    if (text.includes('W')) form.push('W');
    else if (text.includes('L')) form.push('L');
    else if (text.includes('D')) form.push('D');
});

console.log("Form:", form.slice(0, 5));

// 2. Extract roster stats
const players = [];
$('.mod-player').each((i, el) => {
     // A team profile usually has a roster table
     // Let's print out what we see
     const name = $(el).find('.text-of').text().trim();
     if(name) players.push(name);
});
console.log("Players found:", players);
