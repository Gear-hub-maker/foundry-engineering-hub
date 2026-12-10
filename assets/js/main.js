/*
   FOUNDRY ENGINEERING HUB
   Navigation and engineering tools
*/

const dashboardTemplate = document.getElementById("page-content").innerHTML;

const pages = {
    dashboard: {
        title: "Engineering Dashboard",
        content: dashboardTemplate
    },
    calculator: {
        title: "Foundry Calculator",
        content: `
            <section class="page-panel">
                <h2>Casting Yield Calculator</h2>
                <p class="muted">Calculate the percentage of poured metal that becomes usable casting.</p>

                <div class="calculator-grid" style="margin-top:24px">
                    <form id="yield-form">
                        <div class="form-field">
                            <label for="casting-weight">Casting Weight (kg)</label>
                            <input id="casting-weight" name="castingWeight" type="number" min="0" step="0.01" placeholder="Example: 85" required>
                        </div>

                        <div class="form-field">
                            <label for="poured-weight">Poured / Melt Weight (kg)</label>
                            <input id="poured-weight" name="pouredWeight" type="number" min="0" step="0.01" placeholder="Example: 100" required>
                        </div>

                        <p id="calculator-error" class="error" role="alert"></p>
                        <div class="form-actions">
                            <button class="button" type="submit">Calculate Yield</button>
                            <button class="button secondary" type="reset">Reset</button>
                        </div>
                    </form>

                    <aside class="result-box" aria-live="polite">
                        <p>Casting Yield</p>
                        <strong id="yield-result">—</strong>
                        <p id="yield-loss">Enter weights to calculate yield and metal loss.</p>
                    </aside>
                </div>
            </section>
        `
    },
    metallurgy: { title: "Metallurgy Database", content: placeholderPage("Metallurgy Database", "Build material grades, chemistry, mechanical properties, heat treatment, and standards references here.") },
    defects: { title: "Casting Defect Library", content: placeholderPage("Defect Library", "Document defect types, possible causes, corrective actions, photographs, and prevention methods.") },
    coating: { title: "Coating Trial", content: placeholderPage("Coating Trial", "Compare coating batches, application parameters, trial results, costs, and conclusions.") },
    "process-control": { title: "Process Control", content: placeholderPage("Process Control", "Record process parameters, limits, sampling frequency, deviations, and corrective actions.") },
    production: { title: "Production Engineering", content: placeholderPage("Production Engineering", "Analyze output, bottlenecks, cycle time, efficiency, scrap, and improvement opportunities.") },
    records: { title: "Engineering Records", content: placeholderPage("Engineering Records", "Create trial reports, problem investigations, root cause analyses, and process improvement records.") }
};

function placeholderPage(title, description) {
    return `<section class="page-panel"><h2>${title}</h2><p class="muted" style="margin-top:12px;line-height:1.6">${description}</p></section>`;
}

function navigateTo(page) {
    if (!pages[page]) page = "dashboard";

    document.getElementById("page-title").textContent = pages[page].title;
    document.getElementById("page-content").innerHTML = pages[page].content;

    document.querySelectorAll("[data-page]").forEach(item => {
        item.classList.toggle("active", item.dataset.page === page);
    });

    if (location.hash !== "#" + page) history.pushState({ page }, "", "#" + page);

    if (page === "calculator") initializeYieldCalculator();
}

function initializeYieldCalculator() {
    const form = document.getElementById("yield-form");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventEvent();
    });
}

function calculateYield(event) {
    event.preventDefault();

    const castingWeight = Number(document.getElementById("casting-weight").value);
    const pouredWeight = Number(document.getElementById("poured-weight").value);
    const errorElement = document.getElementById("calculator-error");

    if (!castingWeight || !pouredWeight) {
        errorElement.textContent = "Both weights must be greater than zero.";
        return;
    }

    if (castingWeight > pouredWeight) {
        errorElement.textContent = "Casting weight cannot exceed poured weight.";
        return;
    }

    errorElement.textContent = "";
    const yieldPercent = (castingWeight / pouredWeight) * 100;
    const metalLoss = pouredWeight - castingWeight;

    document.getElementById("yield-result").textContent = yieldPercent.toFixed(2) + "%";
    document.getElementById("yield-loss").textContent =
        `Metal loss: ${metalLoss.toFixed(2)} kg (${(100 - yieldPercent).toFixed(2)}%).`;
}

document.addEventListener("DOMContentLoaded", function () {
    const dateElement = document.getElementById("current-date");
    if (dateElement) {
        dateElement.textContent = new Date().toLocaleDateString("en-US", {
            weekday: "long", year: "numeric", month: "long", day: "numeric"
        });
    }

    const greetingElement = document.getElementById("greeting");
    if (greetingElement) {
        const hour = new Date().getHours();
        greetingElement.textContent = hour >= 5 && hour < 12 ? "Good Morning" : hour >= 12 && hour < 18 ? "Good Afternoon" : "Good Evening";
    }

    document.querySelectorAll("[data-page]").forEach(link => {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            navigateTo(this.dataset.page);
        });
    });

    const initialPage = location.hash.replace("#", "") || "dashboard";
    navigateTo(initialPage);
});

window.addEventListener("popstate", function () {
    navigateTo(location.hash.replace("#", "") || "dashboard");
});
