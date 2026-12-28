
// =========================================
// FORMA ADMIN - MAIN DASHBOARD
// =========================================

// =========================================
// DOM ELEMENTS
// =========================================

const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");

const pageTitle = document.getElementById("pageTitle");

const overviewPage = document.getElementById("overviewPage");
const enquiriesPage = document.getElementById("enquiriesPage");

const navItems = document.querySelectorAll(".nav-item");

const totalEnquiriesElement = document.getElementById(
    "totalEnquiries"
);

const newEnquiriesElement = document.getElementById(
    "newEnquiries"
);

const contactedEnquiriesElement = document.getElementById(
    "contactedEnquiries"
);

const closedEnquiriesElement = document.getElementById(
    "closedEnquiries"
);

const sidebarEnquiryCount = document.getElementById(
    "sidebarEnquiryCount"
);

const currentDateElement = document.getElementById(
    "currentDate"
);

// =========================================
// CURRENT DATE
// =========================================

function displayCurrentDate() {
    if (!currentDateElement) return;

    const today = new Date();

    currentDateElement.textContent =
        today.toLocaleDateString("en-IN", {
            weekday: "short",
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
}

// =========================================
// UPDATE DASHBOARD STATISTICS
// =========================================

function updateDashboardStatistics(enquiries) {
    const total = enquiries.length;

    const newCount = enquiries.filter(
        item => item.status === "New"
    ).length;

    const contactedCount = enquiries.filter(
        item => item.status === "Contacted"
    ).length;

    const closedCount = enquiries.filter(
        item => item.status === "Closed"
    ).length;

    if (totalEnquiriesElement) {
        totalEnquiriesElement.textContent = total;
    }

    if (newEnquiriesElement) {
        newEnquiriesElement.textContent = newCount;
    }

    if (contactedEnquiriesElement) {
        contactedEnquiriesElement.textContent = contactedCount;
    }

    if (closedEnquiriesElement) {
        closedEnquiriesElement.textContent = closedCount;
    }

    if (sidebarEnquiryCount) {
        sidebarEnquiryCount.textContent = total;
    }
}

// =========================================
// REFRESH COMPLETE DASHBOARD DATA
// =========================================

async function refreshAllDashboardData() {
    try {
        const result = await apiRequest("/enquiries");

        const enquiries = result.data || [];

        // Update statistics
        updateDashboardStatistics(enquiries);

        // Update recent enquiries
        renderRecentEnquiries(enquiries);

        // Reload management table with active filters
        const search = document.getElementById(
            "searchInput"
        )?.value.trim() || "";

        const status = document.getElementById(
            "statusFilter"
        )?.value || "";

        await loadEnquiries(search, status);

    } catch (error) {
        console.error(
            "Dashboard refresh error:",
            error
        );

        showNotification(
            "Unable to refresh dashboard data.",
            "error"
        );

        updateDashboardStatistics([]);
        renderRecentEnquiries([]);
    }
}

// =========================================
// PAGE NAVIGATION
// =========================================

function switchDashboardPage(page) {
    const showOverview = page === "overview";

    if (overviewPage) {
        overviewPage.classList.toggle(
            "active",
            showOverview
        );
    }

    if (enquiriesPage) {
        enquiriesPage.classList.toggle(
            "active",
            !showOverview
        );
    }

    if (pageTitle) {
        pageTitle.textContent = showOverview
            ? "Overview"
            : "All Enquiries";
    }

    navItems.forEach(item => {
        const isActive = item.dataset.page === page;

        item.classList.toggle("active", isActive);
    });

    // Close mobile sidebar after navigation
    closeSidebar();

    // Load latest enquiries when opening management page
    if (!showOverview) {
        const search = document.getElementById(
            "searchInput"
        )?.value.trim() || "";

        const status = document.getElementById(
            "statusFilter"
        )?.value || "";

        loadEnquiries(search, status);
    }
}

// Navigation click events
navItems.forEach(item => {
    item.addEventListener("click", event => {
        event.preventDefault();

        switchDashboardPage(
            item.dataset.page
        );
    });
});

// =========================================
// VIEW ALL BUTTONS
// =========================================

document.getElementById("viewAllEnquiries")?.addEventListener(
    "click",
    () => {
        switchDashboardPage("enquiries");
    }
);

document.getElementById("recentViewAll")?.addEventListener(
    "click",
    () => {
        switchDashboardPage("enquiries");
    }
);

// =========================================
// SIDEBAR TOGGLE
// =========================================

function openSidebar() {
    if (!sidebar) return;

    sidebar.classList.add("open");

    sidebarToggle?.setAttribute(
        "aria-expanded",
        "true"
    );
}

function closeSidebar() {
    if (!sidebar) return;

    sidebar.classList.remove("open");

    sidebarToggle?.setAttribute(
        "aria-expanded",
        "false"
    );
}

sidebarToggle?.addEventListener("click", () => {
    if (sidebar?.classList.contains("open")) {
        closeSidebar();
    } else {
        openSidebar();
    }
});

// Close sidebar when clicking outside on mobile
document.addEventListener("click", event => {
    if (!sidebar || !sidebarToggle) return;

    if (
        window.innerWidth <= 800 &&
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !sidebarToggle.contains(event.target)
    ) {
        closeSidebar();
    }
});

// Close sidebar when screen becomes desktop
window.addEventListener("resize", () => {
    if (window.innerWidth > 800) {
        closeSidebar();
    }
});

// =========================================
// INITIALIZE DASHBOARD
// =========================================

async function initializeDashboard() {
    displayCurrentDate();

    await refreshAllDashboardData();
}

initializeDashboard();
