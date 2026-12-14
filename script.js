/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    document.body.classList.toggle("menu-open");

    const icon = menuToggle.querySelector("i");

    if (navMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});


/* Close mobile menu when clicking a link */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");
        document.body.classList.remove("menu-open");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================================
   HEADER ON SCROLL
========================================= */

const header = document.getElementById("header");

function handleHeaderScroll() {

    if (window.scrollY > 40) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", handleHeaderScroll);

handleHeaderScroll();


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("section[id]");

function updateActiveNavigation() {

    const scrollPosition = window.scrollY + 180;

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") === `#${sectionId}`
                ) {
                    link.classList.add("active");
                }

            });

        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);


/* =========================================
   REVEAL ON SCROLL
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* =========================================
   COUNTER ANIMATION
========================================= */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {
                return;
            }

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            let current = 0;

            const duration = 1400;
            const increment = target / (duration / 20);

            const updateCounter = () => {

                current += increment;

                if (current < target) {

                    counter.textContent =
                        Math.ceil(current);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.textContent = target;

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        });

    },
    {
        threshold: 0.7
    }
);

counters.forEach(counter => {
    counterObserver.observe(counter);
});


/* =========================================
   TESTIMONIAL SLIDER
========================================= */

const testimonialTrack =
    document.getElementById("testimonialTrack");

const nextTestimonial =
    document.getElementById("nextTestimonial");

const prevTestimonial =
    document.getElementById("prevTestimonial");

const dots =
    document.querySelectorAll(".dot");

let testimonialIndex = 0;

const testimonialCount = dots.length;

function updateTestimonialSlider() {

    testimonialTrack.style.transform =
        `translateX(-${testimonialIndex * 100}%)`;

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === testimonialIndex
        );

    });

}


nextTestimonial.addEventListener("click", () => {

    testimonialIndex++;

    if (testimonialIndex >= testimonialCount) {
        testimonialIndex = 0;
    }

    updateTestimonialSlider();

});


prevTestimonial.addEventListener("click", () => {

    testimonialIndex--;

    if (testimonialIndex < 0) {
        testimonialIndex = testimonialCount - 1;
    }

    updateTestimonialSlider();

});


/* Auto slide */

setInterval(() => {

    testimonialIndex++;

    if (testimonialIndex >= testimonialCount) {
        testimonialIndex = 0;
    }

    updateTestimonialSlider();

}, 7000);


/* =========================================
   SCROLL TO TOP
========================================= */

const scrollTopButton =
    document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 600) {

        scrollTopButton.classList.add("visible");

    } else {

        scrollTopButton.classList.remove("visible");

    }

});


scrollTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================================
   CURRENT YEAR
========================================= */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* =========================================
   SMOOTH SCROLL
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();

        const headerOffset = 80;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerOffset;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });

    });

});


/* =========================================
   BUTTON RIPPLE EFFECT
========================================= */

document.querySelectorAll(".btn, .nav-cta").forEach(button => {

    button.addEventListener("click", function (event) {

        const ripple = document.createElement("span");

        const rect = button.getBoundingClientRect();

        const size = Math.max(
            rect.width,
            rect.height
        );

        ripple.style.position = "absolute";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left =
            `${event.clientX - rect.left - size / 2}px`;
        ripple.style.top =
            `${event.clientY - rect.top - size / 2}px`;
        ripple.style.background =
            "rgba(255,255,255,0.18)";
        ripple.style.borderRadius = "50%";
        ripple.style.pointerEvents = "none";
        ripple.style.transform = "scale(0)";
        ripple.style.animation = "ripple 0.55s ease-out";

        if (getComputedStyle(button).position === "static") {
            button.style.position = "relative";
        }

        button.style.overflow = "hidden";

        button.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);

    });

});


/* =========================================
   EXTRA RIPPLE CSS
========================================= */

const rippleStyle =
    document.createElement("style");

rippleStyle.innerHTML = `
@keyframes ripple {
    100% {
        transform: scale(2.5);
        opacity: 0;
    }
}
`;

document.head.appendChild(rippleStyle);