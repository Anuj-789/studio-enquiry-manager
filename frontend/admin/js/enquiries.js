
// =========================================
// FORMA ADMIN - ENQUIRY MANAGEMENT
// =========================================

const ADMIN_API_BASE_URL =
    "https://studio-enquiry-manager-wx83.vercel.app/api";

// Table elements
const enquiriesTableBody = document.getElementById("enquiriesTableBody");
const recentEnquiriesBody = document.getElementById("recentEnquiriesBody");
const enquiryResultCount = document.getElementById("enquiryResultCount");
const emptyState = document.getElementById("emptyState");

// Enquiry details modal
const enquiryModal = document.getElementById("enquiryModal");
const modalBody = document.getElementById("modalBody");

// Delete confirmation modal
const deleteConfirmModal = document.getElementById("deleteConfirmModal");
const confirmDeleteButton = document.getElementById("confirmDelete");
const cancelDeleteButton = document.getElementById("cancelDelete");
const closeDeleteButton = document.getElementById("closeDeleteModal");

// Status confirmation modal
const statusConfirmModal = document.getElementById("statusConfirmModal");
const statusConfirmMessage = document.getElementById("statusConfirmMessage");
const confirmStatusButton = document.getElementById("confirmStatusUpdate");
const cancelStatusButton = document.getElementById("cancelStatusUpdate");
const closeStatusButton = document.getElementById("closeStatusModal");

// Application state
let currentEnquiries = [];

let pendingDeleteId = null;
let isDeletingEnquiry = false;

let pendingStatusUpdate = null;
let isUpdatingStatus = false;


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
        throw new Error(result.message || "Something went wrong.");
    }

    return result;
}


// =========================================
// SAFE ELEMENT CREATION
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
    const select = createElement("select", "status-select");

    select.dataset.id = enquiry._id;

    select.setAttribute(
        "aria-label",
        `Change status for ${enquiry.name || "enquiry"}`
    );

    const statuses = ["New", "Contacted", "Closed"];

    statuses.forEach(status => {
        const option = createElement("option", "", status);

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
    const wrapper = createElement("div", "action-buttons");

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

    const cell = createElement("td", "table-message", message);

    cell.colSpan = colspan;

    row.appendChild(cell);
    enquiriesTableBody.replaceChildren(row);
}


// =========================================
// LOAD ALL ENQUIRIES
// =========================================

async function loadEnquiries(search = "", status = "") {
    if (!enquiriesTableBody) return;

    if (emptyState) {
        emptyState.hidden = true;
    }

    showTableMessage("Loading enquiries...");

    try {
        const params = new URLSearchParams();

        if (search) params.set("search", search);
        if (status) params.set("status", status);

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

        const clientCell = document.createElement("td");
        clientCell.appendChild(createClientInfo(enquiry));

        const serviceCell = document.createElement("td");
        serviceCell.appendChild(
            createElement("span", "service-name", enquiry.service || "—")
        );

        const messageCell = document.createElement("td");
        messageCell.appendChild(
            createElement("span", "message-preview", enquiry.message || "—")
        );

        const dateCell = document.createElement("td");
        dateCell.appendChild(
            createElement(
                "span",
                "date-text",
                formatEnquiryDate(enquiry.createdAt)
            )
        );

        const statusCell = document.createElement("td");
        statusCell.appendChild(createStatusSelect(enquiry));

        const actionCell = document.createElement("td");
        actionCell.appendChild(createActionButtons(enquiry._id));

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
        dateCell.textContent = formatEnquiryDate(enquiry.createdAt);

        const statusCell = document.createElement("td");
        statusCell.appendChild(createStatusBadge(enquiry.status));

        const actionCell = document.createElement("td");
        actionCell.appendChild(createActionButtons(enquiry._id));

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
// STATUS CONFIRMATION MODAL
// =========================================

function openStatusConfirmation(selectElement) {
    if (!statusConfirmModal || isUpdatingStatus) return;

    const enquiryId = selectElement.dataset.id;

    const enquiry = currentEnquiries.find(
        item => String(item._id) === String(enquiryId)
    );

    if (!enquiry) {
        showNotification("Enquiry not found. Please refresh.", "error");
        return;
    }

    const previousStatus = enquiry.status;
    const newStatus = selectElement.value;

    if (previousStatus === newStatus) return;

    pendingStatusUpdate = {
        enquiryId,
        previousStatus,
        newStatus,
        selectElement
    };

    // Restore old value until user confirms
    selectElement.value = previousStatus;

    statusConfirmMessage.textContent =
        `Are you sure you want to change the status from "${previousStatus}" to "${newStatus}"?`;

    statusConfirmModal.hidden = false;

    cancelStatusButton?.focus();
}


function closeStatusConfirmation() {
    if (isUpdatingStatus) return;

    if (pendingStatusUpdate?.selectElement) {
        pendingStatusUpdate.selectElement.value =
            pendingStatusUpdate.previousStatus;
    }

    pendingStatusUpdate = null;

    if (statusConfirmModal) {
        statusConfirmModal.hidden = true;
    }
}


// =========================================
// STATUS UPDATE API
// =========================================

async function updateEnquiryStatus(
    enquiryId,
    newStatus,
    previousStatus,
    selectElement
) {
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

        currentEnquiries = currentEnquiries.map(enquiry =>
            String(enquiry._id) === String(enquiryId)
                ? { ...enquiry, status: newStatus }
                : enquiry
        );

        showNotification(
            "Enquiry status updated successfully!",
            "success"
        );

        await refreshAllDashboardData();

    } catch (error) {
        console.error("Status update error:", error);

        if (selectElement) {
            selectElement.value = previousStatus;
            selectElement.disabled = false;
        }

        showNotification(
            error.message || "Unable to update status.",
            "error"
        );

    }
}


// =========================================
// CONFIRM STATUS UPDATE
// =========================================

async function confirmStatusChange() {
    if (!pendingStatusUpdate || isUpdatingStatus) return;

    const update = pendingStatusUpdate;

    isUpdatingStatus = true;

    if (confirmStatusButton) {
        confirmStatusButton.disabled = true;
        confirmStatusButton.textContent = "Updating...";
    }

    if (cancelStatusButton) cancelStatusButton.disabled = true;
    if (closeStatusButton) closeStatusButton.disabled = true;

    statusConfirmModal.hidden = true;

    try {
        await updateEnquiryStatus(
            update.enquiryId,
            update.newStatus,
            update.previousStatus,
            update.selectElement
        );

    } finally {
        isUpdatingStatus = false;
        pendingStatusUpdate = null;

        if (confirmStatusButton) {
            confirmStatusButton.disabled = false;
            confirmStatusButton.textContent = "Confirm Update";
        }

        if (cancelStatusButton) cancelStatusButton.disabled = false;
        if (closeStatusButton) closeStatusButton.disabled = false;
    }
}


confirmStatusButton?.addEventListener(
    "click",
    confirmStatusChange
);

cancelStatusButton?.addEventListener(
    "click",
    closeStatusConfirmation
);

closeStatusButton?.addEventListener(
    "click",
    closeStatusConfirmation
);

statusConfirmModal?.addEventListener("click", event => {
    if (event.target === statusConfirmModal) {
        closeStatusConfirmation();
    }
});


// =========================================
// DELETE CONFIRMATION MODAL
// =========================================

function openDeleteConfirmation(enquiryId) {
    if (!deleteConfirmModal || isDeletingEnquiry) return;

    pendingDeleteId = enquiryId;

    deleteConfirmModal.hidden = false;

    cancelDeleteButton?.focus();
}


function closeDeleteConfirmation() {
    if (isDeletingEnquiry) return;

    pendingDeleteId = null;

    if (deleteConfirmModal) {
        deleteConfirmModal.hidden = true;
    }
}


closeDeleteButton?.addEventListener(
    "click",
    closeDeleteConfirmation
);

cancelDeleteButton?.addEventListener(
    "click",
    closeDeleteConfirmation
);

deleteConfirmModal?.addEventListener("click", event => {
    if (event.target === deleteConfirmModal) {
        closeDeleteConfirmation();
    }
});


// =========================================
// CONFIRM AND DELETE ENQUIRY
// =========================================

async function confirmDeleteEnquiry() {
    if (!pendingDeleteId || isDeletingEnquiry) return;

    const enquiryId = pendingDeleteId;

    isDeletingEnquiry = true;

    if (confirmDeleteButton) {
        confirmDeleteButton.disabled = true;
        confirmDeleteButton.textContent = "Deleting...";
    }

    if (cancelDeleteButton) cancelDeleteButton.disabled = true;
    if (closeDeleteButton) closeDeleteButton.disabled = true;

    try {
        await apiRequest(
            `/enquiries/${encodeURIComponent(enquiryId)}`,
            {
                method: "DELETE"
            }
        );

        deleteConfirmModal.hidden = true;
        pendingDeleteId = null;

        showNotification(
            "Enquiry deleted successfully!",
            "success"
        );

        await refreshAllDashboardData();

    } catch (error) {
        console.error("Delete error:", error);

        showNotification(
            error.message || "Unable to delete enquiry.",
            "error"
        );

    } finally {
        isDeletingEnquiry = false;

        if (confirmDeleteButton) {
            confirmDeleteButton.disabled = false;
            confirmDeleteButton.textContent = "Yes, Delete";
        }

        if (cancelDeleteButton) cancelDeleteButton.disabled = false;
        if (closeDeleteButton) closeDeleteButton.disabled = false;
    }
}


confirmDeleteButton?.addEventListener(
    "click",
    confirmDeleteEnquiry
);


// =========================================
// VIEW ENQUIRY DETAILS
// =========================================

async function viewEnquiry(enquiryId) {
    if (!enquiryModal || !modalBody) {
        console.error("Enquiry modal or modal body element not found.");
        showNotification("Enquiry details modal is unavailable.", "error");
        return;
    }

    // Open modal immediately
    modalBody.textContent = "Loading enquiry details...";
    enquiryModal.hidden = false;

    try {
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

        modalBody.textContent = "Unable to load enquiry details.";

        showNotification(
            error.message || "Unable to load enquiry details.",
            "error"
        );
    }
}


// =========================================
// RENDER ENQUIRY DETAILS SAFELY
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

    messageItem?.querySelector("p")?.classList.add("detail-message");

    modalBody.appendChild(grid);
}


// =========================================
// CLOSE ENQUIRY DETAILS MODAL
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


// =========================================
// TABLE ACTION EVENTS
// =========================================

function handleEnquiryTableClick(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const enquiryId = button.dataset.id;

    if (!enquiryId) return;

    if (button.dataset.action === "view") {
        viewEnquiry(enquiryId);
    }

    if (button.dataset.action === "delete") {
        openDeleteConfirmation(enquiryId);
    }
}


// =========================================
// STATUS CHANGE EVENTS
// =========================================

function handleStatusChange(event) {
    const select = event.target;

    if (
        !(select instanceof HTMLSelectElement) ||
        !select.classList.contains("status-select")
    ) {
        return;
    }

    openStatusConfirmation(select);
}


// =========================================
// REGISTER TABLE EVENTS
// =========================================

enquiriesTableBody?.addEventListener(
    "click",
    handleEnquiryTableClick
);

recentEnquiriesBody?.addEventListener(
    "click",
    handleEnquiryTableClick
);

enquiriesTableBody?.addEventListener(
    "change",
    handleStatusChange
);


// =========================================
// KEYBOARD SUPPORT
// =========================================

document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;

    if (statusConfirmModal && !statusConfirmModal.hidden) {
        closeStatusConfirmation();
        return;
    }

    if (
        deleteConfirmModal &&
        !deleteConfirmModal.hidden &&
        !isDeletingEnquiry
    ) {
        closeDeleteConfirmation();
        return;
    }

    if (enquiryModal && !enquiryModal.hidden) {
        closeEnquiryModal();
    }
});
