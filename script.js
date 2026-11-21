document.documentElement.classList.add("js");

const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const navLinks = document.querySelectorAll(".navigation a");
const sections = document.querySelectorAll("main section[id]");
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");

const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// GSAP Animations with Fallback to IntersectionObserver
const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (hasGSAP && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Entrance Timeline
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
        .from(".status-badge", { y: -20, opacity: 0, duration: 0.6 })
        .from(".greeting", { y: 20, opacity: 0, duration: 0.6 }, "-=0.35")
        .from(".hero h1", { y: 35, opacity: 0, duration: 0.85 }, "-=0.4")
        .from(".hero h2", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
        .from(".hero-description", { y: 20, opacity: 0, duration: 0.65 }, "-=0.4")
        .from(".hero-buttons a", { y: 20, opacity: 0, stagger: 0.12, duration: 0.55 }, "-=0.4")
        .from(".image-frame", { scale: 0.94, opacity: 0, duration: 0.9, ease: "power2.out" }, "-=0.75");

    // Section Titles
    gsap.utils.toArray(".section-label, .section-title, .section-description").forEach((elem) => {
        gsap.from(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 88%",
                toggleActions: "play none none none"
            },
            y: 25,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out"
        });
    });

    // About Content
    gsap.from(".about-heading", {
        scrollTrigger: {
            trigger: ".about-content",
            start: "top 82%"
        },
        y: 35,
        opacity: 0,
        duration: 0.75,
        ease: "power2.out"
    });

    gsap.from(".about-description p", {
        scrollTrigger: {
            trigger: ".about-content",
            start: "top 82%"
        },
        y: 25,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power2.out"
    });

    // Skills Stagger
    gsap.from(".skill-card", {
        scrollTrigger: {
            trigger: ".skills-grid",
            start: "top 85%"
        },
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: "back.out(1.2)"
    });

    // Project Card
    gsap.from(".project-card", {
        scrollTrigger: {
            trigger: ".project-card",
            start: "top 85%"
        },
        y: 45,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });

    // Contact Links & Form
    gsap.from(".contact-links a", {
        scrollTrigger: {
            trigger: ".contact-links",
            start: "top 88%"
        },
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.55,
        ease: "power2.out"
    });

    gsap.from(".contact-form", {
        scrollTrigger: {
            trigger: ".contact-form",
            start: "top 85%"
        },
        y: 35,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });

} else {
    // Native IntersectionObserver Fallback
    const revealTargets = document.querySelectorAll(
        ".hero-text, .hero-image, .section-label, .section-title, .about-content, .skill-card, .project-card, .contact-links, .contact-form"
    );

    revealTargets.forEach((element) => {
        element.dataset.reveal = "";
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealTargets.forEach((element) => revealObserver.observe(element));
}

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`
            );
        });
    });
}, {
    rootMargin: "-35% 0px -55%",
    threshold: 0
});

sections.forEach((section) => sectionObserver.observe(section));

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.classList.toggle("is-open");
    navigation.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.classList.remove("is-open");
        navigation.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu navigasi");
    });
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Pesan Tervalidasi ✓";
    formStatus.textContent = "Terima kasih! Formulirmu sudah siap.";

    window.setTimeout(() => {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message ↗";
        contactForm.reset();
        formStatus.textContent = "";
    }, 3000);
});
