
// =========================================
// FORMA ADMIN - NOTIFICATIONS
// =========================================

const notificationElement = document.getElementById("notification");

let notificationTimer = null;

function showNotification(message, type = "success") {
    if (!notificationElement) return;

    clearTimeout(notificationTimer);

    notificationElement.textContent = message;
    notificationElement.className = `notification show ${type}`;

    notificationTimer = setTimeout(() => {
        notificationElement.className = "notification";
    }, 3000);
}