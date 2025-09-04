class LoadingManager {
    constructor() {
        this.loadingScreen = document.getElementById('loading-screen');
        this.loadingProgress = document.querySelector('.loading-progress');
        this.isLoaded = false;
    }

    show() {
        if (this.loadingScreen) {
            this.loadingScreen.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    hide() {
        setTimeout(() => {
            if (this.loadingScreen) {
                this.loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    this.loadingScreen.style.display = 'none';
                    document.body.style.overflow = '';
                    this.isLoaded = true;
                }, 300);
            }
        }, 1200);
    }

    setProgress(percentage) {
        if (this.loadingProgress) {
            this.loadingProgress.style.width = `${percentage}%`;
        }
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
        this.currentTheme = localStorage.getItem('jax-theme') || 'dark';
        this.themeIcon = document.querySelector('.theme-icon');
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupEventListeners();
        return Promise.resolve();
    }

    setupEventListeners() {
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(this.currentTheme);
        localStorage.setItem('jax-theme', this.currentTheme);
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        
        if (this.themeIcon) {
            this.themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }

        if (theme === 'light') {
            const root = document.documentElement;
            root.style.setProperty('--background', '#f5f5f5');
            root.style.setProperty('--background-light', '#ffffff');
            root.style.setProperty('--background-card', '#ffffff');
            root.style.setProperty('--text-primary', '#1a1a1a');
            root.style.setProperty('--text-secondary', '#666666');
        } else {
            const root = document.documentElement;
            root.style.removeProperty('--background');
            root.style.removeProperty('--background-light');
            root.style.removeProperty('--background-card');
            root.style.removeProperty('--text-primary');
            root.style.removeProperty('--text-secondary');
        }
    }
}

class NavigationManager {
    constructor(navigateCallback) {
        this.navigateCallback = navigateCallback;
        this.mobileMenuOpen = false;
        this.navbar = document.getElementById('navbar');
        this.mobileToggle = document.getElementById('mobile-menu-toggle');
        this.navLinks = document.getElementById('nav-links');
    }

    init() {
        this.setupEventListeners();
        this.handleScroll();
        return Promise.resolve();
    }

    setupEventListeners() {
        window.addEventListener('scroll', this.throttle(this.handleScroll.bind(this), 16));
        
        if (this.mobileToggle) {
            this.mobileToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMobileMenu();
            });
        }

        document.addEventListener('click', (e) => {
            if (this.mobileMenuOpen && !e.target.closest('.nav-container')) {
                this.closeMobileMenu();
            }
        });
    }

    handleScroll() {
        const scrolled = window.scrollY > 50;
        if (this.navbar) {
            this.navbar.classList.toggle('scrolled', scrolled);
        }
    }

    toggleMobileMenu() {
        this.mobileMenuOpen = !this.mobileMenuOpen;
        
        if (this.mobileToggle) {
            this.mobileToggle.classList.toggle('active', this.mobileMenuOpen);
        }
        
        if (this.navLinks) {
            this.navLinks.classList.toggle('active', this.mobileMenuOpen);
        }
        
        document.body.style.overflow = this.mobileMenuOpen ? 'hidden' : '';
    }

    closeMobileMenu() {
        this.mobileMenuOpen = false;
        
        if (this.mobileToggle) {
            this.mobileToggle.classList.remove('active');
        }
        
        if (this.navLinks) {
            this.navLinks.classList.remove('active');
        }
        
        document.body.style.overflow = '';
    }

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
        }
    }

    handleResize() {
        if (window.innerWidth > 768 && this.mobileMenuOpen) {
            this.closeMobileMenu();
        }
    }
}

class MatchupManager {
    constructor() {
        this.matchupsGrid = document.getElementById('matchups-grid');
        this.championSearch = document.getElementById('champion-search');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.currentFilter = 'all';
        this.searchTerm = '';
        this.matchupsData = [];
    }

    init() {
        this.setupEventListeners();
        return Promise.resolve();
    }

    setupEventListeners() {
        if (this.championSearch) {
            this.championSearch.addEventListener('input', (e) => {
                this.searchTerm = e.target.value.toLowerCase();
                this.filterMatchups();
            });
        }

        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.difficulty;
                this.filterMatchups();
            });
        });

        document.addEventListener('click', (e) => {
            if (e.target.closest('.matchup-card')) {
                const championName = e.target.closest('.matchup-card').dataset.champion;
                this.showMatchupModal(championName);
            }
        });
    }

    loadMatchups() {
        if (typeof championsData === 'undefined') {
            console.error('Champions data not loaded');
            return;
        }

        this.matchupsData = championsData;
        this.renderMatchups(this.matchupsData);
    }

    renderMatchups(matchups) {
        if (!this.matchupsGrid) return;

        this.matchupsGrid.innerHTML = matchups.map(champion => `
            <div class="matchup-card ${champion.difficulty}" data-champion="${champion.name}">
                <div class="matchup-header">
                    <img src="./assets/champions/${champion.name.toLowerCase()}.png" 
                         alt="${champion.name}" 
                         onerror="this.src='./assets/placeholder.png'">
                    <div class="matchup-info">
                        <h3>${champion.name}</h3>
                        <span class="difficulty-badge ${champion.difficulty}">
                            ${this.getDifficultyText(champion.difficulty)}
                        </span>
                    </div>
                </div>
                <div class="matchup-stats">
                    <div class="stat">
                        <span class="stat-label">Win Rate:</span>
                        <span class="stat-value">${champion.winRate}%</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">Ban Rate:</span>
                        <span class="stat-value">${champion.banRate}%</span>
                    </div>
                </div>
                <div class="matchup-preview">
                    <p>${champion.strategy.substring(0, 100)}...</p>
                </div>
            </div>
        `).join('');

        this.matchupsGrid.querySelectorAll('.matchup-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 50}ms`;
            card.classList.add('fade-in-up');
        });
    }

    filterMatchups() {
        let filtered = this.matchupsData;

        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(champion => champion.difficulty === this.currentFilter);
        }

        if (this.searchTerm) {
            filtered = filtered.filter(champion => 
                champion.name.toLowerCase().includes(this.searchTerm)
            );
        }

        this.renderMatchups(filtered);
    }

    getDifficultyText(difficulty) {
        const difficultyMap = {
            'easy': 'Fácil',
            'medium': 'Médio',
            'hard': 'Difícil',
            'extreme': 'Extremo'
        };
        return difficultyMap[difficulty] || difficulty;
    }

    showMatchupModal(championName) {
        const champion = this.matchupsData.find(c => c.name === championName);
        if (!champion) return;

        const modal = document.getElementById('matchup-modal');
        const modalBody = document.getElementById('modal-body');
        
        if (!modal || !modalBody) return;

        modalBody.innerHTML = `
            <div class="matchup-detail">
                <div class="matchup-detail-header">
                    <img src="./assets/champions/${champion.name.toLowerCase()}.png" 
                         alt="${champion.name}"
                         onerror="this.src='./assets/placeholder.png'">
                    <div>
                        <h2>Jax vs ${champion.name}</h2>
                        <span class="difficulty-badge ${champion.difficulty}">
                            ${this.getDifficultyText(champion.difficulty)}
                        </span>
                    </div>
                </div>
                <div class="matchup-detail-stats">
                    <div class="stat-item">
                        <span class="stat-label">Win Rate</span>
                        <span class="stat-value">${champion.winRate}%</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Ban Rate</span>
                        <span class="stat-value">${champion.banRate}%</span>
                    </div>
                </div>
                <div class="matchup-detail-content">
                    <div class="strategy-section">
                        <h3>Estratégia</h3>
                        <p>${champion.strategy}</p>
                    </div>
                    <div class="tips-section">
                        <h3>Dicas Importantes</h3>
                        <ul>
                            ${champion.tips.map(tip => `<li>${tip}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;

        modal.classList.add('active');
    }
}

class BuildsManager {
    constructor() {
        this.buildsGrid = document.getElementById('builds-grid');
        this.categoryButtons = document.querySelectorAll('.category-btn');
        this.currentCategory = 'standard';
        this.buildsData = [];
    }

    init() {
        this.setupEventListeners();
        return Promise.resolve();
    }

    setupEventListeners() {
        this.categoryButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.categoryButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentCategory = e.target.dataset.category;
                this.loadBuilds();
            });
        });
    }

    loadBuilds() {
        if (typeof buildsData === 'undefined') {
            console.error('Builds data not loaded');
            return;
        }

        const categoryBuilds = buildsData.filter(build => 
            build.category === this.currentCategory
        );

        this.renderBuilds(categoryBuilds);
    }

    renderBuilds(builds) {
        if (!this.buildsGrid) return;

        this.buildsGrid.innerHTML = builds.map((build, index) => `
            <div class="build-card" style="animation-delay: ${index * 100}ms">
                <div class="build-header">
                    <h3>${build.name}</h3>
                    <span class="build-category">${build.category}</span>
                </div>
                <div class="build-items">
                    ${build.items.map(item => `
                        <img src="./assets/items/${item}.png" 
                             alt="${item}"
                             onerror="this.src='./assets/placeholder.png'"
                             title="${item}">
                    `).join('')}
                </div>
                <div class="build-runes">
                    <h4>Runas</h4>
                    <div class="runes-grid">
                        ${build.runes.primary.map(rune => `
                            <img src="./assets/runes/${rune}.png" 
                                 alt="${rune}"
                                 onerror="this.src='./assets/placeholder.png'"
                                 class="rune-icon">
                        `).join('')}
                    </div>
                </div>
                <div class="build-description">
                    <p>${build.description}</p>
                </div>
                <div class="build-stats">
                    <span>Win Rate: ${build.winRate}%</span>
                    <span>Situação: ${build.situation}</span>
                </div>
            </div>
        `).join('');

        this.buildsGrid.querySelectorAll('.build-card').forEach(card => {
            card.classList.add('fade-in-up');
        });
    }
}

if (typeof window !== 'undefined') {
    window.LoadingManager = LoadingManager;
    window.ThemeManager = ThemeManager;
    window.NavigationManager = NavigationManager;
    window.MatchupManager = MatchupManager;
    window.BuildsManager = BuildsManager;
}
