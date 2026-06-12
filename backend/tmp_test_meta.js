const mock = require('./mock_esports');
const res = mock.analyzeValorant(mock.VALORANT_MATCHES[0]);
console.log(JSON.stringify(res.stats.advanced, null, 2));
