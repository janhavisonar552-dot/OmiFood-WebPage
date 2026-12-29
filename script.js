document.addEventListener("DOMContentLoaded", function () {

    // Select all sections and cards for animation
    const elements = document.querySelectorAll(
        ".how-it-works, .favorite-meals, .cities-section, .testimonials-section, .pricing-section, .connect-section, .footer-section"
    );

    // Add reveal class
    elements.forEach(function (element) {
        element.classList.add("reveal");
    });

    // Observe elements while scrolling
    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    // Start observing each element
    elements.forEach(function (element) {
        observer.observe(element);
    });

});