# CardWise Agent

A static, zero-dependency **Card & Offer Advisor Agent** with a visual **Wallet & Offers Dashboard**, ready to deploy on **GitHub Pages**.

## Features

- **Conversational Card Advisor**:
  - Asks which cards you own on first launch and stores them in `localStorage`.
  - Understands natural-language card additions (`"I have Amex Gold and Chase Sapphire Preferred"`), offer additions (`"Add offer: 10% back at Starbucks on Amex Gold"`), and purchase queries (`"Buying $120 groceries at Whole Foods"`).
  - Ranks every card in your wallet, showing the **Best Card to Use**, exact points/cashback and estimated currency return, any triggered card offers, and **all other options** with the difference vs. the top pick.
- **My Cards & My Offers UI**:
  - Visual wallet gallery showing each added card, network, top category multipliers, and active offer count.
  - Built-in catalog of popular US, UK, and India cards plus a **Custom Card** builder.
  - **My Offers** tab showing built-in card perks and custom merchant offers (toggle active/paused, filter, or add new offers).
  - **Export / Import JSON** for portable backups and **Light / Dark** theme support.

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy to GitHub Pages

1. Push this directory to a GitHub repository on the `main` branch.
2. In your GitHub repo, go to **Settings → Pages** and set **Source** to **GitHub Actions** (the included `.github/workflows/deploy.yml` will deploy the static site automatically).
