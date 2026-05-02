# Alani Bay Merch Shop

A simple self-contained online store for Alani Bay merchandise. This project includes:

- Product catalog for t-shirts and hoodies
- Shopping cart with quantity controls
- Checkout button
- Responsive HTML/CSS/JavaScript UI

## Usage

Open `index.html` in a browser to view the shop. No build tools are required.

## Add your own images

1. Put your product image files inside the `images/` folder.
2. Update the `image` field for each product in `script.js` to match your file name, for example:
   - `images/bay-tee.jpg`
   - `images/bay-hoodie.jpg`
3. Supported file types are `jpg`, `png`, and `svg`.

If an image file is missing, the shop will fall back to `images/placeholder.svg`.

## Files

- `index.html` — storefront markup and layout
- `styles.css` — responsive styling and branding
- `script.js` — shopping cart logic and product rendering
- `images/` — place your own product photos here
