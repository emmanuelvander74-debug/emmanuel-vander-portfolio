// ======================================
// EMMANUEL VANDER PORTFOLIO JAVASCRIPT
// ======================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


// 2. CLOSE MOBILE MENU WHEN A LINK IS CLICKED

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks?.classList.remove("active");

        menuToggle?.setAttribute("aria-expanded", "false");

        if (menuToggle) {
            menuToggle.textContent = "☰";
        }

    });

});


// 3. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 4. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// 5. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".section-heading, .about-panel, .service-card, .skills-panel > div, .project-placeholder, .education-card, .contact-links a"
);

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(30px)";

    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";

});


const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    revealObserver.observe(element);

});


// 6. ACTIVE NAVIGATION HIGHLIGHTING

const pageSections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(".nav-links a");

const activeObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navigationLinks.forEach(link => {

                link.classList.remove("active-link");

                if (link.getAttribute("href") === "#" + entry.target.id) {

                    link.classList.add("active-link");

                }

            });

        }

    });

}, {
    threshold: 0.35
});


pageSections.forEach(section => {

    activeObserver.observe(section);

});


// 7. SERVICE CARD INTERACTIONS

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});


// 8. CONSOLE WELCOME MESSAGE

console.log(
    "%c EMMANUEL VANDER ",
    "background: linear-gradient(135deg,#3985ff,#9b5cff); color:white; font-size:20px; font-weight:bold; padding:12px;"
);

console.log(
    "%c Website Developer | Social Media Manager | AI Specialist ",
    "color:#3985ff; font-size:13px;"
);

console.log("Welcome to Emmanuel Vander's digital portfolio!");