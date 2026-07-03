// ==========================================
// 1. SMART CUSTOM MOUSE INTERACTION TRACKER
// ==========================================
const customCursor = document.querySelector('.custom-cursor');

document.addEventListener('mousemove', (event) => {
    customCursor.style.left = event.clientX + 'px';
    customCursor.style.top = event.clientY + 'px';
});

// Cursor expands dynamically into an interactive fluid orb on hover elements
document.querySelectorAll('a, .project-card, .cert-card, button').forEach(interactiveElement => {
    interactiveElement.addEventListener('mouseenter', () => {
        customCursor.style.width = '48px';
        customCursor.style.height = '48px';
        customCursor.style.backgroundColor = 'rgba(255, 122, 69, 0.12)';
        customCursor.style.borderColor = 'rgba(255, 122, 69, 1)';
    });
    interactiveElement.addEventListener('mouseleave', () => {
        customCursor.style.width = '22px';
        customCursor.style.height = '22px';
        customCursor.style.backgroundColor = 'transparent';
        customCursor.style.borderColor = '#ff7a45';
    });
});

// ==========================================
// 2. UNCONGESTED SCROLL-DRIVEN ENTRY OBSERVATION
// ==========================================
const scrollTargets = document.querySelectorAll('.scroll-reveal');

const scrollObserverOptions = {
    root: null, // Scans native viewport
    threshold: 0.12 // Triggers when 12% of card space becomes view-visible
};

const entryRevealEngine = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Unobserves to guarantee optimal rendering lifecycle
        }
    });
}, scrollObserverOptions);

scrollTargets.forEach(target => entryRevealEngine.observe(target));

// ==========================================
// 3. DYNAMIC INTERACTIVE POP-UP POPULATION & DOWNLOAD MODAL ENGINE
// ==========================================
const certificateModal = document.getElementById('certModal');
const modalTitle = document.getElementById('modalTitle');
const modalIssuer = document.getElementById('modalIssuer');
const modalDate = document.getElementById('modalDate');
const modalDesc = document.getElementById('modalDesc');
const modalIcon = document.getElementById('modalIcon');
const modalDownloadBtn = document.getElementById('modalDownloadBtn');

/**
 * Invoked on clicking a certification node. 
 * Configures popup data dynamically alongside backend pathing configurations.
 */
function openCertModal(title, issuer, date, description, iconName, filename) {
    modalTitle.innerText = title;
    modalIssuer.innerText = issuer;
    modalDate.innerText = date;
    modalDesc.innerText = description;
    
    // Inject icon dynamically
    modalIcon.innerHTML = `<i class="fas ${iconName}"></i>`;
    
    // BACKEND INTEGRATION ATTACHMENT: Sets download route variable directly inside backend stream API
    modalDownloadBtn.setAttribute('href', `/api/download/certificates/${filename}`);

    // Slide pop-up visible
    certificateModal.classList.add('active');
}

function closeCertModal() {
    certificateModal.classList.remove('active');
}

// Safely close modal window when user clicks away on background overlay mask
window.addEventListener('click', (event) => {
    if (event.target === certificateModal) {
        closeCertModal();
    }
});

// ==========================================
// 4. NAVIGATION TAB ACTIVE HIGHLIGHT WATCHER
// ==========================================
const semanticSections = document.querySelectorAll('section');
const navigationLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let currentActiveId = '';
    
    semanticSections.forEach(section => {
        const topSpacing = section.offsetTop;
        const totalHeight = section.clientHeight;
        if (pageYOffset >= (topSpacing - totalHeight / 3.5)) {
            currentActiveId = section.getAttribute('id');
        }
    });

    navigationLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(currentActiveId)) {
            link.classList.add('active');
        }
    });
});