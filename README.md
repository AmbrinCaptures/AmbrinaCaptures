# Ambrina Captures website

The site for [ambrinacaptures.com](https://ambrinacaptures.com): plain HTML and CSS, no build step.

- `index.html`: all the page content
- `styles.css`: colors, fonts and layout
- `images/`: photos used on the site

## Common edits

- **Prices:** search `index.html` for `$[PRICE]`.
- **Booking link:** every "Book" button points to `https://ig.me/m/ambrinacaptures` (an Instagram DM). Replace it with your Pixieset contact form or scheduling link.
- **Photos:** put the file in `images/`, then swap a placeholder box for an image:
  ```html
  <div class="media-slot ratio-45"><img src="images/your-photo.jpg" alt="What the photo shows"></div>
  ```
- **Videos:** paste the Vimeo or YouTube embed iframe inside a `media-slot` box in place of the `<span>` label.

## Hosting

Connect this repository to Vercel or Netlify (free plan). Use no build command and `/` as the output folder. Then point the ambrinacaptures.com domain to it in the host's domain settings.
