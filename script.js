document.addEventListener('DOMContentLoaded', function () {
    setActiveNav();
    initSakura();
    initActivateClosestCard();
});

// NAV: add .active to current page link
function setActiveNav() {
    const links = document.querySelectorAll('nav a');
    const file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    links.forEach(a => {
        const hrefFile = a.getAttribute('href').split('/').pop().toLowerCase();
        if (hrefFile === file) {
            a.classList.add('active');
        } else {
            a.classList.remove('active');
        }
    });
}

// SAKURA animation (from your master page)
function createSakura() {
    const sakura = document.createElement('div');
    sakura.classList.add('sakura');
    sakura.textContent = '🌸';
    sakura.style.left = Math.random() * 100 + 'vw';
    sakura.style.animationDuration = (10 + Math.random() * 20) + 's';
    sakura.style.animationDelay = Math.random() * 5 + 's';
    document.body.appendChild(sakura);
    // Remove after animation to avoid memory issues
    setTimeout(() => { sakura.remove(); }, 30000);
}

function initSakura() {
    // initial burst
    for (let i = 0; i < 70; i++) {
        createSakura();
    }
    // keep creating
    setInterval(createSakura, 500);
}

// Projects: toggle active card
function toggleActive(card) {
    const allCards = document.querySelectorAll('.projects-grid .card');
    allCards.forEach(c => { if (c !== card) c.classList.remove('active'); });
    card.classList.toggle('active');
}

//function toggleActive(card) {
    //card.classList.toggle("active");
//}

// About: activate the card closest to viewport center
function initActivateClosestCard() {
    function activateClosestCard() {
        const cards = document.querySelectorAll('.card');
        if (!cards.length) return;
        let closestCard = null;
        let closestDistance = Number.POSITIVE_INFINITY;
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const cardCenter = rect.top + rect.height / 2;
            const windowCenter = window.innerHeight / 2;
            const distance = Math.abs(cardCenter - windowCenter);
            if (distance < closestDistance) {
                closestDistance = distance;
                closestCard = card;
            }
        });
        cards.forEach(card => card.classList.remove('active'));
        if (closestCard) closestCard.classList.add('active');
    }

    window.addEventListener('scroll', activateClosestCard, { passive: true });
    window.addEventListener('load', activateClosestCard);
    window.addEventListener('resize', activateClosestCard);
    // one initial call
    activateClosestCard();
}
document.querySelectorAll('.projects-grid .card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('active');
    });
});