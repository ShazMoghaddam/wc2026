# Security policy

## Supported versions

| Version | Supported |
| --- | --- |
| 2.x | ✅ |
| 1.x | ❌ |

## Reporting a vulnerability

Please don't open a public issue for security problems.

Report privately through GitHub instead: go to the **Security** tab of this repo and choose **Report a vulnerability**. Include what you found, how to reproduce it, and the browser you used.

You'll get a reply within 7 days. If the report is confirmed, a fix will follow as soon as practical, and you'll be credited unless you'd rather not be.

## Scope

This is a static page on GitHub Pages with no server, no accounts and no tracking. Picks and the time-zone choice are kept in your browser's `localStorage`; name and country are never stored. Share links carry picks in the URL. The only outside script is html2canvas from cdnjs, loaded when you export a PNG.

The most useful reports are about share links (for example, a crafted link that runs script on the page) or anything that leaks data between visitors.
