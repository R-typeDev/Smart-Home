
export function init() {
    const page = document.querySelector(".schedules-list-page");

    if (!page) {
        return;
    }

    const searchInput = page.querySelector("#schedule-search");
    const filterButtons = page.querySelectorAll("[data-filter]");
    const scheduleItems = Array.from(
        page.querySelectorAll(".schedule-item")
    );

    const emptyState = page.querySelector("#schedule-empty");
    const visibleCount = page.querySelector("#schedule-visible-count");
    const totalCount = page.querySelector("#schedule-total");
    const activeCount = page.querySelector("#schedule-active-count");

    let currentFilter = "all";

    function updateSummary() {
        const active = scheduleItems.filter(
            item => item.dataset.status === "active"
        ).length;

        const paused = scheduleItems.length - active;

        totalCount.textContent = scheduleItems.length;
        activeCount.textContent = active;

        filterButtons.forEach(button => {
            const filter = button.dataset.filter;
            const counter = button.querySelector("span");

            if (!counter) {
                return;
            }

            if (filter === "all") {
                counter.textContent = scheduleItems.length;
            } else if (filter === "active") {
                counter.textContent = active;
            } else if (filter === "paused") {
                counter.textContent = paused;
            }
        });
    }

    function applyFilters() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        let visible = 0;

        scheduleItems.forEach(item => {
            const status = item.dataset.status;
            const text = item.textContent.toLowerCase();

            const matchesFilter =
                currentFilter === "all" || status === currentFilter;

            const matchesSearch =
                !searchTerm || text.includes(searchTerm);

            const shouldShow = matchesFilter && matchesSearch;

            item.hidden = !shouldShow;

            if (shouldShow) {
                visible += 1;
            }
        });

        emptyState.hidden = visible !== 0;

        visibleCount.textContent =
            `Showing ${visible} of ${scheduleItems.length} schedules`;
    }

    function setStatus(item, enabled) {
        item.dataset.status = enabled ? "active" : "paused";

        const statusLabel = item.querySelector(".schedule-status");

        if (statusLabel) {
            statusLabel.textContent = enabled ? "Active" : "Paused";
            statusLabel.classList.toggle(
                "schedule-status--active",
                enabled
            );
            statusLabel.classList.toggle(
                "schedule-status--paused",
                !enabled
            );
        }

        updateSummary();
        applyFilters();
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            currentFilter = button.dataset.filter;

            filterButtons.forEach(filterButton => {
                const isActive = filterButton === button;

                filterButton.classList.toggle("is-active", isActive);
                filterButton.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            });

            applyFilters();
        });
    });

    searchInput.addEventListener("input", applyFilters);

    scheduleItems.forEach(item => {
        const toggle = item.querySelector(
            '.schedule-switch input[type="checkbox"]'
        );

        if (!toggle) {
            return;
        }

        toggle.addEventListener("change", () => {
            setStatus(item, toggle.checked);
        });
    });

    updateSummary();
    applyFilters();
}

export function destroy() {
    // Page listeners are removed when the page is unloaded.
}
