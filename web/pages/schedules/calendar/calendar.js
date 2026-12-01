
let currentDate = new Date();
let selectedDate = new Date();

let calendarGrid;
let monthTitle;
let monthCount;
let selectedDateTitle;
let selectedCount;
let agendaContainer;
let totalCount;
let activeDaysCount;
let summaryDate;

let handleGridClick;
let handlePrevious;
let handleNext;
let handleToday;

const monthFormatter = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric"
});

const selectedDateFormatter = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
});

const summaryDateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric"
});

const schedules = [
    {
        id: "morning-lights",
        title: "Morning Lights",
        description: "Living Room · Turn on lights",
        time: "07:00",
        category: "lighting"
    },
    {
        id: "comfort-temperature",
        title: "Comfort Temperature",
        description: "Bedroom · Set temperature to 22°C",
        time: "08:30",
        category: "climate"
    },
    {
        id: "evening-mode",
        title: "Evening Mode",
        description: "Whole House · Activate evening mode",
        time: "18:00",
        category: "security"
    },
    {
        id: "night-lights",
        title: "Night Lights Off",
        description: "Whole House · Turn off lights",
        time: "23:00",
        category: "lighting"
    },
    {
        id: "weekend-mode",
        title: "Weekend Mode",
        description: "Whole House · Activate weekend mode",
        time: "10:00",
        category: "other"
    },
    {
        id: "hallway-lights",
        title: "Hallway Lights",
        description: "Hallway · Turn on lights",
        time: "19:30",
        category: "lighting"
    },
    {
        id: "climate-check",
        title: "Climate Check",
        description: "Bedroom · Check room temperature",
        time: "14:00",
        category: "climate"
    }
];

function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function sameDate(first, second) {
    return dateKey(first) === dateKey(second);
}

function getEventsForDate(date) {
    const weekday = date.getDay();
    const day = date.getDate();

    const events = [];

    if (weekday === 1 || weekday === 4) {
        events.push(schedules[0]);
    }

    if (weekday === 2 || weekday === 5) {
        events.push(schedules[1]);
    }

    if (weekday === 3 || weekday === 5) {
        events.push(schedules[2]);
    }

    if (weekday === 0 || weekday === 4 || weekday === 6) {
        events.push(schedules[3]);
    }

    if (weekday === 6) {
        events.push(schedules[4]);
    }

    if (day % 5 === 0) {
        events.push(schedules[5]);
    }

    if (day % 7 === 0) {
        events.push(schedules[6]);
    }

    return events.sort((a, b) => a.time.localeCompare(b.time));
}

function getMonthDates(date) {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const mondayOffset = (firstDay.getDay() + 6) % 7;
    const totalDays = mondayOffset + lastDay.getDate();
    const weeks = Math.ceil(totalDays / 7);
    const totalCells = weeks * 7;

    const startDate = new Date(year, month, 1 - mondayOffset);

    return Array.from({ length: totalCells }, (_, index) => {
        const day = new Date(startDate);
        day.setDate(startDate.getDate() + index);
        return day;
    });
}

function renderCalendar() {
    const dates = getMonthDates(currentDate);
    const today = new Date();

    monthTitle.textContent = monthFormatter.format(currentDate);

    const monthEvents = dates
        .filter(date => date.getMonth() === currentDate.getMonth())
        .flatMap(date => getEventsForDate(date));

    const activeDays = new Set(
        dates
            .filter(date =>
                date.getMonth() === currentDate.getMonth() &&
                getEventsForDate(date).length > 0
            )
            .map(dateKey)
    );

    monthCount.textContent =
        `${monthEvents.length} scheduled ${monthEvents.length === 1 ? "action" : "actions"}`;

    totalCount.textContent = monthEvents.length;
    activeDaysCount.textContent = activeDays.size;

    calendarGrid.innerHTML = dates.map(date => {
        const events = getEventsForDate(date);
        const isCurrentMonth = date.getMonth() === currentDate.getMonth();
        const isToday = sameDate(date, today);
        const isSelected = sameDate(date, selectedDate);

        const classes = [
            "calendar-day",
            !isCurrentMonth ? "is-outside" : "",
            isToday ? "is-today" : "",
            isSelected ? "is-selected" : ""
        ].filter(Boolean).join(" ");

        const visibleEvents = events.slice(0, 2);
        const remainingEvents = events.length - visibleEvents.length;

        const eventMarkup = visibleEvents.map(event => `
            <span class="calendar-event-chip calendar-event-chip--${event.category}">
                ${event.title}
            </span>
        `).join("");

        const moreMarkup = remainingEvents > 0
            ? `<span class="calendar-day__more">+${remainingEvents} more</span>`
            : "";

        const dateLabel = selectedDateFormatter.format(date);
        const eventLabel = events.length
            ? `${events.length} scheduled ${events.length === 1 ? "action" : "actions"}`
            : "No scheduled actions";

        return `
            <button
                class="${classes}"
                type="button"
                data-calendar-date="${dateKey(date)}"
                aria-label="${dateLabel}, ${eventLabel}"
                aria-pressed="${isSelected}"
            >
                <span class="calendar-day__top">
                    <span class="calendar-day__number">${date.getDate()}</span>
                </span>

                <span class="calendar-day__events">
                    ${eventMarkup}
                    ${moreMarkup}
                </span>
            </button>
        `;
    }).join("");

    renderAgenda();
}

function renderAgenda() {
    const events = getEventsForDate(selectedDate);

    selectedDateTitle.textContent =
        selectedDateFormatter.format(selectedDate);

    selectedCount.textContent = events.length;
    summaryDate.textContent = summaryDateFormatter.format(selectedDate);

    if (events.length === 0) {
        agendaContainer.innerHTML = `
            <div class="calendar-agenda__empty">
                <strong>No scheduled actions</strong>
                There are no activities planned for this day.
            </div>
        `;

        return;
    }

    agendaContainer.innerHTML = events.map(event => `
        <article class="calendar-agenda__item">
            <time class="calendar-agenda__time">${event.time}</time>

            <span class="calendar-agenda__indicator calendar-agenda__indicator--${event.category}"></span>

            <div class="calendar-agenda__content">
                <h4>${event.title}</h4>
                <p>${event.description}</p>
            </div>
        </article>
    `).join("");
}

function changeMonth(offset) {
    currentDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + offset,
        1
    );

    renderCalendar();
}

function selectDate(date) {
    selectedDate = date;

    if (
        selectedDate.getMonth() !== currentDate.getMonth() ||
        selectedDate.getFullYear() !== currentDate.getFullYear()
    ) {
        currentDate = new Date(
            selectedDate.getFullYear(),
            selectedDate.getMonth(),
            1
        );
    }

    renderCalendar();
}

export function init() {
    calendarGrid = document.querySelector("[data-calendar-grid]");
    monthTitle = document.querySelector("[data-calendar-month]");
    monthCount = document.querySelector("[data-calendar-count]");
    selectedDateTitle = document.querySelector("[data-calendar-selected-date]");
    selectedCount = document.querySelector("[data-calendar-selected-count]");
    agendaContainer = document.querySelector("[data-calendar-agenda]");
    totalCount = document.querySelector("[data-calendar-total]");
    activeDaysCount = document.querySelector("[data-calendar-active-days]");
    summaryDate = document.querySelector("[data-calendar-summary-date]");

    if (!calendarGrid) {
        return;
    }

    handleGridClick = event => {
        const dayButton = event.target.closest("[data-calendar-date]");

        if (!dayButton || !calendarGrid.contains(dayButton)) {
            return;
        }

        const [year, month, day] = dayButton.dataset.calendarDate
            .split("-")
            .map(Number);

        selectDate(new Date(year, month - 1, day));
    };

    handlePrevious = () => changeMonth(-1);
    handleNext = () => changeMonth(1);

    handleToday = () => {
        const today = new Date();

        currentDate = new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        );

        selectedDate = today;
        renderCalendar();
    };

    calendarGrid.addEventListener("click", handleGridClick);

    document.querySelector("[data-calendar-prev]")
        ?.addEventListener("click", handlePrevious);

    document.querySelector("[data-calendar-next]")
        ?.addEventListener("click", handleNext);

    document.querySelector("[data-calendar-today]")
        ?.addEventListener("click", handleToday);

    renderCalendar();
}

export function destroy() {
    calendarGrid?.removeEventListener("click", handleGridClick);

    document.querySelector("[data-calendar-prev]")
        ?.removeEventListener("click", handlePrevious);

    document.querySelector("[data-calendar-next]")
        ?.removeEventListener("click", handleNext);

    document.querySelector("[data-calendar-today]")
        ?.removeEventListener("click", handleToday);
}
