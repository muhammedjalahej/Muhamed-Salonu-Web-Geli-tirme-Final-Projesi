function initNewsletter() {
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            if (!VALIDATION.validateEmail(email)) {
                showNotification('Lütfen geçerli bir e-posta adresi giriniz.', 'error');
                return;
            }
            showNotification('Teşekkürler! Bültenimize başarıyla abone oldunuz.', 'success');
            emailInput.value = '';
        });
    });
}
function initCookieConsent() {
    if (localStorage.getItem('cookieConsent') === 'accepted') return;
    const banner = document.createElement('div');
    banner.className = 'cookie-consent';
    banner.innerHTML = `
        <div class="cookie-content">
            <p>Bu web sitesi, deneyiminizi iyileştirmek için çerezler kullanmaktadır. Siteyi kullanmaya devam ederek çerez kullanımını kabul etmiş olursunuz.</p>
            <div class="cookie-buttons">
                <button class="btn btn-accept">Kabul Et</button>
                <button class="btn btn-decline">Reddet</button>
            </div>
        </div>
    `;
    document.body.appendChild(banner);
    banner.querySelector('.btn-accept').addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'accepted');
        banner.style.opacity = '0';
        setTimeout(() => banner.remove(), 300);
    });
    banner.querySelector('.btn-decline').addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'declined');
        banner.style.opacity = '0';
        setTimeout(() => banner.remove(), 300);
    });
}
function initWorkingHours() {
    const WORKING_HOURS = {
        weekdays: { open: 9, close: 21 },
        sunday: { open: 10, close: 18 }
    };
    function updateWorkingHours() {
        const hoursIndicators = document.querySelectorAll('.working-hours-indicator');
        if (!hoursIndicators || hoursIndicators.length === 0) {
            setTimeout(updateWorkingHours, 100);
            return;
        }
        const now = new Date();
        const day = now.getDay();
        const hour = now.getHours();
        const isSunday = day === 0;
        const hours = isSunday ? WORKING_HOURS.sunday : WORKING_HOURS.weekdays;
        const isOpen = hour >= hours.open && hour < hours.close;
        const statusText = isOpen ? 'Açık' : 'Kapalı';
        const statusClass = isOpen ? 'open' : 'closed';
        hoursIndicators.forEach(hoursIndicator => {
            if (hoursIndicator) {
                hoursIndicator.innerHTML = `
                    <span class="status-dot ${statusClass}"></span>
                    <span class="status-text">${statusText}</span>
                    <span class="status-hours">${String(hours.open).padStart(2, '0')}:00 - ${String(hours.close).padStart(2, '0')}:00</span>
                `;
                hoursIndicator.className = `working-hours-indicator ${statusClass}`;
                hoursIndicator.style.display = 'flex';
                hoursIndicator.style.visibility = 'visible';
                hoursIndicator.style.opacity = '1';
            }
        });
    }
    updateWorkingHours();
    setInterval(updateWorkingHours, 60000);
}
function initMap() {
    const mapContainer = document.getElementById('map-container');
    if (!mapContainer) return;
    const lat = 41.0432;
    const lng = 29.0084;
    if (typeof L !== 'undefined') {
        const map = L.map('map-container').setView([lat, lng], 15);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);
        const marker = L.marker([lat, lng]).addTo(map);
        marker.bindPopup('<b>Muhammed Salonu</b><br>Beşiktaş Mahallesi, Barbaros Bulvarı No: 123<br>Beşiktaş / İstanbul').openPopup();
        mapContainer.style.borderRadius = '12px';
        mapContainer.style.overflow = 'hidden';
    } else {
        mapContainer.innerHTML = `
            <iframe 
                width="100%" 
                height="100%" 
                frameborder="0" 
                scrolling="no" 
                marginheight="0" 
                marginwidth="0"
                src="https://www.openstreetmap.org/export/embed.html?bbox=28.9984%2C41.0332%2C29.0184%2C41.0532&layer=mapnik"
                style="border: 0; border-radius: 12px;">
            </iframe>
            <br/>
            <small>
                <a href="https://www.openstreetmap.org/?mlat=41.0432&mlon=29.0084#map=15/41.0432/29.0084"
                   target="_blank" 
                   style="color: #d4af37; text-decoration: none;">
                    Daha büyük haritayı görüntüle
                </a>
            </small>
        `;
    }
}
function initAll() {
    initNewsletter();
    initCookieConsent();
    setTimeout(() => {
        initWorkingHours();
    }, 200);
    initMap();
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
} else {
    setTimeout(initAll, 100);
}
