
import { applyTranslations } from "./i18n.js";

let activePageModule = null;

export async function loadPage(page) {
    const content = document.querySelector("#app-content");

    try {
        // Stop the previous page before loading another one.
        if (activePageModule && typeof activePageModule.destroy === "function") {
            await activePageModule.destroy();
        }

        activePageModule = null;

        const response = await fetch(page.html);

        if (!response.ok) {
            throw new Error(`Page request failed: ${response.status}`);
        }

        content.innerHTML = await response.text();

        // Load the current page stylesheet.
        let stylesheet = document.querySelector("link[data-page-css]");

        if (!stylesheet) {
            stylesheet = document.createElement("link");
            stylesheet.rel = "stylesheet";
            stylesheet.dataset.pageCss = "active";
            document.head.append(stylesheet);
        }

        // Wait for the new stylesheet to load.
        await new Promise((resolve, reject) => {
            stylesheet.onload = resolve;
            stylesheet.onerror = () => {
                reject(new Error(`Stylesheet failed to load: ${page.css}`));
            };

            stylesheet.href = page.css;
        });

        // Keep responsive styles after the page stylesheet.
        const responsiveStylesheet = document.querySelector(
            "#responsive-stylesheet"
        );

        if (responsiveStylesheet) {
            document.head.append(responsiveStylesheet);
        }

        const pageModule = await import(page.js);

        activePageModule = pageModule;

        if (typeof pageModule.init === "function") {
            await pageModule.init();
        }

        applyTranslations(content);
        content.focus();
    } catch (error) {
        console.error("Page loading failed:", error);

        if (activePageModule && typeof activePageModule.destroy === "function") {
            try {
                await activePageModule.destroy();
            } catch (destroyError) {
                console.error("Page cleanup failed:", destroyError);
            }
        }

        activePageModule = null;

        content.textContent =
            "The page could not be loaded. Check the server and try again.";
    }
}
