# goit-markup-hw-06

WebStudio landing page: semantic HTML markup with fonts, colors, text styles and desktop layout, SVG icons, decorative effects, a subscription form and a modal window with a request form.

Live page: https://junk-debug.github.io/goit-markup-hw-06/

## Structure

- `index.html`: page markup (header, Hero, Features, Team, Portfolio, footer, modal window)
- `css/main.css`: only imports the other style files
- `css/common.css`: modern-normalize, base and shared styles, `.container`, `.section`, `.sr-only`, `.primary-action`
- `css/header.css`, `hero.css`, `features.css`, `team.css`, `portfolio.css`, `footer.css`: styles of the page blocks
- `css/modal.css`: backdrop, modal window and request form
- `images/`: team, portfolio and Hero photos exported from the design
- `images/icons.svg`: SVG sprite with all icons

## Modal window

The modal is hidden by default. Add the `is-open` class to the `.backdrop` element to show it.
