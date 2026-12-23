# RomaNewApps — Developer Hub & `app-ads.txt`

This repository hosts the developer website, universal privacy policy, and `app-ads.txt` file for all **RomaNewApps** mobile apps and games.

## Setup Checklist

1. **Replace your AdMob Publisher ID**
   Open `app-ads.txt` and replace `pub-0000000000000000` with your real AdMob Publisher ID.

2. **Rename the repository (important for AdMob)**
   In GitHub, go to **Settings → General → Repository name** and rename this repo to:
   `romaapps2001-commits.github.io`
   so that AdMob can crawl `app-ads.txt` at the root domain (`https://romaapps2001-commits.github.io/app-ads.txt`).

3. **Enable GitHub Pages**
   Go to **Settings → Pages → Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.

4. **Update Google Play Console**
   - **Website:** `https://romaapps2001-commits.github.io/`
   - **Privacy Policy:** `https://romaapps2001-commits.github.io/privacy.html`

5. **Adding Future Apps**
   Open `index.html` and add a new object inside the `const apps = [...]` array.
