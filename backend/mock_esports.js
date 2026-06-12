// --- MOCK VERİ: ESPOR ---
// Gerçek API (PandaScore) entegrasyonu yapılana kadar test amaçlı kullanılır.
// VALORANT 2025 Comprehensive Data

const VALORANT_MATCHES = [
    // --- VCT EMEA ---
    {
        id: "v-emea-01",
        sport: "esports",
        game: "valorant",
        league: "VCT EMEA",
        home: "Fnatic",
        away: "Team Liquid",
        time: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
        status: "pre",
        odds: { ms1: 1.45, ms2: 2.65 },
        data: {
            map: "Ascent",
            homeWinRate: 78,
            awayWinRate: 55,
            ai_insight: "Fnatic, Ascent haritasında kurduğu savunma setiyle (özellikle Alfajer'in Killjoy performansı) rakiplerine nefes aldırmıyor. Liquid'in bu haritada %55 kazanma oranı olsa da, Fnatic'in disiplinli oyunu karşısında zorlanacaklar. İlk kanı bulan taraf maçı domine edebilir.",
            tactics: ["Disiplinli Savunma", "Jett Operatör", "Retake Odaklı"],
            momentum: [20, 40, 30, 50, 60, 80, 70, 90, 85, 95], // 1-100 scale
            mapVeto: [
                { team: "Fnatic", type: "Ban", map: "Breeze" },
                { team: "Liquid", type: "Ban", map: "Lotus" },
                { team: "Fnatic", type: "Pick", map: "Ascent" },
                { team: "Liquid", type: "Pick", map: "Split" },
                { team: "Decider", type: "Map", map: "Haven" }
            ],
            recentForm: {
                home: ["W", "W", "L", "W", "W"],
                away: ["L", "W", "L", "W", "L"]
            },
            players: {
                home: [
                    { name: "Derke", agent: "Jett", rating: 1.25, kda: "1.4" },
                    { name: "Alfajer", agent: "Killjoy", rating: 1.18, kda: "1.3" },
                    { name: "Leo", agent: "Sova", rating: 1.15, kda: "1.6" },
                    { name: "Chronicle", agent: "Viper", rating: 1.10, kda: "1.2" },
                    { name: "Boaster", agent: "Omen", rating: 0.95, kda: "0.9" }
                ],
                away: [
                    { name: "nAts", agent: "Cypher", rating: 1.20, kda: "1.35" },
                    { name: "Jamppi", agent: "Skye", rating: 1.12, kda: "1.1" },
                    { name: "Keiko", agent: "Jett", rating: 1.08, kda: "1.1" },
                    { name: "Enzo", agent: "Sova", rating: 1.05, kda: "1.15" },
                    { name: "Mistic", agent: "Omen", rating: 0.98, kda: "1.0" }
                ]
            },
            homeAgentComp: ["Jett", "Sova", "KAY/O", "Killjoy", "Omen"],
            awayAgentComp: ["Raze", "Fade", "Breach", "Cypher", "Omen"],
            homePistolWin: 60,
            awayPistolWin: 45,
            homeAttackWin: 58,
            awayDefWin: 52
        }
    },
    {
        id: "v-emea-02",
        sport: "esports",
        game: "valorant",
        league: "VCT EMEA",
        home: "Natus Vincere",
        away: "FUT Esports",
        time: new Date(Date.now() + 90000000).toISOString(),
        status: "pre",
        odds: { ms1: 1.75, ms2: 1.95 },
        data: {
            map: "Lotus",
            homeWinRate: 65,
            awayWinRate: 70,
            ai_insight: "İki takım da Lotus haritasında agresif oyun sergiliyor. FUT Esports'un son dönemdeki 'Harita Kontrolü' başarısı onları bir adım öne çıkarıyor ancak NAVI'nin tecrübesi maçı ortada bırakıyor. Tam bir 50/50 savaşı.",
            tactics: ["Hızlı Rotasyon", "Agresif Entry", "Post-Plant"],
            momentum: [50, 55, 45, 40, 60, 50, 70, 30, 40, 50],
            mapVeto: [
                { team: "NAVI", type: "Ban", map: "Ascent" },
                { team: "FUT", type: "Ban", map: "Split" },
                { team: "NAVI", type: "Pick", map: "Lotus" },
                { team: "FUT", type: "Pick", map: "Bind" },
                { team: "Decider", type: "Map", map: "Sunset" }
            ],
            recentForm: {
                home: ["W", "L", "W", "L", "W"],
                away: ["W", "W", "W", "L", "W"]
            },
            players: {
                home: [
                    { name: "Zyppan", agent: "Raze", rating: 1.12, kda: "1.1" },
                    { name: "Shao", agent: "Omen", rating: 1.15, kda: "1.3" },
                    { name: "ANGE1", agent: "Omen", rating: 0.85, kda: "0.8" },
                    { name: "ardiis", agent: "Chamber", rating: 1.05, kda: "1.1" },
                    { name: "Suygetsu", agent: "Cypher", rating: 1.10, kda: "1.2" }
                ],
                away: [
                    { name: "cNed", agent: "Jett", rating: 1.28, kda: "1.45" },
                    { name: "qRaxs", agent: "KAY/O", rating: 1.05, kda: "1.0" },
                    { name: "MrFaliN", agent: "Sova", rating: 1.02, kda: "1.1" },
                    { name: "AtaKaptan", agent: "Omen", rating: 1.10, kda: "1.2" },
                    { name: "yetujey", agent: "Killjoy", rating: 1.15, kda: "1.3" }
                ]
            },
            homeAgentComp: ["Raze", "Omen", "Viper", "Fade", "Killjoy"],
            awayAgentComp: ["Neon", "Breach", "Omen", "Cypher", "Fade"],
            homePistolWin: 55,
            awayPistolWin: 50,
            homeAttackWin: 53,
            awayDefWin: 48
        }
    },
    {
        id: "v-emea-03",
        sport: "esports",
        game: "valorant",
        league: "VCT EMEA",
        home: "BBL Esports",
        away: "Karmine Corp",
        time: new Date(Date.now() + 93600000).toISOString(),
        status: "pre",
        odds: { ms1: 2.40, ms2: 1.50 },
        data: {
            map: "Bind",
            homeWinRate: 45,
            awayWinRate: 60,
            ai_insight: "Karmine Corp, son dönemde EMEA'nın en formda takımlarından biri. BBL ise istikrarsız sonuçlar alıyor. QutionerX'in bireysel performansı BBL için kilit rol oynayacak, ancak KC'nin makro oyundaki üstünlüğü ağır basıyor.",
            tactics: ["Yoru Fake", "Cypher Setup", "Mid Control"],
            momentum: [40, 45, 30, 50, 40, 60, 70, 80, 75, 85],
            mapVeto: [
                { team: "BBL", type: "Ban", map: "Lotus" },
                { team: "KC", type: "Ban", map: "Ascent" },
                { team: "BBL", type: "Pick", map: "Bind" },
                { team: "KC", type: "Pick", map: "Split" },
                { team: "Decider", type: "Map", map: "Sunset" }
            ],
            recentForm: {
                home: ["L", "L", "W", "L", "L"],
                away: ["W", "L", "W", "W", "L"]
            },
            players: {
                home: [
                    { name: "QutionerX", agent: "Raze", rating: 1.15, kda: "1.25" },
                    { name: "Brave", agent: "Omen", rating: 1.05, kda: "1.0" },
                    { name: "Elite", agent: "Killjoy", rating: 1.08, kda: "1.1" },
                    { name: "pAura", agent: "Breach", rating: 0.95, kda: "0.9" },
                    { name: "Reati", agent: "Fade", rating: 1.00, kda: "1.0" }
                ],
                away: [
                    { name: "N4RRATE", agent: "Fade", rating: 1.25, kda: "1.35" },
                    { name: "Marteen", agent: "Raze", rating: 1.18, kda: "1.25" },
                    { name: "Magnum", agent: "Killjoy", rating: 1.10, kda: "1.1" },
                    { name: "tomaszy", agent: "Omen", rating: 1.12, kda: "1.15" },
                    { name: "sh1n", agent: "KAY/O", rating: 1.05, kda: "1.05" }
                ]
            },
            homeAgentComp: ["Brimstone", "Raze", "Skye", "Viper", "Cypher"],
            awayAgentComp: ["Viper", "Omen", "Raze", "Skye", "Harbor"],
            homePistolWin: 40,
            awayPistolWin: 65,
            homeAttackWin: 45,
            awayDefWin: 60
        }
    },

    // --- VCT AMERICAS ---
    {
        id: "v-amer-01",
        sport: "esports",
        game: "valorant",
        league: "VCT Americas",
        home: "Sentinels",
        away: "LOUD",
        time: new Date(Date.now() + 172800000).toISOString(),
        status: "pre",
        odds: { ms1: 1.85, ms2: 1.85 },
        data: {
            map: "Split",
            homeWinRate: 60,
            awayWinRate: 62,
            ai_insight: "Dünya devi iki takımın karşılaşması. TenZ ve zekken ikilisi, LOUD'un Less liderliğindeki disiplinli oyununa karşı. Split haritasında savunan taraf avantajlıdır, ancak LOUD'un atak setleri çok yaratıcı. Çok yakın bir maç.",
            tactics: ["Sage Wall Mid", "Viper Lineups", "Aggressive Defense"],
            momentum: [50, 60, 55, 50, 45, 65, 70, 40, 50, 55],
            mapVeto: [
                { team: "SEN", type: "Ban", map: "Breeze" },
                { team: "LOUD", type: "Ban", map: "Lotus" },
                { team: "SEN", type: "Pick", map: "Split" },
                { team: "LOUD", type: "Pick", map: "Ascent" },
                { team: "Decider", type: "Map", map: "Bind" }
            ],
            recentForm: {
                home: ["W", "W", "W", "L", "W"],
                away: ["W", "L", "W", "W", "W"]
            },
            players: {
                home: [
                    { name: "TenZ", agent: "Omen", rating: 1.20, kda: "1.25" },
                    { name: "zekken", agent: "Raze", rating: 1.30, kda: "1.5" },
                    { name: "Sacy", agent: "Gekko", rating: 1.10, kda: "1.1" },
                    { name: "johnqt", agent: "Cypher", rating: 1.15, kda: "1.2" },
                    { name: "Zellsis", agent: "Killjoy", rating: 1.05, kda: "1.0" }
                ],
                away: [
                    { name: "Less", agent: "Viper", rating: 1.28, kda: "1.4" },
                    { name: "Saadhak", agent: "KAY/O", rating: 1.05, kda: "1.0" }, // IGL
                    { name: "cauanzin", agent: "Sova", rating: 1.15, kda: "1.2" },
                    { name: "tuyz", agent: "Omen", rating: 1.10, kda: "1.1" },
                    { name: "qck", agent: "Phoenix", rating: 1.08, kda: "1.1" }
                ]
            },
            homeAgentComp: ["Raze", "Omen", "Viper", "Skye", "Cypher"],
            awayAgentComp: ["Jett", "Viper", "Omen", "Skye", "Killjoy"],
            homePistolWin: 50,
            awayPistolWin: 55,
            homeAttackWin: 55,
            awayDefWin: 55
        }
    },
    {
        id: "v-amer-02",
        sport: "esports",
        game: "valorant",
        league: "VCT Americas",
        home: "NRG",
        away: "Leviatán",
        time: new Date(Date.now() + 176400000).toISOString(),
        status: "pre",
        odds: { ms1: 1.60, ms2: 2.20 },
        data: {
            map: "Haven",
            homeWinRate: 70,
            awayWinRate: 50,
            ai_insight: "NRG'nin süper takımı, Demon1 ve Ethan ile çok güçlü görünüyor. Leviatán ise aspas transferiyle büyük sükse yaptı. Düellocuların savaşı olacak: Demon1 vs aspas.",
            tactics: ["C Long Op", "Garage Control", "Fake A"],
            momentum: [60, 65, 70, 50, 60, 75, 80, 40, 50, 60],
            mapVeto: [
                { team: "NRG", type: "Ban", map: "Split" },
                { team: "LEV", type: "Ban", map: "Lotus" },
                { team: "NRG", type: "Pick", map: "Haven" },
                { team: "LEV", type: "Pick", map: "Ascent" },
                { team: "Decider", type: "Map", map: "Breeze" }
            ],
            recentForm: {
                home: ["W", "L", "W", "W", "L"],
                away: ["L", "W", "L", "L", "W"]
            },
            players: {
                home: [
                    { name: "Demon1", agent: "Jett", rating: 1.25, kda: "1.35" },
                    { name: "Ethan", agent: "KAY/O", rating: 1.15, kda: "1.2" },
                    { name: "Marved", agent: "Omen", rating: 1.10, kda: "1.1" },
                    { name: "crashies", agent: "Sova", rating: 1.12, kda: "1.2" },
                    { name: "Victor", agent: "Killjoy", rating: 1.08, kda: "1.1" }
                ],
                away: [
                    { name: "aspas", agent: "Jett", rating: 1.40, kda: "1.7" }, // MVP candidate
                    { name: "tex", agent: "KAY/O", rating: 1.05, kda: "1.0" },
                    { name: "Mazino", agent: "Omen", rating: 1.10, kda: "1.1" },
                    { name: "kiNgg", agent: "Viper", rating: 1.15, kda: "1.2" },
                    { name: "C0M", agent: "Sova", rating: 0.95, kda: "0.9" } // Struggling initially
                ]
            },
            homeAgentComp: ["Jett", "KAY/O", "Sova", "Omen", "Killjoy"],
            awayAgentComp: ["Sova", "Killjoy", "Jett", "Omen", "Breach"],
            homePistolWin: 65,
            awayPistolWin: 45,
            homeAttackWin: 62,
            awayDefWin: 48
        }
    },

    // --- VCT PACIFIC ---
    {
        id: "v-pac-01",
        sport: "esports",
        game: "valorant",
        league: "VCT Pacific",
        home: "Paper Rex",
        away: "DRX",
        time: new Date(Date.now() - 3600000).toISOString(),
        status: "in",
        statusDetail: "MAP 2",
        odds: { ms1: 1.55, ms2: 2.30 },
        data: {
            map: "Bind",
            homeWinRate: 85,
            awayWinRate: 80,
            ai_insight: "Pasifik'in en agresif takımı PRX, en disiplinli takımı DRX'e karşı. PRX'in W-gaming stili Bind gibi dar haritalarda çok etkili. something'in Jett/Reyna oyunları DRX'in savunmasını delebilir.",
            tactics: ["W Gaming", "Double Duelist", "Fast Exec"],
            momentum: [80, 75, 85, 90, 60, 70, 80, 95, 88, 92],
            mapVeto: [
                { team: "PRX", type: "Ban", map: "Haven" },
                { team: "DRX", type: "Ban", map: "Icebox" },
                { team: "PRX", type: "Pick", map: "Bind" },
                { team: "DRX", type: "Pick", map: "Split" },
                { team: "Decider", type: "Map", map: "Lotus" }
            ],
            recentForm: {
                home: ["W", "W", "W", "W", "L"],
                away: ["W", "W", "L", "W", "W"]
            },
            players: {
                home: [
                    { name: "f0rsakeN", agent: "Yoru", rating: 1.25, kda: "1.4" },
                    { name: "something", agent: "Jett", rating: 1.30, kda: "1.5" },
                    { name: "d4v41", agent: "Skye", rating: 1.15, kda: "1.2" },
                    { name: "mindfreak", agent: "Omen", rating: 1.10, kda: "1.1" },
                    { name: "Monyet", agent: "Raze", rating: 1.05, kda: "1.0" }
                ],
                away: [
                    { name: "BuZz", agent: "Raze", rating: 1.20, kda: "1.3" },
                    { name: "MaKo", agent: "Omen", rating: 1.25, kda: "1.4" },
                    { name: "stax", agent: "Breach", rating: 1.10, kda: "1.1" },
                    { name: "Foxy9", agent: "Jett", rating: 1.15, kda: "1.2" },
                    { name: "BeYn", agent: "Sova", rating: 1.05, kda: "1.0" }
                ]
            },
            homeAgentComp: ["Yoru", "Raze", "Brimstone", "Skye", "Gekko"],
            awayAgentComp: ["Jett", "Viper", "Omen", "Skye", "Killjoy"],
            homePistolWin: 70,
            awayPistolWin: 60,
            homeAttackWin: 75,
            awayDefWin: 65
        }
    },
    {
        id: "v-pac-02",
        sport: "esports",
        game: "valorant",
        league: "VCT Pacific",
        home: "Gen.G",
        away: "T1",
        time: new Date(Date.now() + 3600000).toISOString(),
        status: "pre",
        odds: { ms1: 1.40, ms2: 2.70 },
        data: {
            map: "Ascent",
            homeWinRate: 75,
            awayWinRate: 40,
            ai_insight: "Gen.G son dönemde inanılmaz bir ivme yakaladı. t3xture düellocu rolünde harikalar yaratıyor. T1 ise kadro değişiklikleriyle adaptasyon sürecinde. Gen.G favori.",
            tactics: ["Standard Default", "KAY/O Util", "Mid Split"],
            momentum: [60, 70, 80, 90, 85, 75, 80, 60, 70, 80],
            mapVeto: [
                { team: "GEN", type: "Ban", map: "Bind" },
                { team: "T1", type: "Ban", map: "Split" },
                { team: "GEN", type: "Pick", map: "Ascent" },
                { team: "T1", type: "Pick", map: "Lotus" },
                { team: "Decider", type: "Map", map: "Breeze" }
            ],
            recentForm: {
                home: ["W", "W", "W", "L", "W"],
                away: ["L", "L", "W", "L", "L"]
            },
            players: {
                home: [
                    { name: "t3xture", agent: "Jett", rating: 1.30, kda: "1.5" },
                    { name: "Meteor", agent: "Killjoy", rating: 1.15, kda: "1.2" },
                    { name: "Munchkin", agent: "KAY/O", rating: 1.10, kda: "1.1" },
                    { name: "Lakia", agent: "Sova", rating: 1.05, kda: "1.0" },
                    { name: "Karon", agent: "Omen", rating: 1.25, kda: "1.4" } // Rookie of the year
                ],
                away: [
                    { name: "Sayaplayer", agent: "Jett", rating: 1.15, kda: "1.2" },
                    { name: "xccurate", agent: "Chamber", rating: 1.10, kda: "1.1" },
                    { name: "Carpe", agent: "Sova", rating: 0.95, kda: "0.9" },
                    { name: "iZu", agent: "Omen", rating: 1.05, kda: "1.0" },
                    { name: "Rossy", agent: "Viper", rating: 1.00, kda: "1.0" }
                ]
            },
            homeAgentComp: ["Jett", "Sova", "KAY/O", "Omen", "Killjoy"],
            awayAgentComp: ["Omen", "Killjoy", "Jett", "Sova", "Breach"],
            homePistolWin: 60,
            awayPistolWin: 40,
            homeAttackWin: 65,
            awayDefWin: 45
        }
    },

    // --- VCT CN (China) ---
    {
        id: "v-cn-01",
        sport: "esports",
        game: "valorant",
        league: "VCT CN",
        home: "EDward Gaming",
        away: "FunPlus Phoenix",
        time: new Date(Date.now() + 40000000).toISOString(),
        status: "pre",
        odds: { ms1: 1.35, ms2: 2.90 },
        data: {
            map: "Lotus",
            homeWinRate: 80,
            awayWinRate: 55,
            ai_insight: "Çin'in tartışmasız kralı EDG, en yakın rakibi FPX karşısında. ZmjjKK (KangKang) Operatör yetenekleriyle maçı tek başına domine edebilir. FPX, Life'ın agresif oyunlarına güveniyor ancak EDG'nin takım oyunu çok daha üstün.",
            tactics: ["KangKang OP", "Aggressive Peek", "Retake Heavy"],
            momentum: [70, 80, 90, 85, 95, 90, 80, 70, 80, 90],
            mapVeto: [
                { team: "EDG", type: "Ban", map: "Ascent" },
                { team: "FPX", type: "Ban", map: "Split" },
                { team: "EDG", type: "Pick", map: "Lotus" },
                { team: "FPX", type: "Pick", map: "Bind" },
                { team: "Decider", type: "Map", map: "Haven" }
            ],
            recentForm: {
                home: ["W", "W", "W", "W", "W"],
                away: ["W", "L", "W", "L", "W"]
            },
            players: {
                home: [
                    { name: "ZmjjKK", agent: "Raze", rating: 1.45, kda: "1.8" }, // Absolute Monster
                    { name: "CHICHOO", agent: "Omen", rating: 1.20, kda: "1.3" },
                    { name: "Smoggy", agent: "Viper", rating: 1.15, kda: "1.2" },
                    { name: "Haodong", agent: "Breach", rating: 1.05, kda: "1.0" },
                    { name: "nobody", agent: "Skye", rating: 1.10, kda: "1.1" }
                ],
                away: [
                    { name: "Life", agent: "Jett", rating: 1.18, kda: "1.3" },
                    { name: "AAAAY", agent: "Skye", rating: 1.10, kda: "1.1" },
                    { name: "BerLIN", agent: "Omen", rating: 1.05, kda: "1.0" },
                    { name: "Lysoar", agent: "Killjoy", rating: 1.00, kda: "1.0" },
                    { name: "Autumn", agent: "Viper", rating: 1.12, kda: "1.2" }
                ]
            },
            homeAgentComp: ["Raze", "Omen", "Viper", "Fade", "Killjoy"],
            awayAgentComp: ["Neon", "Breach", "Omen", "Fade", "Cypher"],
            homePistolWin: 75,
            awayPistolWin: 45,
            homeAttackWin: 70,
            awayDefWin: 50
        }
    },

    // --- CHALLENGERS TR (Turkey) ---
    {
        id: "v-tr-01",
        sport: "esports",
        game: "valorant",
        league: "Challengers TR",
        home: "Fire Flux",
        away: "Digital Athletics",
        time: new Date().toISOString(), // Today
        status: "in",
        statusDetail: "MAP 3",
        odds: { ms1: 1.20, ms2: 4.00 },
        data: {
            map: "Ascent",
            homeWinRate: 90,
            awayWinRate: 30,
            mapVeto: [
                { team: "FF", type: "Ban", map: "Breeze" },
                { team: "DA", type: "Ban", map: "Split" },
                { team: "FF", type: "Pick", map: "Ascent" },
                { team: "DA", type: "Pick", map: "Bind" },
                { team: "Decider", type: "Map", map: "Lotus" }
            ],
            recentForm: {
                home: ["W", "W", "W", "W", "L"],
                away: ["L", "L", "L", "W", "L"]
            },
            players: {
                home: [
                    { name: "Wo0t", agent: "Jett", rating: 1.35, kda: "1.6" },
                    { name: "SociablEE", agent: "Raze", rating: 1.10, kda: "1.1" },
                    { name: "Turko", agent: "Skye", rating: 1.05, kda: "1.2" },
                    { name: "VNation", agent: "Omen", rating: 1.00, kda: "1.0" },
                    { name: "RieNs", agent: "Sova", rating: 1.15, kda: "1.3" }
                ],
                away: [
                    { name: "Celasun", agent: "Jett", rating: 1.05, kda: "1.1" },
                    { name: "DeepMans", agent: "Omen", rating: 0.95, kda: "0.9" },
                    { name: "Kuzuu", agent: "Killjoy", rating: 0.90, kda: "0.8" },
                    { name: "Sandro", agent: "Sova", rating: 0.92, kda: "0.9" },
                    { name: "Skylark", agent: "Raze", rating: 0.98, kda: "1.0" }
                ]
            },
            homeAgentComp: ["Jett", "KAY/O", "Sova", "Omen", "Killjoy"],
            awayAgentComp: ["Reyna", "Sova", "Omen", "Cypher", "Fade"],
            homePistolWin: 80,
            awayPistolWin: 35,
            homeAttackWin: 78,
            awayDefWin: 40
        }
    },
    // --- VCT AMERICAS ---
    {
        id: "v-amer-01",
        sport: "esports",
        game: "valorant",
        league: "VCT Americas",
        home: "Sentinels",
        away: "LOUD",
        time: new Date(Date.now() + 172800000).toISOString(),
        status: "pre",
        odds: { ms1: 1.85, ms2: 1.85 },
        data: {
            map: "Split",
            homeWinRate: 60,
            awayWinRate: 62,
            ai_insight: "Dünya devi iki takımın karşılaşması. TenZ ve zekken ikilisi, LOUD'un Less liderliğindeki disiplinli oyununa karşı. Split haritasında savunan taraf avantajlıdır, ancak LOUD'un atak setleri çok yaratıcı. Çok yakın bir maç.",
            tactics: ["Sage Wall Mid", "Viper Lineups", "Aggressive Defense"],
            momentum: [50, 60, 55, 50, 45, 65, 70, 40, 50, 55],
            mapVeto: [
                { team: "SEN", type: "Ban", map: "Breeze" },
                { team: "LOUD", type: "Ban", map: "Lotus" },
                { team: "SEN", type: "Pick", map: "Split" },
                { team: "LOUD", type: "Pick", map: "Ascent" },
                { team: "Decider", type: "Map", map: "Bind" }
            ],
            recentForm: {
                home: ["W", "W", "W", "L", "W"],
                away: ["W", "L", "W", "W", "W"]
            },
            players: {
                home: [
                    { name: "TenZ", agent: "Omen", rating: 1.20, kda: "1.25" },
                    { name: "zekken", agent: "Raze", rating: 1.30, kda: "1.5" },
                    { name: "Sacy", agent: "Gekko", rating: 1.10, kda: "1.1" },
                    { name: "johnqt", agent: "Cypher", rating: 1.15, kda: "1.2" },
                    { name: "Zellsis", agent: "Killjoy", rating: 1.05, kda: "1.0" }
                ],
                away: [
                    { name: "Less", agent: "Viper", rating: 1.28, kda: "1.4" },
                    { name: "Saadhak", agent: "KAY/O", rating: 1.05, kda: "1.0" },
                    { name: "cauanzin", agent: "Sova", rating: 1.15, kda: "1.2" },
                    { name: "tuyz", agent: "Omen", rating: 1.10, kda: "1.1" },
                    { name: "qck", agent: "Phoenix", rating: 1.08, kda: "1.1" }
                ]
            },
            homeAgentComp: ["Raze", "Omen", "Viper", "Skye", "Cypher"],
            awayAgentComp: ["Jett", "Viper", "Omen", "Skye", "Killjoy"],
            homePistolWin: 50,
            awayPistolWin: 55,
            homeAttackWin: 55,
            awayDefWin: 55
        }
    },
    {
        id: "v-amer-02",
        sport: "esports",
        game: "valorant",
        league: "VCT Americas",
        home: "NRG",
        away: "Leviatán",
        time: new Date(Date.now() + 176400000).toISOString(),
        status: "pre",
        odds: { ms1: 1.60, ms2: 2.20 },
        data: {
            map: "Haven",
            homeWinRate: 70,
            awayWinRate: 50,
            ai_insight: "NRG'nin süper takımı, Demon1 ve Ethan ile çok güçlü görünüyor. Leviatán ise aspas transferiyle büyük sükse yaptı. Düellocuların savaşı olacak: Demon1 vs aspas.",
            tactics: ["C Long Op", "Garage Control", "Fake A"],
            momentum: [60, 65, 70, 50, 60, 75, 80, 40, 50, 60],
            mapVeto: [
                { team: "NRG", type: "Ban", map: "Split" },
                { team: "LEV", type: "Ban", map: "Lotus" },
                { team: "NRG", type: "Pick", map: "Haven" },
                { team: "LEV", type: "Pick", map: "Ascent" },
                { team: "Decider", type: "Map", map: "Breeze" }
            ],
            recentForm: {
                home: ["W", "L", "W", "W", "L"],
                away: ["L", "W", "L", "L", "W"]
            },
            players: {
                home: [
                    { name: "Demon1", agent: "Jett", rating: 1.25, kda: "1.35" },
                    { name: "Ethan", agent: "KAY/O", rating: 1.15, kda: "1.2" },
                    { name: "Marved", agent: "Omen", rating: 1.10, kda: "1.1" },
                    { name: "crashies", agent: "Sova", rating: 1.12, kda: "1.2" },
                    { name: "Victor", agent: "Killjoy", rating: 1.08, kda: "1.1" }
                ],
                away: [
                    { name: "aspas", agent: "Jett", rating: 1.40, kda: "1.7" },
                    { name: "tex", agent: "KAY/O", rating: 1.05, kda: "1.0" },
                    { name: "Mazino", agent: "Omen", rating: 1.10, kda: "1.1" },
                    { name: "kiNgg", agent: "Viper", rating: 1.15, kda: "1.2" },
                    { name: "C0M", agent: "Sova", rating: 0.95, kda: "0.9" }
                ]
            },
            homeAgentComp: ["Jett", "KAY/O", "Sova", "Omen", "Killjoy"],
            awayAgentComp: ["Sova", "Killjoy", "Jett", "Omen", "Breach"],
            homePistolWin: 65,
            awayPistolWin: 45,
            homeAttackWin: 62,
            awayDefWin: 48
        }
    },

    // --- CHALLENGERS TR (Turkey) ---
    {
        id: "v-tr-02",
        sport: "esports",
        game: "valorant",
        league: "Challengers TR",
        home: "S2G Esports",
        away: "Galakticos",
        time: new Date(Date.now() + 7200000).toISOString(),
        status: "pre",
        odds: { ms1: 1.90, ms2: 1.80 },
        data: {
            map: "Sunset",
            homeWinRate: 50,
            awayWinRate: 50,
            ai_insight: "S2G ve Galakticos arasında orta sıraları ilgilendiren kritik bir maç. İki takımın da kadro kalitesi birbirine yakın. Sunset haritasında mid kontrolünü eline alan taraf maçı kazanır. Uzatmalara gidebilir.",
            tactics: ["Cypher Trips", "B Rush", "Fake A"],
            momentum: [50, 45, 55, 60, 50, 40, 50, 60, 55, 50],
            mapVeto: [
                { team: "S2G", type: "Ban", map: "Breeze" },
                { team: "GAL", type: "Ban", map: "Ascent" },
                { team: "S2G", type: "Pick", map: "Sunset" },
                { team: "GAL", type: "Pick", map: "Lotus" },
                { team: "Decider", type: "Map", map: "Bind" }
            ],
            recentForm: {
                home: ["W", "L", "L", "W", "W"],
                away: ["L", "W", "W", "L", "W"]
            },
            players: {
                home: [
                    { name: "russ", agent: "Raze", rating: 1.15, kda: "1.2" },
                    { name: "Muj", agent: "Omen", rating: 1.05, kda: "1.0" },
                    { name: "REAZY", agent: "Skye", rating: 1.00, kda: "1.0" },
                    { name: "AsLanM4shadoW", agent: "Killjoy", rating: 1.10, kda: "1.1" },
                    { name: "aimDLL", agent: "Breach", rating: 0.98, kda: "1.0" }
                ],
                away: [
                    { name: "ip0TT", agent: "Jett", rating: 1.12, kda: "1.1" },
                    { name: "Glovee", agent: "Omen", rating: 1.05, kda: "1.0" },
                    { name: "mini", agent: "Sova", rating: 1.08, kda: "1.1" },
                    { name: "DeadInk", agent: "Cypher", rating: 1.00, kda: "1.0" },
                    { name: "TheNightCheater", agent: "Raze", rating: 1.10, kda: "1.1" }
                ]
            },
            homeAgentComp: ["Raze", "Cypher", "Breach", "Omen", "Gekko"],
            awayAgentComp: ["Neon", "Chamber", "Breach", "Omen", "Fade"],
            homePistolWin: 50,
            awayPistolWin: 50,
            homeAttackWin: 50,
            awayDefWin: 50
        }
    },

    // --- GAME CHANGERS (Women's League) ---
    {
        id: "v-gc-01",
        sport: "esports",
        game: "valorant",
        league: "Game Changers",
        home: "G2 Gozen",
        away: "Falcons Vega",
        time: new Date(Date.now() + 250000000).toISOString(),
        status: "pre",
        odds: { ms1: 1.30, ms2: 3.20 },
        data: {
            map: "Bind",
            homeWinRate: 88,
            awayWinRate: 60,
            ai_insight: "Game Changers'ın kraliçeleri G2 Gozen, unvanını korumak için sahada. mimi ve Petra'nın tecrübesi, Falcons'un genç yeteneklerine karşı ağır basıyor. G2 favori.",
            tactics: ["Yoru Surprise", "Viper Wall", "Aggressive Peek"],
            momentum: [70, 80, 75, 85, 90, 80, 90, 95, 90, 95],
            mapVeto: [
                { team: "G2", type: "Ban", map: "Breeze" },
                { team: "FV", type: "Ban", map: "Ascent" },
                { team: "G2", type: "Pick", map: "Bind" },
                { team: "FV", type: "Pick", map: "Lotus" },
                { team: "Decider", type: "Map", map: "Split" }
            ],
            recentForm: {
                home: ["W", "W", "W", "W", "W"],
                away: ["W", "L", "W", "W", "L"]
            },
            players: {
                home: [
                    { name: "mimi", agent: "Breach", rating: 1.25, kda: "1.4" },
                    { name: "Petra", agent: "Sova", rating: 1.15, kda: "1.2" },
                    { name: "roxi", agent: "Omen", rating: 1.10, kda: "1.1" },
                    { name: "Glance", agent: "Viper", rating: 1.05, kda: "1.0" },
                    { name: "rezq", agent: "Jett", rating: 1.20, kda: "1.3" }
                ],
                away: [
                    { name: "Mary", agent: "Chamber", rating: 1.18, kda: "1.2" },
                    { name: "L5", agent: "Omen", rating: 1.05, kda: "1.0" },
                    { name: "Toki", agent: "Skye", rating: 1.00, kda: "1.0" },
                    { name: "Cyph", agent: "Viper", rating: 1.08, kda: "1.1" },
                    { name: "Justina", agent: "Raze", rating: 1.10, kda: "1.1" }
                ]
            },
            homeAgentComp: ["Yoru", "Sova", "Brimstone", "Skye", "Gekko"],
            awayAgentComp: ["Jett", "Killjoy", "Viper", "Skye", "Omen"],
            homePistolWin: 85,
            awayPistolWin: 55,
            homeAttackWin: 80,
            awayDefWin: 55
        }
    },
    // --- EMEA CLASH (User Requested) ---
    {
        id: "v-clash-01",
        sport: "esports",
        game: "valorant",
        league: "EMEA Clash",
        home: "FUT Esports",
        away: "Joblife",
        time: new Date(Date.now() + 3600000).toISOString(), // Soon
        status: "pre",
        odds: { ms1: 1.45, ms2: 2.55 },
        data: {
            map: "Bind",
            homeWinRate: 75,
            awayWinRate: 55,
            ai_insight: "FUT Esports, cNed liderliğindeki yeni kadrosuyla EMEA Clash'in favorilerinden. Joblife ise Starxo gibi tecrübeli bir isme sahip olsa da, takım kimyası henüz FUT seviyesinde değil. Bind haritasında FUT'un savunma kurgusu kilidi açacaktır.",
            tactics: ["Slow Control", "cNed Operator", "Exec Heavy"],
            momentum: [60, 70, 80, 75, 85, 90, 80, 95, 85, 90],
            mapVeto: [
                { team: "FUT", type: "Ban", map: "Breeze" },
                { team: "JL", type: "Ban", map: "Ascent" },
                { team: "FUT", type: "Pick", map: "Bind" },
                { team: "JL", type: "Pick", map: "Lotus" },
                { team: "Decider", type: "Map", map: "Haven" }
            ],
            recentForm: {
                home: ["W", "W", "L", "W", "W"],
                away: ["W", "W", "W", "L", "W"]
            },
            players: {
                home: [
                    { name: "cNed", agent: "Jett", rating: 1.35, kda: "1.5" },
                    { name: "qRaxs", agent: "KAY/O", rating: 1.05, kda: "1.0" },
                    { name: "MrFaliN", agent: "Sova", rating: 1.10, kda: "1.1" },
                    { name: "AtaKaptan", agent: "Omen", rating: 1.15, kda: "1.2" },
                    { name: "yetujey", agent: "Killjoy", rating: 1.12, kda: "1.2" }
                ],
                away: [
                    { name: "Starxo", agent: "KAY/O", rating: 1.15, kda: "1.1" },
                    { name: "Wackie", agent: "Omen", rating: 1.05, kda: "1.0" },
                    { name: "Unfake", agent: "Sova", rating: 1.08, kda: "1.1" },
                    { name: "Jesse", agent: "Jett", rating: 1.12, kda: "1.2" },
                    { name: "Akuma", agent: "Killjoy", rating: 1.02, kda: "1.0" }
                ]
            },
            homeAgentComp: ["Jett", "KAY/O", "Sova", "Omen", "Killjoy"],
            awayAgentComp: ["Jett", "KAY/O", "Sova", "Omen", "Killjoy"],
            homePistolWin: 65,
            awayPistolWin: 45,
            homeAttackWin: 60,
            awayDefWin: 50
        }
    }
];

const LOL_MATCHES = [
    {
        id: "l-2001",
        sport: "esports",
        game: "lol",
        league: "LEC Winter",
        home: "G2 Esports",
        away: "MAD Lions",
        time: new Date().toISOString(),
        status: "pre",
        odds: { ms1: 1.25, ms2: 3.50 },
        data: {
            homeGoldDiff15: 1500, // 15. dk altın farkı ortalaması
            awayGoldDiff15: -200,
            homeBaronRate: 65,
            awayBaronRate: 40
        }
    }
];

// --- ULTRA ADVANCED VALORANT PREDICTION ENGINE ---

// Deterministik Rastgelelik (Sabit Sonuçlar İçin)
function detRand(seed) {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
        const char = seed.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    const x = Math.sin(hash) * 10000;
    return x - Math.floor(x);
}

// Modül 1: H2H ve Form Serisi
function calculateH2HAndForm(match) {
    let score = 50;
    const formH = match.data.recentForm?.home || ['W', 'W', 'W', 'L', 'L'];
    const formA = match.data.recentForm?.away || ['L', 'L', 'W', 'L', 'W'];
    
    const winRatioH = formH.filter(x => x === 'W').length / formH.length;
    const winRatioA = formA.filter(x => x === 'W').length / formA.length;
    
    // Form farkı
    score += (winRatioH - winRatioA) * 15; 
    
    // Galibiyet Serisi (Streak) Bonus
    if (formH.slice(0, 3).every(x => x === 'W')) score += 5;
    if (formA.slice(0, 3).every(x => x === 'W')) score -= 5;
    
    // YENİ: Gerçek H2H Kullanımı
    if (typeof AI_LEARNING !== 'undefined' && AI_LEARNING.data && AI_LEARNING.data.h2h) {
        const key = [match.home, match.away].sort().join('_vs_');
        const h2hRecord = AI_LEARNING.data.h2h[key];

        if (h2hRecord && h2hRecord.matches.length > 0) {
            let hWins = 0, aWins = 0;
            h2hRecord.matches.forEach(m => {
                if (m.winner === match.home) hWins++;
                else if (m.winner === match.away) aWins++;
            });

            const diff = hWins - aWins;
            score += diff * 3; // Her galibiyet farkı için 3 puan etki
        }
    }
    
    return { score, winRatioH, winRatioA };
}

// Modül 2: Harita Kazanma ve Veto Derinliği (Map Veto)
function analyzeMapVeto(match) {
    let score = 0;
    const hRate = match.data.homeWinRate || 50;
    const aRate = match.data.awayWinRate || 50;
    const evSahibi = match.home;
    const deplasman = match.away;
    
    // Direkt harita kazanma oranı farkı
    score += (hRate - aRate) * 0.3; // %10 fark = 3 puan
    
    // Gelişmiş Veto Simülatörü
    let map = match.data.map || "TBD";
    let hPick = false;

    if (map === "TBD" || map === "Bilinmiyor") {
        // TBD ise deterministik olarak bir harita seç
        const maps = ["Ascent", "Lotus", "Bind", "Sunset", "Haven", "Split", "Icebox", "Abyss"];
        
        // Takımın ismine ve hash'ine göre banlanacak haritalar
        const banH = maps[Math.floor(detRand(match.home + '_ban') * maps.length)];
        const banA = maps[Math.floor(detRand(match.away + '_ban') * maps.length)];
        
        let remaining = maps.filter(m => m !== banH && m !== banA);
        if (remaining.length === 0) remaining = maps;
        
        map = remaining[Math.floor(detRand(match.id + '_pick') * remaining.length)];
        match.data.map = map; // Güncelle ki diğer modüller (örn: Yorumcu) tutarlı kullansın
    }

    hPick = detRand(match.id + map + '_veto') > 0.5;
    if (hPick) score += 3; else score -= 3;
    
    return { score, map, hRate, aRate, hPick };
}

// Modül 3: Mikro-İstatistikler (First Blood & Clutch)
function evaluateMicroStats(match) {
    let score = 0;
    
    // YENİ: Gerçek VLR.gg Kazınmış Verileri (Eğer Yoksa Eski Mock Veriye Dön - Deterministik)
    let hFkpr = 0.52 + (detRand(match.id + '_fkprH') * 0.08); 
    let aFkpr = 0.46 + (detRand(match.id + '_fkprA') * 0.08);
    let hKast = 72 + (detRand(match.id + '_kastH') * 5);
    let aKast = 69 + (detRand(match.id + '_kastA') * 5);

    // Eğer esports-service.js'ten gelen gerçek takım verisi varsa onu kullan
    if (match.data.scrapedFkpr) {
        hFkpr = match.data.scrapedFkpr.home;
        aFkpr = match.data.scrapedFkpr.away;
    }
    if (match.data.scrapedKast) {
        hKast = match.data.scrapedKast.home;
        aKast = match.data.scrapedKast.away;
    }
    
    score += (hFkpr - aFkpr) * 50; // 0.10 fark = 5 puan
    score += (hKast - aKast) * 0.5; // %4 fark = 2 puan
    
    return { score, hFkpr, aFkpr, hKast, aKast };
}

// Modül 4: Meta Kompozisyon Sinerjisi (Meta Composition)
function evaluateMetaComposition(match) {
    let score = 0;
    let hAgents = match.data.homeAgentComp || [];
    let aAgents = match.data.awayAgentComp || [];
    
    // YENİ: Deterministik Mock Üretici (Eğer ajanlar boşsa)
    if (hAgents.length === 0 || aAgents.length === 0) {
        const duelists = ['Jett', 'Raze', 'Neon', 'Yoru'];
        const initiators = ['Sova', 'KAY/O', 'Skye', 'Fade', 'Breach'];
        const controllers = ['Omen', 'Viper', 'Astra', 'Brimstone'];
        const sentinels = ['Killjoy', 'Cypher', 'Chamber', 'Deadlock'];
        
        const generateComp = (seed) => {
            const comp = [];
            comp.push(duelists[Math.floor(detRand(seed + '_d') * duelists.length)]); // 1 Duelist
            comp.push(controllers[Math.floor(detRand(seed + '_c') * controllers.length)]); // 1 Controller
            comp.push(initiators[Math.floor(detRand(seed + '_i1') * initiators.length)]); // 1 Initiator
            comp.push(sentinels[Math.floor(detRand(seed + '_s') * sentinels.length)]); // 1 Sentinel
            // 5. Flex Pick (Rastgele rol)
            const flexPool = [...initiators, ...controllers, ...duelists];
            comp.push(flexPool[Math.floor(detRand(seed + '_flex') * flexPool.length)]);
            return comp;
        };

        if (hAgents.length === 0) {
            hAgents = generateComp(match.home);
            match.data.homeAgentComp = hAgents; // Save for UI
        }
        if (aAgents.length === 0) {
            aAgents = generateComp(match.away);
            match.data.awayAgentComp = aAgents; // Save for UI
        }
    }

    const countControllers = (comp) => comp.filter(a => ['Omen', 'Viper', 'Astra', 'Brimstone', 'Harbor'].includes(a)).length;
    const countInitiators = (comp) => comp.filter(a => ['Sova', 'KAY/O', 'Skye', 'Fade', 'Breach'].includes(a)).length;
    const countDuelists = (comp) => comp.filter(a => ['Jett', 'Raze', 'Reyna', 'Phoenix', 'Yoru', 'Neon', 'Iso'].includes(a)).length;
    
    // Çift kontrol veya çift öncü metası için bonus (+2)
    if (countControllers(hAgents) >= 2 || countInitiators(hAgents) >= 2) score += 3;
    if (countControllers(aAgents) >= 2 || countInitiators(aAgents) >= 2) score -= 3;
    
    // Fazla düellocu dezavantajı (Troll comp riski)
    if (countDuelists(hAgents) >= 3) score -= 4;
    if (countDuelists(aAgents) >= 3) score += 4;
    
    return { score };
}

// Modül 5: Dinamik M.I.N.D. Çıktıları
function generateDynamicAIInsight(h2h, mapData, micro, meta, evSahibi, deplasman, pick, matchId) {
    let scores = [
        { type: "Form", val: Math.abs(h2h.score - 50), isHome: h2h.score > 50 },
        { type: "Map", val: Math.abs(mapData.score), isHome: mapData.score > 0 },
        { type: "Micro", val: Math.abs(micro.score), isHome: micro.score > 0 }
    ];
    let isTbd = (!mapData.map || mapData.map === "TBD" || mapData.map === "Bilinmiyor");
    if (isTbd) {
        const mapScoreObj = scores.find(s => s.type === "Map");
        if (mapScoreObj) mapScoreObj.type = "MapTBD";
    }
    
    scores.sort((a, b) => b.val - a.val);
    const topFactor = scores[0];
    const favTeam = topFactor.isHome ? evSahibi : deplasman;
    const weakTeam = topFactor.isHome ? deplasman : evSahibi;
    
    const favRate = topFactor.isHome ? mapData.hRate : mapData.aRate;
    const weakRate = topFactor.isHome ? mapData.aRate : mapData.hRate;
    const favKast = topFactor.isHome ? micro.hKast : micro.aKast;
    const weakKast = topFactor.isHome ? micro.aKast : micro.hKast;
    const favFkpr = topFactor.isHome ? micro.hFkpr : micro.aFkpr;
    const weakFkpr = topFactor.isHome ? micro.aFkpr : micro.hFkpr;
    
    const popularMaps = ["Ascent", "Lotus", "Bind", "Sunset", "Haven", "Split", "Icebox"];
    const currentMap = isTbd ? popularMaps[Math.floor(detRand(matchId + '_rndmap') * popularMaps.length)] : mapData.map;
    
    // Seeded random pick
    const randomPick = (arr, salt) => arr[Math.floor(detRand(matchId + salt) * arr.length)];
    
    // --- ŞABLON HAVUZU (LEGO PARÇALARI) ---
    const intros = [
        "M.I.N.D Analizi:", "Veri Laboratuvarı Çıktısı:", "Algoritma Taraması:", "Sistem Raporu:", "Maç Öncesi Taktiksel Özet:"
    ];

    const openingTexts = [
        `Elimizdeki canlı verilere göre ${favTeam} ekibi kağıt üzerinde ağır basıyor.`,
        `İki taraf arasındaki makro savaşta ibre şimdilik ${favTeam}'den yana çevrilmiş durumda.`,
        `Gözler ${favTeam} üzerinde olacak, rakibine kıyasla çok daha istikrarlı bir görüntü çiziyorlar.`,
        `${favTeam}'in istatistiksel üstünlüğünün Vadi'de nasıl body-block'lanacağı büyük bir merak konusu.`,
        `Tüm rüzgar ${favTeam} yelkenlerini dolduruyor ancak ${weakTeam}'in anti-strat yeteneği sürpriz yapabilir.`
    ];

    const middleTexts = {
        Form: [
            `Son haftalardaki hatasız (flawless) gidişatları rakiplerine korku salıyor.`,
            `${favTeam}, özellikle son serilerindeki kusursuz re-take organizasyonu ile ön plana çıktı.`,
            `Takımın genel form eğrisinde inanılmaz bir yukarı yönlü momentum var.`,
            `${weakTeam}'in bu şampiyonluk serisini durdurması için mental olarak maçtan kopmaması en kritik şart.`
        ],
        Map: [
            `Özellikle ${currentMap} haritasındaki %${favRate} gibi canavarca bir kazanma oranları mevcut.`,
            `${favTeam}, ${currentMap} chokepoint rotasyonlarında ${weakTeam} ekibine adeta nefes aldırmıyor.`,
            `Taraflar veto ekranında ${currentMap} haritasını açık bırakırsa, ${favTeam} maça 1-0 önde başlar.`,
            `${currentMap} özelindeki kusursuz default yerleşimleri, onlara istikrarlı bir %${favRate} başarısı getirdi.`
        ],
        MapTBD: [
            `Veto aşamasında harita ne gelirse gelsin, harita havuzlarının derinliği onlara muazzam bir esneklik sağlıyor.`,
            `Taktiksel derinlikleri çok fazla, harita bazlı zayıflık yaşamak yerine oyun planlarını herkese kabul ettirebiliyorlar.`,
            `Veto esnekliği onlara %${favRate} bandında bir genel win-rate (kazanma oranı) getiriyor.`,
            `Serilerdeki adaptasyon hızları sayesinde, en sevilmeyen kompozisyonlarda bile ayakta kalıyorlar.`
        ],
        Micro: [
            `Bireysel mekanikler ve takas (trade) potansiyelinde (%${favKast.toFixed(1)} KAST) muazzam bir güven veriyorlar.`,
            `Sadece taktiksel zekalarıyla değil, %${favFkpr.toFixed(2)}'lik Entry (İlk kan) agresyonuyla da haritayı domine ediyorlar.`,
            `Özellikle site girişlerindeki savunma kurgularında (crossfire) asla ama asla açık vermiyorlar.`,
            `İzole 1v1 düellolara zorlandıklarında bile %${favKast.toFixed(1)} verimlilikle rauntları kendi taraflarına çektiklerini görüyoruz.`
        ]
    };

    const conclusions = [
        `Eğer ${weakTeam} ilk tabanca rauntlarını alıp ekonomiyi kıramazsa, bu maç hızlı ve acımasız biter.`,
        `Beklentimiz, disiplinli taktiksel dominasyonun kolay bir galibiyet getirmesi yönünde.`,
        `Özellikle B bölgesi savunma kurguları maçın gerçek kaderini tayin edecektir.`,
        `${weakTeam}'in yapacağı en ufak bir overstep (gereksiz agresyon) anında cezalandırılacaktır.`,
        `Bireysel clutch performansları skoru zaman zaman yaklaştırsa da, takım oyunu sonunda galip gelecektir.`
    ];

    const dominations = [
        `M.I.N.D Uyarısı (Kusursuz Fırtına): Saf bir dominasyon riski görüyoruz. ${favTeam}, ${currentMap} (%${favRate}) haritasındaki gücünü %${favKast.toFixed(1)} KAST (İnanılmaz Trade yüzdesi) istatistiğiyle birleştirdiğinde adeta etten bir duvar örüyor. ${weakTeam}'in hayatta kalmak için mucizelere ihtiyacı var.`,
        `M.I.N.D Uyarısı (Kusursuz Fırtına): Bir veri anomalisiyle karşı karşıyayız. ${favTeam}'in ${currentMap} yerleşimi ve kusursuz takas mekanikleri (%${favKast.toFixed(1)} KAST), rakibin tüm oyunu yavaşlatma (default) çabalarını çürütecek.`
    ];

    let insight;
    let reason;

    // Mutlak Hegemonya Durumu (Dominance)
    if (favRate > 75 && favKast > 75) {
        insight = randomPick(dominations, '_dom');
        reason = "Taktiksel ve Mekanik Hegemonya";
    } else {
        // Hata 2 Çözümü: Sadece belirlenen kazananı öven cümleler seç!
        const win1 = pick.includes('1');
        
        // Giriş cümlesi - Favori tarafı belirler
        const lockedIntros = [
            win1 ? `${evSahibi}, harita kontrolünü ve erken aşama skor avantajını mükemmel kullanıyor.` : `${deplasman}, rakibinin zayıf noktalarını inanılmaz bir hızla cezalandırıyor.`,
            win1 ? `${evSahibi}'nin agresif ve baskılı oyunu, rakip üzerinde devasa bir mental üstünlük kuruyor.` : `${deplasman}'ın esnek taktikleri ve kırılmaz psikolojisi, maçın kaderini belirliyor.`,
            win1 ? `${evSahibi}, makro oyun bilgisiyle adeta bir satranç ustası gibi oynuyor.` : `${deplasman}, baskı altında bile kusursuz kararlar alarak rakibinin oyun planını paramparça ediyor.`
        ];
        
        // Gelişme cümlesi - Mikro ve Meta durumuna göre
        const lockedBodies = [
            win1 ? `KAST yüzdelerindeki stabilite ve skor potansiyeli, turun her anında ağır basıyor.` : `Clutch anlarındaki inanılmaz performansı, rakip ekonomiyi yerle bir ediyor.`,
            win1 ? `Mevcut ajan kompozisyonu ${evSahibi} için adeta biçilmiş kaftan; rotasyon hızları ve trade skorları kusursuz.` : `${deplasman}'ın sürpriz taktikleri ve dominasyonu haritayı kilitlemelerini sağlıyor.`,
            win1 ? `First-blood (ilk kan) alma konusundaki açgözlülüğü, rakibin haritaya yayılmasını imkansız kılıyor.` : `Rakibin hamlelerini önceden okuyarak tuzak kurmada tam bir uzmanlığa sahipler.`
        ];
        
        // Sonuç cümlesi - Kesinlik
        const lockedConclusions = [
            win1 ? `Sonuç olarak ${evSahibi}, momentumu elinden bırakmayacak ve galibiyete uzanacak.` : `Sonuçta ${deplasman}'ın soğukkanlılığı onlara galibiyeti getirecek yegane faktör olacak.`,
            win1 ? `Bu şartlar altında hata yapması çok zor, net bir zafer öngörüyoruz.` : `Tüm veriler rakibi taktiksel olarak alt edeceğine işaret ediyor.`,
            win1 ? `Eğer devasa bir şanssızlık olmazsa, bu karşılaşmadan zaferle ayrılan taraf onlar olacak.` : `Tecrübeleri, onları bu seride galibiyete ulaştıracak en kilit nokta.`
        ];

        insight = `${randomPick(lockedIntros, '_in')} ${randomPick(lockedBodies, '_bd')} ${randomPick(lockedConclusions, '_cn')}`;
        
        switch (topFactor.type) {
            case "Form": reason = "Form Serisi ve Momentum Avantajı"; break;
            case "Map": reason = `Harita Uzmanlığı ve Makro Kontrol (${currentMap})`; break;
            case "MapTBD": reason = "Geniş Veto ve Adaptasyon Gücü"; break;
            case "Micro": reason = "Mekanik Yetenek ve Kusursuz Trade"; break;
            default: reason = "Genel İstatistik Üstünlüğü";
        }
    }
    
    return { insight, reason };
}

function analyzeValorant(match) {
    // 1. Modülleri Çalıştır
    const h2hData = calculateH2HAndForm(match); // 50 tabanlı
    const mapData = analyzeMapVeto(match);      // 0 tabanlı
    const microData = evaluateMicroStats(match);  // 0 tabanlı
    const metaData = evaluateMetaComposition(match); // 0 tabanlı
    
    // Toplam Skoru Birleştir
    const finalScore = h2hData.score + mapData.score + microData.score + metaData.score;
    let confidence = Math.min(95, Math.max(30, Math.abs(finalScore - 50) + 50));
    
    let pick = "1 Kazanır";
    if (finalScore < 48) pick = "2 Kazanır";
    
    // 2. Dinamik insight (Yorumcu Çıktısı)
    const mind = generateDynamicAIInsight(h2hData, mapData, microData, metaData, match.home, match.away, pick, match.id);
    
    return {
        final: {
            pick: pick,
            confidence: Math.round(confidence),
            reason: mind.reason,
            learningNote: mind.insight
        },
        stats: {
            map: match.data.map || "Bilinmiyor",
            hWin: mapData.hRate,
            aWin: mapData.aRate,
            hAgent: match.data.homeAgentComp || [],
            aAgent: match.data.awayAgentComp || [],
            players: match.data.players || {},
            hPistol: match.data.homePistolWin || 50,
            aPistol: match.data.awayPistolWin || 50,
            hAtk: match.data.homeAttackWin || 50,
            aDef: match.data.awayDefWin || 50,
            // Yeni Micro stat verileri (Arayüzde göstermek için)
            advanced: {
                hFkpr: microData.hFkpr.toFixed(2),
                aFkpr: microData.aFkpr.toFixed(2),
                hKast: microData.hKast.toFixed(1),
                aKast: microData.aKast.toFixed(1),
                hMeta: Math.round(75 + metaData.score),
                aMeta: Math.round(75 - metaData.score),
                aiHighlight: mind.insight
            }
        }
    };
}

function analyzeLoL(match) {
    let pick = "1 Kazanır"; // G2 her zaman kazanır mantığı :)
    let score = 70;
    let reason = "Altın farkı üstünlüğü";

    if (match.data.homeGoldDiff15 > 1000) {
        score += 10;
        reason = "Erken oyunda (15dk) büyük altın farkı yaratıyor";
    }

    return {
        final: {
            pick: pick,
            confidence: 85,
            reason: reason,
            learningNote: "Mock Veri"
        },
        stats: {
            goldDiff: match.data.homeGoldDiff15,
            baron: match.data.homeBaronRate
        }
    };
}

module.exports = {
    VALORANT_MATCHES,
    LOL_MATCHES,
    analyzeValorant,
    analyzeLoL
};
