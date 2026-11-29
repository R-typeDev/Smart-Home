
import {
    t
} from "../../../assets/js/i18n.js";

let photoObjectUrl = null;
let languageChangeHandler = null;

function applyTranslations(root) {
    root.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = t(element.dataset.i18n);
    });

    root.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    });
}

function initIconPicker(root) {
    const picker = root.querySelector(".add-zone-icon-picker");
    const iconInput = root.querySelector("#zone-icon");

    if (!picker || !iconInput) return;

    picker.addEventListener("click", (event) => {
        const button = event.target.closest(".add-zone-icon-option");

        if (!button || !picker.contains(button)) return;

        picker.querySelectorAll(".add-zone-icon-option").forEach((option) => {
            const selected = option === button;
            option.classList.toggle("is-selected", selected);
            option.setAttribute("aria-pressed", String(selected));
        });

        iconInput.value = button.dataset.icon;
    });
}

function initCustomType(root) {
    const typeSelect = root.querySelector("#zone-type");
    const customField = root.querySelector("#zone-custom-type-field");
    const customInput = root.querySelector("#zone-custom-type");

    if (!typeSelect || !customField || !customInput) return;

    function update() {
        const isCustom = typeSelect.value === "custom";

        customField.hidden = !isCustom;
        customInput.required = isCustom;

        if (!isCustom) customInput.value = "";
    }

    typeSelect.addEventListener("change", update);
    update();
}

function initPhotoPreview(root) {
    const input = root.querySelector("#zone-photo");
    const preview = root.querySelector("#zone-photo-preview");
    const image = root.querySelector("#zone-photo-image");
    const removeButton = root.querySelector("#zone-photo-remove");

    if (!input || !preview || !image || !removeButton) return;

    function clearPhoto() {
        if (photoObjectUrl) {
            URL.revokeObjectURL(photoObjectUrl);
            photoObjectUrl = null;
        }

        input.value = "";
        image.removeAttribute("src");
        preview.hidden = true;
    }

    input.addEventListener("change", () => {
        const file = input.files?.[0];

        if (!file) {
            clearPhoto();
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            clearPhoto();
            return;
        }

        if (photoObjectUrl) {
            URL.revokeObjectURL(photoObjectUrl);
        }

        photoObjectUrl = URL.createObjectURL(file);
        image.src = photoObjectUrl;
        image.alt = file.name;
        preview.hidden = false;
    });

    removeButton.addEventListener("click", clearPhoto);
}

export function init() {
    const root = document.querySelector(".add-zone-page");

    if (!root) return;

    applyTranslations(root);
    initIconPicker(root);
    initCustomType(root);
    initPhotoPreview(root);

    languageChangeHandler = () => applyTranslations(root);

    window.addEventListener(
        "language:changed",
        languageChangeHandler
    );

    root.querySelector("#add-zone-form")?.addEventListener(
        "submit",
        (event) => event.preventDefault()
    );
}

export function destroy() {
    if (languageChangeHandler) {
        window.removeEventListener(
            "language:changed",
            languageChangeHandler
        );

        languageChangeHandler = null;
    }

    if (photoObjectUrl) {
        URL.revokeObjectURL(photoObjectUrl);
        photoObjectUrl = null;
    }
}
