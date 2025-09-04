class ApiService {
    constructor() {
        this.dataDragonBaseUrl = 'https://ddragon.leagueoflegends.com/cdn';
        this.currentVersion = '14.18.1';
        this.championDataUrl = `${this.dataDragonBaseUrl}/${this.currentVersion}/data/pt_BR/champion.json`;
        
        this.championCache = null;
        this.statsCache = new Map();
        
        this.init();
    }

    async init() {
        try {
            await this.loadCurrentVersion();
            await this.loadChampionData();
        } catch (error) {
            console.warn('Erro ao inicializar API Service:', error);
        }
    }

    async loadCurrentVersion() {
        try {
            const response = await fetch('https://ddragon.leagueoflegends.com/api/versions.json');
            const versions = await response.json();
            this.currentVersion = versions[0];
            
            this.championDataUrl = `${this.dataDragonBaseUrl}/${this.currentVersion}/data/pt_BR/champion.json`;
            
            console.log('Versão atual do LoL:', this.currentVersion);
        } catch (error) {
            console.warn('Usando versão padrão devido ao erro:', error);
        }
    }

    async loadChampionData() {
        if (this.championCache) return this.championCache;

        try {
            const response = await fetch(this.championDataUrl);
            const data = await response.json();
            this.championCache = data.data;
            
            console.log('Dados dos campeões carregados:', Object.keys(this.championCache).length, 'campeões');
            return this.championCache;
        } catch (error) {
            console.error('Erro ao carregar dados dos campeões:', error);
            return null;
        }
    }

    getChampionApiId(championName) {
        const nameMapping = {
            'Chogath': 'Chogath',
            'Dr. Mundo': 'DrMundo',
            'Ksante': 'KSante',
            'Tahm Kench': 'TahmKench',
            'Wukong': 'MonkeyKing',
            'Ambessa': 'Ambessa',
            'Aurora': 'Aurora',
            'Yunara': 'Yunara'
        };
        
        return nameMapping[championName] || championName;
    }

    getChampionImageUrl(championKey, imageType = 'square') {
        const localChampions = ['Yunara'];
        
        if (localChampions.includes(championKey)) {
            return `assets/champions/${championKey.toLowerCase()}.png`;
        }
        
        const apiId = this.getChampionApiId(championKey);
        
        const types = {
            square: 'square',
            loading: 'loading',
            splash: 'splash'
        };
        
        const type = types[imageType] || 'square';
        
        if (type === 'square') {
            return `${this.dataDragonBaseUrl}/${this.currentVersion}/img/champion/${apiId}.png`;
        } else if (type === 'loading') {
            return `${this.dataDragonBaseUrl}/img/champion/loading/${apiId}_0.jpg`;
        } else if (type === 'splash') {
            return `${this.dataDragonBaseUrl}/img/champion/splash/${apiId}_0.jpg`;
        }
    }

    async getMatchupStats(jaxVsChampion) {
        if (this.statsCache.has(jaxVsChampion)) {
            return this.statsCache.get(jaxVsChampion);
        }

        const mockStats = this.generateMockStats(jaxVsChampion);
        
        this.statsCache.set(jaxVsChampion, mockStats);
        
        return mockStats;
    }

    generateMockStats(championKey) {
        const baseStats = {
            'Aatrox': { winRate: 52.3, banRate: 8.7, difficulty: 'medium', popularityRank: 15 },
            'Ambessa': { winRate: 49.2, banRate: 8.3, difficulty: 'hard', popularityRank: 28 },
            'Camille': { winRate: 48.9, banRate: 12.4, difficulty: 'hard', popularityRank: 8 },
            'Darius': { winRate: 45.2, banRate: 15.8, difficulty: 'hard', popularityRank: 3 },
            'Fiora': { winRate: 49.7, banRate: 6.3, difficulty: 'extreme', popularityRank: 12 },
            'Garen': { winRate: 58.4, banRate: 2.1, difficulty: 'easy', popularityRank: 25 },
            'Irelia': { winRate: 47.1, banRate: 18.9, difficulty: 'extreme', popularityRank: 5 },
            'Malphite': { winRate: 62.7, banRate: 1.4, difficulty: 'easy', popularityRank: 32 },
            'Nasus': { winRate: 55.8, banRate: 4.2, difficulty: 'medium', popularityRank: 18 },
            'Renekton': { winRate: 51.3, banRate: 7.9, difficulty: 'medium', popularityRank: 16 },
            'Riven': { winRate: 46.8, banRate: 11.2, difficulty: 'extreme', popularityRank: 9 },
            'Wukong': { winRate: 51.7, banRate: 6.8, difficulty: 'medium', popularityRank: 22 },
            'Yunara': { winRate: 53.1, banRate: 4.7, difficulty: 'medium', popularityRank: 35 }
        };

        const championStats = baseStats[championKey] || {
            winRate: 48 + Math.random() * 8,
            banRate: Math.random() * 20,
            difficulty: ['easy', 'medium', 'hard', 'extreme'][Math.floor(Math.random() * 4)],
            popularityRank: Math.floor(Math.random() * 40) + 1
        };

        return {
            winRate: championStats.winRate.toFixed(1),
            banRate: championStats.banRate.toFixed(1),
            difficulty: championStats.difficulty,
            popularityRank: championStats.popularityRank,
            gamesPlayed: Math.floor(Math.random() * 50000) + 10000,
            averageGameLength: `${Math.floor(28 + Math.random() * 8)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
            lastUpdated: new Date().toLocaleDateString('pt-BR')
        };
    }

    async getChampionDetails(championKey) {
        await this.loadChampionData();
        
        const apiId = this.getChampionApiId(championKey);
        
        if (!this.championCache || !this.championCache[apiId]) {
            return null;
        }

        const champion = this.championCache[apiId];
        const stats = await this.getMatchupStats(championKey);

        return {
            ...champion,
            imageUrl: this.getChampionImageUrl(championKey),
            splashUrl: this.getChampionImageUrl(championKey, 'splash'),
            stats: stats
        };
    }

    getTopLaneChampions() {
        const topLaneChampions = [
            'Aatrox', 'Akali', 'Akshan', 'Ambessa', 'Aurora',
            'Camille', 'Cassiopeia', 'Chogath', 'Darius', 'Dr. Mundo',
            'Fiora', 'Gangplank', 'Garen', 'Gnar', 'Gragas',
            'Gwen', 'Heimerdinger', 'Illaoi', 'Irelia', 'Jayce',
            'Karma', 'Kayle', 'Kennen', 'Kled', 'Ksante',
            'Lulu', 'Malphite', 'Maokai', 'Mordekaiser', 'Nasus',
            'Olaf', 'Ornn', 'Pantheon', 'Poppy', 'Quinn',
            'Renekton', 'Rengar', 'Riven', 'Rumble', 'Ryze',
            'Sett', 'Shen', 'Shyvana', 'Singed', 'Sion',
            'Swain', 'Sylas', 'Tahm Kench', 'Teemo', 'Trundle',
            'Tryndamere', 'Udyr', 'Urgot', 'Vayne', 'Vladimir',
            'Volibear', 'Warwick', 'Wukong', 'Yasuo', 'Yone',
            'Yorick', 'Yunara', 'Zac'
        ];

        return topLaneChampions;
    }
}

window.apiService = new ApiService();
