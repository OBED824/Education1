const learnMoreBtn = document.getElementById('learnMoreBtn');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (learnMoreBtn) {
  learnMoreBtn.addEventListener('click', () => {
    document.getElementById('mission').scrollIntoView({ behavior: 'smooth' });
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const message = contactForm.elements.message.value.trim();

    if (!name || !email || !message) {
      formSuccess.textContent = 'Please complete all fields before sending your message.';
      return;
    }

    contactForm.reset();
    formSuccess.textContent = 'Thank you for your message. We will get back to you soon.';
  });
}

const footerNewsletter = document.getElementById('footerNewsletter');
const newsletterSuccess = document.getElementById('newsletterSuccess');

if (footerNewsletter) {
  footerNewsletter.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = footerNewsletter.elements.newsletterEmail.value.trim();

    if (!email) {
      newsletterSuccess.textContent = 'Please enter an email address to subscribe.';
      return;
    }

    footerNewsletter.reset();
    newsletterSuccess.textContent = 'Thank you! You are now subscribed to our updates.';
  });
}
