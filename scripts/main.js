class NicklinkApp {
    constructor() {
        this.components = {};
        this.isInitialized = false;
        this.init();
    }

    async init() {
        try {
            console.log('🚀 Inicializando NickLink Wiki...');
            
            this.components.loading = new LoadingManager();
            this.components.loading.show();
            this.components.loading.simulateLoading();

            await this.initializeComponents();
            
            this.setupGlobalEventListeners();
            
            this.initializePerformanceOptimizations();
            
            this.isInitialized = true;
            
            console.log('✅ NickLink Wiki inicializado com sucesso!');
            
        } catch (error) {
            console.error('❌ Erro ao inicializar a aplicação:', error);
            this.handleInitializationError(error);
        }
    }

    async initializeComponents() {
        this.components.theme = new ThemeManager();
        
        this.components.navigation = new NavigationManager();
        
        this.components.matchups = new MatchupManager();
        this.components.builds = new BuildsManager();
        this.components.stats = new StatsManager();
        
        this.components.animations = new AnimationManager();
        
        this.initializeAdditionalFeatures();
    }

    initializeAdditionalFeatures() {
        this.initializeTooltips();
        
        this.initializeScrollEffects();
        
        this.initializeKeyboardShortcuts();
        
        this.initializeAnalytics();
        
        this.initializePWAFeatures();
    }

    initializeTooltips() {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');
        
        tooltipElements.forEach(element => {
            let tooltip;
            
            element.addEventListener('mouseenter', (e) => {
                const text = element.dataset.tooltip;
                if (!text) return;
                
                tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = text;
                
                document.body.appendChild(tooltip);
                
                const rect = element.getBoundingClientRect();
                const tooltipRect = tooltip.getBoundingClientRect();
                
                tooltip.style.left = `${rect.left + (rect.width / 2) - (tooltipRect.width / 2)}px`;
                tooltip.style.top = `${rect.top - tooltipRect.height - 8}px`;
                
                setTimeout(() => tooltip.classList.add('show'), 10);
            });
            
            element.addEventListener('mouseleave', () => {
                if (tooltip) {
                    tooltip.classList.remove('show');
                    setTimeout(() => {
                        if (tooltip && tooltip.parentNode) {
                            tooltip.parentNode.removeChild(tooltip);
                        }
                    }, 200);
                }
            });
        });
    }

    initializeScrollEffects() {
        let lastScrollY = window.scrollY;
        
        const handleScroll = utils.throttle(() => {
            const currentScrollY = window.scrollY;
            const scrollDirection = currentScrollY > lastScrollY ? 'down' : 'up';
            
            const navbar = document.getElementById('navbar');
            if (navbar) {
                if (scrollDirection === 'down' && currentScrollY > 100) {
                    navbar.style.transform = 'translateY(-100%)';
                } else {
                    navbar.style.transform = 'translateY(0)';
                }
            }
            
            this.updateScrollProgress();
            
            this.updateParallaxEffects(currentScrollY);
            
            lastScrollY = currentScrollY;
        }, 16);
        
        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    updateScrollProgress() {
        const scrollProgress = document.querySelector('.scroll-progress');
        if (!scrollProgress) return;
        
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        
        scrollProgress.style.width = `${progress}%`;
    }

    updateParallaxEffects(scrollY) {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.dataset.parallax) || 0.5;
            const yPos = -(scrollY * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    initializeKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }
            
            switch (e.key) {
                case '1':
                    this.components.navigation?.navigateToSection('home');
                    break;
                case '2':
                    this.components.navigation?.navigateToSection('matchups');
                    break;
                case '3':
                    this.components.navigation?.navigateToSection('builds');
                    break;
                case '4':
                    this.components.navigation?.navigateToSection('guides');
                    break;
                case '5':
                    this.components.navigation?.navigateToSection('stats');
                    break;
                case 't':
                    if (e.ctrlKey || e.metaKey) {
                        e.preventDefault();
                        this.components.theme?.toggleTheme();
                    }
                    break;
                case '/':
                    e.preventDefault();
                    const searchInput = document.getElementById('champion-search');
                    if (searchInput) {
                        searchInput.focus();
                    }
                    break;
            }
        });
    }

    initializeAnalytics() {
        const trackEvent = (category, action, label) => {
            console.log(`Analytics: ${category} - ${action} - ${label}`);
        };
        
        const trackPageView = (page) => {
            trackEvent('Navigation', 'Page View', page);
        };
        
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn')) {
                trackEvent('Button', 'Click', e.target.textContent.trim());
            }
            
            if (e.target.classList.contains('matchup-card')) {
                const champion = e.target.dataset.champion;
                trackEvent('Matchup', 'View', champion);
            }
        });
        
        window.trackEvent = trackEvent;
        window.trackPageView = trackPageView;
    }

    initializePWAFeatures() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('✅ Service Worker registrado:', registration);
                })
                .catch(error => {
                    console.log('❌ Erro ao registrar Service Worker:', error);
                });
        }
        
        let deferredPrompt;
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            
            const installButton = document.createElement('button');
            installButton.className = 'btn btn-primary install-btn';
            installButton.innerHTML = '<span class="btn-icon">📱</span>Instalar App';
            installButton.style.position = 'fixed';
            installButton.style.bottom = '20px';
            installButton.style.right = '20px';
            installButton.style.zIndex = '1000';
            
            installButton.addEventListener('click', async () => {
                if (deferredPrompt) {
                    deferredPrompt.prompt();
                    const { outcome } = await deferredPrompt.userChoice;
                    console.log('Install prompt outcome:', outcome);
                    deferredPrompt = null;
                    installButton.remove();
                }
            });
            
            document.body.appendChild(installButton);
            
            setTimeout(() => {
                if (installButton.parentNode) {
                    installButton.remove();
                }
            }, 10000);
        });
    }

    initializePerformanceOptimizations() {
        this.setupLazyLoading();
        
        this.preloadCriticalResources();
        
        this.setupMemoryCleanup();
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        } else {
            images.forEach(img => {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
            });
        }
    }

    preloadCriticalResources() {
        const criticalImages = [
            './assets/champions/jax.png',
            './assets/champions/jax-splash.jpg'
        ];
        
        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }

    setupMemoryCleanup() {
        window.addEventListener('beforeunload', () => {
            this.cancelAnimations();
            
            this.clearTimers();
            
            this.removeEventListeners();
        });
    }

    cancelAnimations() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
    }

    clearTimers() {
        if (this.timers) {
            this.timers.forEach(timerId => {
                clearTimeout(timerId);
                clearInterval(timerId);
            });
        }
    }

    removeEventListeners() {
    }

    setupGlobalEventListeners() {
        window.addEventListener('online', () => {
            this.showConnectionStatus('Conexão restaurada', 'success');
        });
        
        window.addEventListener('offline', () => {
            this.showConnectionStatus('Conexão perdida', 'error');
        });
        
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseNonCriticalOperations();
            } else {
                this.resumeNonCriticalOperations();
            }
        });
        
        window.addEventListener('resize', utils.debounce(() => {
            this.handleResize();
        }, 250));
        
        window.addEventListener('error', (e) => {
            console.error('Global error:', e.error);
            this.handleGlobalError(e.error);
        });
        
        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled promise rejection:', e.reason);
            this.handleGlobalError(e.reason);
        });
    }

    showConnectionStatus(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 600;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            background: ${type === 'success' ? '#10B981' : '#EF4444'};
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    pauseNonCriticalOperations() {
        const videos = document.querySelectorAll('video');
        videos.forEach(video => video.pause());
    }

    resumeNonCriticalOperations() {
        const videos = document.querySelectorAll('video[autoplay]');
        videos.forEach(video => video.play().catch(console.error));
    }

    handleResize() {
        this.updateResponsiveElements();
        
        Object.values(this.components).forEach(component => {
            if (component.handleResize && typeof component.handleResize === 'function') {
                component.handleResize();
            }
        });
    }

    updateResponsiveElements() {
        const heroContainer = document.querySelector('.hero-container');
        if (heroContainer && window.innerWidth <= 768) {
            heroContainer.classList.add('mobile-layout');
        } else if (heroContainer) {
            heroContainer.classList.remove('mobile-layout');
        }
    }

    handleGlobalError(error) {
        console.error('Application error:', error);
        
        this.showConnectionStatus('Algo deu errado. Recarregue a página.', 'error');
    }

    handleInitializationError(error) {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
        
        document.body.innerHTML = `
            <div class="error-screen">
                <div class="error-content">
                    <h1>Oops! Algo deu errado</h1>
                    <p>Não foi possível carregar a aplicação. Tente recarregar a página.</p>
                    <button class="btn btn-primary" onclick="location.reload()">Recarregar</button>
                </div>
            </div>
        `;
    }

    getComponent(name) {
        return this.components[name];
    }

    isReady() {
        return this.isInitialized;
    }

    addComponent(name, component) {
        this.components[name] = component;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.NicklinkApp = new NicklinkApp();
});

(() => {
    const criticalStyles = `
        .error-screen {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            background: var(--background);
            color: var(--text-primary);
            font-family: var(--font-primary);
        }
        
        .error-content {
            text-align: center;
            max-width: 500px;
            padding: 2rem;
        }
        
        .error-content h1 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
            color: var(--danger);
        }
        
        .error-content p {
            font-size: 1.125rem;
            margin-bottom: 2rem;
            color: var(--text-secondary);
        }
        
        .notification {
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            backdrop-filter: blur(10px);
        }
        
        .tooltip {
            position: absolute;
            background: var(--background-card);
            color: var(--text-primary);
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 14px;
            border: 1px solid var(--border);
            box-shadow: var(--shadow-lg);
            pointer-events: none;
            opacity: 0;
            transform: translateY(5px);
            transition: all 0.2s ease;
            z-index: 10000;
            backdrop-filter: blur(10px);
        }
        
        .tooltip.show {
            opacity: 1;
            transform: translateY(0);
        }
        
        .tooltip::after {
            content: '';
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            border: 4px solid transparent;
            border-top-color: var(--background-card);
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = criticalStyles;
    document.head.appendChild(styleSheet);
})();

if (typeof window !== 'undefined') {
    window.utils = utils;
    window.championsData = championsData;
    window.buildsData = buildsData;
}
