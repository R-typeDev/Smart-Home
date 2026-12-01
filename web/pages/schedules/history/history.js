const historyEvents = [];

function createHistoryEvents() {
    const now = new Date();

    const templates = [
        {
            name: "Good Morning",
            room: "Bedroom",
            action: "Lights turned on",
            result: "success",
            duration: "1.2 sec",
            daysAgo: 0,
            hours: 7,
            minutes: 0
        },
        {
            name: "Evening Lighting",
            room: "Living Room",
            action: "Lights turned on",
            result: "success",
            duration: "0.8 sec",
            daysAgo: 0,
            hours: 18,
            minutes: 30
        },
        {
            name: "Night Mode",
            room: "Whole House",
            action: "Lights turned off",
            result: "success",
            duration: "2.4 sec",
            daysAgo: 1,
            hours: 23,
            minutes: 0
        },
        {
            name: "Climate Control",
            room: "Bedroom",
            action: "Temperature adjusted",
            result: "failed",
            duration: "5.0 sec",
            daysAgo: 1,
            hours: 20,
            minutes: 0
        },
        {
            name: "Away Mode",
            room: "Whole House",
            action: "Devices switched off",
            result: "success",
            duration: "3.1 sec",
            daysAgo: 2,
            hours: 9,
            minutes: 15
        },
        {
            name: "Morning Routine",
            room: "Kitchen",
            action: "Lights turned on",
            result: "success",
            duration: "0.9 sec",
            daysAgo: 2,
            hours: 7,
            minutes: 30
        },
        {
            name: "Evening Lighting",
            room: "Living Room",
            action: "Lights turned on",
            result: "skipped",
            duration: "—",
            daysAgo: 3,
            hours: 18,
            minutes: 30
        },
        {
            name: "Night Mode",
            room: "Whole House",
            action: "Lights turned off",
            result: "success",
            duration: "2.2 sec",
            daysAgo: 4,
            hours: 23,
            minutes: 0
        },
        {
            name: "Climate Control",
            room: "Bedroom",
            action: "Temperature adjusted",
            result: "success",
            duration: "1.7 sec",
            daysAgo: 5,
            hours: 21,
            minutes: 0
        },
        {
            name: "Good Morning",
            room: "Bedroom",
            action: "Lights turned on",
            result: "success",
            duration: "1.0 sec",
            daysAgo: 6,
            hours: 7,
            minutes: 0
        },
        {
            name: "Away Mode",
            room: "Whole House",
            action: "Devices switched off",
            result: "failed",
            duration: "4.6 sec",
            daysAgo: 8,
            hours: 9,
            minutes: 15
        },
        {
            name: "Evening Lighting",
            room: "Living Room",
            action: "Lights turned on",
            result: "success",
            duration: "0.9 sec",
            daysAgo: 10,
            hours: 18,
            minutes: 30
        },
        {
            name: "Night Mode",
            room: "Whole House",
            action: "Lights turned off",
            result: "success",
            duration: "2.0 sec",
            daysAgo: 14,
            hours: 23,
            minutes: 0
        },
        {
            name: "Climate Control",
            room: "Bedroom",
            action: "Temperature adjusted",
            result: "skipped",
            duration: "—",
            daysAgo: 18,
            hours: 21,
            minutes: 0
        },
        {
            name: "Good Morning",
            room: "Bedroom",
            action: "Lights turned on",
            result: "success",
            duration: "1.1 sec",
            daysAgo: 25,
            hours: 7,
            minutes: 0
        }
    ];

    historyEvents.length = 0;

    templates.forEach((template, index) => {
        const date = new Date(now);

        date.setDate(date.getDate() - template.daysAgo);
        date.setHours(template.hours, template.minutes, 0, 0);

        historyEvents.push({
            id: index + 1,
            ...template,
            date
        });
    });

    historyEvents.sort((a, b) => b.date - a.date);
}

function formatDate(date) {
    return new Intl.DateTimeFormat(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric"
    }).format(date);
}

function formatTime(date) {
    return new Intl.DateTimeFormat(undefined, {
        hour: "2-digit",
        minute: "2-digit"
    }).format(date);
}

function getResultLabel(result) {
    const labels = {
        success: "Successful",
        failed: "Failed",
        skipped: "Skipped"
    };

    return labels[result] || result;
}

function renderHistoryRow(event) {
    return `
        <tr>
            <td>
                <div class="history-schedule">
                    <span class="history-schedule__name">
                        ${event.name}
                    </span>
                    <span class="history-schedule__room">
                        ${event.room}
                    </span>
                </div>
            </td>

            <td>
                <span class="history-action">
                    ${event.action}
                </span>
            </td>

            <td>
                <div class="history-date">
                    <span class="history-date__day">
                        ${formatDate(event.date)}
                    </span>
                    <span class="history-date__time">
                        ${formatTime(event.date)}
                    </span>
                </div>
            </td>

            <td>
                <span class="history-duration">
                    ${event.duration}
                </span>
            </td>

            <td>
                <span class="history-result history-result--${event.result}">
                    ${getResultLabel(event.result)}
                </span>
            </td>
        </tr>
    `;
}

function updateHistoryStats() {
    const total = historyEvents.length;
    const successful = historyEvents.filter(event => event.result === "success").length;
    const failed = historyEvents.filter(event => event.result === "failed").length;
    const skipped = historyEvents.filter(event => event.result === "skipped").length;

    document.getElementById("history-total").textContent = total;
    document.getElementById("history-successful").textContent = successful;
    document.getElementById("history-failed").textContent = failed;
    document.getElementById("history-skipped").textContent = skipped;
}

function filterHistoryEvents() {
    const searchInput = document.getElementById("history-search");
    const resultFilter = document.getElementById("history-result-filter");
    const periodFilter = document.getElementById("history-period-filter");

    const search = searchInput.value.trim().toLowerCase();
    const result = resultFilter.value;
    const period = periodFilter.value;

    const now = new Date();

    return historyEvents.filter(event => {
        const matchesSearch = [
            event.name,
            event.room,
            event.action
        ].some(value => value.toLowerCase().includes(search));

        const matchesResult =
            result === "all" || event.result === result;

        let matchesPeriod = true;

        if (period !== "all") {
            const days = Number(period);
            const startDate = new Date(now);

            startDate.setDate(startDate.getDate() - days);
            startDate.setHours(0, 0, 0, 0);

            matchesPeriod = event.date >= startDate;
        }

        return matchesSearch && matchesResult && matchesPeriod;
    });
}

function renderHistory() {
    const tableBody = document.getElementById("history-table-body");
    const emptyState = document.getElementById("history-empty");
    const recordCount = document.getElementById("history-record-count");
    const showing = document.getElementById("history-showing");

    const filteredEvents = filterHistoryEvents();

    tableBody.innerHTML = filteredEvents
        .map(renderHistoryRow)
        .join("");

    const count = filteredEvents.length;

    recordCount.textContent = `${count} ${count === 1 ? "record" : "records"}`;
    showing.textContent = `Showing ${count} ${count === 1 ? "record" : "records"}`;

    emptyState.hidden = count !== 0;
}

let historyListeners = [];

function addHistoryListener(element, eventName, handler) {
    element.addEventListener(eventName, handler);

    historyListeners.push({
        element,
        eventName,
        handler
    });
}

export function init() {
    destroy();

    createHistoryEvents();
    updateHistoryStats();
    renderHistory();

    const searchInput = document.getElementById("history-search");
    const resultFilter = document.getElementById("history-result-filter");
    const periodFilter = document.getElementById("history-period-filter");

    if (!searchInput || !resultFilter || !periodFilter) {
        return;
    }

    addHistoryListener(searchInput, "input", renderHistory);
    addHistoryListener(resultFilter, "change", renderHistory);
    addHistoryListener(periodFilter, "change", renderHistory);
}

export function destroy() {
    historyListeners.forEach(({ element, eventName, handler }) => {
        element.removeEventListener(eventName, handler);
    });

    historyListeners = [];
}