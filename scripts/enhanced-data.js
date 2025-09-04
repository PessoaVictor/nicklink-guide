class GameDataManager {
    constructor() {
        this.staticMatchupData = this.initStaticData();
        this.dynamicData = new Map();
        this.isLoading = false;
    }

    initStaticData() {
        return {
            'Aatrox': {
                tips: "Evite trades longos no early game. Use Q para dodgear Q3 dele.",
                strategy: "Jogue safe até Trinity Force, depois pode trocar.",
                keyPoints: [
                    "Abuse do range do Jax E vs auto ataques",
                    "Não troque quando ele estiver com Q carregado",
                    "Compre Executioner's Calling se necessário"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
                    situational: ["Executioner's Calling", "Mercury's Treads"]
                }
            },
            'Camille': {
                tips: "Cuidado com o gank setup dela com E. Use E quando ela usar W.",
                strategy: "Trade curto e recue. Não deixe ela fazer combo completo.",
                keyPoints: [
                    "Dodge do W dela é crucial",
                    "Não fique perto da parede quando ela tiver E",
                    "Use E para cancelar o segundo Q dela"
                ],
                runes: {
                    primary: "Conqueror", 
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Randuin's Omen"],
                    situational: ["Ninja Tabi", "Thornmail"]
                }
            },
            'Darius': {
                tips: "Nunca troque se estiver com stacks de passiva. Mantenha distância.",
                strategy: "Farm safe, espere gank. Só engage se ele errar pull.",
                keyPoints: [
                    "Nunca chase Darius com baixa vida",
                    "Compre Phage early para kiting",
                    "Use E para dodge pull dele"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
                    situational: ["Ninja Tabi", "Randuin's Omen"]
                }
            },
            'Fiora': {
                tips: "Use E quando ela usar W. Cuidado com vitals no early.",
                strategy: "Trade pattern: Q+W+E e recue. Não deixe ela completar combo.",
                keyPoints: [
                    "Timing do E é crucial contra W dela",
                    "Posicione-se para esconder vitals",
                    "Compre Bramble Vest early"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Randuin's Omen", "Sterak's Gage"],
                    situational: ["Bramble Vest", "Ninja Tabi"]
                }
            },
            'Garen': {
                tips: "Matchup fácil. Abuse do early game e zone ele do farm.",
                strategy: "Trade sempre que possível. Você vence em todos os momentos.",
                keyPoints: [
                    "Free matchup, abuse desde level 1",
                    "Pode buildar mais ofensivo",
                    "Zone ele da wave"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Domination"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Black Cleaver"],
                    situational: ["Berserker's Greaves", "Wit's End"]
                }
            },
            'Irelia': {
                tips: "Cuidado com os minions baixos. Use E quando ela dashar.",
                strategy: "Não deixe ela stackar passiva. Trade curto com Q+W.",
                keyPoints: [
                    "Clear os minions baixos",
                    "Não fique perto de minions quando ela tiver Q",
                    "Compre Bramble Vest"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Randuin's Omen", "Sterak's Gage"],
                    situational: ["Bramble Vest", "Ninja Tabi"]
                }
            },
            'Malphite': {
                tips: "Matchup super fácil. Build AD e domine completamente.",
                strategy: "All-in sempre. Ele não pode fazer nada contra você.",
                keyPoints: [
                    "Matchup gratuito",
                    "Build full damage",
                    "Dive é possível"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Domination"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Wit's End"],
                    situational: ["Berserker's Greaves", "Blade of the Ruined King"]
                }
            },
            'Nasus': {
                tips: "Freeze a wave e zone ele. Não deixe ele farmar Q.",
                strategy: "Domine early game. Faça proxy se necessário.",
                keyPoints: [
                    "Controle de wave é crucial",
                    "Não deixe ele farmar livre",
                    "Termine o jogo rápido"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Domination"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Black Cleaver"],
                    situational: ["Berserker's Greaves", "Mortal Reminder"]
                }
            },
            'Renekton': {
                tips: "Cuidado com fury bar cheio. Use E para escapar do combo.",
                strategy: "Trade quando ele não tiver fury. Scale para late game.",
                keyPoints: [
                    "Monitor fury bar dele",
                    "Não trade quando ele tiver 50+ fury",
                    "Você escala melhor"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
                    situational: ["Ninja Tabi", "Randuin's Omen"]
                }
            },
            'Riven': {
                tips: "Use E para cancelar o combo dela. Trade em cooldowns.",
                strategy: "Espere ela gastar Q's, então engage com Q+E.",
                keyPoints: [
                    "Timing do E é tudo",
                    "Não deixe ela fazer combo completo",
                    "Compre Ninja Tabi"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Randuin's Omen"],
                    situational: ["Ninja Tabi", "Death's Dance"]
                }
            },
            'Rengar': {
                difficulty: "hard",
                winRate: 46,
                banRate: 8,
                tips: "Cuidado com bushes. Use E quando ele pular. Mantenha wards.",
                strategy: "Controle de visão é crucial. Não fique sozinho perto de bushes.",
                keyPoints: [
                    "Ward bushes sempre",
                    "Não chase em jungle",
                    "Use E para cancelar o pulo dele"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
                    situational: ["Ninja Tabi", "Guardian Angel"]
                }
            },
            'Yasuo': {
                difficulty: "hard",
                winRate: 44,
                banRate: 35,
                tips: "Não fique perto de minions. Use E para dodge tornado.",
                strategy: "Trade curto após ele gastar Q3. Cuidado com o windwall.",
                keyPoints: [
                    "Não deixe ele stackar Q em você",
                    "Clear minions baixos",
                    "Compre Ninja Tabi early"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Randuin's Omen", "Sterak's Gage"],
                    situational: ["Ninja Tabi", "Thornmail"]
                }
            },
            'Yone': {
                difficulty: "hard",
                winRate: 48,
                banRate: 25,
                tips: "Use E quando ele voltar do E dele. Cuidado com o Q3.",
                strategy: "Pune quando ele usar E agressivamente. Dodge Q3 com seu E.",
                keyPoints: [
                    "Timing do E é crucial",
                    "Não chase quando ele tiver E",
                    "Focus em farm early"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Force of Nature"],
                    situational: ["Mercury's Treads", "Wit's End"]
                }
            },
            'Swain': {
                difficulty: "hard",
                winRate: 42,
                banRate: 12,
                tips: "Dodge E dele a todo custo. Use Q+E para all-in.",
                strategy: "All-in quando ele errar E. Compre MR cedo.",
                keyPoints: [
                    "Não seja puxado pelo E",
                    "Compre Wit's End early",
                    "All-in level 2-3"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Wit's End", "Sterak's Gage"],
                    situational: ["Mercury's Treads", "Force of Nature"]
                }
            },
            'Ryze': {
                difficulty: "extreme",
                winRate: 35,
                banRate: 6,
                tips: "Matchup muito difícil. Farm safe e peça gank.",
                strategy: "Sobreviva early game. Scale para mid/late game.",
                keyPoints: [
                    "Não trade early",
                    "Compre MR cedo",
                    "Peça gank do jungle"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Wit's End", "Force of Nature"],
                    situational: ["Mercury's Treads", "Spirit Visage"]
                }
            },
            'Ambessa': {
                difficulty: "medium",
                winRate: 55,
                banRate: 15,
                tips: "Cuidado com os dashes dela. Use E para cancelar combo.",
                strategy: "Trade quando ela gastar Q's. Não deixe ela completar combo.",
                keyPoints: [
                    "Monitor energy dela",
                    "Use E defensivamente",
                    "Trade em cooldowns"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
                    situational: ["Ninja Tabi", "Randuin's Omen"]
                }
            },
            'Heimerdinger': {
                difficulty: "hard",
                winRate: 38,
                banRate: 4,
                tips: "Foque nas torretas dele. Use Q+E para clear them.",
                strategy: "Clear torretas e farm safe. All-in quando ele não tiver setup.",
                keyPoints: [
                    "Destrua torretas primeiro",
                    "Não chase entre torretas",
                    "Peça gank quando ele pushear"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Wit's End", "Sterak's Gage"],
                    situational: ["Mercury's Treads", "Force of Nature"]
                }
            },
            'Karma': {
                difficulty: "easy",
                winRate: 72,
                banRate: 2,
                tips: "Dodge Q dela. All-in quando ela gastar escudo.",
                strategy: "Trade agressivo early. Ela é fraca sem habilidades.",
                keyPoints: [
                    "Dodge Q empowered",
                    "All-in após ela usar escudo",
                    "Compre MR se necessário"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Wit's End"],
                    situational: ["Mercury's Treads", "Force of Nature"]
                }
            },
            'Yorick': {
                difficulty: "medium",
                winRate: 58,
                banRate: 8,
                tips: "Mate os minions dele. Não fique trappado na cage.",
                strategy: "Clear ghouls sempre. Trade quando ele não tiver minions.",
                keyPoints: [
                    "Foque nos ghouls primeiro",
                    "Não ignore maiden",
                    "Use E para escapar da cage"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
                    situational: ["Ninja Tabi", "Randuin's Omen"]
                }
            },
            'Sylas': {
                difficulty: "hard",
                winRate: 45,
                banRate: 18,
                tips: "Cuidado com chains dele. Use E para dodge segunda parte.",
                strategy: "Trade curto após ele gastar E. Não deixe ele heal.",
                keyPoints: [
                    "Dodge segunda parte do E",
                    "Compre Grievous Wounds",
                    "Trade em cooldowns"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Thornmail"],
                    situational: ["Mercury's Treads", "Force of Nature"]
                }
            },
            'Lulu': {
                difficulty: "easy",
                winRate: 85,
                banRate: 1,
                tips: "All-in sempre. Ela não pode fazer nada contra você.",
                strategy: "Domine completamente. Build damage e termine rápido.",
                keyPoints: [
                    "Free matchup",
                    "All-in level 1",
                    "Build ofensivo"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Domination"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Wit's End"],
                    situational: ["Berserker's Greaves", "Blade of the Ruined King"]
                }
            },
            'Dr. Mundo': {
                difficulty: "medium",
                winRate: 62,
                banRate: 14,
                tips: "Compre Grievous Wounds. Trade longo funciona bem.",
                strategy: "Sustained trades são bons. Ele não pode burst você.",
                keyPoints: [
                    "Compre anti-heal",
                    "Trade longo",
                    "Você escala melhor"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Thornmail", "Sterak's Gage"],
                    situational: ["Mercury's Treads", "Spirit Visage"]
                }
            },
            'Tahm Kench': {
                difficulty: "medium",
                winRate: 54,
                banRate: 12,
                tips: "Não deixe ele stackar passiva. Trade curto.",
                strategy: "Kite com Q. Não fique perto quando ele tiver stacks.",
                keyPoints: [
                    "Monitor stacks da passiva",
                    "Kite com Q",
                    "Não all-in com baixa vida"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
                    situational: ["Mercury's Treads", "Wit's End"]
                }
            },
            'Trundle': {
                difficulty: "easy",
                winRate: 68,
                banRate: 5,
                tips: "Não fique no pilar dele. Use E para escapar slow.",
                strategy: "Trade quando ele não tiver W. Você vence early.",
                keyPoints: [
                    "Evite ficar no pilar",
                    "Trade sem W dele",
                    "Domine early game"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
                    situational: ["Ninja Tabi", "Randuin's Omen"]
                }
            },
            'Volibear': {
                difficulty: "medium",
                winRate: 56,
                banRate: 11,
                tips: "Cuidado com stun dele. Kite quando ele usar R.",
                strategy: "Trade curto. Não deixe ele completar combo.",
                keyPoints: [
                    "Dodge stun dele",
                    "Kite durante R",
                    "Trade em cooldowns"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
                    situational: ["Mercury's Treads", "Randuin's Omen"]
                }
            },
            'Shyvana': {
                difficulty: "easy",
                winRate: 74,
                banRate: 3,
                tips: "Cuidado com forma de dragão. Trade agressivo em forma humana.",
                strategy: "Domine quando ela não tiver R. Escale para late.",
                keyPoints: [
                    "Pune forma humana",
                    "Respect forma dragão",
                    "Trade em early game"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
                    situational: ["Mercury's Treads", "Force of Nature"]
                }
            },
            'Udyr': {
                difficulty: "medium",
                winRate: 59,
                banRate: 7,
                tips: "Kite com Q. Não deixe ele grudar em você.",
                strategy: "Mantenha distância. Use mobilidade para kitar.",
                keyPoints: [
                    "Kite sempre",
                    "Use Q para slow",
                    "Não deixe ele all-in"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Randuin's Omen"],
                    situational: ["Ninja Tabi", "Death's Dance"]
                }
            },
            'Zac': {
                difficulty: "medium",
                winRate: 61,
                banRate: 9,
                tips: "Dodge E dele. Pise nos blobs para reduzir cooldowns.",
                strategy: "Farm safe early. All-in quando ele errar E.",
                keyPoints: [
                    "Step nos blobs",
                    "Dodge E crucial",
                    "Trade após cooldowns"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Wit's End", "Sterak's Gage"],
                    situational: ["Mercury's Treads", "Force of Nature"]
                }
            },
            'Aurora': {
                difficulty: "hard",
                winRate: 43,
                banRate: 22,
                tips: "Cuidado com R dela. Use E para escapar do combo.",
                strategy: "Trade curto. Não deixe ela completar full combo.",
                keyPoints: [
                    "Respect R dela",
                    "Trade defensivo",
                    "Compre MR early"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Resolve"
                },
                items: {
                    core: ["Trinity Force", "Wit's End", "Sterak's Gage"],
                    situational: ["Mercury's Treads", "Force of Nature"]
                }
            },
            'Yunara': {
                difficulty: "easy",
                winRate: 95,
                banRate: 0,
                tips: "Free matchup impossível. Ela não deveria estar top.",
                strategy: "One-shot. Literalmente impossível perder.",
                keyPoints: [
                    "Free win",
                    "All-in sempre",
                    "Build full damage"
                ],
                runes: {
                    primary: "Hail of Blades",
                    secondary: "Domination"
                },
                items: {
                    core: ["Trinity Force", "Blade of the Ruined King", "Wit's End"],
                    situational: ["Berserker's Greaves", "Guinsoo's Rageblade"]
                }
            },
            'Wukong': {
                difficulty: "medium",
                winRate: 52,
                banRate: 7,
                tips: "Fique atento ao clone dele (W). Quando ele usar o Q + AA, recue para não levar o combo completo.",
                strategy: "Mantenha distância quando ele estiver com R disponível. Use wards para evitar ganks já que ele tem boa mobilidade.",
                keyPoints: [
                    "Cuidado com o clone (W)",
                    "Evite lutas prolongadas quando ele tiver R",
                    "Compre resistência mágica se ele estiver forte",
                    "Ward bastante - ele pode escapar/engage facilmente"
                ],
                runes: {
                    primary: "Conqueror",
                    secondary: "Domination"
                },
                items: {
                    core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
                    situational: ["Plated Steelcaps", "Maw of Malmortius"]
                }
            }
        };
    }

    async getMatchupData(championKey) {
        try {
            let dynamicData = null;
            if (window.apiService) {
                dynamicData = await window.apiService.getChampionDetails(championKey);
            }

            const staticData = this.staticMatchupData[championKey] || {
                tips: "Matchup em análise. Dados em breve!",
                strategy: "Aguarde análises detalhadas do NickLink.",
                keyPoints: ["Em desenvolvimento"],
                runes: { primary: "Conqueror", secondary: "Resolve" },
                items: { core: ["Trinity Force"], situational: [] }
            };

            return {
                name: championKey,
                ...(dynamicData ? {
                    imageUrl: dynamicData.imageUrl,
                    splashUrl: dynamicData.splashUrl,
                    title: dynamicData.title,
                    winRate: dynamicData.stats.winRate,
                    banRate: dynamicData.stats.banRate,
                    difficulty: dynamicData.stats.difficulty,
                    popularityRank: dynamicData.stats.popularityRank,
                    gamesPlayed: dynamicData.stats.gamesPlayed,
                    lastUpdated: dynamicData.stats.lastUpdated
                } : {
                    imageUrl: window.apiService ? window.apiService.getChampionImageUrl(championKey) : `./assets/champions/${championKey.toLowerCase()}.png`,
                    winRate: staticData.winRate ? staticData.winRate.toString() : '50.0',
                    banRate: staticData.banRate ? staticData.banRate.toString() : '5.0',
                    difficulty: staticData.difficulty || 'medium',
                    lastUpdated: new Date().toLocaleDateString('pt-BR')
                }),
                ...staticData
            };
        } catch (error) {
            console.error('Erro ao buscar dados do matchup:', error);
            return this.getFallbackData(championKey);
        }
    }

    getFallbackData(championKey) {
        return {
            name: championKey,
            imageUrl: window.apiService ? window.apiService.getChampionImageUrl(championKey) : `./assets/champions/${championKey.toLowerCase()}.png`,
            winRate: '50.0',
            banRate: '5.0',
            difficulty: 'medium',
            tips: "Dados temporariamente indisponíveis.",
            strategy: "Análise em andamento.",
            keyPoints: ["Aguarde atualizações"],
            runes: { primary: "Conqueror", secondary: "Resolve" },
            items: { core: ["Trinity Force"], situational: [] },
            lastUpdated: 'Fallback'
        };
    }

    async getAllTopLaneMatchups() {
        if (!window.apiService) {
            return this.getStaticMatchupList();
        }

        try {
            const topChampions = window.apiService.getTopLaneChampions();
            const matchups = await Promise.all(
                topChampions.map(champion => this.getMatchupData(champion))
            );
            
            return matchups.sort((a, b) => {
                const difficultyOrder = { easy: 1, medium: 2, hard: 3, extreme: 4 };
                return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
            });
        } catch (error) {
            console.error('Erro ao carregar matchups:', error);
            return this.getStaticMatchupList();
        }
    }

    getChampionImageFileName(championName) {
        const imageMapping = {
            'Dr. Mundo': 'drmundo',
            'Cho\'Gath': 'chogath',
            'K\'Sante': 'ksante',
            'Tahm Kench': 'tahmkench',
            'Ambessa': 'ambessa',
            'Yunara': 'yunara',
            'Rengar': 'rengar',
            'Swain': 'swain',
            'Ryze': 'ryze',
            'Heimerdinger': 'heimerdinger',
            'Karma': 'karma',
            'Sylas': 'sylas',
            'Wukong': 'wukong',
            'Lulu': 'lulu',
            'Trundle': 'trundle',
            'Volibear': 'volibear',
            'Shyvana': 'shyvana',
            'Udyr': 'udyr',
            'Zac': 'zac',
            'Aurora': 'aurora'
        };
        
        return imageMapping[championName] || championName.toLowerCase();
    }

    getStaticMatchupList() {
        return Object.keys(this.staticMatchupData).map(champion => ({
            name: champion,
            imageUrl: `./assets/champions/${this.getChampionImageFileName(champion)}.png`,
            ...this.staticMatchupData[champion]
        }));
    }

    getBuildsData() {
        return {
            standard: [
                {
                    name: "Trinity Force Build",
                    description: "Build padrão para a maioria dos matchups",
                    descriptionKey: "builds.standard-desc",
                    items: [
                        { name: "Trinity Force", image: "./assets/items/Trinity_Force_item.png" },
                        { name: "Sterak's Gage", image: "./assets/items/Sterak's_Gage_item.png" },
                        { name: "Death's Dance", image: "./assets/items/Death's_Dance_item.png" },
                        { name: "Guardian Angel", image: "./assets/items/Guardian_Angel_item.png" },
                        { name: "Randuin's Omen", image: "./assets/items/Randuin's_Omen_item.png" },
                        { name: "Mercury's Treads", image: "./assets/items/Mercury's_Treads_item.png" }
                    ],
                    runes: {
                        primary: "Conqueror",
                        secondary: "Resolve"
                    },
                    winRate: "67.3%",
                    games: "15.2k"
                },
                {
                    name: "Ruined King Build",
                    description: "Contra champions com muita vida",
                    descriptionKey: "builds.tank-desc",
                    items: [
                        { name: "Blade of the Ruined King", image: "./assets/items/Blade_of_the_Ruined_King_item.png" },
                        { name: "Sterak's Gage", image: "./assets/items/Sterak's_Gage_item.png" },
                        { name: "Black Cleaver", image: "./assets/items/Black_Cleaver_item.png" },
                        { name: "Death's Dance", image: "./assets/items/Death's_Dance_item.png" },
                        { name: "Force of Nature", image: "./assets/items/Force_of_Nature_item.png" },
                        { name: "Plated Steelcaps", image: "./assets/items/Plated_Steelcaps_item.png" }
                    ],
                    runes: {
                        primary: "Conqueror",
                        secondary: "Resolve"
                    },
                    winRate: "63.8%",
                    games: "8.7k"
                }
            ],
            tank: [
                {
                    name: "Sunfire Tank",
                    description: "Para times que precisam de engage",
                    descriptionKey: "builds.engage-desc",
                    items: [
                        { name: "Sunfire Aegis", image: "./assets/items/Sunfire_Aegis_item.png" },
                        { name: "Sterak's Gage", image: "./assets/items/Sterak's_Gage_item.png" },
                        { name: "Thornmail", image: "./assets/items/Thornmail_item.png" },
                        { name: "Force of Nature", image: "./assets/items/Force_of_Nature_item.png" },
                        { name: "Gargoyle Stoneplate", image: "./assets/items/Gargoyle_Stoneplate_item.png" },
                        { name: "Plated Steelcaps", image: "./assets/items/Plated_Steelcaps_item.png" }
                    ],
                    runes: {
                        primary: "Grasp of the Undying",
                        secondary: "Resolve"
                    },
                    winRate: "58.9%",
                    games: "3.8k"
                },
                {
                    name: "Heartsteel Tank",
                    description: "Escalação infinita de vida",
                    items: [
                        { name: "Heartsteel", image: "./assets/items/Heartsteel_item.png" },
                        { name: "Titanic Hydra", image: "./assets/items/Titanic_Hydra_item.png" },
                        { name: "Sterak's Gage", image: "./assets/items/Sterak's_Gage_item.png" },
                        { name: "Dead Man's Plate", image: "./assets/items/Dead_Man's_Plate_item.png" },
                        { name: "Spirit Visage", image: "./assets/items/Spirit_Visage_item.png" },
                        { name: "Mercury's Treads", image: "./assets/items/Mercury's_Treads_item.png" }
                    ],
                    runes: {
                        primary: "Grasp of the Undying",
                        secondary: "Resolve"
                    },
                    winRate: "61.2%",
                    games: "2.3k"
                }
            ],
            bruiser: [
                {
                    name: "Bruiser Sustain",
                    description: "Equilíbrio entre dano e resistência",
                    items: [
                        { name: "Trinity Force", image: "./assets/items/Trinity_Force_item.png" },
                        { name: "Blade of the Ruined King", image: "./assets/items/Blade_of_the_Ruined_King_item.png" },
                        { name: "Death's Dance", image: "./assets/items/Death's_Dance_item.png" },
                        { name: "Sterak's Gage", image: "./assets/items/Sterak's_Gage_item.png" },
                        { name: "Spirit Visage", image: "./assets/items/Spirit_Visage_item.png" },
                        { name: "Berserker's Greaves", image: "./assets/items/Berserker's_Greaves_item.png" }
                    ],
                    runes: {
                        primary: "Conqueror",
                        secondary: "Domination"
                    },
                    winRate: "64.7%",
                    games: "6.1k"
                },
                {
                    name: "Lethal Tempo Build",
                    description: "Máximo DPS com attack speed",
                    descriptionKey: "builds.dps-desc",
                    items: [
                        { name: "Trinity Force", image: "./assets/items/Trinity_Force_item.png" },
                        { name: "Wit's End", image: "./assets/items/Wit's_End_item.png" },
                        { name: "Blade of the Ruined King", image: "./assets/items/Blade_of_the_Ruined_King_item.png" },
                        { name: "Guinsoo's Rageblade", image: "./assets/items/Guinsoo's_Rageblade_item.png" },
                        { name: "Death's Dance", image: "./assets/items/Death's_Dance_item.png" },
                        { name: "Berserker's Greaves", image: "./assets/items/Berserker's_Greaves_item.png" }
                    ],
                    runes: {
                        primary: "Lethal Tempo",
                        secondary: "Resolve"
                    },
                    winRate: "59.4%",
                    games: "4.2k"
                }
            ],
            split: [
                {
                    name: "Split Push Supreme",
                    description: "Pressão lateral máxima",
                    descriptionKey: "builds.split-desc",
                    items: [
                        { name: "Trinity Force", image: "./assets/items/Trinity_Force_item.png" },
                        { name: "Hullbreaker", image: "./assets/items/Hullbreaker_item.png" },
                        { name: "Sterak's Gage", image: "./assets/items/Sterak's_Gage_item.png" },
                        { name: "Death's Dance", image: "./assets/items/Death's_Dance_item.png" },
                        { name: "Guardian Angel", image: "./assets/items/Guardian_Angel_item.png" },
                        { name: "Berserker's Greaves", image: "./assets/items/Berserker's_Greaves_item.png" }
                    ],
                    runes: {
                        primary: "Conqueror",
                        secondary: "Resolve"
                    },
                    winRate: "70.1%",
                    games: "7.8k"
                },
                {
                    name: "Duelist Build",
                    description: "1v1 supremo com sustain",
                    descriptionKey: "builds.duelist-desc",
                    items: [
                        { name: "Trinity Force", image: "./assets/items/Trinity_Force_item.png" },
                        { name: "Bloodthirster", image: "./assets/items/Bloodthirster_item.png" },
                        { name: "Death's Dance", image: "./assets/items/Death's_Dance_item.png" },
                        { name: "Sterak's Gage", image: "./assets/items/Sterak's_Gage_item.png" },
                        { name: "Maw of Malmortius", image: "./assets/items/Maw_of_Malmortius_item.png" },
                        { name: "Berserker's Greaves", image: "./assets/items/Berserker's_Greaves_item.png" }
                    ],
                    runes: {
                        primary: "Conqueror",
                        secondary: "Domination"
                    },
                    winRate: "65.9%",
                    games: "5.4k"
                }
            ]
        };
    }
}

window.gameDataManager = new GameDataManager();
