# Helios — prototype

A one-page prototype for a student psychology federation. Red, orange, and gold. No build step: open `index.html`, or publish this folder with GitHub Pages.

Everything in the copy is invented so the layout can be reviewed before real names go in. Helios, the board, the events, the papers, and the sponsors are placeholders.

## What is on the page

- **About** — what the federation is, and a clear line that this is not a clinic
- **Origins** — click the circles in the tree (Minerva, De Mens, Nova, Helios)
- **Board** — current seats, plus two open ones that link to the application
- **Events** — cards with a date, photos, and an event-page link
- **Papers** — a separate tab for columns by the house writer
- **Sponsors** — a banner strip, and a form for a new sponsor
- **Join** — working member sign-up, and applications for open board seats
- **Contact** — email, Instagram, LinkedIn, Facebook

Forms do not send anything yet. Submitting shows a confirmation in the browser only.

## View it

Open `index.html` in a browser. For the closest match to GitHub Pages, from this folder:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Put it on GitHub

1. Create a repository and push this folder.
2. If this folder is the repository root, turn on GitHub Pages from the `main` branch, folder `/`.
3. If the repository root is the parent project, either set Pages to the `WG_website` folder or move these files to the root.

## Swap in the real federation

| Piece | Where |
| --- | --- |
| Name, about text, history | `index.html` |
| Board names and open seats | the board list and the seat dropdown |
| Event dates, copy, links | the event cards and the `<template>` blocks |
| Photos | replace the files in `images/` and keep the `alt` text honest |
| Papers | the Papers section |
| Sponsor names | the banner list |
| Email and social URLs | the contact section |

Event links currently point at `example.com` on purpose.

Some to test
