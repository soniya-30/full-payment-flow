
// ---------------------------------------------------------------------
// PAGE NAVIGATION
// ---------------------------------------------------------------------

const PAGE_ORDER = [
    "page-product",
    "page-cart",
    "page-address-form",
    "page-summary",
    "page-payment",
    "page-confirmation",
];

const STEPPER_PAGES = ["page-summary", "page-payment", "page-confirmation"];

const CURRENT_PAGE_KEY = "currentPage";

function getCurrentPage() {
    const saved = localStorage.getItem(CURRENT_PAGE_KEY);
    return PAGE_ORDER.includes(saved) ? saved : "page-product";
}

function setCurrentPage(pageId) {
    localStorage.setItem(CURRENT_PAGE_KEY, pageId);
}


// Show exactly one page section, hide the rest.
function showPage(pageId) {
    if (!PAGE_ORDER.includes(pageId)) {
        console.error(`showPage: "${pageId}" is not a known page id`);
        return;
    }

    document.querySelectorAll(".page").forEach((section) => {
        section.classList.toggle("hidden", section.id !== pageId);
    });

    updateStepper(pageId);
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: "instant" });

    if (pageId === "page-cart" && typeof refreshCartPage === "function") {
        refreshCartPage();
    }
}


function updateStepper(pageId) {
    const currentStepKey = pageId.replace("page-", ""); // "page-summary" -> "summary"
    const currentStepIndex = STEPPER_PAGES.indexOf(pageId);

    document.querySelectorAll(".stepper").forEach((stepper) => {
        stepper.querySelectorAll(".step").forEach((step) => {
            const stepPageId = `page-${step.dataset.step}`;
            const stepIndex = STEPPER_PAGES.indexOf(stepPageId);

            step.classList.remove("active", "completed");

            if (step.dataset.step === currentStepKey) {
                step.classList.add("active");
            } else if (currentStepIndex !== -1 && stepIndex < currentStepIndex) {
                step.classList.add("completed");
            }
        });
    });
}


function attachNavigationEvents() {
    document.querySelectorAll("[data-goto]").forEach((el) => {
        el.addEventListener("click", () => {
            showPage(el.dataset.goto);
        });
    });
}

// ---------------------------------------------------------------------
// INIT
// ---------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
    attachNavigationEvents();
    showPage(getCurrentPage());
});
