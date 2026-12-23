# Somewhere in the Stars

*A little universe, made of memories.*

Plain HTML, CSS and JavaScript. No installing, no accounts, no server code.

## Run it on your computer
Unzip the folder and double-click `index.html`.
Or, from inside the folder, run `python -m http.server 8000` and open http://localhost:8000.

## Add your photos
See [PHOTO-GUIDE.md](PHOTO-GUIDE.md).

## Make the words yours
Open `index.html` in any text editor and search for `EDIT ME`.

| What | Where |
| --- | --- |
| The letter and how you sign it | `EDIT ME: your letter` |
| Photo captions and hidden notes | `EDIT ME: memory 1` to `6` |
| The eight star messages | `EDIT ME: the message behind each star` |

To rename a star, change `data-title` in that list, and also the matching `aria-label` and
`<text>` label inside the star map above it.

The general writing makes no claims about specific events. Read it once and change anything
that does not sound like you.

## Put it online free with GitHub Pages
1. Sign in at github.com and create a new repository, for example `somewhere-in-the-stars`. Choose **Public**.
2. On the repository page choose **Add file > Upload files**.
3. Open your project folder and drag in **everything inside it** (`index.html`, `css`, `js`, `images`, `assets`). `index.html` must sit at the top level.
4. Press **Commit changes**.
5. Go to **Settings > Pages**. Under *Build and deployment* choose **Deploy from a branch**, then `main` and `/ (root)`. Save.
6. After a few minutes the address appears on that page: `https://YOUR-USERNAME.github.io/somewhere-in-the-stars/`

**Privacy:** a public repository and its website can be seen by anyone who finds them, including
your photos. The page asks search engines not to list it, but that is not a lock. Only upload
pictures you are both comfortable with.

## Good to know
- Discoveries are remembered in that browser. Before sending the link, nothing needs resetting on your friend's phone. To test again yourself, use a private window.
- The music is a short original tune made by the browser. It is off until the button is pressed. On an iPhone, silent mode may mute it.
- Fonts are included in `assets/fonts` (SIL Open Font License).
