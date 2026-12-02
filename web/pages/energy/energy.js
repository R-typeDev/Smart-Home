import { applyTranslations } from "../../assets/js/i18n.js";

const chartData = {
    day: {
        total: "8.6 kWh",
        periodKey: "energy.chart.today",
        labels: ["00:00", "03:00", "06:00", "09:00", "12:00", "15:00", "18:00", "21:00"],
        values: [170, 150, 165, 105, 125, 65, 95, 85]
    },
    week: {
        total: "54.2 kWh",
        periodKey: "energy.chart.thisWeek",
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        values: [165, 130, 145, 85, 115, 55, 75]
    },
    month: {
        total: "186.4 kWh",
        periodKey: "energy.chart.thisMonth",
        labels: ["1", "5", "10", "15", "20", "25", "30"],
        values: [175, 145, 155, 95, 120, 65, 80]
    }
};

function createChartPoints(values) {
    const width = 720;

    return values.map((value, index) => {
        const x = values.length === 1
            ? width / 2
            : (index / (values.length - 1)) * width;

        return `${x},${value}`;
    }).join(" ");
}

function updateEnergyChart(period, root) {
    const data = chartData[period];

    if (!data) {
        return;
    }

    const line = root.querySelector("#energy-chart-line");
    const area = root.querySelector("#energy-chart-area");
    const labels = root.querySelector("#energy-chart-labels");
    const total = root.querySelector("#energy-chart-total");
    const periodLabel = root.querySelector("#energy-chart-period");

    if (!line || !area || !labels || !total || !periodLabel) {
        return;
    }

    const points = createChartPoints(data.values);

    line.setAttribute("points", points);
    area.setAttribute("points", `0,215 ${points} 720,215`);

    labels.replaceChildren(
        ...data.labels.map((label) => {
            const element = document.createElement("span");
            element.textContent = label;
            return element;
        })
    );

    total.textContent = data.total;
    periodLabel.dataset.i18n = data.periodKey;

    applyTranslations();
}

export function init() {
    const root = document.querySelector(".energy-page");

    if (!root) {
        return;
    }

    const periodButtons = root.querySelectorAll("[data-period]");

    periodButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const period = button.dataset.period;

            periodButtons.forEach((item) => {
                const isActive = item === button;

                item.classList.toggle("is-active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });

            updateEnergyChart(period, root);
        });
    });
}

export function destroy() {
    // No persistent listeners or external resources to clean up.
}