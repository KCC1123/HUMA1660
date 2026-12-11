# 此君之書：墨竹筆墨中的士人精神（線上展覽）

HUMA 1660 Final Group Project website. Plain HTML/CSS, no build step.

## Files

* `index.html`  the whole exhibition (one page)
* `style.css`  layout and typography
* `script.js`  image viewer (click to enlarge) and nav highlighting
* `images/`  8 artwork images plus 10 detail crops (`*-d01.jpg` etc.)
* `assets/`  the bamboo drawing and bamboo node divider (SVG)

## Publish on GitHub Pages

1. Sign in at github.com, click **New repository**, name it e.g. `bamboo-exhibition`, set it to **Public**, create it.
2. On the empty repo page click **uploading an existing file**. Drag in `index.html`, `style.css`, `script.js`, `README.md` and the whole `images` and `assets` folders. Click **Commit changes**.
3. Go to **Settings > Pages**. Under "Build and deployment", Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**, Save.
4. Wait 1 to 2 minutes. The URL appears at the top of that page: `https://<your-username>.github.io/bamboo-exhibition/`
5. Open the URL in a private / incognito window to check it works for visitors.

## Fill in the team (two places in index.html)

Open `index.html` on GitHub, click the pencil icon, press Ctrl+F (Cmd+F) and search `TEAM EDIT`.

* **TEAM EDIT 1/2** (top of page): replace the group number and `【組員一】` etc. with names.
* **TEAM EDIT 2/2** (bottom, 策展團隊): replace names and the `【分工】` text for each person.

Only replace the text inside `【 】`. Do not delete the `<li>`, `<span>` tags around it. Never put student IDs on the website. Click **Commit changes**; the live site updates in about a minute.

For a 3 person group, delete one whole `<li> ... </li>` line in TEAM EDIT 2/2.
