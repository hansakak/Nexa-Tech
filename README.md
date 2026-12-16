# NexaTech — E-Commerce Storefront

A responsive dark-themed technology e-commerce storefront built with **HTML5, CSS3 and vanilla JavaScript**. The project is designed as a front-end portfolio demo and can be deployed free using GitHub Pages.

## Live demo

After enabling GitHub Pages, your URL will look like:

`https://YOUR-GITHUB-USERNAME.github.io/nexatech-ecommerce/`

Replace `YOUR-GITHUB-USERNAME` with your GitHub username.

## Features

- Responsive desktop, tablet and mobile layouts
- Dark technology-store UI with category navigation
- Product catalogue with LKR pricing and product details modal
- Live product search, category filters and sorting
- Shopping cart with quantity controls and automatic subtotal
- Wishlist with browser persistence
- Newsletter interaction and toast notifications
- Cart and wishlist data saved with `localStorage`
- Semantic HTML, accessible labels and keyboard-friendly modal closing

## Tech stack

- HTML5
- CSS3 (custom responsive styling, CSS Grid and Flexbox)
- Vanilla JavaScript (ES6+)
- Browser `localStorage`
- Google Fonts and Unsplash product photography

## Project structure

```text
nexatech-ecommerce/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Run locally

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`, or use the VS Code **Live Server** extension.
4. The site runs entirely in the browser; no build tools or dependencies are required.

## Deploy with GitHub Pages

1. Sign in to [GitHub](https://github.com/).
2. Click **New repository**.
3. Name it `nexatech-ecommerce` and choose **Public**.
4. Create the repository.
5. Upload `index.html`, `styles.css`, `script.js` and `README.md` to the repository root. Alternatively, use Git:

   ```bash
   git init
   git add .
   git commit -m "Build NexaTech ecommerce storefront"
   git branch -M main
   git remote add origin https://github.com/YOUR-GITHUB-USERNAME/nexatech-ecommerce.git
   git push -u origin main
   ```

6. In the repository, open **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch `main` and folder `/ (root)`, then click **Save**.
9. Wait for the deployment to finish. Your website URL will appear in the Pages section.

## Add to your portfolio

Suggested project title: **NexaTech — Responsive E-Commerce Store**

Suggested description:

> Designed and developed NexaTech, a responsive technology e-commerce storefront using HTML, CSS and JavaScript. The project features a modern dark UI, product catalogue, category filtering, live search, sorting, product detail views, shopping cart, wishlist and localStorage-based data persistence. Deployed using GitHub Pages.

Suggested tags: `HTML5` · `CSS3` · `JavaScript` · `Responsive Design` · `E-Commerce` · `GitHub Pages`

## Important demo limitations

This is a front-end demonstration. Product data is stored in `script.js`, and cart/wishlist state is stored in the visitor's browser. Checkout, payment processing, authentication, inventory, order management, and newsletter delivery are **not connected to a backend**. Do not collect real customer or payment information with this demo.

Product images are loaded from Unsplash and fonts from Google Fonts, so those assets require an internet connection. Replace sample product details, prices, contact information and image URLs with your own content before presenting it as a real store.

## Customization

- Edit the `products` array near the top of `script.js` to add or update products.
- Update colors in the `:root` section at the top of `styles.css`.
- Change the brand, contact details and page content in `index.html`.
