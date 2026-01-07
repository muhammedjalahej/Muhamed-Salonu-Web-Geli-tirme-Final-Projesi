function initTestimonialsCarousel() {
    const carousel = document.querySelector('.testimonials-carousel');
    if (!carousel) return;
    const slides = carousel.querySelectorAll('.testimonial-slide');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const dots = carousel.querySelectorAll('.carousel-dot');
    let currentSlide = 0;
    let autoSlideInterval;
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) slide.classList.add('active');
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }
    function prevSlide() {
        const prev = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prev);
    }
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); stopAutoSlide(); startAutoSlide(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); stopAutoSlide(); startAutoSlide(); });
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            stopAutoSlide();
            startAutoSlide();
        });
    });
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);
    startAutoSlide();
    showSlide(0);
}
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        if (question && answer) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        if (otherAnswer) {
                            otherAnswer.style.maxHeight = null;
                        }
                    }
                });
                item.classList.toggle('active');
                if (isActive) {
                    answer.style.maxHeight = null;
                } else {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            });
        }
    });
}
function initServiceFilter() {
    const searchInput = document.getElementById('service-search');
    const filterButtons = document.querySelectorAll('.service-filter-btn');
    const serviceCards = document.querySelectorAll('.service-card');
    function filterServices(searchTerm = '', category = 'all') {
        serviceCards.forEach(card => {
            const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const description = card.querySelector('p')?.textContent.toLowerCase() || '';
            const cardCategory = card.getAttribute('data-category') || 'all';
            const isFeatured = card.getAttribute('data-featured') === 'true';
            const matchesSearch = title.includes(searchTerm.toLowerCase()) || 
                                 description.includes(searchTerm.toLowerCase());
            let matchesCategory;
            if (category === 'all') {
                matchesCategory = isFeatured;
            } else {
                matchesCategory = cardCategory === category;
            }
            if (matchesSearch && matchesCategory) {
                card.style.display = 'flex';
                card.style.opacity = '1';
                card.style.visibility = 'visible';
                card.style.height = 'auto';
                const img = card.querySelector('img');
                if (img) {
                    const dataSrc = img.getAttribute('data-src');
                    if (dataSrc) {
                        img.src = dataSrc;
                        img.removeAttribute('data-src');
                    }
                }
            } else {
                card.style.display = 'none';
                card.style.opacity = '0';
                card.style.visibility = 'hidden';
            }
        });
    }
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const activeFilter = document.querySelector('.service-filter-btn.active');
            const category = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
            filterServices(e.target.value, category);
        });
    }
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-filter');
            const searchTerm = searchInput ? searchInput.value : '';
            filterServices(searchTerm, category);
        });
    });
}
function initPackageBuilder() {
    const builder = document.querySelector('.package-builder');
    if (!builder) return;
    const serviceCheckboxes = builder.querySelectorAll('input[type="checkbox"][data-price]');
    const totalDisplay = builder.querySelector('.package-total');
    let selectedServices = [];
    serviceCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const serviceName = checkbox.getAttribute('data-service');
            const price = parseFloat(checkbox.getAttribute('data-price'));
            if (checkbox.checked) {
                selectedServices.push({ name: serviceName, price: price });
            } else {
                selectedServices = selectedServices.filter(s => s.name !== serviceName);
            }
            updateTotal();
        });
    });
    function updateTotal() {
        const { subtotal, discount, total: finalTotal } = calculateTotalWithDiscount(selectedServices);
        if (totalDisplay) {
            totalDisplay.innerHTML = `
                <div class="total-breakdown">
                    <div class="total-line">
                        <span>Ara Toplam:</span>
                        <span>${subtotal.toFixed(2)} ₺</span>
                    </div>
                    ${discount > 0 ? `
                    <div class="total-line discount">
                        <span>3+ Hizmet İndirimi (%10):</span>
                        <span>-${discount.toFixed(2)} ₺</span>
                    </div>
                    ` : ''}
                    <div class="total-line final">
                        <span>Toplam:</span>
                        <span>${finalTotal.toFixed(2)} ₺</span>
                    </div>
                </div>
            `;
        }
    }
}
function initPriceCalculator() {
    const calculator = document.querySelector('.price-calculator');
    if (!calculator) return;
    const serviceSelect = calculator.querySelector('#calc-service');
    const quantityInput = calculator.querySelector('#calc-quantity');
    const resultDisplay = calculator.querySelector('.calc-result');
    function calculate() {
        if (!serviceSelect || !quantityInput || !resultDisplay) return;
        const servicePrice = parseFloat(serviceSelect.value) || 0;
        const quantity = parseInt(quantityInput.value) || 1;
        const total = servicePrice * quantity;
        resultDisplay.innerHTML = `
            <div class="calc-total">
                <span class="calc-label">Toplam Tutar:</span>
                <span class="calc-amount">${total.toFixed(2)} ₺</span>
            </div>
        `;
    }
    if (serviceSelect) serviceSelect.addEventListener('change', calculate);
    if (quantityInput) quantityInput.addEventListener('input', calculate);
}
document.addEventListener('DOMContentLoaded', function() {
    initTestimonialsCarousel();
    initFAQ();
    initServiceFilter();
    initPackageBuilder();
    initPriceCalculator();
});
