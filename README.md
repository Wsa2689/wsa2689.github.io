# RomaNewApps — Official Developer Website & `app-ads.txt`

Main portfolio website hosted on GitHub Pages at **https://romaapps2001-commits.github.io/** bringing together all **RomaNewApps** mobile games and Android utilities.

## Featured Apps

| App | Category | Package ID | Live Website |
| --- | --- | --- | --- |
| **Magic Sort — Mystical Water Sort Puzzle** | Puzzle Game | `com.romanewapps.magicsortpuzzle` | https://magicsortpuzzle.roma-apps2001.workers.dev/ |
| **Dots Connect: Color Dot Puzzle** | Puzzle Game | `com.romanewapps.dotsconnectpuzzle` | https://dotsconnectpuzzle.roma-apps2001.workers.dev/ |
| **Phone Number Locator** (`معرفة موقع رقم الهاتف`) | Utility | `com.romanewapps.locatephonenumber2023` | https://locatephonenumber2023.roma-apps2001.workers.dev/ |
| **Caller Country & Dial Code Lookup** (`معرفة مكان المتصل`) | Utility | `com.romanewapps.locatephonenumber2017` | https://locatephonenumber2017.roma-apps2001.workers.dev/ |

## Project Structure

- `index.html` — Main RomaNewApps portfolio hub with category filters, live search, and dark/light theme switcher
- `styles.css` — Responsive styling for dark and light themes
- `apps.js` — Data-driven app catalog (edit `APPS` array to add future releases)
- `privacy.html` — Universal RomaNewApps Privacy Policy linking to each app's dedicated policy
- `terms.html` — Universal RomaNewApps Terms of Service
- `dots-connect.html` — Legacy Dots Connect landing page (kept for backwards compatibility)
- `app-ads.txt` — AdMob authorized digital sellers record (`pub-9593685152066924`)
- `assets/` — App icons and studio branding

## Adding Future Apps

Open `apps.js` and append a new entry to the `APPS` array with your app's icon path, package ID, Cloudflare Workers website URL, Google Play link, and policy links.

## Google Play & AdMob Settings

- **Developer Website:** `https://romaapps2001-commits.github.io/`
- **Universal Privacy Policy:** `https://romaapps2001-commits.github.io/privacy.html`
- **AdMob Verification:** `https://romaapps2001-commits.github.io/app-ads.txt`
