const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm && formMessage) {
    contactForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;
        formMessage.textContent = 'Sending...';
        formMessage.style.color = '#333';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { 'Accept': 'application/json' }
            });
            if (!response.ok) throw new Error('Submission failed');
            formMessage.textContent = 'Thank you! Your message has been sent.';
            formMessage.style.color = 'green';
            contactForm.reset();
        } catch (error) {
            formMessage.textContent = 'Your message could not be sent. Please try again.';
            formMessage.style.color = 'red';
        } finally {
            submitButton.disabled = false;
        }
    });
}

