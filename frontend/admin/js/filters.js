
// =========================================
// FORMA ADMIN - SEARCH & FILTERS
// =========================================

const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

let searchTimer = null;

function applyEnquiryFilters() {
    const search = searchInput?.value.trim() || "";
    const status = statusFilter?.value || "";

    if (typeof loadEnquiries === "function") {
        loadEnquiries(search, status);
    }
}

// Search with debounce
if (searchInput) {
    searchInput.addEventListener("input", () => {
        clearTimeout(searchTimer);

        searchTimer = setTimeout(() => {
            applyEnquiryFilters();
        }, 350);
    });
}

// Filter by status
if (statusFilter) {
    statusFilter.addEventListener("change", () => {
        applyEnquiryFilters();
    });
}

// Clear filters
function clearEnquiryFilters() {
    if (searchInput) searchInput.value = "";
    if (statusFilter) statusFilter.value = "";

    applyEnquiryFilters();
}
