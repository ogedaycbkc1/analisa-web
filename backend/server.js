const express = require('express');
const cors = require('cors');
const engine = require('./engine');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static(require('path').join(__dirname, '../public')));

// GÜVENLİK KATMANI: Kaynak kodlara ve sistem dosyalarına erişimi engelle
app.use((req, res, next) => {
    const sensitive = ['/server.js', '/engine.js', '/brain.json', '/package.json', '/.env', '/BASLAT.bat'];
    if (sensitive.some(file => req.path.toLowerCase() === file.toLowerCase())) {
        return res.status(403).send('Forbidden');
    }
    next();
});

app.get('/', (req, res) => {
    res.sendFile(require('path').join(__dirname, '../public/analisa.html'));
});

app.use(express.json());

// Initialize AI
console.log("Yapay Zeka Beyni Başlatıldı...");
engine.AI_LEARNING.init();

// Start Background Esports Scraper
const esportsService = require('./services/esports-service');
// Initial run then interval? server.js restarts might trigger it often.
// Better: Run it every 30 mins
setInterval(() => {
    esportsService.updateEsportsData();
}, 30 * 60 * 1000);
// Also run once on boot (after a small delay to let server start)
setTimeout(() => {
    esportsService.updateEsportsData();
}, 5000);

// Arka Plan Öğrenme Döngüsü
const LEARNING_INTERVAL = 10 * 60 * 1000; // 10 dakika
async function learningCycle() {
    try {
        console.log(`[${new Date().toISOString()}] Öğrenme döngüsü başlıyor...`);
        const dateStr = engine.getFormattedDate(new Date());

        // Fix: Also fetch yesterday's matches to verify pending predictions that finished late
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const dateStrYesterday = engine.getFormattedDate(yesterday);

        let allMatches = [];
        for (const league of engine.LEAGUES) {
            // Fetch Today
            const matchesToday = await engine.fetchLeagueData(league.code, dateStr);
            // Fetch Yesterday
            const matchesYesterday = await engine.fetchLeagueData(league.code, dateStrYesterday);
            allMatches = [...allMatches, ...matchesToday, ...matchesYesterday];
        }

        // --- ESPOR VERİLERİNİ EKLE (MOCK VEYA ESKİ YÖNTEM - ARTIK SERVİSTEN GELİYOR, BURADA SADECE ÖĞRENME AMAÇLI) ---
        // Ancak öğrenme döngüsü de yerel DB'den okusa daha iyi olur.
        // Şimdilik burayı sade bırakalım, engine.fetchEsportsData() kullanmasın.

        try {
            // Yerel DB'den oku
            const db = esportsService.getDB();
            const esportsMatches = db.matches || [];
            if (esportsMatches && esportsMatches.length > 0) {
                // Filtreleme yapmadan hepsini ekle (Status kontrolü engine içinde yapılır)
                console.log(`+ ${esportsMatches.length} Espor maçı eklendi (Öğrenme için).`);
                allMatches = [...allMatches, ...esportsMatches];
            }
        } catch (e) {
            console.error("Espor verisi eklenirken hata:", e);
        }

        if (allMatches.length > 0) {
            console.log(`${allMatches.length} maç çekildi.`);

            // 1. Check Previous Results
            engine.AI_LEARNING.backfillHistory(allMatches);
            engine.AI_LEARNING.checkResults(allMatches);

            // 2. Make New Predictions (Simulate "Always On" Analysis)
            allMatches.forEach(match => {
                if (match.status === 'pre') {
                    const analysis = engine.analyzeMatch(match);
                    if (analysis.final.confidence > 70) {
                        const odds = match.odds ? match.odds : null;
                        engine.AI_LEARNING.addPrediction(match.id, analysis.final.pick, odds, match.league, analysis, match.sport);
                    }
                }
            });
        }
    } catch (error) {
        console.error("Öğrenme Döngüsünde KRİTİK HATA:", error);
    } finally {
        // 3. Reschedule - GUARANTEED TO RUN
        console.log(`[${new Date().toISOString()}] Döngü tamamlandı. 10 dakika bekleniyor...`);
        setTimeout(learningCycle, LEARNING_INTERVAL);
    }
}

// Run once on start
learningCycle();

// API Endpoints
app.get('/api/stats', (req, res) => {
    // OPTIMIZED: Only return summary stats, not the full massive history array
    const summary = {
        stats: engine.AI_LEARNING.data.stats,
        statsEsports: engine.AI_LEARNING.data.statsEsports,
        factor: engine.AI_LEARNING.data.factor,
        status: "online"
    };
    res.json(summary);
});

app.get('/api/matches', async (req, res) => {
    const dateStr = req.query.date || engine.getFormattedDate(new Date());
    let allMatches = [];

    // This might be slow if fetching live. In prod, use a cache.
    // SEQUENTIAL FETCHING (Safer for API Rate Limits)
    // SERVER-SIDE TIMEOUT: Force response after 25 seconds
    const TIMEOUT_MS = 25000;

    const fetchPromises = engine.LEAGUES.map(async league => {
        try {
            return await engine.fetchLeagueData(league.code, dateStr);
        } catch (err) {
            console.error(`Error fetching league ${league.code}: ${err.message}`);
            return [];
        }
    });

    let footballMatches = [];
    try {
        // Race between fetching data and a timeout
        const results = await Promise.race([
            Promise.all(fetchPromises),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Server Fetch Timeout')), TIMEOUT_MS))
        ]);
        footballMatches = results.flat();
    } catch (error) {
        console.error("Critical: API Request Timed Out for Football. Continuing with empty football data.");
    }

    try {
        // --- ESPOR VERİSİ (YEREL DB'DEN OKUMA - YENİ YÖNTEM) ---
        // Artık beklemek yok, anında cevap.
        const db = esportsService.getDB();
        const esports = db.matches || [];

        // Filter Esports: Sadece talep edilen günün maçlarını getir
        const requestedDate = new Date(
            parseInt(dateStr.substring(0, 4)),
            parseInt(dateStr.substring(4, 6)) - 1,
            parseInt(dateStr.substring(6, 8))
        );
        const reqYear = requestedDate.getFullYear();
        const reqMonth = requestedDate.getMonth();
        const reqDay = requestedDate.getDate();

        const filteredEsports = esports.filter(m => {
            if (!m.time) return false;
            const mDate = new Date(m.time);
            return mDate.getFullYear() === reqYear &&
                   mDate.getMonth() === reqMonth &&
                   mDate.getDate() === reqDay;
        });

        allMatches = [...footballMatches, ...filteredEsports];
    } catch (error) {
        console.error("Critical: Esports Local DB Read Failed.", error);
        allMatches = [...footballMatches];
    }

    // SAFE ANALYSIS LOOP (Improved)
    const analyzed = allMatches.map(m => {
        try {
            return {
                ...m,
                analysis: engine.getFullAnalysis(m)
            };
        } catch (err) {
            console.error(`Skipping corrupt match ${m.id}:`, err.message);
            // Return minimal valid object
            return {
                ...m,
                analysis: {
                    final: { pick: '---', confidence: 0, reason: 'Veri Hatası' },
                    stats: {}
                }
            };
        }
    });

    res.json(analyzed);

});

// --- DK: Haftanın Maçları (Önbellek ile) ---
let wcWeekCache = { data: null, timestamp: 0 };
const WC_CACHE_TTL = 30 * 60 * 1000; // 30 dakika

app.get('/api/wc-week', async (req, res) => {
    try {
        const now = Date.now();
        const forceRefresh = req.query.refresh === 'true';

        // Önbellekten döndür (30 dakika geçerli)
        if (!forceRefresh && wcWeekCache.data && (now - wcWeekCache.timestamp) < WC_CACHE_TTL) {
            return res.json({ matches: wcWeekCache.data, cached: true, age: Math.round((now - wcWeekCache.timestamp) / 1000) });
        }

        console.log('🌍 WC Week endpoint: Veriler çekiliyor...');
        const matches = await engine.fetchWorldCupWeek();

        // Analiz ekle
        const analyzed = matches.map(m => {
            try {
                const analysis = engine.getFullAnalysis(m);
                // DK'ya özel yorum
                const wcInsight = engine.generateWCInsight(m, analysis);
                return { ...m, analysis, wcInsight };
            } catch (e) {
                return { ...m, analysis: { final: { pick: '---', confidence: 0, reason: 'Analiz hatası' } } };
            }
        });

        // Önbelleğe kaydet
        wcWeekCache.data = analyzed;
        wcWeekCache.timestamp = now;

        res.json({ matches: analyzed, cached: false });
    } catch (e) {
        console.error('WC Week endpoint hatası:', e);
        res.status(500).json({ error: e.message, matches: [] });
    }
});

// --- DK: Grup Tablosu ---
let wcGroupsCache = { data: null, timestamp: 0 };
const WC_GROUPS_TTL = 60 * 60 * 1000; // 1 saat

app.get('/api/wc-groups', async (req, res) => {
    try {
        const now = Date.now();
        if (wcGroupsCache.data && (now - wcGroupsCache.timestamp) < WC_GROUPS_TTL) {
            return res.json({ groups: wcGroupsCache.data, cached: true });
        }

        const axios = require('axios');
        const resp = await axios.get('https://site.api.espn.com/apis/v2/sports/soccer/fifa.world/standings', {
            timeout: 10000,
            headers: { 'User-Agent': 'Mozilla/5.0' }
        });

        const children = resp.data.children || [];
        const groups = children.map(child => {
            const s = child.standings || child;
            const name = child.name || child.abbreviation || s.name || s.abbreviation || 'Grup';
            const entries = (s.entries || []).map(e => {
                const stats = {};
                (e.stats || []).forEach(st => {
                    stats[st.abbreviation || st.name] = st.value;
                });
                return {
                    team: e.team?.displayName || e.team?.shortDisplayName || '?',
                    teamShort: e.team?.abbreviation || '???',
                    logo: e.team?.logos?.[0]?.href || null,
                    GP: stats['GP'] !== undefined ? stats['GP'] : 0,
                    W: stats['W'] !== undefined ? stats['W'] : 0,
                    D: stats['D'] !== undefined ? stats['D'] : 0,
                    L: stats['L'] !== undefined ? stats['L'] : 0,
                    GF: stats['F'] !== undefined ? stats['F'] : 0,
                    GA: stats['A'] !== undefined ? stats['A'] : 0,
                    GD: stats['GD'] !== undefined ? stats['GD'] : 0,
                    PTS: stats['P'] !== undefined ? stats['P'] : 0,
                    rank: e.stats?.find(st => st.abbreviation === 'rank')?.value || 0
                };
            }).sort((a, b) => b.PTS - a.PTS || b.GD - a.GD);

            return { name, entries };
        });

        wcGroupsCache.data = groups;
        wcGroupsCache.timestamp = now;

        res.json({ groups });
    } catch (e) {
        console.error('WC Groups hatası:', e.message);
        // Boş grup döndür (turnuva henüz başlamadı)
        res.json({ groups: [], message: 'Grup tablosu henüz mevcut değil (Turnuva 11 Haziran\'da başlıyor)' });
    }
});

app.listen(PORT, () => {
    console.log(`Analisa Sunucusu çalışıyor: http://localhost:${PORT}`);
    console.log(`Beyin konumu: ${require('path').join(__dirname, 'brain.json')}`);
});
