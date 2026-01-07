const STAFF_DATA = [
    {
        id: 1,
        name: 'Marcus Johnson',
        role: 'Baş Berber',
        experience: 15,
        specialties: ['Fade Kesim', 'Klasik Tıraş', 'Sakal Düzenleme'],
        rating: 5,
        image: 'https://fixbarbers.co.uk/wp-content/uploads/2023/10/image0-scaled-e1696531021813.jpeg',
        bio: '15 yıllık deneyimle modern ve klasik stillerde uzmanlaşmış baş berberimiz.',
        available: true
    },
    {
        id: 2,
        name: 'Ahmet Demir',
        role: 'Uzman Berber',
        experience: 10,
        specialties: ['Modern Fade', 'Ustura Tıraşı', 'Sakal Bakımı'],
        rating: 4.8,
        image: 'https://gouldsacademy.com/wp-content/uploads/2020/10/Barber-College-in-Memphis-Tennessee-1.jpg',
        bio: 'Modern saç stilleri ve geleneksel tıraş tekniklerinde uzman.',
        available: true
    },
    {
        id: 3,
        name: 'Mehmet Kaya',
        role: 'Berber',
        experience: 8,
        specialties: ['Klasik Kesim', 'Sakal Şekillendirme', 'Yüz Bakımı'],
        rating: 4.9,
        image: 'https://img.freepik.com/premium-photo/handsome-man-barber-shop-styling-hair_926199-1940253.jpg',
        bio: 'Müşteri memnuniyeti odaklı çalışan, detaylara önem veren berberimiz.',
        available: false
    },
    {
        id: 4,
        name: 'DeAndre Williams',
        role: 'Berber',
        experience: 6,
        specialties: ['Fade', 'Pompadour', 'Undercut'],
        rating: 4.7,
        image: 'https://tse1.mm.bing.net/th/id/OIP.yF86nvDxs9zTmNP-dWjWbgHaF5?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
        bio: 'Genç ve dinamik ekibimizin üyesi, modern stillerde uzman.',
        available: true
    }
];
function initStaffProfiles() {
    const staffContainer = document.querySelector('.staff-grid');
    if (!staffContainer) return;
    staffContainer.innerHTML = STAFF_DATA.map(staff => `
        <div class="staff-card fade-in" data-staff-id="${staff.id}" style="opacity: 0; transform: translateY(30px);">
            <div class="staff-image">
                <img src="${staff.image}" alt="${staff.name}">
                <div class="staff-status ${staff.available ? 'available' : 'unavailable'}">
                    ${staff.available ? 'Müsait' : 'Müsait Değil'}
                </div>
            </div>
            <div class="staff-info">
                <h3>${staff.name}</h3>
                <p class="staff-role">${staff.role}</p>
                <div class="staff-rating">
                    ${'★'.repeat(Math.floor(staff.rating))}${staff.rating % 1 >= 0.5 ? '½' : ''}
                    <span>${staff.rating}</span>
                </div>
                <p class="staff-experience">${staff.experience} Yıl Deneyim</p>
                <div class="staff-specialties">
                    ${staff.specialties.map(spec => `<span class="specialty-tag">${spec}</span>`).join('')}
                </div>
                <p class="staff-bio">${staff.bio}</p>
                ${staff.available ? `
                    <button class="btn btn-book-staff" data-staff-id="${staff.id}" data-staff-name="${staff.name}">
                        Bu Berberle Randevu Al
                    </button>
                ` : `
                    <button class="btn btn-disabled" disabled>Şu Anda Müsait Değil</button>
                `}
            </div>
        </div>
    `).join('');
    document.querySelectorAll('.btn-book-staff').forEach(btn => {
        btn.addEventListener('click', function() {
            const staffId = parseInt(this.getAttribute('data-staff-id'));
            const staffName = this.getAttribute('data-staff-name');
            bookWithStaff(staffId, staffName);
        });
    });
    animateStaffCards();
}
function animateStaffCards() {
    const staffCards = document.querySelectorAll('.staff-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const index = Array.from(staffCards).indexOf(card);
                setTimeout(() => {
                    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 150);
                observer.unobserve(card);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    staffCards.forEach(card => {
        observer.observe(card);
    });
}
function bookWithStaff(staffId, staffName) {
    sessionStorage.setItem('selectedStaff', JSON.stringify({ id: staffId, name: staffName }));
    window.location.href = 'randevu.html';
}
function getStaffById(id) {
    return STAFF_DATA.find(staff => staff.id === id);
}
document.addEventListener('DOMContentLoaded', function() {
    initStaffProfiles();
});
