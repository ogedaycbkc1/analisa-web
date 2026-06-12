const LEAGUES = [
    { code: 'eng.1', name: 'Premier League' },
    { code: 'tur.1', name: 'Süper Lig' },
    { code: 'esp.1', name: 'La Liga' },
    { code: 'ita.1', name: 'Serie A' },
    { code: 'ger.1', name: 'Bundesliga' },
    { code: 'fra.1', name: 'Ligue 1' }
];

const PROXY_URL = "https://api.allorigins.win/raw?url=";
const BASE_API = "https://site.api.espn.com/apis/site/v2/sports/soccer/";

const COMMENTS_DB = {
    favorite_home: [
        "Ev sahibi çok formda!",
        "Bu orandan kaçmaz.",
        "Taraftar desteğiyle alırlar.",
        "Banko ev sahibi."
    ],
    favorite_away: [
        "Konuk ekip çok güçlü.",
        "Deplasman affetmez.",
        "Ev sahibi dökülüyor.",
        "Oran düşüyor, yetişin."
    ],
    risky: [
        "Zor maç, uzak durun.",
        "KG VAR daha mantıklı.",
        "Sürpriz kokuyor.",
        "Maç her sonuca açık."
    ],
    high_goals: [
        "Gol yağmuru olur.",
        "ÜST biter.",
        "Defanslar çok kötü."
    ]
};

let ALL_MATCHES = [];
let CURRENT_DATE = new Date();

function getFormattedDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}${m}${d}`;
}

function getDisplayDate(date) {
    return date.toLocaleDateString('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

async function fetchLeagueData(leagueCode, dateStr) {
    try {
        const targetUrl = `${BASE_API}${leagueCode}/scoreboard?dates=${dateStr}`;
        let response;
        try {
            response = await fetch(targetUrl);
            if (!response.ok) throw new Error('Direct fetch failed');
        } catch (e) {
            console.warn(`Direct fetch failed for ${leagueCode}, trying proxy...`);
            response = await fetch(`${PROXY_URL}${encodeURIComponent(targetUrl)}`);
        }
        const data = await response.json();
        return parseESPNData(data, leagueCode);
    } catch (error) {
        return [];
    }
}

function parseESPNData(data, leagueCode) {
    if (!data.events) return [];
    return data.events.map(event => {
        const homeComp = event.competitions[0].competitors.find(c => c.homeAway === 'home');
        const awayComp = event.competitions[0].competitors.find(c => c.homeAway === 'away');
        const oddsObj = event.competitions[0].odds ? event.competitions[0].odds[0] : null;

        let odds = { ms1: 0, ms0: 0, ms2: 0 };
        if (oddsObj && oddsObj.moneyline) {
            odds.ms1 = convertAmericanToDecimal(oddsObj.moneyline.home ? oddsObj.moneyline.home.odds : 0);
            odds.ms2 = convertAmericanToDecimal(oddsObj.moneyline.away ? oddsObj.moneyline.away.odds : 0);
            odds.ms0 = convertAmericanToDecimal(oddsObj.moneyline.draw ? oddsObj.moneyline.draw.odds : 0);
        }

        return {
            id: event.id,
            league: data.leagues[0].name.replace('English ', ''),
            time: new Date(event.date).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
            home: homeComp.team.shortDisplayName,
            away: awayComp.team.shortDisplayName,
            form: {
                home: (homeComp.form || '?????').split(''),
                away: (awayComp.form || '?????').split('')
            },
            odds: odds,
            stats: {
                homeStrength: 50 + (homeComp.form ? (homeComp.form.match(/W/g) || []).length * 10 : 0),
                awayStrength: 50 + (awayComp.form ? (awayComp.form.match(/W/g) || []).length * 10 : 0)
            },
            status: event.status.type.state
        };
    });
}

function convertAmericanToDecimal(american) {
    let odd = parseFloat(american);
    if (isNaN(odd) || odd === 0) return 0;
    if (odd > 0) return 1 + (odd / 100);
    return 1 + (100 / Math.abs(odd));
}

function analyzeMatch(match) {
    let prob1, prob2;
    if (match.odds.ms1 > 0) {
        const raw1 = 1 / match.odds.ms1;
        const total = (1 / match.odds.ms1) + (1 / match.odds.ms2) + (1 / match.odds.ms0);
        prob1 = (raw1 / total) * 100;
        prob2 = 100 - prob1;
    } else {
        prob1 = match.stats.homeStrength;
        prob2 = match.stats.awayStrength;
    }

    let sentiment = { type: 'neutral', text: '' };
    if (prob1 > 60) {
        sentiment.type = 'favorite_home';
        sentiment.text = COMMENTS_DB.favorite_home[Math.floor(Math.random() * COMMENTS_DB.favorite_home.length)];
    } else if (match.odds.ms2 > 0 && (1 / match.odds.ms2 / ((1 / match.odds.ms1) + (1 / match.odds.ms2) + (1 / match.odds.ms0))) * 100 > 60) {
        sentiment.type = 'favorite_away';
        sentiment.text = COMMENTS_DB.favorite_away[Math.floor(Math.random() * COMMENTS_DB.favorite_away.length)];
    } else {
        sentiment.type = 'risky';
        sentiment.text = COMMENTS_DB.risky[Math.floor(Math.random() * COMMENTS_DB.risky.length)];
    }

    let prediction = "";
    let confidence = 0;
    let pick = "";

    if (prob1 > 55) {
        prediction = `${match.home} favori.`;
        confidence = prob1;
        pick = "MS 1";
    } else if (match.odds.ms2 > 0 && (1 / match.odds.ms2 / ((1 / match.odds.ms1) + (1 / match.odds.ms2) + (1 / match.odds.ms0))) * 100 > 55) {
        prediction = `${match.away} önde.`;
        confidence = (1 / match.odds.ms2 / ((1 / match.odds.ms1) + (1 / match.odds.ms2) + (1 / match.odds.ms0))) * 100;
        pick = "MS 2";
    } else {
        prediction = "Ortada.";
        confidence = 50;
        pick = "MS 0";
    }

    confidence = Math.min(95, Math.floor(confidence));
    if (sentiment.type === 'risky') confidence -= 10;

    return { prediction, confidence, pick, sentiment };
}

async function initApp() {
    updateDateDisplay();
    await loadData();
    document.getElementById('prevDay').addEventListener('click', () => changeDate(-1));
    document.getElementById('nextDay').addEventListener('click', () => changeDate(1));
}

function changeDate(days) {
    CURRENT_DATE.setDate(CURRENT_DATE.getDate() + days);
    updateDateDisplay();
    loadData();
}

function updateDateDisplay() {
    document.getElementById('currentDateDisplay').textContent = getDisplayDate(CURRENT_DATE);
}

async function loadData() {
    const list = document.getElementById('match-list');
    list.innerHTML = `
        <div class="skeleton skeleton-card"></div>
        <div class="skeleton skeleton-card"></div>
        <div class="skeleton skeleton-card"></div>
        <div class="skeleton skeleton-card"></div>
    `;
    document.getElementById('coupons-list').innerHTML = '';

    const dateStr = getFormattedDate(CURRENT_DATE);
    const promises = LEAGUES.map(l => fetchLeagueData(l.code, dateStr));
    
    // BACKEND'DEN ESPOR VERİLERİNİ DE ÇEK
    const esportsPromise = fetch(`/api/matches?date=${dateStr}`)
        .then(res => res.json())
        .catch(err => {
            console.error("Espor verileri alınamadı:", err);
            return [];
        });

    promises.push(esportsPromise);

    const results = await Promise.all(promises);
    ALL_MATCHES = results.flat();

    if (ALL_MATCHES.length === 0) {
        list.innerHTML = `<div style="text-align:center; color: #94a3b8; padding:20px;">Maç Yok.</div>`;
        return;
    }
    renderMatches();
    renderCoupons();
}

function renderMatches() {
    const list = document.getElementById('match-list');
    list.innerHTML = '';
    ALL_MATCHES.sort((a, b) => a.time.localeCompare(b.time));

    let heroRendered = false;

    ALL_MATCHES.forEach(match => {
        const card = document.createElement('div');
        const isWorldCup = match.league && (match.league.includes('Dünya Kupası') || match.league.includes('FIFA') || match.league.includes('World Cup'));

        // ------------------
        // ESPORTS RENDER
        // ------------------
        if (match.sport === 'esports') {
            card.className = 'match-card esports-card glass-card';
            card.setAttribute('data-tilt', 'true');
            card.setAttribute('data-tilt-max', '5');
            card.setAttribute('data-tilt-speed', '400');
            card.setAttribute('data-tilt-glare', 'true');
            card.setAttribute('data-tilt-max-glare', '0.1');

            const hFormHtml = (match.data.recentForm.home || ['W','L','W']).map(f => {
                let color = "gray";
                if(f==='W') color="#10b981"; else if(f==='L') color="#ef4444";
                return `<div style="width:8px; height:8px; border-radius:50%; background:${color}; box-shadow:0 0 8px ${color};"></div>`;
            }).join('');
            const aFormHtml = (match.data.recentForm.away || ['W','L','W']).map(f => {
                let color = "gray";
                if(f==='W') color="#10b981"; else if(f==='L') color="#ef4444";
                return `<div style="width:8px; height:8px; border-radius:50%; background:${color}; box-shadow:0 0 8px ${color};"></div>`;
            }).join('');

            const analysis = match.analysis || {};
            const insightText = analysis.final ? analysis.final.learningNote : "Yapay Zeka Analizi Bekleniyor... Canlı Veri Bekleniyor.";
            const suggestion = analysis.final ? analysis.final.reason : "Analiz";
            const mapText = match.data.map || "TBD";

            if (!heroRendered && Math.abs(match.odds.ms1 - match.odds.ms2) < 0.6) {
                // RENDER HERO
                card.style.gridColumn = "1 / -1"; // Make sure it takes full width if on grid
                card.className = 'esports-hero-banner glass-card'; 
                card.innerHTML = `
                    <div style="display:flex; justify-content:space-around; align-items:center; padding:40px; border-radius:16px; background:linear-gradient(45deg, rgba(20,20,40,0.8), rgba(10,10,20,0.9)); position:relative; overflow:hidden;">
                        <!-- Glow effect -->
                        <div style="position:absolute; width:200px; height:200px; background:#d946ef; opacity:0.15; filter:blur(50px); top:50%; left:50%; transform:translate(-50%, -50%);"></div>
                        
                        <div style="flex:1; text-align:center; z-index:2;">
                            <img src="${match.homeLogo}" onerror="this.src='https://owcdn.net/img/6055d7e59bfa1.png'" style="height:140px; filter: drop-shadow(0 0 25px rgba(255,255,255,0.3)); transition:transform 0.3s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                            <h2 style="margin-top:15px; font-weight:900; letter-spacing:1px; text-transform:uppercase;">${match.home}</h2>
                            <div style="display:flex; justify-content:center; gap:8px; margin-top:10px;">${hFormHtml}</div>
                        </div>
                        
                        <div style="flex:1; text-align:center; z-index:2; padding:0 20px;">
                            <div style="display:inline-block; background:rgba(217,70,239,0.2); color:#e879f9; padding:6px 20px; border-radius:50px; font-size:0.85rem; font-weight:800; margin-bottom:15px; box-shadow:0 0 15px rgba(217,70,239,0.3); border:1px solid rgba(217,70,239,0.5);">GÜNÜN MAÇI</div>
                            <h1 style="font-size:4rem; margin:0; text-shadow:0 0 20px rgba(217,70,239,0.8); color:#fff; font-style:italic;">VS</h1>
                            <div style="color:#cbd5e1; font-weight:700; margin-top:10px; font-size:1.1rem; text-transform:uppercase; letter-spacing:2px;">${match.league}</div>
                            <div style="color:#94a3b8; font-family:monospace; margin-top:5px; font-size:1.2rem;">${match.time}</div>
                            
                            <div style="display:flex; justify-content:center; gap:20px; margin-top:20px;">
                                <div class="odd-btn ${analysis.pick === 'MS 1' ? 'selected' : ''}" style="min-width:60px;">1<br>${Number(match.odds.ms1).toFixed(2)}</div>
                                <div class="odd-btn ${analysis.pick === 'MS 2' ? 'selected' : ''}" style="min-width:60px;">2<br>${Number(match.odds.ms2).toFixed(2)}</div>
                            </div>
                        </div>
                        
                        <div style="flex:1; text-align:center; z-index:2;">
                            <img src="${match.awayLogo}" onerror="this.src='https://owcdn.net/img/6055d7e59bfa1.png'" style="height:140px; filter: drop-shadow(0 0 25px rgba(255,255,255,0.3)); transition:transform 0.3s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                            <h2 style="margin-top:15px; font-weight:900; letter-spacing:1px; text-transform:uppercase;">${match.away}</h2>
                            <div style="display:flex; justify-content:center; gap:8px; margin-top:10px;">${aFormHtml}</div>
                        </div>
                    </div>
                `;
                heroRendered = true;
            } else {
                // RENDER NORMAL ESPORTS CARD
                card.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:#94a3b8; margin-bottom:20px; font-weight:bold;">
                        <div style="display:flex; align-items:center;">
                            <span style="background:rgba(217,70,239,0.2); color:#e879f9; padding:3px 10px; border-radius:4px; margin-right:8px; border:1px solid rgba(217,70,239,0.4);">BO3</span>
                            <span style="text-transform:uppercase; letter-spacing:0.5px;">${match.league}</span>
                        </div>
                        <span style="font-family:monospace; font-size:0.9rem;">${match.time}</span>
                    </div>
                    
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:25px;">
                        <div style="text-align:center; flex:1;">
                            <img src="${match.homeLogo}" onerror="this.src='https://owcdn.net/img/6055d7e59bfa1.png'" style="height:70px; margin-bottom:12px; filter: drop-shadow(0 0 10px rgba(255,255,255,0.15));">
                            <div style="font-weight:800; font-size:1.1rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; text-transform:uppercase; letter-spacing:0.5px;">${match.home}</div>
                            <div style="display:flex; justify-content:center; gap:5px; margin-top:8px;">${hFormHtml}</div>
                        </div>
                        <div style="font-weight:900; font-size:1.8rem; color:#fff; text-shadow:0 0 15px rgba(217,70,239,0.8); opacity:0.9;">VS</div>
                        <div style="text-align:center; flex:1;">
                            <img src="${match.awayLogo}" onerror="this.src='https://owcdn.net/img/6055d7e59bfa1.png'" style="height:70px; margin-bottom:12px; filter: drop-shadow(0 0 10px rgba(255,255,255,0.15));">
                            <div style="font-weight:800; font-size:1.1rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; text-transform:uppercase; letter-spacing:0.5px;">${match.away}</div>
                            <div style="display:flex; justify-content:center; gap:5px; margin-top:8px;">${aFormHtml}</div>
                        </div>
                    </div>
                    
                    <div style="margin-bottom:20px; text-align:center; color:#cbd5e1; font-size:0.85rem; padding:8px; background:rgba(0,0,0,0.2); border-radius:6px; border:1px dashed rgba(255,255,255,0.1);">
                        <strong>Beklenen Harita:</strong> <span style="color:#fff;">${mapText}</span>
                    </div>

                    <div style="display:flex; justify-content:space-between; gap:10px; margin-bottom:15px;">
                        <div class="odd-btn ${analysis.pick === 'MS 1' ? 'selected' : ''}" style="flex:1;">1<br>${Number(match.odds.ms1).toFixed(2)}</div>
                        <div class="odd-btn ${analysis.pick === 'MS 2' ? 'selected' : ''}" style="flex:1;">2<br>${Number(match.odds.ms2).toFixed(2)}</div>
                    </div>
                    
                    <div style="display:flex; justify-content:space-between; margin-bottom:15px; font-size:0.75rem; background:rgba(15,23,42,0.4); border-radius:8px; padding:10px;">
                        <div style="text-align:left; color:#94a3b8; width:45%;">
                            ${match.data.players?.home ? match.data.players.home.map(p => `<div style="margin-bottom:4px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:2px;">${p.name} <span style="color:#d946ef; font-size:0.65rem;">(KDA:${p.kda})</span></div>`).join('') : ''}
                        </div>
                        <div style="text-align:right; color:#94a3b8; width:45%;">
                            ${match.data.players?.away ? match.data.players.away.map(p => `<div style="margin-bottom:4px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:2px;"><span style="color:#d946ef; font-size:0.65rem;">(KDA:${p.kda})</span> ${p.name}</div>`).join('') : ''}
                        </div>
                    </div>
                    
                    <div style="background:rgba(217,70,239,0.05); border-radius:8px; padding:15px; border-left:3px solid #d946ef; margin-top:auto;">
                        <details style="cursor:pointer; outline:none;" class="accordion-details">
                            <summary style="font-weight:800; color:#d946ef; outline:none; display:flex; justify-content:space-between; align-items:center; user-select:none; letter-spacing:0.5px;">
                                <span><span style="font-size:1.2rem; vertical-align:-2px; margin-right:5px;">🤖</span> M.I.N.D. ANALİZİ</span>
                                <span style="font-size:0.75rem; background:rgba(217,70,239,0.2); padding:3px 8px; border-radius:12px;">OKU</span>
                            </summary>
                            <div style="margin-top:15px; font-size:0.85rem; color:#cbd5e1; line-height:1.6; border-top:1px solid rgba(217,70,239,0.2); padding-top:12px; font-weight:500;">
                                <div style="margin-bottom:8px;"><strong style="color:#fff;">Focus:</strong> <em>${suggestion}</em></div>
                                ${insightText}
                            </div>
                        </details>
                    </div>
                `;
            }
            list.appendChild(card);
        } else {
            // ------------------
            // FOOTBALL RENDER
            // ------------------
            const analysis = analyzeMatch(match);

            if (isWorldCup) {
                // ==============================
                // 🏆 DÜNYA KUPASI ÖZEL KART
                // ==============================
                card.className = 'match-card wc-card glass-card';
                card.setAttribute('data-tilt', 'true');
                card.setAttribute('data-tilt-max', '4');
                card.setAttribute('data-tilt-speed', '400');
                card.setAttribute('data-tilt-glare', 'true');
                card.setAttribute('data-tilt-max-glare', '0.15');
                card.style.cssText = `
                    border: 1px solid rgba(255, 193, 7, 0.35);
                    background: linear-gradient(145deg, rgba(30, 20, 5, 0.95), rgba(20, 15, 3, 0.98));
                    box-shadow: 0 0 30px rgba(255, 193, 7, 0.08), inset 0 1px 0 rgba(255, 193, 7, 0.1);
                    position: relative; overflow: hidden;
                `;

                const scoreHtml = (match.status === 'post' || match.status === 'in') && match.score
                    ? `<div style="font-size:2.2rem; font-weight:900; color:#fff; text-shadow:0 0 20px rgba(255,193,7,0.6); letter-spacing:4px; margin:5px 0;">${match.score.home} - ${match.score.away}</div>`
                    : `<div style="font-size:1.1rem; color:rgba(255,193,7,0.7); font-weight:700; margin:5px 0; letter-spacing:2px;">VS</div>`;

                const statusBadgeHtml = match.status === 'in'
                    ? `<span style="background:#ef4444; color:#fff; padding:3px 10px; border-radius:20px; font-size:0.7rem; font-weight:800; animation: pulse 1s infinite;">🔴 CANLI</span>`
                    : match.status === 'post'
                    ? `<span style="background:rgba(255,255,255,0.1); color:#94a3b8; padding:3px 10px; border-radius:20px; font-size:0.7rem; font-weight:700;">TAMAMLANDI</span>`
                    : `<span style="background:rgba(255,193,7,0.15); color:#fbbf24; padding:3px 10px; border-radius:20px; font-size:0.7rem; font-weight:700; border:1px solid rgba(255,193,7,0.3);">YAKLAŞAN</span>`;

                const timeDisplay = match.time.length > 5 ? match.time : match.time;

                card.innerHTML = `
                    <!-- Altin arka plan deseni -->
                    <div style="position:absolute; inset:0; background: radial-gradient(ellipse at 50% 0%, rgba(255,193,7,0.06) 0%, transparent 60%); pointer-events:none; z-index:0;"></div>
                    <div style="position:absolute; top:-1px; left:0; right:0; height:2px; background:linear-gradient(90deg, transparent, rgba(255,193,7,0.8), transparent); z-index:1;"></div>

                    <!-- Baslik -->
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; position:relative; z-index:2;">
                        <div style="display:flex; align-items:center; gap:8px;">
                            <span style="font-size:1.1rem;">🏆</span>
                            <span style="font-size:0.72rem; font-weight:800; color:#fbbf24; text-transform:uppercase; letter-spacing:1px;">FIFA DÜNYA KUPASI 2026</span>
                        </div>
                        <div style="display:flex; align-items:center; gap:8px;">
                            ${statusBadgeHtml}
                            <span style="font-size:0.8rem; color:#94a3b8; font-family:monospace;">${timeDisplay}</span>
                        </div>
                    </div>

                    <!-- Takımlar -->
                    <div style="display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:10px; text-align:center; margin-bottom:16px; position:relative; z-index:2;">
                        <div>
                            <div style="font-size:2rem; margin-bottom:4px;">🏅</div>
                            <div style="font-weight:800; font-size:1rem; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${match.home}</div>
                            ${match.form ? `<div style="font-size:0.65rem; color:#94a3b8; margin-top:4px; letter-spacing:1px;">${(match.form.home || []).slice(0,5).join(' ')}</div>` : ''}
                        </div>
                        <div style="text-align:center;">
                            ${scoreHtml}
                        </div>
                        <div>
                            <div style="font-size:2rem; margin-bottom:4px;">🏅</div>
                            <div style="font-weight:800; font-size:1rem; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${match.away}</div>
                            ${match.form ? `<div style="font-size:0.65rem; color:#94a3b8; margin-top:4px; letter-spacing:1px;">${(match.form.away || []).slice(0,5).join(' ')}</div>` : ''}
                        </div>
                    </div>

                    <!-- Oranlar -->
                    <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:6px; margin-bottom:14px; position:relative; z-index:2;">
                        <div class="odd-btn ${analysis.pick === 'MS 1' ? 'selected' : ''}" style="border-color:rgba(255,193,7,0.3); font-size:0.8rem;">
                            <div style="font-size:0.65rem; color:#94a3b8; margin-bottom:2px;">1</div>
                            ${Number(match.odds.ms1 || 0).toFixed(2)}
                        </div>
                        <div class="odd-btn ${analysis.pick === 'MS 0' ? 'selected' : ''}" style="border-color:rgba(255,193,7,0.3); font-size:0.8rem;">
                            <div style="font-size:0.65rem; color:#94a3b8; margin-bottom:2px;">X</div>
                            ${Number(match.odds.ms0 || 0).toFixed(2)}
                        </div>
                        <div class="odd-btn ${analysis.pick === 'MS 2' ? 'selected' : ''}" style="border-color:rgba(255,193,7,0.3); font-size:0.8rem;">
                            <div style="font-size:0.65rem; color:#94a3b8; margin-bottom:2px;">2</div>
                            ${Number(match.odds.ms2 || 0).toFixed(2)}
                        </div>
                    </div>

                    <!-- AI Analizi -->
                    <div style="background:rgba(255,193,7,0.05); border-radius:8px; padding:12px; border-left:3px solid rgba(255,193,7,0.6); position:relative; z-index:2;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                            <span style="font-size:0.8rem; font-weight:800; color:#fbbf24;">🤖 AI TAHMiN: <span style="color:#fff;">${analysis.pick}</span></span>
                            <span style="font-size:0.75rem; color:${analysis.confidence > 70 ? '#10b981' : analysis.confidence > 55 ? '#f59e0b' : '#ef4444'};">● Güven: %${analysis.confidence}</span>
                        </div>
                        <div style="background:rgba(0,0,0,0.3); border-radius:4px; height:4px; overflow:hidden;">
                            <div style="height:100%; width:${analysis.confidence}%; background:linear-gradient(90deg, #d97706, #fbbf24); border-radius:4px; transition:width 0.5s;"></div>
                        </div>
                        <div style="margin-top:8px; font-size:0.75rem; color:#94a3b8; line-height:1.5;">💬 <em>${analysis.sentiment.text}</em></div>
                    </div>
                `;
            } else {
                // STANDART FUTBOL KARTI
                card.className = 'match-card glass-card';
                card.setAttribute('data-tilt', 'true');
                card.setAttribute('data-tilt-max', '5');
                card.setAttribute('data-tilt-speed', '400');
                card.setAttribute('data-tilt-glare', 'true');
                card.setAttribute('data-tilt-max-glare', '0.1');
                card.innerHTML = `
                    <div class="match-header"><span>${match.league}</span><span>${match.time}</span></div>
                    <div class="teams" style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 10px; align-items: center; width: 100%;">
                        <div class="team" style="text-align: right; overflow: hidden; white-space: nowrap; text-overflow: ellipsis;"><span class="team-name">${match.home}</span></div>
                        <div class="vs" style="text-align: center; font-weight: bold; min-width: 40px;">VS</div>
                        <div class="team" style="text-align: left; overflow: hidden; white-space: nowrap; text-overflow: ellipsis;"><span class="team-name">${match.away}</span></div>
                    </div>
                    <div class="odds">
                        <div class="odd-btn ${analysis.pick === 'MS 1' ? 'selected' : ''}">1<br>${Number(match.odds.ms1).toFixed(2)}</div>
                        <div class="odd-btn ${analysis.pick === 'MS 0' ? 'selected' : ''}">X<br>${Number(match.odds.ms0).toFixed(2)}</div>
                        <div class="odd-btn ${analysis.pick === 'MS 2' ? 'selected' : ''}">2<br>${Number(match.odds.ms2).toFixed(2)}</div>
                    </div>
                    <div class="analysis-box">
                        <div style="margin-bottom:8px; border-bottom:1px solid #2d3748; padding-bottom:8px;">
                             <span style="font-size:0.9rem; color:#94a3b8;">&#128172; <i>"${analysis.sentiment.text}"</i></span>
                        </div>
                        <span class="ai-prediction">🤖 AI: ${analysis.prediction}</span>
                        <div class="confidence-obj"><small>Güven: %${analysis.confidence}</small>
                            <div class="stat-bar-bg"><div class="stat-bar-fill" style="width: ${analysis.confidence}%"></div></div>
                        </div>
                    </div>
                `;
            }
            list.appendChild(card);
        }
    });

    // Initialize Vanilla Tilt instantly after UI is drawn
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".match-card"));
    }
}

function renderCoupons() {
    const couponsList = document.getElementById('coupons-list');
    const validMatches = ALL_MATCHES.filter(m => m.odds.ms1 > 1.0);
    if (validMatches.length < 2) { couponsList.innerHTML = '<div>Veri yetersiz.</div>'; return; }

    const bankoMatches = validMatches
        .map(m => ({ m, analysis: analyzeMatch(m) }))
        .filter(i => i.analysis.confidence > 70 && i.m.odds.ms1 < 1.8)
        .slice(0, 3).map(i => i.m);

    // Surprise matches
    const surpriseMatches = validMatches
        .map(m => ({ m, analysis: analyzeMatch(m) }))
        .filter(i => (Math.max(i.m.odds.ms1, i.m.odds.ms2) > 2.2))
        .sort(() => Math.random() - 0.5)
        .slice(0, 3).map(i => i.m);

    const types = [];
    if (bankoMatches.length > 0) types.push({ name: "FORUM & AI BANKO", class: "banko", items: bankoMatches });
    if (surpriseMatches.length > 0) types.push({ name: "HALKIN SÜRPRİZİ", class: "surpriz", items: surpriseMatches });

    types.forEach(type => {
        let totalRate = 1;
        let itemsHtml = '';
        let copyText = `🏆 ${type.name} 🏆\n📅 ${getDisplayDate(CURRENT_DATE)}\n`;

        type.items.forEach(m => {
            const an = analyzeMatch(m);
            let rate = m.odds.ms1;
            let pick = "MS 1";
            if (an.pick === 'MS 2') { rate = m.odds.ms2; pick = "MS 2"; }
            if (an.pick === 'MS 0') { rate = m.odds.ms0; pick = "MS 0"; }
            if (rate === 0) rate = 1;
            totalRate *= rate;
            copyText += `- ${m.home} vs ${m.away} (${pick}) @ ${Number(rate).toFixed(2)}\n`;
            itemsHtml += `<li class="coupon-item"><span>${m.home}-${m.away} <small>(${pick})</small></span><span>${Number(rate).toFixed(2)}</span></li>`;
        });

        copyText += `\n🔥 Toplam Oran: ${totalRate.toFixed(2)}`;

        const card = document.createElement('div');
        card.className = 'coupon-card';
        card.innerHTML = `
            <div class="coupon-header" style="justify-content:space-between; align-items:center;">
                <span class="tag ${type.class}">${type.name}</span>
                <button onclick="copyToClipboard('${encodeURIComponent(copyText)}', this)" style="background:transparent; border:none; color:white; cursor:pointer;" title="Kopyala">📋</button>
            </div>
            <ul class="coupon-items">${itemsHtml}</ul>
            <div class="total-rate"><span>Toplam:</span><span>${totalRate.toFixed(2)}</span></div>
        `;
        couponsList.appendChild(card);
    });
}

window.copyToClipboard = function (textEncoded, btn) {
    const text = decodeURIComponent(textEncoded);
    navigator.clipboard.writeText(text).then(() => {
        const original = btn.innerHTML;
        btn.innerHTML = '✅';
        setTimeout(() => btn.innerHTML = original, 1000);
    }).catch(err => alert('Kopyalama başarısız'));
};

document.addEventListener('DOMContentLoaded', initApp);
