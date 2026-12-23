# Karan Shoes — Premium One Page Website

## Run locally
1. Extract the ZIP.
2. Open `index.html` in Chrome, or use the VS Code **Live Server** extension.
3. Internet is required for Google Fonts, product photos and the Google Map.

## Folder structure
- `index.html` — page structure and store details
- `css/style.css` — responsive design, animations and visual effects
- `js/products.js` — editable product catalogue
- `js/main.js` — category filters, WhatsApp enquiry links and menu
- `assets/videos/` — place your own hero shoe video here

## Add your own hero video
The current hero uses a floating shoe image animation as a ready fallback because no video file was supplied.
To use your own clip, place it at `assets/videos/shoe-motion.mp4` and replace the `.hero-visual` content in `index.html` with:

```html
<video class="hero-video" autoplay muted loop playsinline poster="assets/images/hero-poster.jpg">
  <source src="assets/videos/shoe-motion.mp4" type="video/mp4">
</video>
```

Then add this CSS:
```css
.hero-video { width:100%; max-height:500px; object-fit:cover; border-radius:12px; }
```

## Edit products and prices
Open `js/products.js`. Each product has:
- `name`: product title
- `category`: `sports`, `casual`, `formal` or `sandals`
- `price`: sample INR price
- `badge`: small label
- `image`: product photo URL

**Important:** Product names, images and prices are demo content. Confirm actual inventory, sizes and selling prices with the shop before publishing.

## Store details included
Karan Shoes · Shop No. 40, 41, Super Market Road, Naya Bazar, Ganjipura, Jabalpur, Madhya Pradesh 482002
Phone / WhatsApp: +91 94794 77947
Google rating shown: 3.1 (provided by client)
