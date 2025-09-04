class I18nManager {
    constructor() {
        this.currentLanguage = localStorage.getItem('language') || 'pt-BR';
        this.translations = {
            'pt-BR': {
                'page.title': 'NickLink Guide - Domine Jax no League of Legends',
                
                'nav.home': 'Início',
                'nav.matchups': 'Matchups',
                'nav.builds': 'Builds',
                'nav.guides': 'Guias',
                'nav.stats': 'Estatísticas',
                'nav.toggle-theme': 'Alternar Tema',
                'nav.language': 'Idioma',
                
                'hero.title': 'Domine o',
                'hero.subtitle': 'na Top Lane',
                'hero.description': 'Guia especializado criado pelo NickLink, um dos melhores jogadores de Jax do Mundo. Aprenda estratégias avançadas, matchups e builds para dominar o Rift.',
                'hero.cta.primary': 'Ver Matchups',
                'hero.cta.secondary': 'Builds Recomendadas',
                'hero.loading': 'Carregando estratégias...',
                'hero.quote': '"Imagine se eu tivesse uma arma de verdade"',
                
                'stats.reference': 'Referência',
                'stats.with-jax': 'com Jax',
                'stats.top1': 'TOP1',
                'stats.challenger': 'Challenger',
                'stats.winrate': 'Win Rate',
                'stats.games': 'Jogos',
                'stats.rank': 'Rank',
                'stats.mastery': 'Maestria',
                'stats.loading': 'Carregando estatísticas...',
                
                'matchups.title': 'Análise de Matchups',
                'matchups.subtitle': 'Domine cada confronto no topo',
                'matchups.filter.all': 'Todos',
                'matchups.difficulty.easy': 'Fácil',
                'matchups.difficulty.medium': 'Médio',
                'matchups.difficulty.hard': 'Difícil',
                'matchups.difficulty.extreme': 'Extremo',
                'matchups.search-placeholder': 'Buscar campeão...',
                'matchups.winrate': 'Taxa de Vitória',
                'matchups.games': 'Jogos',
                'matchups.strategy': 'Estratégia',
                'matchups.runes': 'Runas',
                'matchups.items': 'Items Iniciais',
                'matchups.tips': 'Dicas',
                'matchups.loading': 'Carregando matchups...',
                'matchups.view-all': 'Ver Todos os Matchups',
                
                'stats.section-title': 'Estatísticas',
                'stats.description': 'Dados reais das partidas ranqueadas do NickLink',
                'stats.overall-performance': 'Performance Geral',
                'stats.current-rank': 'Rank Atual',
                'stats.games-played': 'Jogos com Jax',
                'stats.jax-winrate': 'Taxa de Vitória (Jax)',
                'stats.win-streak': 'Sequência de Vitórias',
                'stats.jax-performance': 'Performance com Jax',
                'stats.kda': 'KDA Médio',
                'stats.cs-per-min': 'CS por Minuto',
                'stats.damage-per-game': 'Dano por Jogo',
                'stats.mastery-points': 'Pontos de Maestria',
                'stats.accounts': 'Contas Ativas',
                'stats.main-account': 'Principal',
                'stats.view-profile': 'Ver Perfil',
                'stats.recent-performance': 'Performance Recente',
                'stats.last-20-games': 'Últimos 20 Jogos',
                'stats.best-game': 'Melhor Jogo',
                'stats.last-updated': 'Última atualização',
                'stats.view-detailed': 'Ver Estatísticas Detalhadas',
                'stats.reference': 'Referência',
                'stats.with-jax': 'com Jax',
                'stats.top1': 'TOP1',
                'stats.challenger': 'Challenger',
                'stats.winrate': 'Win Rate',
                'stats.games': 'Jogos',
                'stats.rank': 'Rank',
                'stats.mastery': 'Maestria',
                'stats.loading': 'Carregando estatísticas...',
                
                'builds.title': 'Builds Recomendadas',
                'builds.subtitle': 'Construções otimizadas para cada situação',
                'builds.category.standard': 'Padrão',
                'builds.category.tank': 'Tank',
                'builds.category.bruiser': 'Bruiser',
                'builds.category.splitpush': 'Split Push',
                'builds.standard-desc': 'Build padrão para a maioria dos matchups',
                'builds.tank-desc': 'Contra champions com muita vida',
                'builds.engage-desc': 'Para times que precisam de engage',
                'builds.scaling-desc': 'Escalação infinita de vida',
                'builds.balanced-desc': 'Equilíbrio entre dano e resistência',
                'builds.dps-desc': 'Máximo DPS com attack speed',
                'builds.split-desc': 'Pressão lateral máxima',
                'builds.duelist-desc': '1v1 supremo com sustain',
                'builds.winrate': 'Taxa de Vitória',
                'builds.games': 'Jogos',
                'builds.items.core': 'Items Core',
                'builds.runes.recommended': 'Runas Recomendadas',
                'builds.runes.primary': 'Primária',
                'builds.runes.secondary': 'Secundária',
                'builds.loading': 'Carregando builds...',
                
                'matchups.title': 'Matchups',
                'matchups.subtitle': 'Análise detalhada contra champions populares',
                'matchups.win-rate': 'Win Rate:',
                'matchups.ban-rate': 'Ban Rate:',
                'matchups.popularity': 'Popularidade:',
                'matchups.tips-default': 'Evite trades longos no early game. Use Q para dodgear Q3 dele.',
                'matchups.updated': 'Atualizado:',
                'matchups.loading-champions': 'Carregando dados dos campeões...',
                'matchups.loading': 'Carregando matchups...',
                
                'guides.title': 'Guias Avançados',
                'guides.subtitle': 'Aprenda técnicas avançadas e estratégias',
                'guides.early-game': 'Início de Jogo',
                'guides.early-game-desc': 'Como dominar os primeiros níveis e ganhar vantagem',
                'guides.mid-game': 'Meio de Jogo',
                'guides.mid-game-desc': 'Transições, teamfights e controle de objetivos',
                'guides.late-game': 'Final de Jogo',
                'guides.late-game-desc': 'Como carregar partidas longas e fechar jogos',
                'guides.splitpush-guide': 'Split Push',
                'guides.splitpush-desc': 'Masterize a arte do split push avançado',
                'guides.macro': 'Macro Game',
                'guides.macro-desc': 'Decisões estratégicas e rotações otimizadas',
                'guides.teamfight': 'Team Fight',
                'guides.teamfight-desc': 'Combos avançados e otimizações de micro',
                'guides.read-more': 'Ler Mais',
                'guides.loading': 'Carregando guias...',
                
                'footer.about-nicklink': 'Sobre o NickLink',
                'footer.challenger-br': '🏆 Challenger BR',
                'footer.professional-streamer': '🎮 Streamer Profissional',
                'footer.top1-jax-br': '🇧🇷 Top 1 Jax BR',
                'footer.top1-jax-world': '🌍 Top 1 Jax do Mundo',
                'footer.updates': 'Atualizações',
                'footer.current-patch': '📅 Patch 25.17',
                'footer.updated-builds': '🔄 Builds Atualizadas',
                'footer.new-matchups': '⭐ Novas Matchups',
                'footer.current-meta': '🎮 Meta Atual',
                'footer.description': 'Guia especializado para Jax criado por um dos melhores jogadores do Mundo. Aprenda com estratégias testadas no mais alto nível competitivo.',
                'footer.quick-links': 'Links Rápidos',
                'footer.community': 'Comunidade',
                'footer.support': 'Suporte',
                'footer.developed-by': 'Desenvolvido por',
                'footer.rights': '© 2025 NickLink Guide. Todos os direitos reservados.',
                'footer.game-disclaimer': 'League of Legends é marca registrada da Riot Games, Inc.',
                
                'common.loading': 'Carregando...',
                'common.error': 'Erro ao carregar dados',
                'common.retry': 'Tentar Novamente',
                'common.close': 'Fechar',
                'common.view-more': 'Ver Mais',
                'common.back': 'Voltar'
            },
            
            'en-US': {
                'page.title': 'NickLink Guide - Master Jax in League of Legends',
                
                'nav.home': 'Home',
                'nav.matchups': 'Matchups',
                'nav.builds': 'Builds',
                'nav.guides': 'Guides',
                'nav.stats': 'Statistics',
                'nav.toggle-theme': 'Toggle Theme',
                'nav.language': 'Language',
                
                'hero.title': 'Master the',
                'hero.subtitle': 'Top Lane',
                'hero.description': 'Specialized guide created by NickLink, one of the best Jax players in the World. Learn advanced strategies, matchups and builds to dominate the Rift.',
                'hero.cta.primary': 'View Matchups',
                'hero.cta.secondary': 'Recommended Builds',
                'hero.loading': 'Loading strategies...',
                'hero.quote': '"Imagine if I had a real weapon"',
                
                'stats.reference': 'Reference',
                'stats.with-jax': 'with Jax',
                'stats.top1': 'TOP1',
                'stats.challenger': 'Challenger',
                'stats.winrate': 'Win Rate',
                'stats.games': 'Games',
                'stats.rank': 'Rank',
                'stats.mastery': 'Mastery',
                'stats.loading': 'Loading stats...',
                
                'matchups.title': 'Matchup Analysis',
                'matchups.subtitle': 'Master every top lane confrontation',
                'matchups.filter.all': 'All',
                'matchups.difficulty.easy': 'Easy',
                'matchups.difficulty.medium': 'Medium',
                'matchups.difficulty.hard': 'Hard',
                'matchups.difficulty.extreme': 'Extreme',
                'matchups.search-placeholder': 'Search champion...',
                'matchups.winrate': 'Win Rate',
                'matchups.games': 'Games',
                'matchups.strategy': 'Strategy',
                'matchups.runes': 'Runes',
                'matchups.items': 'Starting Items',
                'matchups.tips': 'Tips',
                'matchups.loading': 'Loading matchups...',
                'matchups.view-all': 'View All Matchups',
                
                'stats.section-title': 'Statistics',
                'stats.description': 'Real data from NickLink\'s ranked matches',
                'stats.overall-performance': 'Overall Performance',
                'stats.current-rank': 'Current Rank',
                'stats.games-played': 'Games with Jax',
                'stats.jax-winrate': 'Win Rate (Jax)',
                'stats.win-streak': 'Win Streak',
                'stats.jax-performance': 'Performance with Jax',
                'stats.kda': 'Average KDA',
                'stats.cs-per-min': 'CS per Minute',
                'stats.damage-per-game': 'Damage per Game',
                'stats.mastery-points': 'Mastery Points',
                'stats.accounts': 'Active Accounts',
                'stats.main-account': 'Main',
                'stats.view-profile': 'View Profile',
                'stats.recent-performance': 'Recent Performance',
                'stats.last-20-games': 'Last 20 Games',
                'stats.best-game': 'Best Game',
                'stats.last-updated': 'Last updated',
                'stats.view-detailed': 'View Detailed Statistics',
                'stats.reference': 'Reference',
                'stats.with-jax': 'with Jax',
                'stats.top1': 'TOP1',
                'stats.challenger': 'Challenger',
                'stats.winrate': 'Win Rate',
                'stats.games': 'Games',
                'stats.rank': 'Rank',
                'stats.mastery': 'Mastery',
                'stats.loading': 'Loading stats...',
                
                'builds.title': 'Recommended Builds',
                'builds.subtitle': 'Optimized builds for every situation',
                'builds.category.standard': 'Standard',
                'builds.category.tank': 'Tank',
                'builds.category.bruiser': 'Bruiser',
                'builds.category.splitpush': 'Split Push',
                'builds.standard-desc': 'Standard build for most matchups',
                'builds.tank-desc': 'Against champions with high health',
                'builds.engage-desc': 'For teams that need engage',
                'builds.scaling-desc': 'Infinite health scaling',
                'builds.balanced-desc': 'Balance between damage and resistance',
                'builds.dps-desc': 'Maximum DPS with attack speed',
                'builds.split-desc': 'Maximum side lane pressure',
                'builds.duelist-desc': 'Supreme 1v1 with sustain',
                'builds.winrate': 'Win Rate',
                'builds.games': 'Games',
                'builds.items.core': 'Core Items',
                'builds.runes.recommended': 'Recommended Runes',
                'builds.runes.primary': 'Primary',
                'builds.runes.secondary': 'Secondary',
                'builds.loading': 'Loading builds...',
                
                'matchups.title': 'Matchups',
                'matchups.subtitle': 'Detailed analysis against popular champions',
                'matchups.win-rate': 'Win Rate:',
                'matchups.ban-rate': 'Ban Rate:',
                'matchups.popularity': 'Popularity:',
                'matchups.tips-default': 'Avoid long trades in early game. Use Q to dodge his Q3.',
                'matchups.updated': 'Updated:',
                'matchups.loading-champions': 'Loading champion data...',
                'matchups.loading': 'Loading matchups...',
                
                'guides.title': 'Advanced Guides',
                'guides.subtitle': 'Learn advanced techniques and strategies',
                'guides.early-game': 'Early Game',
                'guides.early-game-desc': 'How to dominate early levels and gain advantage',
                'guides.mid-game': 'Mid Game',
                'guides.mid-game-desc': 'Transitions, teamfights and objective control',
                'guides.late-game': 'Late Game',
                'guides.late-game-desc': 'How to carry long games and close matches',
                'guides.splitpush-guide': 'Split Push',
                'guides.splitpush-desc': 'Master the art of advanced split pushing',
                'guides.macro': 'Macro Game',
                'guides.macro-desc': 'Strategic decisions and optimized rotations',
                'guides.teamfight': 'Team Fight',
                'guides.teamfight-desc': 'Advanced combos and micro optimizations',
                'guides.read-more': 'Read More',
                'guides.loading': 'Loading guides...',
                
                'footer.about-nicklink': 'About NickLink',
                'footer.challenger-br': '🏆 Challenger BR',
                'footer.professional-streamer': '🎮 Professional Streamer',
                'footer.top1-jax-br': '🇧🇷 Top 1 Jax BR',
                'footer.top1-jax-world': '🌍 Top 1 Jax World',
                'footer.updates': 'Updates',
                'footer.current-patch': '📅 Patch 25.17',
                'footer.updated-builds': '🔄 Updated Builds',
                'footer.new-matchups': '⭐ New Matchups',
                'footer.current-meta': '🎮 Current Meta',
                'footer.description': 'Specialized Jax guide created by one of the best players in the World. Learn with strategies tested at the highest competitive level.',
                'footer.quick-links': 'Quick Links',
                'footer.community': 'Community',
                'footer.support': 'Support',
                'footer.developed-by': 'Developed by',
                'footer.rights': '© 2025 NickLink Guide. All rights reserved.',
                'footer.game-disclaimer': 'League of Legends is a registered trademark of Riot Games, Inc.',
                
                'common.loading': 'Loading...',
                'common.error': 'Error loading data',
                'common.retry': 'Try Again',
                'common.close': 'Close',
                'common.view-more': 'View More',
                'common.back': 'Back'
            }
        };
        
        this.init();
    }

    init() {
        this.updateLanguage(this.currentLanguage);
        this.setupLanguageToggle();
    }

    setupLanguageToggle() {
        const toggleBtn = document.getElementById('language-toggle');
        const dropdown = document.getElementById('language-dropdown');
        const options = document.querySelectorAll('.language-option');

        if (!toggleBtn || !dropdown) return;

        const toggleText = toggleBtn.querySelector('.language-text');
        if (toggleText) {
            toggleText.textContent = this.currentLanguage === 'pt-BR' ? 'PT' : 'EN';
        }

        options.forEach(option => {
            option.classList.toggle('active', option.dataset.lang === this.currentLanguage);
        });

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('show');
        });

        document.addEventListener('click', () => {
            dropdown.classList.remove('show');
        });

        options.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                const newLang = option.dataset.lang;
                this.changeLanguage(newLang);
                dropdown.classList.remove('show');
            });
        });
    }

    changeLanguage(language) {
        this.currentLanguage = language;
        localStorage.setItem('language', language);
        
        const toggleText = document.querySelector('.language-text');
        if (toggleText) {
            toggleText.textContent = language === 'pt-BR' ? 'PT' : 'EN';
        }

        document.querySelectorAll('.language-option').forEach(option => {
            option.classList.toggle('active', option.dataset.lang === language);
        });

        this.updateLanguage(language);
    }

    updateLanguage(language) {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.translate(key, language);
            
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        });

        const titleKey = document.documentElement.getAttribute('data-title-i18n');
        if (titleKey) {
            const titleTranslation = this.translate('page.title', language);
            document.title = titleTranslation;
        }

        document.documentElement.lang = language;

        window.dispatchEvent(new CustomEvent('languageChanged', { 
            detail: { language, i18n: this } 
        }));
    }

    translate(key, language = this.currentLanguage) {
        const translations = this.translations[language];
        if (!translations) return key;
        
        return translations[key] || key;
    }

    t(key) {
        return this.translate(key);
    }

    getCurrentLanguage() {
        return this.currentLanguage;
    }
}

window.i18nManager = new I18nManager();
