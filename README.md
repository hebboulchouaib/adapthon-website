# Adapthon

Website for Adapthon, a 7-day online programming competition organized by Micro Club.

Teams spend three days building the same part of a project and hand it over with documentation. The jury reviews every project on day four. For the last three days, the remaining teams get another team's project at random and have to get it running, fix it and extend it.

The site presents the event: the idea, the three phases, a day-by-day schedule, the fairness rules, an FAQ and the contact details. It is a single static page. There is no framework, no build step and nothing to install.

## Files

```
index.html     page structure and content
style.css      all styling
script.js      countdown, schedule tabs, mobile menu, FAQ, config
assets/
  logo.png     full logo, transparent background
  mark.png     logo mark only, used as the favicon
```

## Run it locally

Open `index.html` in a browser. That is enough.

If you prefer a local server:

```
python3 -m http.server 8000
```

Then go to `http://localhost:8000`.

The two fonts (Oxanium and Manrope) are loaded from Google Fonts, so you need an internet connection to see them. Without it the page falls back to system fonts.

## Before launch

Two values at the top of `script.js` control what the page shows:

```js
const CONFIG = {
  eventStart: '',
  registerUrl: ''
};
```

- `eventStart` is the start date and time of day 1, for example `'2027-02-05T09:00:00+01:00'`. While it is empty, the hero shows "Dates announced soon". Once it is set, a countdown appears.
- `registerUrl` is the link to the registration form. While it is empty, every Register button is disabled and reads "Registration opens soon". Once it is set, the buttons open the link in a new tab.

## Editing content

- **Schedule:** the day-by-day times are in the `DAYS` object in `script.js`. Each day has a phase label, a title, a short description and a list of `[time, label]` pairs. Add `true` as a third value to style a slot as a break.
- **Text:** everything else is plain HTML in `index.html`. The FAQ is a list of `<details>` blocks.
- **Colors:** the palette is defined once, in `:root` at the top of `style.css`.

| Name | Value | Use |
|---|---|---|
| Ink Black | `#000000` | background |
| Dark Brick | `#4A1F1F` | cards and panels |
| Sandstone | `#D1C0A6` | text |
| Bold Red | `#B81D23` | buttons and accents |
| Hot Red | `#E4002B` | large headings and highlights, matches the logo |

- **Logo:** replace `assets/logo.png` and `assets/mark.png`. Both need a transparent background and should be made for a dark page.

## Deploying

The site works on any static host. For GitHub Pages: open the repository settings, go to Pages, choose the `main` branch and the root folder, then save. The site will be available at `https://<username>.github.io/<repository>/`.

## Browser support

Recent versions of Chrome, Firefox, Safari and Edge. The layout adapts down to phone screens. Animations are turned off for visitors who have reduced motion enabled.

## Contact

Micro Club, USTHB

- Email: microclub.contact@gmail.com
- Instagram: [@microclub_usthb](https://www.instagram.com/microclub_usthb/)
- Facebook: [Micro Club - USTHB](https://www.facebook.com/Micro.Club.USTHB)
- LinkedIn: [Micro Club USTHB](https://www.linkedin.com/company/micro-club-usthb-85/)
- Website: [microclub.info](https://www.microclub.info/)
