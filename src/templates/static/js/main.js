/**
 * {{ projectName }} - JavaScript
 * Generováno pomocí muj-starter
 */

// Počkej na načtení DOM
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 {{ projectName }} načten!');
  
  initNavigation();
  initContactForm();
  initCTAButton();
});

/**
 * Inicializace navigace
 * Smooth scroll pro navigační odkazy
 */
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav__link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Změna stylu navigace při scrollu
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
      header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    } else {
      header.style.backgroundColor = 'var(--color-white)';
    }
  });
}

/**
 * Inicializace kontaktního formuláře
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Získání dat z formuláře
    const formData = new FormData(form);
    const data = {
      name: formData.get('name') || document.getElementById('name').value,
      email: formData.get('email') || document.getElementById('email').value,
      message: formData.get('message') || document.getElementById('message').value
    };
    
    // Validace
    if (!data.name || !data.email || !data.message) {
      showNotification('Vyplň prosím všechna pole.', 'error');
      return;
    }
    
    // Simulace odeslání
    console.log('Odesílám formulář:', data);
    showNotification('Zpráva byla úspěšně odeslána!', 'success');
    form.reset();
  });
}

/**
 * Inicializace CTA tlačítka
 */
function initCTAButton() {
  const ctaButton = document.getElementById('ctaButton');
  
  if (!ctaButton) return;
  
  ctaButton.addEventListener('click', () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
}

/**
 * Zobrazí notifikaci
 * @param {string} message - Text zprávy
 * @param {string} type - Typ notifikace ('success' nebo 'error')
 */
function showNotification(message, type = 'success') {
  // Odstraň existující notifikaci
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  // Vytvoř novou notifikaci
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.textContent = message;
  
  // Styly pro notifikaci
  Object.assign(notification.style, {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    padding: '1rem 2rem',
    borderRadius: '8px',
    color: '#fff',
    fontWeight: '500',
    zIndex: '9999',
    animation: 'fadeInUp 0.3s ease',
    backgroundColor: type === 'success' ? '#10b981' : '#ef4444'
  });
  
  document.body.appendChild(notification);
  
  // Automatické skrytí po 3 sekundách
  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Přidej CSS animaci pro fade out
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeOut {
    from { opacity: 1; transform: translateY(0); }
    to { opacity: 0; transform: translateY(10px); }
  }
`;
document.head.appendChild(style);
