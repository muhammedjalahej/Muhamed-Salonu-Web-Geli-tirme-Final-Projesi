function initSiteSearch() {
    const nav = document.querySelector('nav .container');
    if (!nav) return;
    if (document.querySelector('.site-search-btn')) return;
    const searchBtn = document.createElement('button');
    searchBtn.className = 'site-search-btn';
    searchBtn.innerHTML = '🔍';
    searchBtn.setAttribute('aria-label', 'Ara');
    searchBtn.title = 'Site içinde ara (Ctrl+K)';
    const navUl = nav.querySelector('ul');
    const navHoursIndicator = navUl ? navUl.querySelector('.nav-hours-indicator') : null;
    if (navUl && navHoursIndicator) {
        const searchLi = document.createElement('li');
        searchLi.style.listStyle = 'none';
        searchLi.style.margin = '0';
        searchLi.style.padding = '0';
        searchLi.appendChild(searchBtn);
        navUl.insertBefore(searchLi, navHoursIndicator);
    } else if (navUl) {
        const searchLi = document.createElement('li');
        searchLi.style.listStyle = 'none';
        searchLi.style.margin = '0';
        searchLi.style.padding = '0';
        searchLi.appendChild(searchBtn);
        navUl.appendChild(searchLi);
    }
    createSearchModal();
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearchModal();
        }
    });
    searchBtn.addEventListener('click', openSearchModal);
}
function createSearchModal() {
    const modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.innerHTML = `
        <div class="search-modal-content">
            <div class="search-input-container">
                <input type="text" class="search-input" placeholder="Ara... (ör: saç kesimi, randevu, fiyat)" autofocus>
                <button class="search-close" aria-label="Kapat">&times;</button>
            </div>
            <div class="search-results"></div>
        </div>
    `;
    document.body.appendChild(modal);
    const searchInput = modal.querySelector('.search-input');
    const searchResults = modal.querySelector('.search-results');
    const closeBtn = modal.querySelector('.search-close');
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        if (query.length < 2) {
            searchResults.innerHTML = '<p class="search-hint">En az 2 karakter giriniz...</p>';
            return;
        }
        searchTimeout = setTimeout(() => {
            performSearch(query, searchResults);
        }, 300);
    });
    closeBtn.addEventListener('click', closeSearchModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeSearchModal();
    });
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeSearchModal();
            document.removeEventListener('keydown', escHandler);
        }
    });
}
function performSearch(query, resultsContainer) {
    const queryLower = query.toLowerCase();
    const results = [];
    const searchableContent = {
        pages: [
            { title: 'Ana Sayfa', url: 'index.html', keywords: ['ana sayfa', 'home', 'başlangıç'] },
            { title: 'Hizmetler', url: 'hizmetlerimiz.html', keywords: ['hizmet', 'service', 'saç kesimi', 'tıraş', 'sakal', 'fiyat', 'ücret'] },
            { title: 'Galeri', url: 'galeri.html', keywords: ['galeri', 'gallery', 'fotoğraf', 'resim', 'görsel'] },
            { title: 'Hakkımızda', url: 'hakkimizda.html', keywords: ['hakkımızda', 'about', 'hikaye', 'tarihçe'] },
            { title: 'Ekibimiz', url: 'ekibimiz.html', keywords: ['ekip', 'team', 'berber', 'barber', 'usta'] },
            { title: 'İletişim', url: 'iletisim.html', keywords: ['iletişim', 'contact', 'adres', 'telefon', 'email'] },
            { title: 'Randevu Al', url: 'randevu.html', keywords: ['randevu', 'booking', 'appointment', 'rezervasyon'] },
            { title: 'Müşteri Paneli', url: 'musteri-paneli.html', keywords: ['müşteri', 'customer', 'panel', 'hesabım'] }
        ],
        services: [
            { name: 'Klasik Saç Kesimi', keywords: ['klasik', 'saç', 'kesim', 'haircut'], price: '150 ₺' },
            { name: 'Ustura Tıraşı', keywords: ['ustura', 'tıraş', 'shave', 'razor'], price: '100 ₺' },
            { name: 'Sakal Düzenleme', keywords: ['sakal', 'beard', 'trim'], price: '80 ₺' },
            { name: 'Saç Boyama', keywords: ['boyama', 'color', 'renk'], price: '200 ₺' },
            { name: 'Yüz Bakımı', keywords: ['yüz', 'facial', 'bakım'], price: '250 ₺' },
            { name: 'VIP Paket', keywords: ['vip', 'paket', 'package'], price: '300 ₺' }
        ]
    };
    searchableContent.pages.forEach(page => {
        const match = page.keywords.some(kw => kw.includes(queryLower)) || 
                     page.title.toLowerCase().includes(queryLower);
        if (match) {
            results.push({ type: 'page', ...page });
        }
    });
    searchableContent.services.forEach(service => {
        const match = service.keywords.some(kw => kw.includes(queryLower)) ||
                     service.name.toLowerCase().includes(queryLower);
        if (match) {
            results.push({ type: 'service', ...service });
        }
    });
    if (results.length === 0) {
        resultsContainer.innerHTML = `<p class="search-no-results">Sonuç bulunamadı. Farklı bir arama terimi deneyin.</p>`;
    } else {
        resultsContainer.innerHTML = results.map(result => {
            if (result.type === 'page') {
                return `
                    <a href="${result.url}" class="search-result-item">
                        <span class="search-result-icon">📄</span>
                        <div class="search-result-content">
                            <h4>${result.title}</h4>
                            <p>Sayfa</p>
                        </div>
                    </a>
                `;
            } else {
                return `
                    <div class="search-result-item service-result">
                        <span class="search-result-icon">✂️</span>
                        <div class="search-result-content">
                            <h4>${result.name}</h4>
                            <p>${result.price}</p>
                        </div>
                        <a href="randevu.html" class="search-book-btn">Randevu Al</a>
                    </div>
                `;
            }
        }).join('');
        resultsContainer.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', function(e) {
                if (!this.classList.contains('service-result')) {
                    closeSearchModal();
                }
            });
        });
    }
}
function openSearchModal() {
    const modal = document.querySelector('.search-modal');
    if (modal) {
        modal.classList.add('show');
        const input = modal.querySelector('.search-input');
        if (input) {
            setTimeout(() => input.focus(), 100);
        }
    }
}
function closeSearchModal() {
    const modal = document.querySelector('.search-modal');
    if (modal) {
        modal.classList.remove('show');
        const input = modal.querySelector('.search-input');
        if (input) input.value = '';
        const results = modal.querySelector('.search-results');
        if (results) results.innerHTML = '';
    }
}
function initSocialShare() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        const shareBtn = document.createElement('button');
        shareBtn.className = 'share-btn';
        shareBtn.innerHTML = '🔗';
        shareBtn.title = 'Paylaş';
        shareBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const serviceName = card.querySelector('h3')?.textContent || 'Hizmet';
            const servicePrice = card.querySelector('.price')?.textContent || '';
            showShareMenu(serviceName, servicePrice);
        });
        card.appendChild(shareBtn);
    });
}
function showShareMenu(title, price) {
    const url = window.location.href;
    const text = `${title} - ${price} | Muhammed Salonu`;
    const shareMenu = document.createElement('div');
    shareMenu.className = 'share-menu';
    shareMenu.innerHTML = `
        <div class="share-menu-content">
            <h4>Paylaş</h4>
            <div class="share-buttons">
                <a href="https:
                   target="_blank" class="share-btn-item facebook">
                    <span>📘</span> Facebook
                </a>
                <a href="https:
                   target="_blank" class="share-btn-item twitter">
                    <span>🐦</span> Twitter
                </a>
                <a href="https:
                   target="_blank" class="share-btn-item whatsapp">
                    <span>💬</span> WhatsApp
                </a>
                <button class="share-btn-item copy-link" data-url="${url}">
                    <span>📋</span> Linki Kopyala
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(shareMenu);
    shareMenu.querySelector('.copy-link').addEventListener('click', function() {
        const url = this.getAttribute('data-url');
        navigator.clipboard.writeText(url).then(() => {
            if (typeof showNotification === 'function') {
                showNotification('Link kopyalandı!', 'success');
            }
            shareMenu.remove();
        });
    });
    setTimeout(() => {
        document.addEventListener('click', function closeHandler(e) {
            if (!shareMenu.contains(e.target)) {
                shareMenu.remove();
                document.removeEventListener('click', closeHandler);
            }
        });
    }, 100);
}
function initServiceDuration() {
    const serviceCards = document.querySelectorAll('.service-card');
    const durationMap = {
        'Klasik Saç Kesimi': '30 dk',
        'Ustura Tıraşı': '20 dk',
        'Sakal Düzenleme': '15 dk',
        'Fade Kesim': '35 dk',
        'Pompadour Kesim': '40 dk',
        'Ateş Tıraşı': '25 dk',
        'Sıcak Havlu Tıraşı': '30 dk',
        'Yüz Bakımı': '45 dk',
        'Saç Bakımı': '20 dk',
        'Saç Boyama': '60 dk',
        'VIP Paket': '90 dk',
        'Çocuk Kesimi': '25 dk',
        'Saç Şekillendirme': '30 dk'
    };
    serviceCards.forEach(card => {
        const serviceName = card.querySelector('h3')?.textContent;
        if (serviceName && durationMap[serviceName]) {
            let durationBadge = card.querySelector('.service-duration');
            if (!durationBadge) {
                durationBadge = document.createElement('span');
                durationBadge.className = 'service-duration';
                const priceEl = card.querySelector('.price');
                if (priceEl) {
                    priceEl.insertAdjacentElement('afterend', durationBadge);
                }
            }
            durationBadge.textContent = `⏱️ ${durationMap[serviceName]}`;
        }
    });
}
function initPrintFunctionality() {
    const printBtn = document.createElement('button');
    printBtn.className = 'print-btn';
    printBtn.innerHTML = '🖨️';
    printBtn.title = 'Yazdır (Ctrl+P)';
    printBtn.setAttribute('aria-label', 'Yazdır');
    printBtn.addEventListener('click', () => {
        window.print();
    });
    if (document.querySelector('.booking-section') || document.querySelector('.customer-dashboard')) {
        document.body.appendChild(printBtn);
    }
}
function initKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
            e.preventDefault();
            window.print();
        }
        if (e.key === '/' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            openSearchModal();
        }
    });
}
function initReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    document.body.appendChild(progressBar);
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = `${scrolled}%`;
    });
}
function initServiceRecommendations() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const serviceName = this.querySelector('h3')?.textContent;
            if (!serviceName) return;
            const recommendations = getRecommendations(serviceName);
            if (recommendations.length > 0) {
                showRecommendations(this, recommendations);
            }
        });
    });
}
function getRecommendations(serviceName) {
    const recommendations = {
        'Klasik Saç Kesimi': ['Sakal Düzenleme', 'Yüz Bakımı'],
        'Fade Kesim': ['Sakal Düzenleme', 'Saç Bakımı'],
        'Pompadour Kesim': ['Yüz Bakımı', 'Saç Bakımı'],
        'Ustura Tıraşı': ['Sakal Düzenleme', 'Yüz Bakımı'],
        'Ateş Tıraşı': ['Sakal Düzenleme', 'Yüz Bakımı'],
        'Sıcak Havlu Tıraşı': ['Sakal Düzenleme', 'Yüz Bakımı'],
        'Sakal Düzenleme': ['Klasik Saç Kesimi', 'Yüz Bakımı'],
        'Yüz Bakımı': ['Sakal Düzenleme', 'Saç Bakımı'],
        'Saç Bakımı': ['Klasik Saç Kesimi', 'Yüz Bakımı'],
        'VIP Paket': []
    };
    return recommendations[serviceName] || [];
}
function showRecommendations(card, recommendations) {
    const existing = document.querySelector('.service-recommendations');
    if (existing) existing.remove();
    const tooltip = document.createElement('div');
    tooltip.className = 'service-recommendations';
    tooltip.innerHTML = `
        <strong>Bunları da beğenebilirsiniz:</strong>
        <div class="rec-tags-container">
            ${recommendations.map(rec => `<span class="rec-tag">${rec}</span>`).join('')}
        </div>
    `;
    card.appendChild(tooltip);
    const removeTooltip = () => {
        if (tooltip && tooltip.parentNode) {
            tooltip.remove();
        }
    };
    card.addEventListener('mouseleave', removeTooltip, { once: true });
    tooltip.addEventListener('mouseleave', removeTooltip, { once: true });
}
document.addEventListener('DOMContentLoaded', function() {
    initSiteSearch();
    initSocialShare();
    initServiceDuration();
    initPrintFunctionality();
    initKeyboardShortcuts();
    initReadingProgress();
    initServiceRecommendations();
});
