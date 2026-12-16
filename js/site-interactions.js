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
