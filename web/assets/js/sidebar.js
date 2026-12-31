
const STORAGE_KEY = "smart-home-sidebar-collapsed";

export function initSidebar() {
    const appShell = document.querySelector(".app-shell");
    const toggleButton = document.getElementById("sidebar-toggle");
    const toggleIcon = document.getElementById("sidebar-toggle-icon");
    const sidebar = document.getElementById("app-sidebar");

    if (!appShell || !toggleButton || !toggleIcon || !sidebar) {
        return;
    }

    let isCollapsed = false;

    try {
        isCollapsed = localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
        isCollapsed = false;
    }

    function updateNavigationLabels() {
        const isMobile = window.matchMedia("(max-width: 700px)").matches;

        sidebar.querySelectorAll(".navigation__link").forEach((link) => {
            const label = Array.from(link.children).find(
                (child) => !child.classList.contains("nav-icon")
            );

            if (!label) {
                return;
            }

            if (isCollapsed && !isMobile) {
                const text = label.textContent.trim();

                link.setAttribute("title", text);
                link.setAttribute("aria-label", text);
            } else {
                link.removeAttribute("title");
                link.removeAttribute("aria-label");
            }
        });
    }

    function updateSidebar() {
        document.documentElement.classList.remove("sidebar-initially-collapsed");

        appShell.classList.toggle("sidebar--collapsed", isCollapsed);

        toggleIcon.classList.toggle(
            "sidebar-toggle__icon--close",
            !isCollapsed
        );

        toggleIcon.classList.toggle(
            "sidebar-toggle__icon--open",
            isCollapsed
        );

        toggleButton.setAttribute(
            "aria-expanded",
            String(!isCollapsed)
        );

        toggleButton.setAttribute(
            "aria-label",
            isCollapsed ? "Expand sidebar" : "Collapse sidebar"
        );

        updateNavigationLabels();

        try {
            localStorage.setItem(STORAGE_KEY, String(isCollapsed));
        } catch {
            // Sidebar remains functional without localStorage.
        }
    }

    toggleButton.addEventListener("click", () => {
        isCollapsed = !isCollapsed;
        updateSidebar();
    });

    window.addEventListener("resize", updateNavigationLabels);

    window.addEventListener("language:changed", updateNavigationLabels);

    updateSidebar();
}
