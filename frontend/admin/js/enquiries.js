
// =========================================
// FORMA ADMIN - ENQUIRY MANAGEMENT
// =========================================

const ADMIN_API_BASE_URL = "https://studio-enquiry-manager-wx83.vercel.app/api";

const enquiriesTableBody = document.getElementById(
    "enquiriesTableBody"
);

const recentEnquiriesBody = document.getElementById(
    "recentEnquiriesBody"
);

const enquiryResultCount = document.getElementById(
    "enquiryResultCount"
);

const emptyState = document.getElementById("emptyState");

const enquiryModal = document.getElementById("enquiryModal");
const modalBody = document.getElementById("modalBody");

let currentEnquiries = [];


// =========================================
// COMMON API REQUEST FUNCTION
// =========================================

async function apiRequest(endpoint, options = {}) {
    const response = await fetch(
        `${ADMIN_API_BASE_URL}${endpoint}`,
        {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            }
        }
    );

    let result;

    try {
        result = await response.json();
    } catch {
        throw new Error("Server returned an invalid response.");
    }

    if (!response.ok) {
        throw new Error(
            result.message || "Something went wrong."
        );
    }

    return result;
}


// =========================================
// HELPER: CREATE SAFE HTML ELEMENTS
// =========================================

function createElement(tag, className = "", text = "") {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    element.textContent = text;

    return element;
}


// =========================================
// DATE FORMATTING
// =========================================

function formatEnquiryDate(dateValue) {
    if (!dateValue) return "—";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "—";
    }

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}


// =========================================
// STATUS BADGE
// =========================================

function getStatusClass(status) {
    const classes = {
        New: "status-new",
        Contacted: "status-contacted",
        Closed: "status-closed"
    };

    return classes[status] || "";
}

function createStatusBadge(status) {
    return createElement(
        "span",
        `status-badge ${getStatusClass(status)}`,
        status
    );
}


// =========================================
// CLIENT INFORMATION
// =========================================

function createClientInfo(enquiry) {
    const wrapper = createElement("div", "client-info");

    const avatar = createElement(
        "div",
        "client-avatar",
        (enquiry.name || "U").charAt(0).toUpperCase()
    );

    const details = createElement("div", "client-details");

    const name = createElement(
        "h4",
        "",
        enquiry.name || "Unknown Client"
    );

    const phone = createElement(
        "p",
        "",
        enquiry.phone || "No phone"
    );

    details.append(name, phone);
    wrapper.append(avatar, details);

    return wrapper;
}


// =========================================
// STATUS SELECT
// =========================================

function createStatusSelect(enquiry) {
    const select = createElement(
        "select",
        "status-select"
    );

    select.dataset.id = enquiry._id;
    select.setAttribute("aria-label", `Change status for ${enquiry.name || "enquiry"}`);

    const statuses = ["New", "Contacted", "Closed"];

    statuses.forEach(status => {
        const option = createElement(
            "option",
            "",
            status
        );

        option.value = status;
        option.selected = status === enquiry.status;

        select.appendChild(option);
    });

    return select;
}


// =========================================
// ACTION BUTTONS
// =========================================

function createActionButtons(enquiryId) {
    const wrapper = createElement(
        "div",
        "action-buttons"
    );

    const viewButton = createElement(
        "button",
        "action-btn view-btn",
        "↗"
    );

    viewButton.type = "button";
    viewButton.title = "View enquiry";
    viewButton.setAttribute("aria-label", "View enquiry");
    viewButton.dataset.action = "view";
    viewButton.dataset.id = enquiryId;

    const deleteButton = createElement(
        "button",
        "action-btn delete-btn",
        "×"
    );

    deleteButton.type = "button";
    deleteButton.title = "Delete enquiry";
    deleteButton.setAttribute("aria-label", "Delete enquiry");
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = enquiryId;

    wrapper.append(viewButton, deleteButton);

    return wrapper;
}


// =========================================
// TABLE MESSAGE
// =========================================

function showTableMessage(message, colspan = 6) {
    if (!enquiriesTableBody) return;

    const row = document.createElement("tr");
    const cell = createElement(
        "td",
        "table-message",
        message
    );

    cell.colSpan = colspan;

    row.appendChild(cell);
    enquiriesTableBody.replaceChildren(row);
}


// =========================================
// LOAD ALL ENQUIRIES
// =========================================

async function loadEnquiries(search = "", status = "") {
    if (!enquiriesTableBody) return;

    if (emptyState) emptyState.hidden = true;

    showTableMessage("Loading enquiries...");

    try {
        const params = new URLSearchParams();

        if (search) {
            params.set("search", search);
        }

        if (status) {
            params.set("status", status);
        }

        const queryString = params.toString();

        const endpoint = queryString
            ? `/enquiries?${queryString}`
            : "/enquiries";

        const result = await apiRequest(endpoint);

        currentEnquiries = result.data || [];

        renderEnquiries(currentEnquiries);

    } catch (error) {
        console.error("Enquiry loading error:", error);

        showTableMessage(
            "Unable to load enquiries. Please check your server connection."
        );

        if (enquiryResultCount) {
            enquiryResultCount.textContent = "Unavailable";
        }

        showNotification(error.message, "error");
    }
}


// =========================================
// RENDER ALL ENQUIRIES
// =========================================

function renderEnquiries(enquiries) {
    if (!enquiriesTableBody) return;

    enquiriesTableBody.replaceChildren();

    if (enquiryResultCount) {
        enquiryResultCount.textContent =
            `${enquiries.length} ${enquiries.length === 1 ? "enquiry" : "enquiries"}`;
    }

    if (enquiries.length === 0) {
        if (emptyState) {
            emptyState.hidden = false;
        }

        return;
    }

    if (emptyState) {
        emptyState.hidden = true;
    }

    const fragment = document.createDocumentFragment();

    enquiries.forEach(enquiry => {
        const row = document.createElement("tr");

        // Client
        const clientCell = document.createElement("td");
        clientCell.appendChild(createClientInfo(enquiry));

        // Service
        const serviceCell = document.createElement("td");
        serviceCell.appendChild(
            createElement(
                "span",
                "service-name",
                enquiry.service || "—"
            )
        );

        // Message
        const messageCell = document.createElement("td");
        messageCell.appendChild(
            createElement(
                "span",
                "message-preview",
                enquiry.message || "—"
            )
        );

        // Date
        const dateCell = document.createElement("td");
        dateCell.appendChild(
            createElement(
                "span",
                "date-text",
                formatEnquiryDate(enquiry.createdAt)
            )
        );

        // Status
        const statusCell = document.createElement("td");
        statusCell.appendChild(createStatusSelect(enquiry));

        // Actions
        const actionCell = document.createElement("td");
        actionCell.appendChild(
            createActionButtons(enquiry._id)
        );

        row.append(
            clientCell,
            serviceCell,
            messageCell,
            dateCell,
            statusCell,
            actionCell
        );

        fragment.appendChild(row);
    });

    enquiriesTableBody.appendChild(fragment);
}


// =========================================
// RENDER RECENT ENQUIRIES
// =========================================

function renderRecentEnquiries(enquiries) {
    if (!recentEnquiriesBody) return;

    recentEnquiriesBody.replaceChildren();

    const recent = enquiries.slice(0, 5);

    if (recent.length === 0) {
        const row = document.createElement("tr");
        const cell = createElement(
            "td",
            "table-message",
            "No enquiries received yet."
        );

        cell.colSpan = 5;
        row.appendChild(cell);
        recentEnquiriesBody.appendChild(row);

        return;
    }

    const fragment = document.createDocumentFragment();

    recent.forEach(enquiry => {
        const row = document.createElement("tr");

        const clientCell = document.createElement("td");
        clientCell.appendChild(createClientInfo(enquiry));

        const serviceCell = document.createElement("td");
        serviceCell.textContent = enquiry.service || "—";

        const dateCell = document.createElement("td");
        dateCell.textContent = formatEnquiryDate(
            enquiry.createdAt
        );

        const statusCell = document.createElement("td");
        statusCell.appendChild(
            createStatusBadge(enquiry.status)
        );

        const actionCell = document.createElement("td");
        actionCell.appendChild(
            createActionButtons(enquiry._id)
        );

        row.append(
            clientCell,
            serviceCell,
            dateCell,
            statusCell,
            actionCell
        );

        fragment.appendChild(row);
    });

    recentEnquiriesBody.appendChild(fragment);
}


// =========================================
// UPDATE ENQUIRY STATUS
// =========================================

async function updateEnquiryStatus(enquiryId, newStatus, selectElement = null) {
    if (selectElement) {
        selectElement.disabled = true;
    }

    try {
        await apiRequest(
            `/enquiries/${encodeURIComponent(enquiryId)}/status`,
            {
                method: "PATCH",
                body: JSON.stringify({
                    status: newStatus
                })
            }
        );

        showNotification("Enquiry status updated successfully!");

        // Update local data without immediately rebuilding the table
        currentEnquiries = currentEnquiries.map(enquiry =>
            enquiry._id === enquiryId
                ? { ...enquiry, status: newStatus }
                : enquiry
        );

        // Update the selected row's badge/status
        if (selectElement) {
            selectElement.disabled = false;
        }

        // Refresh dashboard counts and recent enquiries
        const result = await apiRequest("/enquiries");
        const allEnquiries = result.data || [];

        updateDashboardStatistics(allEnquiries);
        renderRecentEnquiries(allEnquiries);

        // Update status in the current table without rebuilding it
        if (selectElement) {
            selectElement.disabled = false;
            selectElement.value = newStatus;
        }

    } catch (error) {
        console.error("Status update error:", error);

        showNotification(
            error.message || "Unable to update status.",
            "error"
        );

        if (selectElement) {
            selectElement.value = currentEnquiries.find(
                item => item._id === enquiryId
            )?.status || "New";

            selectElement.disabled = false;
        }
    }
}

// =========================================
// DELETE ENQUIRY
// =========================================

async function deleteEnquiry(enquiryId) {
    const confirmed = window.confirm(
        "Are you sure you want to delete this enquiry? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
        await apiRequest(
            `/enquiries/${encodeURIComponent(enquiryId)}`,
            {
                method: "DELETE"
            }
        );

        showNotification(
            "Enquiry deleted successfully!"
        );

        await refreshAllDashboardData();

    } catch (error) {
        console.error("Delete error:", error);

        showNotification(
            error.message || "Unable to delete enquiry.",
            "error"
        );
    }
}


// =========================================
// VIEW ENQUIRY DETAILS
// =========================================

async function viewEnquiry(enquiryId) {
    try {
        if (!enquiryModal || !modalBody) return;

        modalBody.textContent = "Loading enquiry details...";

        enquiryModal.hidden = false;

        const result = await apiRequest(
            `/enquiries/${encodeURIComponent(enquiryId)}`
        );

        const enquiry = result.data;

        if (!enquiry) {
            throw new Error("Enquiry details not found.");
        }

        renderEnquiryDetails(enquiry);

    } catch (error) {
        console.error("Enquiry detail error:", error);

        showNotification(
            error.message || "Unable to load enquiry details.",
            "error"
        );

        closeEnquiryModal();
    }
}


// =========================================
// RENDER MODAL DETAILS SAFELY
// =========================================

function renderEnquiryDetails(enquiry) {
    if (!modalBody) return;

    modalBody.replaceChildren();

    const grid = createElement("div", "details-grid");

    function addDetail(label, value, fullWidth = false) {
        const item = createElement(
            "div",
            `detail-item${fullWidth ? " full-width" : ""}`
        );

        const heading = createElement("label", "", label);
        const content = createElement("p", "", value || "—");

        item.append(heading, content);
        grid.appendChild(item);
    }

    addDetail("Client Name", enquiry.name);
    addDetail("Phone Number", enquiry.phone);
    addDetail("Email Address", enquiry.email);
    addDetail("Service Required", enquiry.service);
    addDetail(
        "Enquiry Date",
        formatEnquiryDate(enquiry.createdAt)
    );
    addDetail("Current Status", enquiry.status);

    addDetail(
        "Client Message",
        enquiry.message,
        true
    );

    const messageItem = grid.lastElementChild;

    if (messageItem) {
        messageItem.querySelector("p")?.classList.add(
            "detail-message"
        );
    }

    modalBody.appendChild(grid);
}


// =========================================
// CLOSE MODAL
// =========================================

function closeEnquiryModal() {
    if (enquiryModal) {
        enquiryModal.hidden = true;
    }
}

document.getElementById("closeModal")?.addEventListener(
    "click",
    closeEnquiryModal
);

document.getElementById("modalCloseButton")?.addEventListener(
    "click",
    closeEnquiryModal
);

enquiryModal?.addEventListener("click", event => {
    if (event.target === enquiryModal) {
        closeEnquiryModal();
    }
});

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        enquiryModal &&
        !enquiryModal.hidden
    ) {
        closeEnquiryModal();
    }
});


// =========================================
// TABLE EVENT DELEGATION
// =========================================

function handleEnquiryTableEvents(event) {
    const target = event.target;

    if (
        target instanceof HTMLSelectElement &&
        target.classList.contains("status-select")
    ) {
        updateEnquiryStatus(
            target.dataset.id,
            target.value,
            target
        );

        return;
    }

    const button = target.closest("button[data-action]");

    if (!button) return;

    const enquiryId = button.dataset.id;

    if (button.dataset.action === "view") {
        viewEnquiry(enquiryId);
    }

    if (button.dataset.action === "delete") {
        deleteEnquiry(enquiryId);
    }
}


// =========================================
// KEYBOARD SUPPORT FOR MODAL
// =========================================

document.getElementById("closeModal")?.addEventListener(
    "keydown",
    event => {
        if (event.key === "Enter" || event.key === " ") {
            closeEnquiryModal();
        }
    }
);
