const { links, siteUrl } = window.SHOP;
const $ = id => document.getElementById(id);

// Landing page buttons
document.querySelectorAll('[data-key]').forEach(a => {
  const key = a.dataset.key, url = (links[key] || '').trim();
  if (!url && key === 'maps') { a.hidden = true; return; }
  if (key === 'whish' && url && !url.startsWith('https://')) {
    a.href = '#';
    a.onclick = e => {
      e.preventDefault();
      const show = t => $('toast').textContent = t + url;
      navigator.clipboard.writeText(url).then(() => show('Whish number copied: '), () => show('Whish number: '));
      // Then open Whish. If the browser cannot launch the app, the store page (with "Open") appears.
      const ua = navigator.userAgent;
      const play = 'https://play.google.com/store/apps/details?id=money.whish.android';
      const app = /Android/i.test(ua)
        ? 'intent://#Intent;action=android.intent.action.MAIN;category=android.intent.category.LAUNCHER;package=money.whish.android;S.browser_fallback_url=' + encodeURIComponent(play) + ';end'
        : /iPhone|iPad/i.test(ua) ? 'https://apps.apple.com/lb/app/whish-money/id1284243483' : '';
      if (app) setTimeout(() => location.href = app, 1500);
    };
    return;
  }
  if (key === 'whish' && url.startsWith('https://')) {
    // Same tab, so phones can hand the link to the Whish app
    a.href = /Android/i.test(navigator.userAgent)
      ? 'intent://' + url.slice(8) + '#Intent;scheme=https;package=money.whish.android;S.browser_fallback_url=' + encodeURIComponent(url) + ';end'
      : url;
    return;
  }
  if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; } else {
    a.href = '#';
    a.onclick = e => { e.preventDefault(); $('toast').textContent = 'Link coming soon'; };
  }
});

// Whish Money: tapping copies the shop number
const whish = document.querySelector('[data-whish]'), num = (window.SHOP.whish || '').trim();
if (whish && num) {
  whish.hidden = false;
  whish.onclick = e => {
    e.preventDefault();
    const show = t => { $('toast').textContent = t + num; };
    navigator.clipboard ? navigator.clipboard.writeText(num).then(() => show('Number copied: '), () => show('Whish number: ')) : show('Whish number: ');
  };
}

// Owner QR page: always encodes the landing page, never a social link
if ($('poster')) {
  const url = siteUrl.trim();
  if (!/^https:\/\/\S+$/.test(url)) {
    $('poster').hidden = true;
    $('note').textContent = 'Add the published https address to siteUrl in config.js to show the QR code.';
  } else {
    const qr = qrcode(0, 'Q'); qr.addData(url); qr.make();
    const n = qr.getModuleCount(), quiet = 4;
    const c = $('poster'), g = c.getContext('2d');
    const logo = new Image();
    const draw = () => {
      g.fillStyle = '#2e1507'; g.fillRect(0, 0, 1200, 1600);
      if (logo.naturalWidth) g.drawImage(logo, 390, 60, 420, 420);
      const s = Math.floor(680 / (n + quiet * 2)), size = s * (n + quiet * 2), x = (1200 - size) / 2, y = 570;
      g.fillStyle = '#fbe9c8'; g.fillRect(x, y, size, size);
      g.fillStyle = '#000';
      for (let r = 0; r < n; r++) for (let k = 0; k < n; k++)
        if (qr.isDark(r, k)) g.fillRect(x + (k + quiet) * s, y + (r + quiet) * s, s, s);
      g.fillStyle = '#fbe9c8'; g.textAlign = 'center'; g.font = '700 60px Tajawal, sans-serif';
      g.fillText('Scan to follow us', 600, 1340);
    };
    logo.onload = draw; logo.src = 'logo.png';
    draw(); document.fonts.ready.then(draw);
    $('note').textContent = 'This code opens: ' + url;
    const save = (href, name) => Object.assign(document.createElement('a'), { href, download: name }).click();
    $('png').disabled = $('svg').disabled = false;
    $('png').onclick = () => save(c.toDataURL('image/png'), 'nasrallah-nuts-poster.png');
    $('svg').onclick = () => save('data:image/svg+xml,' + encodeURIComponent(
      qr.createSvgTag({ cellSize: 10, margin: 40 })), 'nasrallah-nuts-qr.svg');
  }
}
