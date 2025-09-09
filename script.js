// ========================================
// МОБИЛЬНОЕ МЕНЮ
// ========================================
class MobileMenu {
    constructor() {
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.body = document.body;
        this.isOpen = false;
        
        this.init();
    }
    
    init() {
        if (!this.hamburger || !this.navMenu) return;
        
        this.hamburger.addEventListener('click', () => this.toggle());
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Закрытие при клике на ссылку
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => this.close());
        });
        
        // Закрытие при клике вне меню
        document.addEventListener('click', (e) => {
            if (this.isOpen && 
                !this.navMenu.contains(e.target) && 
                !this.hamburger.contains(e.target)) {
                this.close();
            }
        });
        
        // Закрытие при нажатии Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
        
        // Закрытие при изменении размера окна
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && this.isOpen) {
                this.close();
            }
        });
    }
    
    toggle() {
        this.isOpen ? this.close() : this.open();
    }
    
    open() {
        this.hamburger.classList.add('active');
        this.navMenu.classList.add('active');
        this.body.classList.add('menu-open');
        this.isOpen = true;
    }
    
    close() {
        if (!this.isOpen) return;
        
        const navLinks = this.navMenu.querySelectorAll('.nav-link, .nav-button');
        navLinks.forEach((link, index) => {
            link.style.animation = `fadeOutDown 0.3s ease-in ${index * 0.05}s forwards`;
        });
        
        setTimeout(() => {
            this.hamburger.classList.remove('active');
            this.navMenu.classList.remove('active');
            this.body.classList.remove('menu-open');
            this.isOpen = false;
            
            // Сбрасываем анимации
            navLinks.forEach(link => {
                link.style.animation = '';
            });
        }, 300);
    }
}

// ========================================
// ПЛАВНАЯ ПРОКРУТКА
// ========================================
class SmoothScroll {
    constructor() {
        this.init();
    }
    
    init() {
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
        e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
    }
}

// ========================================
// МАСКА ДЛЯ ТЕЛЕФОНА
// ========================================
class PhoneMask {
    constructor() {
        this.phoneInput = document.getElementById('phone');
        this.mask = null;
        this.init();
    }
    
    init() {
        if (!this.phoneInput || typeof IMask === 'undefined') return;
        
        this.mask = IMask(this.phoneInput, {
        mask: [
            { mask: '+{7} (000) 000-00-00' },
            { mask: '{8} (000) 000-00-00' }
        ],
        lazy: false,
        placeholderChar: '_',
        definitions: {
            '0': /[0-9]/
        }
    });
    
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        this.phoneInput.addEventListener('input', (e) => {
            const value = e.target.value.replace(/\D/g, '');
            
        if (value.length === 1 && value[0] === '8') {
                this.mask.updateOptions({ mask: '{8} (000) 000-00-00' });
            } else if (value.length === 1 && value[0] === '7') {
                this.mask.updateOptions({ mask: '+{7} (000) 000-00-00' });
            }
        });
        
        this.mask.on('accept', () => {
            if (this.mask.value === '') {
                this.mask.updateOptions({ 
                mask: [
                    { mask: '+{7} (000) 000-00-00' },
                    { mask: '{8} (000) 000-00-00' }
                ]
            });
        }
    });
    }
}

// ========================================
// ФОРМА ЗАПИСИ
// ========================================
class AppointmentForm {
    constructor() {
        this.form = document.getElementById('appointmentForm');
        this.submitBtn = document.querySelector('.btn-primary');
        this.init();
    }
    
    init() {
        if (!this.form) return;
        
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.setupValidation();
    }
    
    setupValidation() {
        const inputs = this.form.querySelectorAll('input[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }
    
    validateField(field) {
        const value = field.value.trim();
        const iconCheck = field.parentNode.querySelector('.icon-check');
        
        if (field.type === 'text') {
            if (value.length < 2) {
                this.showFieldError(field, 'Имя должно содержать минимум 2 символа');
                return false;
            }
        } else if (field.type === 'tel') {
            const phoneDigits = value.replace(/\D/g, '');
            if (phoneDigits.length < 11) {
                this.showFieldError(field, 'Введите корректный номер телефона');
                return false;
            }
        }
        
        this.showFieldSuccess(field);
        return true;
    }
    
    showFieldError(field, message) {
        const iconCheck = field.parentNode.querySelector('.icon-check');
        if (iconCheck) iconCheck.classList.remove('complete');
        
        field.style.borderColor = '#ef4444';
        this.showNotification(message, 'error');
    }
    
    showFieldSuccess(field) {
        const iconCheck = field.parentNode.querySelector('.icon-check');
        if (iconCheck) iconCheck.classList.add('complete');
        
        field.style.borderColor = '#006d77';
    }
    
    clearFieldError(field) {
        const iconCheck = field.parentNode.querySelector('.icon-check');
        if (iconCheck) iconCheck.classList.remove('complete');
        
        field.style.borderColor = '';
    }
    
    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        const name = formData.get('name').trim();
        const phone = formData.get('phone').trim();
        
        // Валидация
        if (!this.validateField(this.form.querySelector('#name'))) return;
        if (!this.validateField(this.form.querySelector('#phone'))) return;
        
        this.sendData(name, phone);
    }
    
    sendData(name, phone) {
        this.setLoadingState(true);
        
        // Имитация отправки
        setTimeout(() => {
            this.showNotification('Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.', 'success');
            this.form.reset();
            this.setLoadingState(false);
        }, 2000);
    }
    
    setLoadingState(loading) {
        if (loading) {
            this.submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
            this.submitBtn.disabled = true;
        } else {
            this.submitBtn.innerHTML = '<i class="fas fa-calendar-check"></i> Записаться на прием';
            this.submitBtn.disabled = false;
        }
}

    showNotification(message, type = 'info') {
    // Удаляем существующие уведомления
        document.querySelectorAll('.notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(34, 197, 94, 0.9)' : type === 'error' ? 'rgba(239, 68, 68, 0.9)' : 'rgba(59, 130, 246, 0.9)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        backdrop-filter: blur(20px);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}
}

// ========================================
// АНИМАЦИИ ПРИ СКРОЛЛЕ
// ========================================
class ScrollAnimations {
    constructor() {
        this.init();
    }
    
    init() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
        this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                    this.observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
        this.observeElements();
    }
    
    observeElements() {
    document.querySelectorAll('.service-card, .stat-card, .achievement-item, .contact-item').forEach(el => {
            this.observer.observe(el);
        });
    }
}

// ========================================
// ЯНДЕКС КАРТА
// ========================================
class YandexMap {
    constructor() {
        this.map = null;
        this.init();
    }
    
    init() {
        if (typeof ymaps === 'undefined') {
            setTimeout(() => this.init(), 1000);
            return;
        }
        
        ymaps.ready(() => {
            this.map = new ymaps.Map('map', {
                center: [55.6777, 37.8937],
            zoom: 16,
            controls: ['zoomControl', 'fullscreenControl']
        });
        
        const marker = new ymaps.Placemark([55.6777, 37.8937], {
            balloonContent: 'Доктор Алексей Александрович Конопля<br>г. Люберцы, Октябрьский пр., д. 133<br>МЦД Люберцы'
        }, {
                iconLayout: 'default#image',
                iconImageHref: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiMyNTYzZWIiLz4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMTIiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPgo=',
                iconImageSize: [40, 40],
                iconImageOffset: [-20, -20]
            });
            
            this.map.geoObjects.add(marker);
        });
    }
}

// ========================================
// ИНДИКАТОР ПРОКРУТКИ
// ========================================
class ScrollIndicator {
    constructor() {
        this.indicator = document.querySelector('.scroll-indicator');
        this.heroSection = document.querySelector('.hero');
        this.init();
    }
    
    init() {
        if (!this.indicator || !this.heroSection) return;
        
        this.setupScrollListener();
        this.setupClickListener();
    }
    
    setupScrollListener() {
    window.addEventListener('scroll', () => {
            const heroHeight = this.heroSection.offsetHeight;
        const scrollTop = window.pageYOffset;
        
        if (scrollTop > heroHeight * 0.8) {
                this.indicator.style.opacity = '0';
                this.indicator.style.pointerEvents = 'none';
        } else {
                this.indicator.style.opacity = '1';
                this.indicator.style.pointerEvents = 'auto';
        }
    });
    }
    
    setupClickListener() {
        this.indicator.addEventListener('click', () => {
        const servicesSection = document.querySelector('#services');
        if (servicesSection) {
            servicesSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
    }
}

// ========================================
// СЕРВИСЫ (РАСКРЫВАЮЩИЕСЯ БЛОКИ)
// ========================================
class ServicesAccordion {
    constructor() {
        this.serviceItems = document.querySelectorAll('.service-item');
        this.init();
    }
    
    init() {
        this.serviceItems.forEach(item => {
        const header = item.querySelector('.service-header');
            if (header) {
                header.addEventListener('click', () => this.toggleItem(item));
            }
        });
    }
    
    toggleItem(clickedItem) {
        const content = clickedItem.querySelector('.service-content');
        const toggle = clickedItem.querySelector('.service-toggle');
            const isActive = content.classList.contains('active');
            
            // Закрыть все остальные элементы
        this.serviceItems.forEach(item => {
            if (item !== clickedItem) {
                const otherContent = item.querySelector('.service-content');
                const otherToggle = item.querySelector('.service-toggle');
                    otherContent.classList.remove('active');
                    otherToggle.classList.remove('active');
                }
            });
            
            // Переключить текущий элемент
            if (isActive) {
                content.classList.remove('active');
                toggle.classList.remove('active');
            } else {
                content.classList.add('active');
                toggle.classList.add('active');
            }
    }
}

// ========================================
// ИНИЦИАЛИЗАЦИЯ ПРИЛОЖЕНИЯ
// ========================================
class App {
    constructor() {
        this.init();
    }
    
    init() {
        this.addNotificationStyles();
        this.setupPageLoad();
        this.initializeComponents();
    }
    
    addNotificationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            .notification-content i {
                font-size: 1.2rem;
            }
        `;
        document.head.appendChild(style);
    }
    
    setupPageLoad() {
        window.addEventListener('load', () => {
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.5s ease-in-out';
            
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });
    }
    
    initializeComponents() {
        new MobileMenu();
        new SmoothScroll();
        new PhoneMask();
        new AppointmentForm();
        new ScrollAnimations();
        new YandexMap();
        new ScrollIndicator();
        new ServicesAccordion();
    }
}

// Запуск приложения
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
