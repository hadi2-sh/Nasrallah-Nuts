# Nasrallah Nuts digital card

## Edit links
Open `config.js` for the WhatsApp and TikTok links.
The number and username shown under the buttons are in `index.html`.

## Preview on your computer
    python3 -m http.server 8000
Open http://localhost:8000 (icons need a server; double-clicking the file will not show them).

## Deploy (Cloudflare Pages, free)
1. Cloudflare dashboard > Workers & Pages > create a Pages project > upload this folder.
2. Copy the https address it gives you.
Netlify (drag and drop) also works. No build command is needed.
Vercel's free Hobby plan is for non-commercial use, so avoid it for a real shop.

## Make the final QR code
1. Ideally connect the shop's own domain first, so the address never changes.
2. Put the address in `siteUrl` in `config.js` and upload again.
3. Open `<your-address>/qr.html` and download the PNG poster or the SVG.
4. Scan a test print with two phones before printing the final copy.

Changing social links later does not change the QR. Changing the site address does.

## Photo
Add a sharp portrait photo named `hero.jpg` (about 1600x2000) to this folder. It appears at the top automatically.
