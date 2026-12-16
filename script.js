
(() => {
    const spotlight = document.getElementById('spotlight-overlay');
    const dot = document.getElementById('spotlight-dot');
    const ring = document.getElementById('spotlight-ring');

    // Change RGB color here (e.g., '16, 185, 129' for Emerald, '99, 102, 241' for Indigo)
    const glowRgb = '99, 102, 241';
    const spotlightRadius = 200; // Size of the light glow in px

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: mouse.x, y: mouse.y };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;

        // Move center dot & radial spotlight immediately
        dot.style.left = `${mouse.x}px`;
        dot.style.top = `${mouse.y}px`;
        spotlight.style.background = `radial-gradient(circle ${spotlightRadius}px at ${mouse.x}px ${mouse.y}px, rgba(${glowRgb}, 0.18), transparent 80%)`;
    });

    // Smooth trailing animation for the outer ring
    function animate() {
        ringPos.x += (mouse.x - ringPos.x) * 0.18;
        ringPos.y += (mouse.y - ringPos.y) * 0.18;

        ring.style.left = `${ringPos.x}px`;
        ring.style.top = `${ringPos.y}px`;

        requestAnimationFrame(animate);
    }

    animate();
})();

document.addEventListener("DOMContentLoaded", () => {
    const modalElement = document.getElementById("certificateModal");
    const modalImg = document.getElementById("certificateModalImg");
    const modalTitle = document.getElementById("certificateModalTitle");
    const certModal = new bootstrap.Modal(modalElement);

    document.querySelectorAll(".certificate-img-container img").forEach((img) => {
        img.addEventListener("click", () => {
            // Grab the clicked image source
            modalImg.src = img.src;

            // Grab the certificate title from the matching card's <h4>
            const card = img.closest(".certificate-card-container2");
            const title = card ? card.querySelector("h4")?.textContent : "Certificate";
            modalTitle.textContent = title;

            certModal.show();
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submit_button");
    const formStatus = document.getElementById("formStatus");

    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault(); // Stops the browser from opening the Formspree page

        const formData = new FormData(contactForm);
        const originalBtnText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        formStatus.classList.add("d-none");

        try {
            const response = await fetch(contactForm.action, {
                method: contactForm.method,
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                formStatus.textContent = "Your application form is submitted.";
                formStatus.className = "mt-3 p-3 rounded alert alert-success";
                contactForm.reset(); // Clears the input fields
            } else {
                const data = await response.json();
                formStatus.textContent = data.errors
                    ? data.errors.map(err => err.message).join(", ")
                    : "Oops! There was a problem submitting your form.";
                formStatus.className = "mt-3 p-3 rounded alert alert-danger";
            }
        } catch (error) {
            formStatus.textContent = "Network error. Please check your connection and try again.";
            formStatus.className = "mt-3 p-3 rounded alert alert-danger";
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    });
});
