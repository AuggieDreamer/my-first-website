const menuButton = document.querySelector(".nav-toggle");
const siteNavigation = document.querySelector("#site-nav");

if (menuButton && siteNavigation) {
  menuButton.hidden = false;
  siteNavigation.classList.add("is-collapsed");

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.textContent = isExpanded ? "Menu" : "Close menu";
    siteNavigation.classList.toggle("is-collapsed", isExpanded);
  });
}

const backgroundButtons = Array.from(document.querySelectorAll(".background-button"));

backgroundButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const theme = button.dataset.backgroundTheme;
    if (theme !== "red" && theme !== "purple") {
      throw new Error("A background color button has an invalid theme.");
    }

    document.body.dataset.backgroundTheme = theme;
    backgroundButtons.forEach((backgroundButton) => {
      backgroundButton.setAttribute("aria-pressed", String(backgroundButton === button));
    });
  });
});
