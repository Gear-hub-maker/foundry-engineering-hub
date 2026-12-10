
/* =================================
   FOUNDRY ENGINEERING HUB
   MAIN JAVASCRIPT
================================= */

// Dashboard initialization
document.addEventListener("DOMContentLoaded", function () {

    console.log("Foundry Engineering Hub initialized!");

    // CURRENT DATE
    const dateElement = document.getElementById("current-date");

    if (dateElement) {
        const today = new Date();

        dateElement.textContent = today.toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            }
        );
    }

    // GREETING
    const greetingElement = document.getElementById("greeting");

    if (greetingElement) {
        const hour = new Date().getHours();

        let greeting = "Good Evening";

        if (hour >= 5 && hour < 12) {
            greeting = "Good Morning";
        } else if (hour >= 12 && hour < 18) {
            greeting = "Good Afternoon";
        }

        greetingElement.textContent = greeting;
    }

    // SIDEBAR NAVIGATION
    const navLinks = document.querySelectorAll(".sidebar nav a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");

        });

    });

});
// ======================================
// FOUNDRY ENGINEERING HUB
// SPA ROUTER
// ======================================

const pages = {
    dashboard: `
        <h2>Dashboard</h2>
        <p>Welcome to Foundry Engineering Hub.</p>
    `,

    calculator: `
        <h2>Foundry Calculator</h2>
        <p>Engineering calculation tools.</p>
    `,

    metallurgy: `
        <h2>Metallurgy Database</h2>
        <p>Metallurgical reference and data.</p>
    `,

    defects: `
        <h2>Defect Library</h2>
        <p>Foundry defect documentation.</p>
    `,

    records: `
        <h2>Engineering Records</h2>
        <p>Engineering activity records.</p>
    `
};

// SPA Navigation Function
function navigateTo(page) {
    const mainContent = document.getElementById("main-content");

    if (!mainContent) return;

    if (!pages[page]) {
        page = "dashboard";
    }

    mainContent.innerHTML = pages[page];

    // Update active navigation
    document.querySelectorAll("[data-page]").forEach(item => {
        item.classList.toggle(
            "active",
            item.dataset.page === page
        );
    });

    // Update browser URL
    history.pushState({ page }, "", "#" + page);
}

// Handle browser back and forward
window.addEventListener("popstate", () => {
    const page = location.hash.replace("#", "") || "dashboard";
    navigateTo(page);
});
