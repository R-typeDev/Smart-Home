const STORAGE_KEY = "smart-home-zone-plans";

export function init() {
    const page = document.querySelector(".zones-page");
    if (!page || page.dataset.plansInitialized === "true") return;
    page.dataset.plansInitialized = "true";

    const tabs = [...page.querySelectorAll("[data-zones-view]")];
    const panels = [...page.querySelectorAll("[data-zones-panel]")];
    const form = page.querySelector("[data-plan-form]");
    const list = page.querySelector("[data-plans-list]");
    const addButton = page.querySelector("[data-plan-add]");

    const setView = (view) => {
        tabs.forEach((tab) => {
            const active = tab.dataset.zonesView === view;
            tab.classList.toggle("is-active", active);
            if (active) tab.setAttribute("aria-current", "page");
            else tab.removeAttribute("aria-current");
        });

        panels.forEach((panel) => {
            panel.hidden = panel.dataset.zonesPanel !== view;
        });
    };

    const readPlans = () => {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        } catch {
            return [];
        }
    };

    const renderPlans = () => {
        list.querySelectorAll("[data-user-plan]").forEach((card) => card.remove());

        readPlans().forEach((plan) => {
            const card = document.createElement("article");
            card.className = "zones-plan-card";
            card.dataset.userPlan = "true";

            const preview = document.createElement("div");
            preview.className = "zones-plan-card__preview";

            if (plan.image) {
                const image = document.createElement("img");
                image.src = plan.image;
                image.alt = `${plan.name} plan`;
                preview.append(image);
            } else {
                const placeholder = document.createElement("div");
                placeholder.className = "zones-plan-card__placeholder";
                placeholder.textContent = "No image";
                preview.append(placeholder);
            }

            const details = document.createElement("div");
            details.className = "zones-plan-card__details";
            const info = document.createElement("div");
            const title = document.createElement("strong");
            title.textContent = plan.name;
            const subtitle = document.createElement("span");
            subtitle.textContent = plan.zone;
            info.append(title, subtitle);
            details.append(info);
            card.append(preview, details);
            list.append(card);
        });
    };

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => setView(tab.dataset.zonesView));
    });

    addButton?.addEventListener("click", () => {
        form.hidden = false;
        form.querySelector('[name="name"]')?.focus();
    });

    form?.querySelectorAll("[data-plan-cancel]").forEach((button) => {
        button.addEventListener("click", () => {
            form.hidden = true;
            form.reset();
        });
    });

    form?.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = form.elements.name.value.trim();
        const zone = form.elements.zone.value;
        const file = form.elements.image.files[0];

        if (!name) return;

        const save = (image) => {
            const plans = readPlans();
            plans.push({ id: Date.now(), name, zone, image });
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
                renderPlans();
                form.hidden = true;
                form.reset();
            } catch {
                window.alert("The plan image is too large to save in this browser.");
            }
        };

        if (file) {
            const reader = new FileReader();
            reader.onload = () => save(reader.result);
            reader.onerror = () => window.alert("Could not read the selected image.");
            reader.readAsDataURL(file);
        } else {
            save("");
        }
    });

    renderPlans();
    setView("structure");
}

export function destroy() {
    const page = document.querySelector(".zones-page");
    if (page) delete page.dataset.plansInitialized;
}
