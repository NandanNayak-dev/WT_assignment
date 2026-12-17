const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
const themeButton = document.querySelector("#theme-toggle");

function updateThemeButton() {
    if (!themeButton) return;

    const isDark = document.body.classList.contains("dark");
    themeButton.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
    themeButton.setAttribute("aria-pressed", String(isDark));
}

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}

if (themeButton) {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }
    updateThemeButton();

    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
        updateThemeButton();
    });
}

document.querySelectorAll(".year").forEach((element) => {
    element.textContent = new Date().getFullYear();
});

const printResumeButton = document.querySelector("#print-resume");

if (printResumeButton) {
    printResumeButton.addEventListener("click", () => {
        window.print();
    });
}
