const championsData = {
    aatrox: {
        name: "Aatrox",
        difficulty: "medium",
        winRate: 58,
        banRate: 12,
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
    akali: {
        name: "Akali",
        difficulty: "hard",
        winRate: 45,
        banRate: 8,
        tips: "Compre Wit's End early. Abuse do early game antes do 6.",
        strategy: "Domine a lane pre-6, depois jogue defensivo.",
        keyPoints: [
            "Ward nos bushes para ver ela invisible",
            "Não chase quando ela usar W",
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
    akshan: {
        name: "Akshan",
        difficulty: "hard",
        winRate: 42,
        banRate: 15,
        tips: "Range matchup difícil. Use Q+E combo para engajar.",
        strategy: "Peça gank do jungler. Evite trades longos.",
        keyPoints: [
            "Use minions para bloquear Q dele",
            "All-in quando ele usar E",
            "Compre Doran's Shield start"
        ],
        runes: {
            primary: "Fleet Footwork",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Dead Man's Plate", "Sterak's Gage"],
            situational: ["Plated Steelcaps", "Randuin's Omen"]
        }
    },
    camille: {
        name: "Camille",
        difficulty: "extreme",
        winRate: 35,
        banRate: 25,
        tips: "Matchup mais difícil. Evite trades. Farm safe.",
        strategy: "Sobreviva na lane. Seja útil no mid/late game.",
        keyPoints: [
            "Nunca troque sem jungler",
            "Use E quando ela usar W",
            "Compre armor early"
        ],
        runes: {
            primary: "Fleet Footwork",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Randuin's Omen", "Thornmail"],
            situational: ["Plated Steelcaps", "Guardian Angel"]
        }
    },
    cassiopeia: {
        name: "Cassiopeia",
        difficulty: "extreme",
        winRate: 30,
        banRate: 20,
        tips: "Range AP matchup muito difícil. Peça muito gank.",
        strategy: "Farm com Q. Evite ficar de frente para ela.",
        keyPoints: [
            "Nunca fique de frente no ultimate",
            "Compre MR heavy",
            "Use flash + E para kill pressure"
        ],
        runes: {
            primary: "Fleet Footwork",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Force of Nature", "Wit's End"],
            situational: ["Mercury's Treads", "Spirit Visage"]
        }
    },
    chogath: {
        name: "Cho'Gath",
        difficulty: "easy",
        winRate: 72,
        banRate: 5,
        tips: "Matchup fácil. Abuse do early game.",
        strategy: "Trade sempre. Evite ficar stacked com minions.",
        keyPoints: [
            "Dodge Q ficando em movimento",
            "Trade curto e recue",
            "Compre BOTRK para % damage"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Blade of the Ruined King", "Sterak's Gage"],
            situational: ["Wit's End", "Mercury's Treads"]
        }
    },
    darius: {
        name: "Darius",
        difficulty: "medium",
        winRate: 55,
        banRate: 18,
        tips: "Não deixe ele stackar passive. Trade curto.",
        strategy: "Evite all-in sem vantagem. Use range advantage.",
        keyPoints: [
            "Nunca fique com 4+ stacks",
            "Use Q para poke e recue",
            "Compre Plated Steelcaps"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Plated Steelcaps", "Sterak's Gage"],
            situational: ["Randuin's Omen", "Dead Man's Plate"]
        }
    },
    fiora: {
        name: "Fiora",
        difficulty: "hard",
        winRate: 48,
        banRate: 12,
        tips: "Skill matchup. Use E para negar vitals.",
        strategy: "Trade quando ela errar W. Não fique perto da parede.",
        keyPoints: [
            "Posicione para negar vitals",
            "Bait W dela antes de usar E",
            "Compre Bramble Vest early"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Randuin's Omen", "Thornmail"],
            situational: ["Plated Steelcaps", "Guardian Angel"]
        }
    },
    gangplank: {
        name: "Gangplank",
        difficulty: "medium",
        winRate: 62,
        banRate: 8,
        tips: "Abuse do early game. All-in level 1-2.",
        strategy: "Domine early, snowball advantage.",
        keyPoints: [
            "Trade level 1 com auto + W",
            "Dodge barrels ficando mobile",
            "All-in quando ele não tiver orange"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
            situational: ["Plated Steelcaps", "Wit's End"]
        }
    },
    garen: {
        name: "Garen",
        difficulty: "easy",
        winRate: 75,
        banRate: 3,
        tips: "Matchup muito fácil. Abuse do range e mobility.",
        strategy: "Kite ele. Nunca deixe ele regenerar passive.",
        keyPoints: [
            "Trade curto e kite",
            "Use Q para dodge E",
            "Compre BOTRK para tank shred"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Blade of the Ruined King", "Sterak's Gage"],
            situational: ["Plated Steelcaps", "Black Cleaver"]
        }
    },
    gnar: {
        name: "Gnar",
        difficulty: "hard",
        winRate: 40,
        banRate: 10,
        tips: "Range matchup difícil. Watch rage bar.",
        strategy: "All-in quando ele for virar mega.",
        keyPoints: [
            "Track rage bar sempre",
            "All-in na transformação",
            "Use minions como shield"
        ],
        runes: {
            primary: "Fleet Footwork",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Dead Man's Plate", "Force of Nature"],
            situational: ["Mercury's Treads", "Randuin's Omen"]
        }
    },
    gragas: {
        name: "Gragas",
        difficulty: "medium",
        winRate: 65,
        banRate: 4,
        tips: "Dodge E dele. Trade quando habilidades estão em CD.",
        strategy: "Evite ficar próximo de walls. Abuse mobility.",
        keyPoints: [
            "Sidestep E sempre",
            "Trade após ele usar combo",
            "Compre MR se necessário"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Spirit Visage"],
            situational: ["Mercury's Treads", "Force of Nature"]
        }
    },
    gwen: {
        name: "Gwen",
        difficulty: "medium",
        winRate: 58,
        banRate: 8,
        tips: "Evite extended trades. Use Q para poke.",
        strategy: "Trade curto. Não fique dentro do W dela.",
        keyPoints: [
            "Não chase dentro do W",
            "Trade nivel 1-2 agressivo",
            "Compre MR early se necessário"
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
    illaoi: {
        name: "Illaoi",
        difficulty: "easy",
        winRate: 78,
        banRate: 6,
        tips: "Dodge E. All-in quando ela errar E.",
        strategy: "Mobile gameplay. Nunca fique parado.",
        keyPoints: [
            "Dodge E ficando mobile",
            "All-in quando E miss",
            "Não teamfight perto dela"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
            situational: ["Mercury's Treads", "Silvermere Dawn"]
        }
    },
    irelia: {
        name: "Irelia",
        difficulty: "hard",
        winRate: 45,
        banRate: 15,
        tips: "Não fique no meio de minions. Evite extended trades.",
        strategy: "Trade level 1. Depois jogue safe até items.",
        keyPoints: [
            "Level 1 trade é crucial",
            "Não fique aligned com minions",
            "Use E quando ela Q nos minions"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Randuin's Omen", "Sterak's Gage"],
            situational: ["Plated Steelcaps", "Thornmail"]
        }
    },
    jayce: {
        name: "Jayce",
        difficulty: "extreme",
        winRate: 25,
        banRate: 30,
        tips: "Range matchup muito difícil. Peça gank.",
        strategy: "Sobreviva. Farm com Q. Scale para late.",
        keyPoints: [
            "Doran's Shield start obrigatório",
            "Farm com Q",
            "Flash + E para surprise kill"
        ],
        runes: {
            primary: "Fleet Footwork",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Dead Man's Plate", "Force of Nature"],
            situational: ["Mercury's Treads", "Randuin's Omen"]
        }
    },
    kayle: {
        name: "Kayle",
        difficulty: "easy",
        winRate: 80,
        banRate: 2,
        tips: "Abuse hard early game. End game before 16.",
        strategy: "Domine completamente early. Close game fast.",
        keyPoints: [
            "Dive ela sempre que possível",
            "Zona ela do CS",
            "End game antes do level 16"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
            situational: ["Blade of the Ruined King", "Wit's End"]
        }
    },
    kennen: {
        name: "Kennen",
        difficulty: "extreme",
        winRate: 28,
        banRate: 35,
        tips: "Range AP matchup muito difícil. Ban priority.",
        strategy: "Sobreviva. Peça muito gank. Farm safe.",
        keyPoints: [
            "Doran's Shield + Second Wind",
            "Nunca chase",
            "Compre heavy MR"
        ],
        runes: {
            primary: "Fleet Footwork",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Force of Nature", "Mercury's Treads"],
            situational: ["Wit's End", "Spirit Visage"]
        }
    },
    kled: {
        name: "Kled",
        difficulty: "medium",
        winRate: 60,
        banRate: 7,
        tips: "Focus em dismount ele. Abuse quando off-mount.",
        strategy: "Trade agressivo para dismount. Zone quando dismounted.",
        keyPoints: [
            "Foque em tirar Skaarl",
            "Zone ele quando dismounted",
            "Não deixe ele remount de graça"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
            situational: ["Plated Steelcaps", "Thornmail"]
        }
    },
    ksante: {
        name: "K'Sante",
        difficulty: "hard",
        winRate: 42,
        banRate: 18,
        tips: "Evite ficar perto de walls. Kite quando all-out.",
        strategy: "Trade level 1-2. Cuidado com all-out form.",
        keyPoints: [
            "Posicione longe de walls",
            "Abuse early levels",
            "Kite all-out form"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
            situational: ["Plated Steelcaps", "Randuin's Omen"]
        }
    },
    malphite: {
        name: "Malphite",
        difficulty: "extreme",
        winRate: 20,
        banRate: 45,
        tips: "Pior matchup do Jax. Sempre ban.",
        strategy: "Impossível ganhar. Always ban this champion.",
        keyPoints: [
            "SEMPRE BAN",
            "Se passar no ban, dodge",
            "Compre BOTRK se forçado a jogar"
        ],
        runes: {
            primary: "Fleet Footwork",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Blade of the Ruined King", "Wit's End"],
            situational: ["Mercury's Treads", "Silvermere Dawn"]
        }
    },
    maokai: {
        name: "Maokai",
        difficulty: "easy",
        winRate: 70,
        banRate: 4,
        tips: "Tank matchup fácil. Scale para late game.",
        strategy: "Farm safe. Abuse late game power spike.",
        keyPoints: [
            "Não force trades early",
            "Scale para 2-3 items",
            "Kite com Trinity + E"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Blade of the Ruined King", "Wit's End"],
            situational: ["Mercury's Treads", "Sterak's Gage"]
        }
    },
    mordekaiser: {
        name: "Mordekaiser",
        difficulty: "medium",
        winRate: 55,
        banRate: 12,
        tips: "Evite extended trades. Compre QSS.",
        strategy: "Trade curto. Build QSS para counter ultimate.",
        keyPoints: [
            "Trade curto sempre",
            "Compre QSS obrigatório",
            "Kite within ultimate"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Wit's End", "Silvermere Dawn"],
            situational: ["Mercury's Treads", "Force of Nature"]
        }
    },
    nasus: {
        name: "Nasus",
        difficulty: "easy",
        winRate: 85,
        banRate: 1,
        tips: "Zona ele do CS. Abuse early game completamente.",
        strategy: "Domine early. Não deixe ele farmar stacks.",
        keyPoints: [
            "Zone completamente early",
            "Freeze wave perto da torre",
            "End game mid game"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Blade of the Ruined King", "Sterak's Gage"],
            situational: ["Executioner's Calling", "Lord Dominik's"]
        }
    },
    olaf: {
        name: "Olaf",
        difficulty: "hard",
        winRate: 48,
        banRate: 8,
        tips: "Evite all-in quando ele está baixo de HP.",
        strategy: "Kite com Q. Trade quando ele está high HP.",
        keyPoints: [
            "Nunca all-in low HP Olaf",
            "Kite com Q poke",
            "Abuse late game scaling"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Randuin's Omen"],
            situational: ["Plated Steelcaps", "Thornmail"]
        }
    },
    ornn: {
        name: "Ornn",
        difficulty: "easy",
        winRate: 68,
        banRate: 5,
        tips: "Tank matchup. Scale para late e abuse mobility.",
        strategy: "Farm safe. Kite na late game com items.",
        keyPoints: [
            "Dodge knockup combo",
            "Scale para late game",
            "Abuse mobility advantage"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Blade of the Ruined King", "Wit's End"],
            situational: ["Mercury's Treads", "Sterak's Gage"]
        }
    },
    pantheon: {
        name: "Pantheon",
        difficulty: "medium",
        winRate: 52,
        banRate: 9,
        tips: "Use E para block W. Scale para late game.",
        strategy: "Survive early. Abuse late game power.",
        keyPoints: [
            "Use E para block W empowered",
            "Não trade quando ele tem passive",
            "Scale para 2+ items"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Death's Dance", "Sterak's Gage"],
            situational: ["Plated Steelcaps", "Guardian Angel"]
        }
    },
    poppy: {
        name: "Poppy",
        difficulty: "hard",
        winRate: 38,
        banRate: 12,
        tips: "Ela counter seu Q. Posicione bem nas trades.",
        strategy: "Não use Q perto de walls. Abuse range.",
        keyPoints: [
            "Posicione longe de walls",
            "Não spam Q",
            "Use auto ataques mais"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Blade of the Ruined King", "Sterak's Gage"],
            situational: ["Mercury's Treads", "Black Cleaver"]
        }
    },
    quinn: {
        name: "Quinn",
        difficulty: "extreme",
        winRate: 25,
        banRate: 40,
        tips: "Range matchup impossível. Always ban or dodge.",
        strategy: "Ban. Se não conseguir, dodge game.",
        keyPoints: [
            "Sempre ban se possível",
            "Doran's Shield + Fleet",
            "Farm com Q apenas"
        ],
        runes: {
            primary: "Fleet Footwork",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Dead Man's Plate", "Randuin's Omen"],
            situational: ["Plated Steelcaps", "Force of Nature"]
        }
    },
    renekton: {
        name: "Renekton",
        difficulty: "medium",
        winRate: 58,
        banRate: 10,
        tips: "Abuse quando ele não tem fury. Scale para late.",
        strategy: "Trade quando sem fury. Late game você vence.",
        keyPoints: [
            "Check fury bar sempre",
            "Trade quando sem fury",
            "Scale para late game"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
            situational: ["Plated Steelcaps", "Thornmail"]
        }
    },
    riven: {
        name: "Riven",
        difficulty: "hard",
        winRate: 42,
        banRate: 15,
        tips: "Use E para negate Q3. Timing é crucial.",
        strategy: "Counter Q3 com E. Abuse cooldowns.",
        keyPoints: [
            "E timing vs Q3 é crucial",
            "Trade quando habilidades em CD",
            "Não deixe ela combo de graça"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Randuin's Omen", "Sterak's Gage"],
            situational: ["Plated Steelcaps", "Thornmail"]
        }
    },
    rumble: {
        name: "Rumble",
        difficulty: "medium",
        winRate: 62,
        banRate: 6,
        tips: "Watch heat bar. All-in quando overheat.",
        strategy: "Abuse overheat windows. Build MR.",
        keyPoints: [
            "Track heat bar",
            "All-in quando overheat",
            "Compre MR early"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Wit's End", "Spirit Visage"],
            situational: ["Mercury's Treads", "Force of Nature"]
        }
    },
    sett: {
        name: "Sett",
        difficulty: "medium",
        winRate: 60,
        banRate: 8,
        tips: "Não fique no meio do W. Kite quando tem passive.",
        strategy: "Sidestep W true damage. Abuse mobility.",
        keyPoints: [
            "Nunca fique no centro do W",
            "Kite quando ele tem passive stacks",
            "Use Q para gap close"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
            situational: ["Plated Steelcaps", "Randuin's Omen"]
        }
    },
    shen: {
        name: "Shen",
        difficulty: "easy",
        winRate: 72,
        banRate: 3,
        tips: "Abuse mobility. Force trades constantes.",
        strategy: "Constant pressure. Abuse que ele não tem sustain.",
        keyPoints: [
            "Trade constantly",
            "Abuse mobility advantage",
            "Force ele usar ultimate na lane"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Blade of the Ruined King", "Wit's End"],
            situational: ["Sterak's Gage", "Death's Dance"]
        }
    },
    singed: {
        name: "Singed",
        difficulty: "easy",
        winRate: 75,
        banRate: 2,
        tips: "Não chase. Use Q para poke e recue.",
        strategy: "Never chase Singed. Poke and disengage.",
        keyPoints: [
            "NUNCA chase",
            "Q poke e recue",
            "Freeze wave perto da sua torre"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Spirit Visage"],
            situational: ["Mercury's Treads", "Force of Nature"]
        }
    },
    sion: {
        name: "Sion",
        difficulty: "easy",
        winRate: 78,
        banRate: 2,
        tips: "Dodge Q. Trade após ele usar habilidades.",
        strategy: "Mobile gameplay. Punish cooldowns.",
        keyPoints: [
            "Sidestep Q sempre",
            "Trade após ele usar combo",
            "Abuse late game scaling"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Blade of the Ruined King", "Sterak's Gage"],
            situational: ["Mercury's Treads", "Black Cleaver"]
        }
    },
    teemo: {
        name: "Teemo",
        difficulty: "extreme",
        winRate: 30,
        banRate: 35,
        tips: "Range matchup horrível. Compre Oracle lens.",
        strategy: "Survive early. Get Oracle lens. All-in level 6+.",
        keyPoints: [
            "Doran's Shield start",
            "Oracle lens level 6",
            "All-in com ultimate"
        ],
        runes: {
            primary: "Fleet Footwork",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Wit's End", "Mercury's Treads"],
            situational: ["Oracle Lens", "Force of Nature"]
        }
    },
    tryndamere: {
        name: "Tryndamere",
        difficulty: "medium",
        winRate: 58,
        banRate: 12,
        tips: "Watch rage bar. Disengage quando ultimate ativo.",
        strategy: "Trade quando sem rage. Kite ultimate.",
        keyPoints: [
            "Check rage bar para crit chance",
            "Disengage quando ele ultar",
            "Abuse early levels"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Randuin's Omen", "Thornmail"],
            situational: ["Plated Steelcaps", "Guardian Angel"]
        }
    },
    urgot: {
        name: "Urgot",
        difficulty: "medium",
        winRate: 55,
        banRate: 8,
        tips: "Não fique nas laterais. Use mobility advantage.",
        strategy: "Posicione bem. Abuse mobility nos teamfights.",
        keyPoints: [
            "Evite ficar nas laterais (W range)",
            "Use Q para gap close",
            "Dodge ultimate execute"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
            situational: ["Plated Steelcaps", "Randuin's Omen"]
        }
    },
    vayne: {
        name: "Vayne",
        difficulty: "extreme",
        winRate: 22,
        banRate: 50,
        tips: "ADC top mais difícil. Ban priority máxima.",
        strategy: "Ban sempre. Se passar, dodge ou peça gank 24/7.",
        keyPoints: [
            "SEMPRE BAN",
            "Se passar, peça gank constantemente",
            "Não fique perto de walls"
        ],
        runes: {
            primary: "Fleet Footwork",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Dead Man's Plate", "Randuin's Omen"],
            situational: ["Plated Steelcaps", "Thornmail"]
        }
    },
    vladimir: {
        name: "Vladimir",
        difficulty: "hard",
        winRate: 45,
        banRate: 15,
        tips: "Abuse early levels. All-in level 6 quando pool em CD.",
        strategy: "Early game pressure. Track pool cooldown.",
        keyPoints: [
            "Abuse levels 1-5 hard",
            "Track W cooldown",
            "Compre MR early"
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
    warwick: {
        name: "Warwick",
        difficulty: "easy",
        winRate: 70,
        banRate: 4,
        tips: "Compre Executioner's Calling. Abuse range advantage.",
        strategy: "Anti-heal mandatory. Kite quando low HP.",
        keyPoints: [
            "Executioner's Calling obrigatório",
            "Nunca fight quando você está low",
            "Abuse que ele precisa estar próximo"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Executioner's Calling", "Sterak's Gage"],
            situational: ["Death's Dance", "Thornmail"]
        }
    },
    wukong: {
        name: "Wukong",
        difficulty: "medium",
        winRate: 62,
        banRate: 7,
        tips: "Use pink wards. Abuse quando clone está em CD.",
        strategy: "Vision control importante. Punish cooldowns.",
        keyPoints: [
            "Compre Control Wards",
            "Trade quando W em cooldown",
            "Cuidado com ultimate knockup"
        ],
        runes: {
            primary: "Conqueror",
            secondary: "Resolve"
        },
        items: {
            core: ["Trinity Force", "Sterak's Gage", "Death's Dance"],
            situational: ["Plated Steelcaps", "Randuin's Omen"]
        }
    },
    rengar: {
        name: "Rengar",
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
    yasuo: {
        name: "Yasuo",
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
    yone: {
        name: "Yone",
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
    swain: {
        name: "Swain",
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
    ryze: {
        name: "Ryze",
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
    ambessa: {
        name: "Ambessa",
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
    heimerdinger: {
        name: "Heimerdinger",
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
    karma: {
        name: "Karma",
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
    yorick: {
        name: "Yorick",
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
    sylas: {
        name: "Sylas",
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
    lulu: {
        name: "Lulu",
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
    drmundo: {
        name: "Dr. Mundo",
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
    tahmkench: {
        name: "Tahm Kench",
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
    trundle: {
        name: "Trundle",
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
    volibear: {
        name: "Volibear",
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
    shyvana: {
        name: "Shyvana",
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
    udyr: {
        name: "Udyr",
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
    zac: {
        name: "Zac",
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
    aurora: {
        name: "Aurora",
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
    yunara: {
        name: "Yunara",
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
    }
};

const buildsData = {
    standard: {
        name: "Build Standard",
        description: "Build balanceada para a maioria das situações",
        winRate: 78,
        playRate: 65,
        items: {
            core: [
                { name: "Trinity Force", image: "trinity-force.png", cost: 3333 },
                { name: "Sterak's Gage", image: "sterak.png", cost: 3100 },
                { name: "Death's Dance", image: "death-dance.png", cost: 3300 },
                { name: "Spirit Visage", image: "spirit-visage.png", cost: 2900 },
                { name: "Guardian Angel", image: "ga.png", cost: 2800 },
                { name: "Plated Steelcaps", image: "boots.png", cost: 1100 }
            ]
        },
        runes: {
            primary: {
                tree: "Precision",
                keystone: "Conqueror",
                runes: ["Triumph", "Legend: Alacrity", "Last Stand"]
            },
            secondary: {
                tree: "Resolve",
                runes: ["Bone Plating", "Overgrowth"]
            },
            shards: ["Attack Speed", "Adaptive Force", "Armor"]
        },
        gameplan: [
            "Early: Farm seguro, trade level 1-2",
            "Mid: Power spike com Trinity Force",
            "Late: Split push ou teamfight"
        ]
    },
    tank: {
        name: "Build Tank",
        description: "Para quando o time precisa de um tank",
        winRate: 72,
        playRate: 15,
        items: {
            core: [
                { name: "Trinity Force", image: "trinity-force.png", cost: 3333 },
                { name: "Randuin's Omen", image: "randuins.png", cost: 2700 },
                { name: "Spirit Visage", image: "spirit-visage.png", cost: 2900 },
                { name: "Thornmail", image: "thornmail.png", cost: 2700 },
                { name: "Sterak's Gage", image: "sterak.png", cost: 3100 },
                { name: "Plated Steelcaps", image: "boots.png", cost: 1100 }
            ]
        },
        runes: {
            primary: {
                tree: "Resolve",
                keystone: "Grasp of the Undying",
                runes: ["Demolish", "Bone Plating", "Overgrowth"]
            },
            secondary: {
                tree: "Precision",
                runes: ["Triumph", "Legend: Tenacity"]
            },
            shards: ["Attack Speed", "Armor", "Armor"]
        },
        gameplan: [
            "Early: Farm e sustain com Grasp",
            "Mid: Tankar dano nos teamfights",
            "Late: Engage e protect carries"
        ]
    },
    bruiser: {
        name: "Build Bruiser",
        description: "Máximo damage com alguma survivabilidade",
        winRate: 75,
        playRate: 18,
        items: {
            core: [
                { name: "Trinity Force", image: "trinity-force.png", cost: 3333 },
                { name: "Blade of the Ruined King", image: "botrk.png", cost: 3200 },
                { name: "Sterak's Gage", image: "sterak.png", cost: 3100 },
                { name: "Death's Dance", image: "death-dance.png", cost: 3300 },
                { name: "Wit's End", image: "wits-end.png", cost: 2800 },
                { name: "Berserker's Greaves", image: "berserker.png", cost: 1100 }
            ]
        },
        runes: {
            primary: {
                tree: "Precision",
                keystone: "Conqueror",
                runes: ["Triumph", "Legend: Alacrity", "Coup de Grace"]
            },
            secondary: {
                tree: "Domination",
                runes: ["Sudden Impact", "Ravenous Hunter"]
            },
            shards: ["Attack Speed", "Adaptive Force", "Armor"]
        },
        gameplan: [
            "Early: Trade agressivo para vantagem",
            "Mid: Power spike com BOTRK",
            "Late: Carry teamfights com damage"
        ]
    },
    split: {
        name: "Split Push",
        description: "Otimizada para split push e 1v1",
        winRate: 80,
        playRate: 22,
        items: {
            core: [
                { name: "Trinity Force", image: "trinity-force.png", cost: 3333 },
                { name: "Hullbreaker", image: "hullbreaker.png", cost: 2800 },
                { name: "Sterak's Gage", image: "sterak.png", cost: 3100 },
                { name: "Death's Dance", image: "death-dance.png", cost: 3300 },
                { name: "Guardian Angel", image: "ga.png", cost: 2800 },
                { name: "Berserker's Greaves", image: "berserker.png", cost: 1100 }
            ]
        },
        runes: {
            primary: {
                tree: "Precision",
                keystone: "Conqueror",
                runes: ["Triumph", "Legend: Alacrity", "Last Stand"]
            },
            secondary: {
                tree: "Resolve",
                runes: ["Demolish", "Bone Plating"]
            },
            shards: ["Attack Speed", "Adaptive Force", "Armor"]
        },
        gameplan: [
            "Early: Farm e scale para Hullbreaker",
            "Mid: Split push constante",
            "Late: Pressure multiple lanes"
        ]
    }
};

const abilitiesData = {
    passive: {
        name: "Relentless Assault",
        description: "A cada ataque, Jax ganha velocidade de ataque por 2.5 segundos, acumulando até 8 vezes.",
        tips: "Stack antes de trades importantes. Mantenha stacks farmando jungle monsters."
    },
    q: {
        name: "Leap Strike",
        description: "Jax pula para um alvo, causando dano físico.",
        tips: "Use para gap close, escape ou combo com E. Pode ser usado em wards e minions."
    },
    w: {
        name: "Empower",
        description: "Próximo ataque causa dano mágico adicional baseado em AP e AD.",
        tips: "Reset de auto attack. Use logo após auto attack para maximizar DPS."
    },
    e: {
        name: "Counter Strike",
        description: "Por 2 segundos, dodgea ataques e no final atordoa inimigos próximos.",
        tips: "Habilidade mais importante. Use para negar dano e setup kills."
    },
    r: {
        name: "Grandmaster's Might",
        description: "Passiva: Dá resistências baseado nos itens. Ativa: Aumenta resistências por 8 segundos.",
        tips: "Use antes de teamfights grandes. Passiva fica mais forte com mais itens."
    }
};

const statsData = {
    general: {
        rank: "Challenger 980 LP",
        winRate: 82,
        gamesPlayed: 347,
        averageKDA: "2.4 / 1.8 / 6.2",
        averageCS: 8.9,
        averageGold: 12847,
        averageGameTime: "28m 34s"
    },
    strengths: [
        { phase: "Early Game", rating: 85 },
        { phase: "Mid Game", rating: 92 },
        { phase: "Late Game", rating: 88 },
        { phase: "Teamfights", rating: 90 },
        { phase: "Split Push", rating: 95 },
        { phase: "1v1 Duels", rating: 93 }
    ],
    weaknesses: [
        "Matchups ranged extremos",
        "Dependente de itens para escalar",
        "Vulnerável a kite em teamfights",
        "Pode ser dificil carregar se muito atrás"
    ]
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        championsData,
        buildsData,
        abilitiesData,
        statsData
    };
}
