const tipButton = document.getElementById("tip-button");
const projectTip = document.getElementById("project-tip");
const ideaForm = document.getElementById("idea-form");

if (tipButton && projectTip && ideaForm) {
  const ideaInput = document.getElementById("idea-input");
  const ideaPreview = document.getElementById("idea-preview");
  const ideaError = document.getElementById("idea-error");
  const ideaList = document.getElementById("idea-list");
  const emptyState = document.getElementById("idea-empty");
  const ideaStatus = document.getElementById("idea-status");
  const tips = [
    "Start with one small feature you can finish today.",
    "Sketch the layout before adding details.",
    "Test the page at mobile size as you build."
  ];
  let tipIndex = 0;

  if (!ideaInput || !ideaPreview || !ideaError || !ideaList || !emptyState || !ideaStatus) {
    throw new Error("The project idea board is missing a required element.");
  }

  tipButton.addEventListener("click", () => {
    projectTip.textContent = tips[tipIndex];
    tipIndex = (tipIndex + 1) % tips.length;
    tipButton.textContent = "Show another tip";
  });

  ideaInput.addEventListener("input", () => {
    const idea = ideaInput.value.trim();
    ideaPreview.textContent = idea || "Your idea preview will appear here.";
    ideaPreview.classList.toggle("has-text", Boolean(idea));

    if (idea) {
      ideaInput.setAttribute("aria-invalid", "false");
      ideaError.textContent = "";
      ideaError.hidden = true;
    }
  });

  ideaForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const idea = ideaInput.value.trim();

    if (!idea) {
      ideaInput.setAttribute("aria-invalid", "true");
      ideaError.textContent = "Enter an idea before adding it.";
      ideaError.hidden = false;
      ideaStatus.textContent = "Please enter a project idea.";
      ideaInput.focus();
      return;
    }

    const ideaItem = document.createElement("li");
    const ideaText = document.createElement("span");
    const removeButton = document.createElement("button");

    ideaItem.className = "idea-item";
    ideaText.textContent = idea;
    removeButton.className = "remove-idea";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove idea: ${idea}`);
    removeButton.addEventListener("click", () => {
      ideaItem.remove();
      emptyState.hidden = ideaList.children.length > 0;
      ideaStatus.textContent = `Removed "${idea}".`;
    });

    ideaItem.appendChild(ideaText);
    ideaItem.appendChild(removeButton);
    ideaList.appendChild(ideaItem);
    emptyState.hidden = true;
    ideaStatus.textContent = `Added "${idea}".`;
    ideaInput.value = "";
    ideaInput.setAttribute("aria-invalid", "false");
    ideaError.textContent = "";
    ideaError.hidden = true;
    ideaPreview.textContent = "Your idea preview will appear here.";
    ideaPreview.classList.remove("has-text");
    ideaInput.focus();
  });

  ideaForm.noValidate = true;
}

const diamondArt = document.getElementById("diamond-art");
const diamondStatus = document.getElementById("diamond-status");
const paletteButtons = Array.from(document.querySelectorAll(".palette-button"));

if (diamondArt && diamondStatus && paletteButtons.length > 0) {
  paletteButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const palette = button.dataset.palette;
      if (!palette) {
        throw new Error("A diamond painting palette is missing its color name.");
      }

      const paletteName = button.textContent.trim();
      diamondArt.dataset.palette = palette;
      diamondArt.setAttribute("aria-label", `Diamond painting preview in the ${paletteName} palette.`);
      diamondStatus.textContent = `${paletteName} palette selected.`;

      paletteButtons.forEach((paletteButton) => {
        paletteButton.setAttribute("aria-pressed", String(paletteButton === button));
      });
    });
  });
}
