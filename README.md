# goit-markup-hw-06

WebStudio landing page: semantic HTML markup with responsive layout for mobile, tablet and desktop, SVG icons, decorative effects, a subscription form, a mobile menu and a modal window with a request form.

Live page: https://junk-debug.github.io/goit-markup-hw-06/

## Structure

- `index.html`: page markup (header, Hero, Features, Team, Portfolio, footer, mobile menu, modal window)
- `css/main.css`: only imports the other style files
- `css/common.css`: modern-normalize, base and shared styles, `.container`, `.section`, `.sr-only`, `.primary-action`
- `css/header.css`, `hero.css`, `features.css`, `team.css`, `portfolio.css`, `footer.css`: styles of the page blocks
- `css/mobile-menu.css`: mobile menu
- `css/modal.css`: backdrop, modal window and request form
- `js/popups.js`: opens and closes the mobile menu and the modal window
- `js/header.js`: highlights the navigation link of the section on screen
- `images/`: team, portfolio and Hero photos exported from the design, `-2x` files are for screens with double pixel density
- `images/icons.svg`: SVG sprite with all icons

## Breakpoints

The styles are written Mobile First: 320px (mobile), 768px (tablet) and 1158px (desktop).

## Mobile menu

The menu is hidden by default. The burger button opens it; it is shown by the `is-open` class on the `.mobile-menu` element.

## Modal window

The modal is hidden by default. The "Order Service" button opens it; it is shown by the `is-open` class on the `.backdrop` element.
