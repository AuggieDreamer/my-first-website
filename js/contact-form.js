const form = document.getElementById("contact-form");

if (form) {
  const requiredFields = Array.from(form.querySelectorAll("[required]"));
  const status = document.getElementById("form-status");

  function getErrorMessage(field) {
    if (field.validity.valueMissing) {
      if (field.type === "email") {
        return "Enter your email address.";
      }
      if (field instanceof HTMLTextAreaElement) {
        return "Enter a message.";
      }
      if (field.id === "contact-subject") {
        return "Enter a subject.";
      }
      return "Enter your name.";
    }

    if (field.validity.typeMismatch && field.type === "email") {
      return "Enter a valid email address, such as name@example.com.";
    }

    return "";
  }

  function updateField(field) {
    const error = document.getElementById(field.getAttribute("aria-describedby"));
    if (!error) {
      throw new Error(`Missing error message element for ${field.id}.`);
    }

    const message = getErrorMessage(field);
    field.setAttribute("aria-invalid", String(Boolean(message)));
    error.textContent = message;
    error.hidden = !message;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    requiredFields.forEach(updateField);

    const firstInvalidField = requiredFields.find((field) => field.getAttribute("aria-invalid") === "true");
    if (firstInvalidField) {
      status.textContent = "Please correct the highlighted fields.";
      firstInvalidField.focus();
      return;
    }

    status.textContent = "Your message was not sent. This demo form is not connected to a message service.";
  });

  form.addEventListener("input", (event) => {
    const field = event.target;
    if (requiredFields.includes(field) && field.getAttribute("aria-invalid") === "true") {
      updateField(field);
      if (requiredFields.every((requiredField) => requiredField.getAttribute("aria-invalid") === "false")) {
        status.textContent = "";
      }
    }
  });

  form.noValidate = true;
}

const fact = document.getElementById("random-fact");
const factButton = document.getElementById("fact-button");

if (fact && factButton) {
  function loadRandomFact() {
    fact.textContent = "Loading a random fact...";
    factButton.disabled = true;

    fetch("https://uselessfacts.jsph.pl/api/v2/facts/random?language=en")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Fact service returned ${response.status}.`);
        }
        return response.json();
      })
      .then((data) => {
        if (typeof data.text !== "string" || !data.text.trim()) {
          throw new Error("Fact service returned an empty fact.");
        }
        fact.textContent = data.text;
      })
      .catch(() => {
        fact.textContent = "The random fact couldn't be loaded. Please try again.";
      })
      .finally(() => {
        factButton.disabled = false;
      });
  }

  factButton.addEventListener("click", loadRandomFact);
  loadRandomFact();
}
