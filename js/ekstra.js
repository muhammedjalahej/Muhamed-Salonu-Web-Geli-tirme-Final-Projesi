function initAdvancedNavigation() {
    const nav = document.querySelector('nav');
    if (!nav) return;
    let lastScroll = 0;
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 100) {
            nav.style.transform = currentScroll > lastScroll ? 'translateY(-100%)' : 'translateY(0)';
            nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.6)';
        } else {
            nav.style.transform = 'translateY(0)';
            nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
        }
        lastScroll = currentScroll;
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            highlightActiveSection();
        }, 100);
    });
    nav.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
}
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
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
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}
function initAdvancedFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            input.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
            });
        });
        form.addEventListener('submit', function(e) {
            let isValid = true;
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });
            if (!isValid) {
                e.preventDefault();
                showFormError(form, 'Lütfen tüm gerekli alanları doğru şekilde doldurun.');
            }
        });
    });
}
function validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const required = field.hasAttribute('required');
    let isValid = true;
    let errorMessage = '';
    removeFieldError(field);
    if (required && !value) {
        isValid = false;
        errorMessage = 'Bu alan zorunludur.';
    }
    if (type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Geçerli bir e-posta adresi giriniz.';
        }
    }
    if (type === 'tel' && value) {
        const phoneRegex = /^[0-9\s\+\-\(\)]{10,}$/;
        const digits = value.replace(/\D/g, '');
        if (digits.length < 10) {
            isValid = false;
            errorMessage = 'Geçerli bir telefon numarası giriniz.';
        }
    }
    if (field.hasAttribute('minlength')) {
        const minLength = parseInt(field.getAttribute('minlength'));
        if (value.length < minLength) {
            isValid = false;
            errorMessage = `En az ${minLength} karakter olmalıdır.`;
        }
    }
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        showFieldSuccess(field);
    }
    return isValid;
}
function showFieldError(field, message) {
    field.classList.add('error');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    field.parentElement.appendChild(errorDiv);
}
function showFieldSuccess(field) {
    field.classList.add('success');
    setTimeout(() => {
        field.classList.remove('success');
    }, 2000);
}
function removeFieldError(field) {
    field.classList.remove('error');
    const errorDiv = field.parentElement.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}
function showFormError(form, message) {
    let errorDiv = form.querySelector('.form-error');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        form.insertBefore(errorDiv, form.firstChild);
    }
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}
function initAdvancedLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.getAttribute('data-src');
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                const imageLoader = new Image();
                imageLoader.onload = function() {
                    img.src = src;
                    img.removeAttribute('data-src');
                    img.style.opacity = '1';
                    img.classList.add('loaded');
                };
                imageLoader.src = src;
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });
    images.forEach(img => imageObserver.observe(img));
}
function initAdvancedTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            showTooltip(this, this.getAttribute('data-tooltip'), e);
        });
        element.addEventListener('mouseleave', function() {
            hideTooltip();
        });
    });
}
function showTooltip(element, text, event) {
    hideTooltip(); 
    const tooltip = document.createElement('div');
    tooltip.className = 'advanced-tooltip';
    tooltip.textContent = text;
    document.body.appendChild(tooltip);
    const rect = element.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    let top = rect.top - tooltipRect.height - 10;
    let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
    if (left < 10) left = 10;
    if (left + tooltipRect.width > window.innerWidth - 10) {
        left = window.innerWidth - tooltipRect.width - 10;
    }
    if (top < 10) {
        top = rect.bottom + 10;
    }
    tooltip.style.top = `${top + window.scrollY}px`;
    tooltip.style.left = `${left}px`;
    setTimeout(() => tooltip.classList.add('show'), 10);
}
function hideTooltip() {
    const tooltip = document.querySelector('.advanced-tooltip');
    if (tooltip) {
        tooltip.classList.remove('show');
        setTimeout(() => tooltip.remove(), 300);
    }
}
function initKeyboardNavigation() {
    let focusableElements = [];
    function updateFocusableElements() {
        focusableElements = Array.from(document.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )).filter(el => {
            return !el.closest('[hidden]') && 
                   window.getComputedStyle(el).display !== 'none' &&
                   window.getComputedStyle(el).visibility !== 'hidden';
        });
    }
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            updateFocusableElements();
        }
        const beforeAfterSlider = document.querySelector('.before-after');
        if (beforeAfterSlider && 
            (beforeAfterSlider.matches(':hover') || 
             document.activeElement === beforeAfterSlider ||
             beforeAfterSlider.classList.contains('focused'))) {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                return;
            }
        }
        if (e.key.startsWith('Arrow')) {
            const currentIndex = focusableElements.indexOf(document.activeElement);
            if (currentIndex === -1) return;
            let nextIndex;
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                nextIndex = (currentIndex + 1) % focusableElements.length;
            } else {
                nextIndex = (currentIndex - 1 + focusableElements.length) % focusableElements.length;
            }
            focusableElements[nextIndex]?.focus();
            e.preventDefault();
        }
    });
}
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
document.addEventListener('DOMContentLoaded', function() {
    initAdvancedNavigation();
    initAdvancedFormValidation();
    initAdvancedLazyLoading();
    initAdvancedTooltips();
    initKeyboardNavigation();
});
window.throttle = throttle;
