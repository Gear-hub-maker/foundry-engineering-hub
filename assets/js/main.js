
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
