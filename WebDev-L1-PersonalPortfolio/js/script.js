// =====================================
// FABRICE MUCYO - PERSONAL PORTFOLIO
// =====================================


// Select HTML elements

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

const themeToggle = document.getElementById("themeToggle");

const backToTop = document.getElementById("backToTop");

const links = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll("main section[id]");

const currentYear = document.getElementById("currentYear");

const profileImage = document.getElementById("profileImage");

const profilePlaceholder =
    document.getElementById("profilePlaceholder");

const cvButton = document.getElementById("cvButton");

const cvMessage = document.getElementById("cvMessage");


// =====================================
// MOBILE NAVIGATION
// =====================================

function closeMenu() {

    navLinks.classList.remove("open");

    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.setAttribute("aria-label", "Open navigation");

}


menuBtn.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("open");

    if (isOpen) {

        menuBtn.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';

        menuBtn.setAttribute("aria-expanded", "true");

        menuBtn.setAttribute("aria-label", "Close navigation");

    } else {

        closeMenu();

    }

});


// Close menu after selecting a navigation link

links.forEach(function (link) {

    link.addEventListener("click", closeMenu);

});


// Close menu when clicking outside navigation

document.addEventListener("click", function (event) {

    if (!event.target.closest(".navbar")) {

        closeMenu();

    }

});


// Close menu using Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        if (navLinks.classList.contains("open")) {

            closeMenu();

            menuBtn.focus();

        }

    }

});


// Close menu when returning to desktop size

window.addEventListener("resize", function () {

    if (window.innerWidth > 850) {

        closeMenu();

    }

});


// =====================================
// DARK AND LIGHT MODE
// =====================================

function applyTheme(theme) {

    const darkMode = theme === "dark";

    document.body.classList.toggle("dark-mode", darkMode);

    if (darkMode) {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Load previously selected theme

let savedTheme = "light";

try {

    savedTheme =
        localStorage.getItem("portfolioTheme") || "light";

} catch (error) {

    console.log("Theme storage is unavailable.");

}

applyTheme(savedTheme);


// Change the theme

themeToggle.addEventListener("click", function () {

    const isDark =
        document.body.classList.contains("dark-mode");

    const newTheme = isDark ? "light" : "dark";

    applyTheme(newTheme);

    try {

        localStorage.setItem("portfolioTheme", newTheme);

    } catch (error) {

        console.log("Theme preference could not be saved.");

    }

});


// =====================================
// ACTIVE NAVIGATION
// =====================================

function updateNavigation() {

    let currentSection = "home";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {

            currentSection = section.getAttribute("id");

        }

    });


    // Detect the bottom of the page

    if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10
    ) {

        currentSection = "contact";

    }


    links.forEach(function (link) {

        const sectionId = link.getAttribute("href");

        const isActive = sectionId === "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


// =====================================
// BACK TO TOP BUTTON
// =====================================

function updateBackToTop() {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

}


backToTop.addEventListener("click", function () {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({

        top: 0,

        behavior: reducedMotion ? "instant" : "smooth"

    });

});


// Listen to page scrolling

window.addEventListener("scroll", function () {

    updateNavigation();

    updateBackToTop();

}, { passive: true });


updateNavigation();

updateBackToTop();


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(".reveal");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if ("IntersectionObserver" in window && !reduceMotion) {

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.remove("waiting");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.1

        }

    );


    revealElements.forEach(function (element) {

        element.classList.add("waiting");

        observer.observe(element);

    });

}


// =====================================
// PROFILE PHOTOGRAPH
// =====================================

// The initials FM remain visible when
// a profile photograph is unavailable.

profileImage.addEventListener("load", function () {

    profileImage.hidden = false;

    profilePlaceholder.hidden = true;

});


profileImage.addEventListener("error", function () {

    profileImage.hidden = true;

    profilePlaceholder.hidden = false;

});


profileImage.src = "assets/images/profile.jpeg";


// =====================================
// CV DOWNLOAD
// =====================================

cvButton.addEventListener("click", async function (event) {

    event.preventDefault();

    cvMessage.textContent = "";

    const filePath = cvButton.getAttribute("href");

    try {

        const response = await fetch(filePath);

        if (!response.ok) {

            throw new Error("CV unavailable");

        }

        const file = await response.blob();

        const signature = await file.slice(0, 5).text();

        if (signature !== "%PDF-") {

            throw new Error("Invalid PDF");

        }

        const fileURL = URL.createObjectURL(file);

        const downloadLink = document.createElement("a");

        downloadLink.href = fileURL;

        downloadLink.download = "Fabrice-Mucyo-CV.pdf";

        document.body.appendChild(downloadLink);

        downloadLink.click();

        downloadLink.remove();

        setTimeout(function () {

            URL.revokeObjectURL(fileURL);

        }, 1000);

    } catch (error) {

        cvMessage.textContent =
            "My CV is currently unavailable. Please contact me by email.";

    }

});


// =====================================
// AUTOMATIC COPYRIGHT YEAR
// =====================================

currentYear.textContent = new Date().getFullYear();