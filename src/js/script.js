// Mobile navigation
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

function toggleMenu(open) {
  const isOpen = open ?? !navMenu.classList.contains("active");
  navMenu.classList.toggle("active", isOpen);
  hamburger.classList.toggle("active", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
}

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => toggleMenu());

  hamburger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleMenu();
    }
  });

  // Close the menu when a link is clicked
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
  });

  // Close the menu with Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") toggleMenu(false);
  });
}

// Theme switcher
const root = document.documentElement;
const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');

if (toggleSwitch) {
  const storedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = storedTheme || (prefersDark ? "dark" : "light");

  root.setAttribute("data-theme", initialTheme);
  toggleSwitch.checked = initialTheme === "dark";

  toggleSwitch.addEventListener("change", (event) => {
    const theme = event.target.checked ? "dark" : "light";
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  });
}

// Footer year
const year = document.querySelector("#datee");

if (year) {
  year.textContent = new Date().getFullYear();
}
