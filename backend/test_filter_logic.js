// Simulate the frontend filtering logic

const CURRENT_FILTER = "Masters / Champions";
const currentSport = "esports";

const sportMatches = [
    { league: "Valorant Masters Santiago 2026", home: "BBL Esports", away: "NRG" },
    { league: "VCT EMEA", home: "Karmine Corp", away: "FUT Esports" },
    { league: "Challengers TR", home: "Fire Flux", away: "S2G" }
];

let filteredMatches = CURRENT_FILTER === 'all' ? sportMatches : [];
if (CURRENT_FILTER !== 'all') {
    filteredMatches = sportMatches.filter(m => {
        // Tam eşleşme (Futbol takımları vb.)
        if (m.league.includes(CURRENT_FILTER) || CURRENT_FILTER.includes(m.league)) return true;
        
        // Espor Akıllı Eşleşme
        if (currentSport === 'esports') {
            const filterKeywords = CURRENT_FILTER.toLowerCase().split(/ \/ | /); // "masters", "champions"
            const leagueNameLower = m.league.toLowerCase();
            
            return filterKeywords.some(keyword => keyword.length > 2 && leagueNameLower.includes(keyword));
        }
        return false;
    });
}

console.log("Filtered Matches for 'Masters / Champions':");
console.log(JSON.stringify(filteredMatches, null, 2));

// Test another filter
const CURRENT_FILTER_2 = "VCT EMEA";
let filteredMatches2 = sportMatches.filter(m => {
    if (m.league.includes(CURRENT_FILTER_2) || CURRENT_FILTER_2.includes(m.league)) return true;
    if (currentSport === 'esports') {
        const filterKeywords = CURRENT_FILTER_2.toLowerCase().split(/ \/ | /);
        const leagueNameLower = m.league.toLowerCase();
        return filterKeywords.some(keyword => keyword.length > 2 && leagueNameLower.includes(keyword));
    }
    return false;
});
console.log("\nFiltered Matches for 'VCT EMEA':");
console.log(JSON.stringify(filteredMatches2, null, 2));

