document.addEventListener('DOMContentLoaded', () => {
    /* 1. Sticky Header Scroll Effect & Mobile Menu */
    const header = document.getElementById('mainHeader');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    /* 2. Top Hero Notice Slider */
    const noticeTrack = document.getElementById('noticeTrack');
    const noticePrev = document.getElementById('noticePrev');
    const noticeNext = document.getElementById('noticeNext');
    const noticeSlides = noticeTrack ? noticeTrack.querySelectorAll('.notice-slide') : [];
    let noticeIndex = 0;

    function updateNoticeSlider() {
        if (!noticeTrack || noticeSlides.length === 0) return;
        noticeTrack.style.transform = translateX(-${noticeIndex * 100}%);
    }

    if (noticeNext) {
        noticeNext.addEventListener('click', () => {
            noticeIndex = (noticeIndex + 1) % noticeSlides.length;
            updateNoticeSlider();
        });
    }

    if (noticePrev) {
        noticePrev.addEventListener('click', () => {
            noticeIndex = (noticeIndex - 1 + noticeSlides.length) % noticeSlides.length;
            updateNoticeSlider();
        });
    }

    /* 3. Announcement Box Prev/Next */
    const announcements = [
        {
            title: 'Medical Certificate - Women Civil Excise Officer (Trainee) 2nd NCA - Muslim in Kerala Excise and Prohibition Department in Idukki District',
            link: 'FORM%20OF%20MEDICAL%20CERTIFICA'
        },
        {
            title: 'Departmental Test for Junior Members of I.A.S./I.P.S./I.F.S. - Notification and Timetable Details',
            link: 'DEPARTMENTAL%20TEST%20NOTIFICATION.PDF'
        },
        {
            title: 'One Time Registration - Instructions for Uploading Photograph and Signature',
            link: 'OTR%20PHOTO%20GUIDELINES.PDF'
        }
    ];

    const announcementContent = document.getElementById('announcementContent');
    const annPrev = document.getElementById('annPrev');
    const annNext = document.getElementById('annNext');
    let annIndex = 0;

    function renderAnnouncement() {
        if (!announcementContent) return;
        const item = announcements[annIndex];
        announcementContent.innerHTML = `
            <p class="announcement-title">${item.title}</p>
            <p class="announcement-link">${item.link}</p>
        `;
    }

    if (annNext) {
        annNext.addEventListener('click', () => {
            annIndex = (annIndex + 1) % announcements.length;
            renderAnnouncement();
        });
    }

    if (annPrev) {
        annPrev.addEventListener('click', () => {
            annIndex = (annIndex - 1 + announcements.length) % announcements.length;
            renderAnnouncement();
        });
    }

    /* 4. Right Side 3-Box Carousel Slider */
    const cardTrack = document.getElementById('cardTrack');
    const cardPrevBtn = document.getElementById('cardPrevBtn');
    const cardNextBtn = document.getElementById('cardNextBtn');
    const cardDots = document.getElementById('cardDots');
    const cards = cardTrack ? Array.from(cardTrack.querySelectorAll('.slide-card')) : [];

    let cardIndex = 0;

    function getVisibleCardsCount() {
        if (window.innerWidth <= 480) return 1;
        if (window.innerWidth <= 768) return 2;
        return 3;
    }

    function getMaxCardIndex() {
        const visible = getVisibleCardsCount();
        return Math.max(0, cards.length - visible);
    }

    function buildDots() {
        if (!cardDots) return;
        cardDots.innerHTML = '';
        const maxIdx = getMaxCardIndex();
        const totalDots = maxIdx + 1;

        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.classList.add('carousel-dot');
            dot.setAttribute('aria-label', Slide ${i + 1});
            if (i === cardIndex) dot.classList.add('active');

            dot.addEventListener('click', () => {
                cardIndex = i;
                updateCardCarousel();
            });
            cardDots.appendChild(dot);
        }
    }

    function updateCardCarousel() {
        if (!cardTrack || cards.length === 0) return;
        const maxIdx = getMaxCardIndex();
        if (cardIndex > maxIdx) cardIndex = maxIdx;
        if (cardIndex < 0) cardIndex = 0;

        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = 14;
        const offset = cardIndex * (cardWidth + gap);
        cardTrack.style.transform = translateX(-${offset}px);

        if (cardDots) {
            const dots = cardDots.querySelectorAll('.carousel-dot');
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === cardIndex);
            });
        }
    }

    if (cardNextBtn) {
        cardNextBtn.addEventListener('click', () => {
            const maxIdx = getMaxCardIndex();
            cardIndex = cardIndex >= maxIdx ? 0 : cardIndex + 1;
            updateCardCarousel();
        });
    }

    if (cardPrevBtn) {
        cardPrevBtn.addEventListener('click', () => {
            const maxIdx = getMaxCardIndex();
            cardIndex = cardIndex <= 0 ? maxIdx : cardIndex - 1;
            updateCardCarousel();
        });
    }

    window.addEventListener('resize', () => {
        buildDots();
        updateCardCarousel();
    });

    buildDots();
    updateCardCarousel();
})
