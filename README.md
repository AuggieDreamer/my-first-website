# My First Site

## Project structure

- `index.html`, `projects.html`, and `about.html` are the Home, Projects, and About/Contact pages.
- `css/style.css` contains the shared responsive styles.
- `js/site-interactions.js`, `js/weather.js`, `js/projects.js`, and `js/contact-form.js` contain the navigation, weather lookup, project interactions, and form validation.

## Accessibility and visual design

### WAVE audit and fixes

- I ran WAVE on [Home](https://wave.webaim.org/report#/https://auggiedreamer.github.io/my-first-website/), [About](https://wave.webaim.org/report#/https://auggiedreamer.github.io/my-first-website/about.html), and [Projects](https://wave.webaim.org/report#/https://auggiedreamer.github.io/my-first-website/projects.html); Home and About had no errors, while Projects had three contrast errors.
- I darkened the shared terracotta accent from `#D17B5B` to `#925039`; the project intro label now measures 5.54:1 on paper and the project number measures 6.03:1 on the card.
- I changed the Project Details label to the light surface color on teal, which measures 6.87:1.
- I reran WAVE after these fixes, and all three pages now have zero errors and zero contrast errors.
- I checked every text-color pair with WebAIM: ink on paper/surface is 11.9:1/12.9:1, muted text is 4.52:1/4.92:1, terracotta is 5.54:1/6.03:1, teal/surface and light text/teal are 6.87:1 and 5.45:1, and form error text is 8.02:1.
- The About/Contact form uses visible labels, a fieldset and legend for topic choices, field-level error descriptions, and an announced validation status; it validates locally but does not send messages.

### Gestalt principles

- **Proximity:** I grouped each project's title, description, and facts together, and kept related form labels beside their controls.
- **Similarity:** I reused the same terracotta and teal palette, typography, and card styling across all three pages.

## JavaScript interactivity

- The Projects page loads `js/projects.js` separately: its diamond-painting palette buttons recolor the pattern, the tip button updates its text, the idea preview changes style while typing, and the idea list supports adding and removing items.
- Every page's navigation includes red and purple background buttons with keyboard support and announced pressed states; selecting one recolors the page, header, and footer.
- The red and purple themes keep text contrast accessible: muted text measures at least 6.98:1, and white text on both color buttons exceeds 7:1.
- The Home page uses `js/weather.js` to look up a city and display current conditions and today's temperature range in Fahrenheit from Open-Meteo, with loading, validation, and error messages.
- Every page uses `js/site-interactions.js` for a keyboard-operable mobile menu that updates `aria-expanded` and toggles navigation without reloading.
- The About/Contact form has labeled name, subject, email, and message fields; `js/contact-form.js` prevents empty submissions, validates email format, shows field-linked errors, and clears errors as fields are corrected.
- The About/Contact page also fetches and displays a random fact, with visible loading and failure messages.
