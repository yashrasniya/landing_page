// Umami analytics. Nothing loads unless both variables are set at build time
// (e.g. in .env.production, which is git-ignored):
//   VITE_UMAMI_SRC=https://<your-umami-host>/script.js
//   VITE_UMAMI_WEBSITE_ID=<website id from Umami>
// Umami sets no cookies. Visitors with Do Not Track on are not counted.
export function initAnalytics() {
    const src = import.meta.env.VITE_UMAMI_SRC;
    const id = import.meta.env.VITE_UMAMI_WEBSITE_ID;
    if (!src || !id || document.querySelector('script[data-website-id]')) return;
    const s = document.createElement('script');
    s.defer = true;
    s.src = src;
    s.dataset.websiteId = id;
    s.dataset.doNotTrack = 'true';
    document.head.appendChild(s);
}
