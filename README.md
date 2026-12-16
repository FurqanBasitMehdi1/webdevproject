# Furqan Basit Mehdi – Personal Portfolio Website

A multi-page personal portfolio website made as a 5th semester project using **HTML, CSS, JavaScript** and a little **Bootstrap 5**.

## Pages

| Page | File | What it shows |
|---|---|---|
| Home | `index.html` | Introduction, typing effect, stats, areas of expertise, FlowerBurst highlight |
| About | `about.html` | Bio, personal info, education, skill bars, tools |
| Experience | `experience.html` | Work timeline and services |
| Achievements | `achievements.html` | Filterable achievements and social media channels |
| Contact | `contact.html` | Contact details, contact form, book-a-meeting section, FAQ |

## Features

- Responsive design (mobile, tablet, desktop)
- Light / dark mode (remembers your choice)
- Typing effect and counting numbers on the home page
- Scroll animations and animated skill bars
- Achievement filter buttons
- Contact form with validation (opens the visitor's email app)
- "Book a Meeting" buttons (Calendly / Google Meet)
- Copy-email button and back-to-top button

## Folder structure

```
Furqan-Portfolio/
├── index.html
├── about.html
├── experience.html
├── achievements.html
├── contact.html
├── css/style.css
├── js/script.js
├── images/            (put profile.jpg here)
└── Bootstrap-Usage.txt
```

## How to run

Just open `index.html` in any browser. An internet connection is needed for Bootstrap, Bootstrap Icons and the Google Font.

## How to add a profile picture

Rename your photo to `profile.jpg` (or `profile.png`) and put it in the `images` folder. It will appear automatically on the Home and About pages.

## How to change the meeting link

Open `js/script.js` and change this line at the top:

```js
var MEETING_LINK = "https://calendly.com/";
```

to your own Calendly (or Google Calendar booking) link, for example `https://calendly.com/your-username/30min`. All "Book a Meeting" buttons will use the new link.

## Contact

- Email: mcsbali9@gmail.com
- Phone: 0332 270 0912
