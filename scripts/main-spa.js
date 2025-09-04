class JaxSPA {
    constructor() {
        this.currentRoute = 'home';
        this.components = new Map();
        this.router = new SPARouter();
        this.isInitialized = false;
        
        this.navigateTo = this.navigateTo.bind(this);
        this.handleRouteChange = this.handleRouteChange.bind(this);
    }

    async init() {
        try {
            console.log('🚀 Initializing Jax Guide SPA...');
            
            await this.initializeLoadingManager();
            
            await this.initializeCoreComponents();
            
            this.setupRouting();
            
            this.setupEventHandlers();
            
            this.handleInitialRoute();
            
            this.initializePerformanceFeatures();
            
            this.isInitialized = true;
            console.log('✅ SPA initialized successfully!');
            
        } catch (error) {
            console.error('❌ SPA initialization failed:', error);
            this.showErrorState(error);
        }
    }

    async initializeLoadingManager() {
        this.components.set('loading', new LoadingManager());
        const loading = this.components.get('loading');
        loading.show();
        loading.simulateLoading();
    }

    async initializeCoreComponents() {
        const componentInitializers = [
            ['theme', () => new ThemeManager()],
            ['navigation', () => new NavigationManager(this.navigateTo)],
            ['matchups', () => new MatchupManager()],
            ['builds', () => new BuildsManager()]
        ];

        for (const [name, initializer] of componentInitializers) {
            try {
                const component = initializer();
                if (component && typeof component.init === 'function') {
                    await component.init();
                }
                this.components.set(name, component);
            } catch (error) {
                console.error(`Failed to initialize ${name} component:`, error);
            }
        }
    }

    setupRouting() {
        this.router.addRoute('home', () => this.showSection('home'));
        this.router.addRoute('matchups', () => this.showSection('matchups'));
        this.router.addRoute('builds', () => this.showSection('builds'));
        this.router.addRoute('guides', () => this.showSection('guides'));
        this.router.addRoute('stats', () => this.showSection('stats'));

        this.router.onRouteChange(this.handleRouteChange);
    }

    setupEventHandlers() {
        document.addEventListener('click', this.handleGlobalClick.bind(this));
        window.addEventListener('resize', this.debounce(this.handleResize.bind(this), 250));
        document.addEventListener('visibilitychange', this.handleVisibilityChange.bind(this));
        
        document.addEventListener('keydown', this.handleKeyboard.bind(this));
    }

    handleGlobalClick(event) {
        const target = event.target;
        
        if (target.matches('[data-section]') || target.closest('[data-section]')) {
            event.preventDefault();
            const element = target.matches('[data-section]') ? target : target.closest('[data-section]');
            const section = element.dataset.section;
            this.navigateTo(section);
            return;
        }

        if (target.matches('.modal-overlay, .modal-close')) {
            this.closeModals();
            return;
        }
    }

    navigateTo(route) {
        if (this.currentRoute === route) return;
        
        this.router.navigate(route);
    }

    handleRouteChange(route) {
        this.currentRoute = route;
        this.updateActiveNavigation(route);
        
        if (typeof gtag !== 'undefined') {
            gtag('config', 'GA_MEASUREMENT_ID', {
                page_path: `/${route}`
            });
        }
    }

    showSection(sectionId) {
        const sections = document.querySelectorAll('.section, .hero-section');
        const targetSection = document.getElementById(sectionId);
        
        if (!targetSection) {
            console.error(`Section ${sectionId} not found`);
            return;
        }

        sections.forEach(section => {
            if (section.classList.contains('active-section')) {
                section.style.opacity = '0';
                setTimeout(() => {
                    section.classList.remove('active-section');
                }, 200);
            }
        });

        setTimeout(() => {
            targetSection.classList.add('active-section');
            targetSection.style.opacity = '0';
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            
            requestAnimationFrame(() => {
                targetSection.style.opacity = '1';
            });
            
            this.loadSectionData(sectionId);
        }, 250);
    }

    loadSectionData(sectionId) {
        const component = this.components.get(sectionId);
        
        switch (sectionId) {
            case 'matchups':
                if (component && typeof component.loadMatchups === 'function') {
                    component.loadMatchups();
                }
                break;
                
            case 'builds':
                if (component && typeof component.loadBuilds === 'function') {
                    component.loadBuilds();
                }
                break;
                
            case 'stats':
                this.animateStatsCounters();
                break;
        }
    }

    updateActiveNavigation(activeRoute) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.section === activeRoute) {
                link.classList.add('active');
            }
        });
    }

    animateStatsCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const text = counter.textContent;
            const target = parseFloat(text.replace(/[^\d.]/g, ''));
            
            if (isNaN(target)) return;
            
            const duration = 1000;
            const start = performance.now();
            
            const animate = (currentTime) => {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                const current = target * this.easeOutCubic(progress);
                
                let display = Math.round(current);
                if (text.includes('%')) display += '%';
                if (text.includes('+')) display += '+';
                if (text.includes('M')) display += 'M';
                
                counter.textContent = display;
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                }
            };
            
            requestAnimationFrame(animate);
        });
    }

    handleResize() {
        this.components.forEach(component => {
            if (component && typeof component.handleResize === 'function') {
                component.handleResize();
            }
        });
    }

    handleVisibilityChange() {
        if (document.hidden) {
            document.querySelectorAll('video').forEach(v => v.pause());
        } else {
            document.querySelectorAll('video[autoplay]').forEach(v => 
                v.play().catch(() => {})
            );
        }
    }

    handleKeyboard(event) {
        if (event.ctrlKey || event.metaKey) {
            switch (event.key) {
                case '1':
                    event.preventDefault();
                    this.navigateTo('home');
                    break;
                case '2':
                    event.preventDefault();
                    this.navigateTo('matchups');
                    break;
                case '3':
                    event.preventDefault();
                    this.navigateTo('builds');
                    break;
            }
        }
        
        if (event.key === 'Escape') {
            this.closeModals();
        }
    }

    handleInitialRoute() {
        const hash = window.location.hash.slice(1);
        const route = this.router.routes.has(hash) ? hash : 'home';
        this.navigateTo(route);
    }

    initializePerformanceFeatures() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.remove('lazy');
                            imageObserver.unobserve(img);
                        }
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }

        this.preloadCriticalResources();
    }

    preloadCriticalResources() {
        const criticalImages = [
            './assets/champions/jax.png',
            './assets/champions/jax-splash.png'
        ];

        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }

    closeModals() {
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.classList.remove('active');
        });
    }

    showErrorState(error) {
        document.body.innerHTML = `
            <div class="error-screen" style="
                display: flex;
                align-items: center;
                justify-content: center;
                min-height: 100vh;
                text-align: center;
                padding: 2rem;
                background: var(--background-primary, #0f1419);
                color: var(--text-primary, #ffffff);
            ">
                <div>
                    <h1 style="font-size: 2rem; margin-bottom: 1rem;">⚠️ Erro na Aplicação</h1>
                    <p style="margin-bottom: 2rem; opacity: 0.8;">
                        Não foi possível carregar o NickLink Wiki. Tente recarregar a página.
                    </p>
                    <button onclick="location.reload()" style="
                        background: var(--accent-primary, #c8aa6e);
                        color: var(--background-primary, #0f1419);
                        border: none;
                        padding: 12px 24px;
                        border-radius: 6px;
                        cursor: pointer;
                        font-weight: 600;
                    ">
                        Recarregar Página
                    </button>
                </div>
            </div>
        `;
    }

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
    }

    easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
}

class SPARouter {
    constructor() {
        this.routes = new Map();
        this.onRouteChangeCallback = null;
        
        window.addEventListener('popstate', (event) => {
            const route = event.state?.route || this.getRouteFromURL();
            this.handleRoute(route);
        });
    }

    addRoute(path, handler) {
        this.routes.set(path, handler);
    }

    navigate(route) {
        if (!this.routes.has(route)) {
            console.warn(`Route ${route} not found, redirecting to home`);
            route = 'home';
        }

        const url = route === 'home' ? '/' : `/#${route}`;
        window.history.pushState({ route }, '', url);
        
        this.handleRoute(route);
    }

    handleRoute(route) {
        const handler = this.routes.get(route);
        if (handler) {
            handler();
            if (this.onRouteChangeCallback) {
                this.onRouteChangeCallback(route);
            }
        }
    }

    onRouteChange(callback) {
        this.onRouteChangeCallback = callback;
    }

    getRouteFromURL() {
        const hash = window.location.hash.slice(1);
        return hash || 'home';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.jaxApp = new JaxSPA();
    window.jaxApp.init();
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { JaxSPA, SPARouter };
}
