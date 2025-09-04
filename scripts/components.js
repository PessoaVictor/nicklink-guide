class LoadingManager {
    constructor() {
        this.loadingScreen = document.getElementById('loading-screen');
        this.loadingProgress = document.querySelector('.loading-progress');
        this.isLoaded = false;
    }

    show() {
        this.loadingScreen.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    hide() {
        setTimeout(() => {
            this.loadingScreen.classList.add('hidden');
            document.body.style.overflow = '';
            this.isLoaded = true;
        }, 1500);
    }

    setProgress(percentage) {
        this.loadingProgress.style.width = `${percentage}%`;
    }

    simulateLoading() {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => this.hide(), 500);
            }
            this.setProgress(progress);
        }, 200);
    }
}

class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.currentTheme = localStorage.getItem('theme') || 'dark';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.themeToggle?.addEventListener('click', () => this.toggleTheme());
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        if (this.themeToggle) {
            const icon = this.themeToggle.querySelector('.theme-icon');
            icon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
        this.currentTheme = theme;
        localStorage.setItem('theme', theme);
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(newTheme);
    }
}

class NavigationManager {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        this.mobileMenu = document.getElementById('nav-links');
        this.sections = document.querySelectorAll('.section, .hero-section');
        this.currentSection = 'home';
        this.init();
    }

    init() {
        this.setupScrollListener();
        this.setupNavigation();
        this.setupMobileMenu();
        
        this.navigateToSection('home');
    }

    setupScrollListener() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    handleScroll() {
        if (window.scrollY > 50) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }

        let currentSection = 'home';
        this.sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                currentSection = section.id;
            }
        });

        if (currentSection !== this.currentSection) {
            this.updateActiveSection(currentSection);
        }
    }

    setupNavigation() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetSection = link.dataset.section;
                this.navigateToSection(targetSection);
                this.closeMobileMenu();
            });
        });

        document.addEventListener('click', (e) => {
            if (e.target.dataset.section) {
                e.preventDefault();
                this.navigateToSection(e.target.dataset.section);
            }
        });
    }

    setupMobileMenu() {
        this.mobileMenuToggle?.addEventListener('click', () => {
            this.toggleMobileMenu();
        });

        document.addEventListener('click', (e) => {
            if (!this.navbar.contains(e.target) && this.mobileMenu.classList.contains('active')) {
                this.closeMobileMenu();
            }
        });
    }

    navigateToSection(sectionId) {
        const allSections = document.querySelectorAll('.section, .hero-section');
        allSections.forEach(section => {
            section.classList.remove('active-section');
        });

        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active-section');
            this.updateActiveSection(sectionId);
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    updateActiveSection(sectionId) {
        this.currentSection = sectionId;
        
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.section === sectionId) {
                link.classList.add('active');
            }
        });
    }

    toggleMobileMenu() {
        this.mobileMenuToggle.classList.toggle('active');
        this.mobileMenu.classList.toggle('active');
    }

    closeMobileMenu() {
        this.mobileMenuToggle.classList.remove('active');
        this.mobileMenu.classList.remove('active');
    }
}

class MatchupManager {
    constructor() {
        this.matchupsGrid = document.getElementById('matchups-grid');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.searchInput = document.getElementById('champion-search');
        this.modal = document.getElementById('matchup-modal');
        this.modalBody = document.getElementById('modal-body');
        this.modalClose = document.getElementById('modal-close');
        this.currentFilter = 'all';
        this.searchTerm = '';
        this.matchupsData = [];
        this.isLoading = false;
        this.init();
    }

    async init() {
        await this.loadMatchupsData();
        this.setupFilters();
        this.setupSearch();
        this.setupModal();
        this.renderMatchups();
    }

    async loadMatchupsData() {
        if (this.isLoading) return;
        this.isLoading = true;

        try {
            if (this.matchupsGrid) {
                this.matchupsGrid.innerHTML = `
                    <div class="loading-matchups">
                        <div class="loading-spinner"></div>
                        <p data-i18n="matchups.loading-champions">Carregando dados dos campeões...</p>
                    </div>
                `;
            }

            if (window.gameDataManager) {
                this.matchupsData = await window.gameDataManager.getAllTopLaneMatchups();
            } else {
                this.matchupsData = Object.entries(championsData).map(([key, data]) => ({
                    name: data.name || key,
                    imageUrl: `./assets/champions/${key}.png`,
                    winRate: data.winRate || 50,
                    banRate: data.banRate || 5,
                    difficulty: data.difficulty || 'medium',
                    ...data
                }));
            }

            console.log(`Carregados ${this.matchupsData.length} matchups`);
        } catch (error) {
            console.error('Erro ao carregar matchups:', error);
            this.matchupsData = this.getFallbackData();
        } finally {
            this.isLoading = false;
        }
    }

    getFallbackData() {
        return [
            { name: 'Aatrox', difficulty: 'medium', winRate: 52, banRate: 8, imageUrl: './assets/champions/aatrox.png' },
            { name: 'Camille', difficulty: 'hard', winRate: 49, banRate: 12, imageUrl: './assets/champions/camille.png' },
            { name: 'Darius', difficulty: 'hard', winRate: 45, banRate: 16, imageUrl: './assets/champions/darius.png' },
            { name: 'Fiora', difficulty: 'extreme', winRate: 50, banRate: 6, imageUrl: './assets/champions/fiora.png' },
            { name: 'Garen', difficulty: 'easy', winRate: 58, banRate: 2, imageUrl: './assets/champions/garen.png' }
        ];
    }

    renderMatchups() {
        if (!this.matchupsGrid || this.isLoading) return;

        const filteredMatchups = this.getFilteredMatchups();
        
        if (filteredMatchups.length === 0) {
            this.matchupsGrid.innerHTML = `
                <div class="no-results">
                    <h3>Nenhum matchup encontrado</h3>
                    <p>Tente ajustar os filtros de busca</p>
                </div>
            `;
            return;
        }

        this.matchupsGrid.innerHTML = filteredMatchups.map((champion, index) => `
            <div class="matchup-card fade-in-up" data-champion="${champion.name}" data-difficulty="${champion.difficulty}" style="animation-delay: ${index * 100}ms">
                <div class="matchup-header">
                    <img src="${champion.imageUrl}" alt="${champion.name}" class="champion-avatar" 
                         onerror="this.src='./assets/champions/jax.png'"
                         loading="lazy">
                    <div class="matchup-info">
                        <h3>${champion.name}</h3>
                        <span class="difficulty ${champion.difficulty}">${this.getDifficultyText(champion.difficulty)}</span>
                    </div>
                </div>
                <div class="matchup-stats">
                    <div class="stat-row">
                        <span class="stat-name" data-i18n="matchups.win-rate">Win Rate:</span>
                        <span class="stat-value">${champion.winRate}%</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-name" data-i18n="matchups.ban-rate">Ban Rate:</span>
                        <span class="stat-value">${champion.banRate}%</span>
                    </div>
                    ${champion.popularityRank ? `
                        <div class="stat-row">
                            <span class="stat-name" data-i18n="matchups.popularity">Popularidade:</span>
                            <span class="stat-value">#${champion.popularityRank}</span>
                        </div>
                    ` : ''}
                </div>
                <div class="matchup-tips">
                    <span data-i18n="matchups.tips-default">${champion.tips || 'Evite trades longos no early game. Use Q para dodgear Q3 dele.'}</span>
                </div>
                ${champion.lastUpdated ? `
                    <div class="last-updated">
                        <small><span data-i18n="matchups.updated">Atualizado:</span> ${champion.lastUpdated}</small>
                    </div>
                ` : ''}
            </div>
        `).join('');

        this.matchupsGrid.querySelectorAll('.matchup-card').forEach(card => {
            card.addEventListener('click', () => {
                const championName = card.dataset.champion;
                this.openMatchupModal(championName);
            });
        });

        this.triggerAnimations();
    }

    getFilteredMatchups() {
        let matchups = [...this.matchupsData];

        if (this.currentFilter !== 'all') {
            matchups = matchups.filter(champion => 
                champion.difficulty === this.currentFilter
            );
        }

        if (this.searchTerm) {
            matchups = matchups.filter(champion =>
                champion.name.toLowerCase().includes(this.searchTerm.toLowerCase())
            );
        }

        matchups.sort((a, b) => a.name.localeCompare(b.name));

        return matchups;
    }

    getDifficultyText(difficulty) {
        const texts = {
            easy: 'Fácil',
            medium: 'Médio', 
            hard: 'Difícil',
            extreme: 'Extremo'
        };
        return texts[difficulty] || difficulty;
    }

    setupFilters() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.filterButtons.forEach(b => b.classList.remove('active'));
                button.classList.add('active');
                
                this.currentFilter = button.dataset.difficulty;
                
                this.renderMatchups();
            });
        });
    }

    setupSearch() {
        if (!this.searchInput) return;

        let debounceTimer;
        this.searchInput.addEventListener('input', (e) => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                this.searchTerm = e.target.value;
                this.renderMatchups();
            }, 300);
        });
    }

    setupModal() {
        if (!this.modal) return;

        this.modalClose?.addEventListener('click', () => {
            this.closeModal();
        });

        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }

    openMatchupModal(championKey) {
        const champion = championsData[championKey];
        if (!champion) return;

        this.modalBody.innerHTML = `
            <div class="modal-matchup-header">
                <div class="modal-champion-info">
                    <img src="./assets/champions/${championKey}.png" alt="${champion.name}" class="modal-champion-avatar" onerror="this.src='./assets/champions/jax.png'">
                    <div>
                        <h2>${champion.name} vs Jax</h2>
                        <span class="difficulty ${champion.difficulty}">${this.getDifficultyText(champion.difficulty)}</span>
                    </div>
                </div>
                <div class="modal-stats">
                    <div class="modal-stat">
                        <span class="stat-label">Win Rate</span>
                        <span class="stat-value">${champion.winRate}%</span>
                    </div>
                    <div class="modal-stat">
                        <span class="stat-label">Ban Rate</span>
                        <span class="stat-value">${champion.banRate}%</span>
                    </div>
                </div>
            </div>
            
            <div class="modal-content-grid">
                <div class="modal-section">
                    <h3>🎯 Estratégia Principal</h3>
                    <p>${champion.strategy}</p>
                </div>
                
                <div class="modal-section">
                    <h3>💡 Pontos-Chave</h3>
                    <ul>
                        ${champion.keyPoints.map(point => `<li>${point}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="modal-section">
                    <h3>🛡️ Build Recomendada</h3>
                    <div class="modal-items">
                        <div class="items-category">
                            <h4>Core Items:</h4>
                            <div class="items-list">
                                ${champion.items.core.map(item => `
                                    <div class="modal-item">
                                        <img src="./assets/items/${item.toLowerCase().replace(/[^a-z0-9]/g, '-')}.png" alt="${item}" onerror="this.src='./assets/items/placeholder.png'">
                                        <span>${item}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        ${champion.items.situational ? `
                            <div class="items-category">
                                <h4>Situational:</h4>
                                <div class="items-list">
                                    ${champion.items.situational.map(item => `
                                        <div class="modal-item">
                                            <img src="./assets/items/${item.toLowerCase().replace(/[^a-z0-9]/g, '-')}.png" alt="${item}" onerror="this.src='./assets/items/placeholder.png'">
                                            <span>${item}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>
                
                <div class="modal-section">
                    <h3>📜 Runas</h3>
                    <div class="modal-runes">
                        <div class="rune-tree">
                            <h4>Primary: ${champion.runes.primary}</h4>
                        </div>
                        <div class="rune-tree">
                            <h4>Secondary: ${champion.runes.secondary}</h4>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    triggerAnimations() {
        const cards = this.matchupsGrid.querySelectorAll('.matchup-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animate');
            }, index * 100);
        });
    }
}

class BuildsManager {
    constructor() {
        this.buildsGrid = document.getElementById('builds-grid');
        this.categoryButtons = document.querySelectorAll('.category-btn');
        this.currentCategory = 'standard';
        this.buildsData = null;
        this.init();
    }

    async init() {
        await this.loadBuildsData();
        this.renderBuilds();
        this.setupCategories();
    }

    async loadBuildsData() {
        try {
            if (window.gameDataManager) {
                this.buildsData = window.gameDataManager.getBuildsData();
            } else {
                this.buildsData = this.getDefaultBuildsData();
            }
        } catch (error) {
            console.error('Erro ao carregar builds:', error);
            this.buildsData = this.getDefaultBuildsData();
        }
    }

    getDefaultBuildsData() {
        return {
            standard: [{
                name: "Trinity Force Build",
                description: "Build padrão para a maioria dos matchups",
                descriptionKey: "builds.standard-desc",
                items: [
                    { name: "Trinity Force", image: "./assets/items/Trinity_Force_item.png" },
                    { name: "Sterak's Gage", image: "./assets/items/Sterak's_Gage_item.png" }
                ],
                winRate: "67.3%",
                games: "15.2k"
            }]
        };
    }

    renderBuilds() {
        if (!this.buildsGrid || !this.buildsData) return;

        const builds = this.buildsData[this.currentCategory];
        if (!builds || builds.length === 0) return;

        this.buildsGrid.innerHTML = builds.map((build, index) => `
            <div class="build-card fade-in-up" style="animation-delay: ${index * 150}ms">
                <div class="build-header">
                    <h3 class="build-title">${build.name}</h3>
                    <p class="build-description" data-i18n="${build.descriptionKey || 'builds.standard-desc'}">${build.description}</p>
                    <div class="build-meta">
                        <span class="build-winrate"><span data-i18n="builds.winrate">Taxa de Vitória</span>: ${build.winRate}</span>
                        <span class="build-games"><span data-i18n="builds.games">Jogos</span>: ${build.games}</span>
                    </div>
                </div>
                
                <div class="items-section">
                    <h4 class="items-label" data-i18n="builds.items.core">Items Core</h4>
                    <div class="items-row">
                        ${build.items.map(item => `
                            <div class="item-tooltip" title="${item.name}">
                                <img src="${item.image}" alt="${item.name}" class="item-icon" 
                                     onerror="this.src='./assets/items/Doran's_Blade_item.png'"
                                     loading="lazy">
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="runes-section">
                    <h4 class="items-label" data-i18n="builds.runes.recommended">Runas Recomendadas</h4>
                    <div class="rune-info">
                        <div class="rune-primary">
                            <span class="rune-label" data-i18n="builds.runes.primary">Primária:</span>
                            <span class="rune-name">${build.runes.primary}</span>
                        </div>
                        <div class="rune-secondary">
                            <span class="rune-label" data-i18n="builds.runes.secondary">Secundária:</span>
                            <span class="rune-name">${build.runes.secondary}</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        this.triggerAnimations();

        if (window.i18nManager) {
            window.i18nManager.updateLanguage(window.i18nManager.getCurrentLanguage());
        }
    }

    triggerAnimations() {
        const cards = this.buildsGrid.querySelectorAll('.build-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animate');
            }, index * 100);
        });
    }

    setupCategories() {
        this.categoryButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                
                this.categoryButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                this.currentCategory = button.dataset.category;
                this.renderBuilds();
            });
        });
    }
}

class AnimationManager {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.setupParticleSystem();
    }

    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, this.observerOptions);

        const animatedElements = document.querySelectorAll(
            '.fade-in-up, .fade-in-left, .fade-in-right, .scale-in, .stagger-in'
        );
        
        animatedElements.forEach(el => observer.observe(el));
    }

    setupParticleSystem() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles';
        
        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 10}s`;
            particle.style.animationDuration = `${10 + Math.random() * 10}s`;
            particlesContainer.appendChild(particle);
        }

        heroSection.appendChild(particlesContainer);
    }

    addHoverEffects() {
        const interactiveElements = document.querySelectorAll(
            '.btn, .card, .nav-link, .matchup-card, .guide-card'
        );

        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.style.willChange = 'transform';
            });

            element.addEventListener('mouseleave', () => {
                element.style.willChange = 'auto';
            });
        });
    }
}

const utils = {
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    },

    getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    createRippleEffect(element, event) {
        const circle = document.createElement('span');
        const diameter = Math.max(element.clientWidth, element.clientHeight);
        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - element.offsetLeft - radius}px`;
        circle.style.top = `${event.clientY - element.offsetTop - radius}px`;
        circle.classList.add('ripple');

        const ripple = element.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }

        element.appendChild(circle);
    }
};

class StatsManager {
    constructor() {
        this.statsContainer = document.querySelector('#stats .section-container');
        this.statsData = null;
        this.init();
    }

    async init() {
        await this.loadStats();
        this.render();
    }

    async loadStats() {
        console.log('📊 Iniciando carregamento das estatísticas do NickLink...');
        
        try {
            if (window.statsService) {
                const apiStatus = await window.statsService.testAPIs();
                console.log('📡 Status das APIs:', apiStatus);
                
                this.statsData = await window.statsService.getCombinedStats();
                console.log('📈 Dados carregados:', this.statsData);
            }
        } catch (error) {
            console.error('❌ Erro ao carregar estatísticas:', error);
        }
    }

    render() {
        if (!this.statsContainer || !this.statsData) return;

        const formattedStats = window.statsService.formatStatsForDisplay(this.statsData);
        
        this.statsContainer.innerHTML = `
            <div class="section-header">
                <h2 class="section-title" data-i18n="stats.section-title">Estatísticas</h2>
                <p class="section-description" data-i18n="stats.description">
                    Dados reais das partidas ranqueadas do NickLink
                </p>
            </div>

            <div class="stats-grid">
                <div class="stats-overview">
                    <h3 class="stats-subtitle" data-i18n="stats.overall-performance">Performance Geral</h3>
                    <div class="stats-cards">
                        <div class="stat-card highlight">
                            <div class="stat-icon">🏆</div>
                            <div class="stat-content">
                                <span class="stat-value">${formattedStats.rank}</span>
                                <span class="stat-label" data-i18n="stats.current-rank">Rank Atual</span>
                            </div>
                        </div>
                        
                        <div class="stat-card">
                            <div class="stat-icon">⚔️</div>
                            <div class="stat-content">
                                <span class="stat-value">${formattedStats.gamesPlayed}</span>
                                <span class="stat-label" data-i18n="stats.games-played">Jogos com Jax</span>
                            </div>
                        </div>
                        
                        <div class="stat-card success">
                            <div class="stat-icon">📈</div>
                            <div class="stat-content">
                                <span class="stat-value">${formattedStats.winRate}</span>
                                <span class="stat-label" data-i18n="stats.jax-winrate">Taxa de Vitória (Jax)</span>
                            </div>
                        </div>
                        
                        <div class="stat-card">
                            <div class="stat-icon">🔥</div>
                            <div class="stat-content">
                                <span class="stat-value">${formattedStats.winStreak}</span>
                                <span class="stat-label" data-i18n="stats.win-streak">Sequência de Vitórias</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="stats-performance">
                    <h3 class="stats-subtitle" data-i18n="stats.jax-performance">Performance com Jax</h3>
                    <div class="performance-grid">
                        <div class="performance-item">
                            <span class="performance-label" data-i18n="stats.kda">KDA Médio</span>
                            <span class="performance-value">${formattedStats.averageKDA}</span>
                            <span class="performance-ratio">(${formattedStats.kda})</span>
                        </div>
                        
                        <div class="performance-item">
                            <span class="performance-label" data-i18n="stats.cs-per-min">CS por Minuto</span>
                            <span class="performance-value">${formattedStats.cs}</span>
                        </div>
                        
                        <div class="performance-item">
                            <span class="performance-label" data-i18n="stats.damage-per-game">Dano por Jogo</span>
                            <span class="performance-value">${formattedStats.damage}</span>
                        </div>
                        
                        <div class="performance-item">
                            <span class="performance-label" data-i18n="stats.mastery-points">Pontos de Maestria</span>
                            <span class="performance-value">${formattedStats.masteryPoints}</span>
                        </div>
                    </div>
                </div>

                <div class="stats-accounts">
                    <h3 class="stats-subtitle" data-i18n="stats.accounts">Contas Ativas</h3>
                    <div class="accounts-list">
                        ${this.statsData.accounts.map(account => `
                            <div class="account-item ${account.primary ? 'primary' : ''}">
                                <div class="account-info">
                                    <span class="account-name">${account.name}#${account.tag}</span>
                                    <span class="account-region">${account.region.toUpperCase()}</span>
                                    ${account.primary ? '<span class="account-badge" data-i18n="stats.main-account">Principal</span>' : ''}
                                </div>
                                <a href="${account.url}" target="_blank" class="account-link" data-i18n="stats.view-profile">
                                    Ver Perfil
                                </a>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="stats-recent">
                    <h3 class="stats-subtitle" data-i18n="stats.recent-performance">Performance Recente</h3>
                    <div class="recent-stats">
                        <div class="recent-item">
                            <span class="recent-label" data-i18n="stats.last-20-games">Últimos 20 Jogos</span>
                            <span class="recent-value">
                                ${this.statsData.recentPerformance.last20Games.wins}W - ${this.statsData.recentPerformance.last20Games.losses}L
                                (${this.statsData.recentPerformance.last20Games.winRate}%)
                            </span>
                        </div>
                        
                        <div class="recent-item">
                            <span class="recent-label" data-i18n="stats.best-game">Melhor Jogo</span>
                            <span class="recent-value">
                                ${this.statsData.recentPerformance.bestPerformance.kills}/${this.statsData.recentPerformance.bestPerformance.deaths}/${this.statsData.recentPerformance.bestPerformance.assists}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="stats-footer">
                <p class="stats-update" data-i18n="stats.last-updated">
                    Última atualização: ${new Date(this.statsData.lastUpdated).toLocaleDateString('pt-BR')}
                </p>
                <a href="${window.statsService.getPrimaryAccountLink()}" target="_blank" class="stats-link" data-i18n="stats.view-detailed">
                    Ver Estatísticas Detalhadas
                </a>
            </div>
        `;

        if (window.i18nManager) {
            window.i18nManager.updateLanguage(window.i18nManager.getCurrentLanguage());
        }
    }

    async refresh() {
        this.statsContainer.innerHTML = '<div class="loading" data-i18n="stats.loading">Carregando estatísticas...</div>';
        await this.loadStats();
        this.render();
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        LoadingManager,
        ThemeManager,
        NavigationManager,
        MatchupManager,
        BuildsManager,
        StatsManager,
        AnimationManager,
        utils
    };
}
