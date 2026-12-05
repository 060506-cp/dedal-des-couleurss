const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    menuToggle.textContent = isOpen ? '×' : '☰';
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
      menuToggle.textContent = '☰';
    });
  });
}

const formulaire = document.getElementById('inscription-form');
const confirmation = document.getElementById('confirmation');

if (formulaire && confirmation) {
    formulaire.addEventListener('submit', function(event) {
        event.preventDefault();

        confirmation.textContent =
            "Merci ! Votre formulaire a bien été validé. Aucune donnée n'a été enregistrée.";

        formulaire.reset();
    });
}
