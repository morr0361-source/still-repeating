# STILL REPEATING — Pop-Punk History E-Zine

An interactive, 1990s DIY photocopied fanzine-inspired website exploring the history, scenes, bands, and flyers of underground and pop-punk music—from Berkeley's 924 Gilman Street and Southern California skate punk to New York's ABC No Rio and the 1994 mainstream breakout.

## Live Demo & Repository
* **Live Demo:** `https://morr0361-source.github.io/still-repeating/`
* **GitHub Repository:** `https://github.com/morr0361-source/still-repeating/`

## Folder Structure

```text
still-repeating/
├── index.html
├── README.md
├── Project_Documentation.pdf
├── css/
│   └── style.css
├── js/
│   └── app.js
└── assets/
    └── images/
        ├── gilman-flyer.jpg
        ├── socal-skate.jpg
        └── ny-zine-spread.jpg
		
Key Features:

Cut-and-Paste Zine Aesthetic: Styled with Courier Prime and Impact typography, newsprint/paper-grain background texture, dashed dividers, offset drop shadows, decorative corner staples, and a clipped hero banner.

Interactive Era Timeline (#historySection): Switch between four historical flashpoints (1987: BAY AREA (924 GILMAN), 1989: SOCAL SKATE PUNK, 1991: NY / EAST COAST, and 1994: MAINSTREAM EXPLOSION) with active button states and card visibility toggles.

Band Profiles (#bandsSection): Expandable "READ MORE +" / "SHOW LESS -" cards for Descendents, Jawbreaker, Screeching Weasel, The Misfits, Bad Religion, Green Day, and GO! featuring key releases and zine notes.

Photocopied Image Archive (#gallerySection): Filter historical flyers by scene (ALL, BAY AREA, SOCAL, NEW YORK) with a high-contrast black-and-white xerox CSS filter applied to each image.

Mailing List Sign-Up (#subscribeSection): Client-side form validation and instant confirmation message for Issue #02 distro updates.

Responsive Layout: Adapts across desktop, tablet (max-width: 900px), and mobile (max-width: 600px) viewports, including an overlapping cut-and-paste card stack on narrow screens.


Technologies Used
HTML: Semantic structure (<header>, <nav>, <main>, <section>, <figure>, <figcaption>, <footer>) and data-* attributes.

CSS: Custom properties (:root), CSS Grid and Flexbox layouts, clamp() typography, clip-path, filter, pseudo-elements, and @media queries.

JavaScript: DOM selection (querySelectorAll, getElementById), forEach loops, classList, dataset, event listeners (click, submit), and preventDefault().

External Font: Google Fonts (Courier Prime).

Image Credits
FIG 01 (gilman-flyer.jpg): Feb. 14, 1992 924 Gilman St. show flyer, Berkeley, CA. Image courtesy of GreenDay.fm.

FIG 02 (socal-skate.jpg): Concert flyer for Circle Jerks, Bad Religion, Minor Threat, and others at the Hollywood Palladium (Aug. 6, 1982). Image via Rock and Roll Globe.

FIG 03 (ny-zine-spread.jpg): Concert flyer for Citizens Arrest, Go!, Filth, and Jawbreaker at ABC No Rio, New York (June 30, 1990). Image via Instagram.

Running Locally
Clone or download the repository.

Place gilman-flyer.jpg, socal-skate.jpg, and ny-zine-spread.jpg inside assets/images/.

Open index.html directly in any modern web browser (or serve it with a local static server such as VS Code Live Server).