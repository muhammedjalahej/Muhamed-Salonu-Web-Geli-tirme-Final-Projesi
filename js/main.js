document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    document.querySelectorAll('.fade-in').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    const beforeAfterContainer = document.querySelector('.before-after');
    if (beforeAfterContainer) {
        const beforeImg = beforeAfterContainer.querySelector('.before');
        const sliderHandle = beforeAfterContainer.querySelector('.slider-handle');
        if (beforeImg && sliderHandle) {
            let isDown = false;
            let startX;
            let currentPercent = 50;
            const stepSize = 2; 
            function updateSlider(percent) {
                currentPercent = Math.max(0, Math.min(100, percent));
                beforeImg.style.clipPath = `polygon(0% 0%, ${currentPercent}% 0%, ${currentPercent}% 100%, 0% 100%)`;
                sliderHandle.style.left = `${currentPercent}%`;
                beforeImg.style.transition = 'clip-path 0.2s ease';
                sliderHandle.style.transition = 'left 0.2s ease';
            }
            function handleMove(e) {
                if (!isDown) return;
                e.preventDefault();
                const rect = beforeAfterContainer.getBoundingClientRect();
                const x = (e.clientX || e.touches[0].clientX) - rect.left;
                const percent = (x / rect.width) * 100;
                updateSlider(percent);
            }
            function handleEnd() {
                isDown = false;
                beforeAfterContainer.classList.remove('active');
                document.removeEventListener('mousemove', handleMove);
                document.removeEventListener('mouseup', handleEnd);
                document.removeEventListener('touchmove', handleMove);
                document.removeEventListener('touchend', handleEnd);
            }
            function handleStart(e) {
                isDown = true;
                beforeAfterContainer.classList.add('active');
                const rect = beforeAfterContainer.getBoundingClientRect();
                startX = (e.clientX || e.touches[0].clientX) - rect.left;
                currentPercent = (startX / rect.width) * 100;
                updateSlider(currentPercent);
                document.addEventListener('mousemove', handleMove);
                document.addEventListener('mouseup', handleEnd);
                document.addEventListener('touchmove', handleMove);
                document.addEventListener('touchend', handleEnd);
            }
            function handleArrowKeys(e) {
                if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                const rect = beforeAfterContainer.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                const isInteracting = beforeAfterContainer.matches(':hover') || 
                                     document.activeElement === beforeAfterContainer ||
                                     beforeAfterContainer.classList.contains('focused');
                if (isVisible && (isInteracting || document.activeElement === beforeAfterContainer)) {
                    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                        return;
                    }
                    e.preventDefault();
                    e.stopPropagation();
                    if (e.key === 'ArrowLeft') {
                        updateSlider(currentPercent - stepSize);
                    } else if (e.key === 'ArrowRight') {
                        updateSlider(currentPercent + stepSize);
                    }
                    beforeAfterContainer.classList.add('keyboard-active');
                    setTimeout(() => {
                        beforeAfterContainer.classList.remove('keyboard-active');
                    }, 200);
                }
            }
            beforeAfterContainer.setAttribute('tabindex', '0');
            beforeAfterContainer.setAttribute('role', 'slider');
            beforeAfterContainer.setAttribute('aria-label', 'Önce ve sonra görsel karşılaştırması');
            beforeAfterContainer.setAttribute('aria-valuemin', '0');
            beforeAfterContainer.setAttribute('aria-valuemax', '100');
            beforeAfterContainer.setAttribute('aria-valuenow', '50');
            const originalUpdateSlider = updateSlider;
            updateSlider = function(percent) {
                originalUpdateSlider(percent);
                beforeAfterContainer.setAttribute('aria-valuenow', Math.round(currentPercent));
            };
            beforeAfterContainer.addEventListener('focus', function() {
                this.classList.add('focused');
            });
            beforeAfterContainer.addEventListener('blur', function() {
                this.classList.remove('focused');
            });
            beforeAfterContainer.addEventListener('mousedown', handleStart);
            beforeAfterContainer.addEventListener('touchstart', handleStart);
            beforeAfterContainer.addEventListener('click', function(e) {
                this.focus();
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const percent = (x / rect.width) * 100;
                updateSlider(percent);
            });
            sliderHandle.addEventListener('mousedown', handleStart);
            sliderHandle.addEventListener('touchstart', handleStart);
            document.addEventListener('keydown', handleArrowKeys, true);
            updateSlider(50);
        }
    }
    applyPhoneFormatting('phone');
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();
            let isValid = true;
            const errors = [];
            if (name.length < 2) {
                errors.push('Ad Soyad en az 2 karakter olmalıdır.');
                isValid = false;
            }
            if (!VALIDATION.validatePhone(phone)) {
                errors.push('Geçerli bir telefon numarası giriniz.');
                isValid = false;
            }
            if (!VALIDATION.validateEmail(email)) {
                errors.push('Geçerli bir e-posta adresi giriniz.');
                isValid = false;
            }
            if (!service) {
                errors.push('Lütfen bir hizmet seçiniz.');
                isValid = false;
            }
            const existingAlert = document.querySelector('.form-alert');
            if (existingAlert) {
                existingAlert.remove();
            }
            const alertDiv = document.createElement('div');
            alertDiv.className = 'form-alert';
            if (isValid) {
                alertDiv.className += ' success';
                alertDiv.textContent = 'Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.';
                contactForm.reset();
                setTimeout(() => {
                    const whatsappMessage = `Merhaba, ${name} adıyla randevu almak istiyorum. Hizmet: ${service}`;
                    const whatsappUrl = `https://wa.me/905343253381?text=${encodeURIComponent(whatsappMessage)}`;
                    window.open(whatsappUrl, '_blank');
                }, 2000);
            } else {
                alertDiv.className += ' error';
                alertDiv.innerHTML = '<strong>Hata:</strong><br>' + errors.join('<br>');
            }
            contactForm.insertBefore(alertDiv, contactForm.firstChild);
            alertDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            setTimeout(() => {
                alertDiv.style.opacity = '0';
                setTimeout(() => alertDiv.remove(), 300);
            }, 5000);
        });
    }
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav ul li a');
    function highlightNavigation() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}` || 
                (current === '' && link.getAttribute('href') === 'index.html')) {
                link.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', highlightNavigation);
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    if (whatsappBtn) {
        setInterval(() => {
            whatsappBtn.style.transform = 'scale(1.1)';
            setTimeout(() => {
                whatsappBtn.style.transform = 'scale(1)';
            }, 200);
        }, 3000);
    }
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s';
        }
    });
    createScrollToTop();
});
