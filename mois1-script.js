// ===========================
// AUDIO CONTEXT pour les sons
// ===========================
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

/**
 * Génère un son de départ d'ascenseur (bip ascendant)
 */
function playElevatorStartSound() {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Son ascendant
    oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.2);
    
    // Envelope
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.type = 'sine';
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

/**
 * Génère un son d'arrivée d'ascenseur (ding bell)
 */
function playElevatorArrivalSound() {
    const oscillator1 = audioContext.createOscillator();
    const oscillator2 = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator1.connect(gainNode);
    oscillator2.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Double ton pour effet "ding dong"
    oscillator1.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator2.frequency.setValueAtTime(1000, audioContext.currentTime);
    
    // Envelope rapide
    gainNode.gain.setValueAtTime(0.4, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator1.type = 'sine';
    oscillator2.type = 'sine';
    
    oscillator1.start(audioContext.currentTime);
    oscillator2.start(audioContext.currentTime + 0.05);
    
    oscillator1.stop(audioContext.currentTime + 0.3);
    oscillator2.stop(audioContext.currentTime + 0.35);
}

// ===========================
// SCROLL PROGRESS BAR
// ===========================
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
    
    // Navbar shrink
    const navbar = document.getElementById('navbar');
    if (winScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Back to top & print buttons
    const backToTop = document.getElementById('backToTop');
    const printBtn = document.getElementById('printBtn');
    if (winScroll > 500) {
        backToTop.classList.add('visible');
        printBtn.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
        printBtn.classList.remove('visible');
    }
    
    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (winScroll >= sectionTop && winScroll < sectionTop + sectionHeight) {
            document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
    
    // Fade in animations
    document.querySelectorAll('.fade-in').forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
            element.classList.add('visible');
        }
    });
    
    // Timeline animations
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        const itemTop = item.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (itemTop < windowHeight - 50) {
            setTimeout(() => {
                item.classList.add('visible');
            }, index * 100);
        }
    });
});

// ===========================
// BACK TO TOP PREMIUM avec effet ascenseur et sons
// ===========================
const backToTop = document.getElementById('backToTop');

backToTop.addEventListener('click', () => {
    // Jouer le son de départ
    playElevatorStartSound();
    
    // Ajouter l'animation d'ascenseur
    backToTop.classList.add('elevator-moving');
    
    // Scroll vers le haut avec animation
    window.scrollTo({ 
        top: 0, 
        behavior: 'smooth' 
    });
    
    // Jouer le son d'arrivée après 1.2 secondes (quand on arrive presque en haut)
    setTimeout(() => {
        playElevatorArrivalSound();
    }, 1200);
    
    // Retirer l'animation après qu'elle soit terminée
    setTimeout(() => {
        backToTop.classList.remove('elevator-moving');
    }, 1500);
});

// ===========================
// PRINT BUTTON
// ===========================
document.getElementById('printBtn').addEventListener('click', () => {
    window.print();
});

// ===========================
// SMOOTH SCROLL pour les liens de navigation
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        
        // Fermer le menu mobile si ouvert
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: false
            });
            bsCollapse.hide();
        }
    });
});

// ===========================
// FONCTION DE COPIE DE CODE
// ===========================
function copyCode(button) {
    // Trouver le bloc de code associé
    const codeCard = button.closest('.code-card');
    const codeBlock = codeCard.querySelector('code');
    const codeText = codeBlock.textContent;
    
    // Copier dans le presse-papier
    navigator.clipboard.writeText(codeText).then(() => {
        // Changer l'apparence du bouton
        const originalHTML = button.innerHTML;
        button.innerHTML = '<i class="bi bi-check-circle-fill"></i><span class="copy-text">Copié !</span>';
        button.classList.add('copied');
        
        // Jouer un petit son de confirmation
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.type = 'sine';
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
        
        // Revenir à l'état initial après 2 secondes
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Erreur lors de la copie :', err);
        alert('Impossible de copier le code');
    });
}

// ===========================
// TRIGGER INITIAL DES ANIMATIONS
// ===========================
window.dispatchEvent(new Event('scroll'));

// ===========================
// FIX NAVBAR TOGGLER ICON
// ===========================
const navbarToggler = document.querySelector('.navbar-toggler');
if (navbarToggler) {
    navbarToggler.innerHTML = '<i class="bi bi-list" style="font-size: 1.5rem; color: var(--text-light);"></i>';
}

// ===========================
// CONSOLE MESSAGE
// ===========================
console.log('%c MOIS 1 - HTML5 / CSS3 ', 'background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%); color: white; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 5px;');
console.log('%c Formation DWWM 2026 - MODE 83 Draguignan ', 'background: #0a1628; color: #06b6d4; font-size: 14px; padding: 5px 10px;');
console.log('%c 105h de formation intensive | CCP1 Front-end ', 'color: #10b981; font-size: 12px;');
console.log(' ');
console.log('🚀 Bienvenue dans votre formation de développeur web !');
console.log('💻 Apprenez HTML5, CSS3 et devenez un pro du front-end');
console.log(' ');
console.log('%c Astuce : Ouvrez les DevTools pour inspecter le code ! ', 'background: #f59e0b; color: white; padding: 5px 10px; border-radius: 3px;');