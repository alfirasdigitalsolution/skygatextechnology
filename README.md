# Sky GateX Technology ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Corporate Website

Official multi-page bilingual (English / Arabic RTL) corporate website built with clean **HTML5**, **CSS3**, and **Vanilla ES6+ JavaScript**.

## Commercial website features
- Four commercial service divisions
- AED service pricing and editable package estimates
- Interactive website project cost calculator
- Static quotation handoff to the contact form
- Existing portfolio examples and bilingual language switch

Customer accounts, recurring billing, administration, and payment processing require a secure backend. GitHub Pages is static hosting and must not be used to simulate these capabilities.

## 1. Running in Visual Studio Code on Windows 11
1. Open **Visual Studio Code** on Windows 11.
2. Click **File > Open Folder...** and select the `skygatextechnology` directory.
3. Open the **Extensions** panel (`Ctrl + Shift + X`), search for **Live Server** (by Ritwick Dey), and click **Install**.
4. Right-click `index.html` in the Explorer sidebar and select **Open with Live Server**.
5. Your browser will open `http://127.0.0.1:5500/index.html` with full ES6 module support.

## 2. Configuring Real Company Data & Email Delivery
Open `js/config.js` and replace the placeholder values:
- `contact.email`, `contact.phoneDisplay`, and `contact.whatsappNumber` (digits only with the international country code).
- `formIntegration.formspreeEndpoint`: Create a free form at [Formspree](https://formspree.io) and paste your endpoint URL (`https://formspree.io/f/your_id`) so inquiries deliver directly to your corporate inbox.
- Update the domain URL inside `robots.txt`, `sitemap.xml`, and `js/config.js`.

## 3. Deploying to Production (Cloudflare Pages / GitHub)
1. Initialize a Git repository inside `skygatextechnology` (`git init`, `git add .`, `git commit -m "Initial Sky GateX Technology corporate website"`).
2. Push the repository to **GitHub**.
3. Log in to **Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git**.
4. Select your repository, leave build command blank (static HTML/CSS/JS), set output directory to `/`, and click **Save and Deploy**.
5. Attach your custom domain (`skygatextechnology.com`) under **Custom Domains** for automatic free SSL/HTTPS.