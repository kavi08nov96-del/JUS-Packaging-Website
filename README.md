# JUS Packaging Solutions Website — Phase 4

## Pages
- `index.html` — Home
- `about.html` — About Us
- `products.html` — Products & Solutions
- `industries.html` — Industries We Serve
- `gallery.html` — Product Gallery
- `contact.html` — Contact Us

## Shared architecture
- `components/header.html` and `components/footer.html` are shared across all six pages.
- `css/shared.css` contains brand tokens and global foundations.
- `css/shell.css` styles the shared header and footer.
- `css/design-system.css` contains the Phase 4 design tokens, reusable control states, focus treatment and responsive defaults.
- `css/<page>.css` and `js/<page>.js` retain page-specific presentation and interactions.
- `js/site-shell.js` injects the shared components and loads the correct page script.

## Enquiry form — backend integration
Both the main Contact enquiry form and Quick Quote modal now submit to `api/submit-enquiry.php`. The endpoint validates input on the server, ignores honeypot bot submissions, stores valid enquiries in `storage/enquiries.csv`, and attempts an email notification to `Juspackagingofficial@gmail.com` using PHP `mail()`. The form no longer displays a fake success message after a timer.

**Hosting requirements before going live:** deploy to a PHP 8+ hosting plan; confirm PHP `mail()` is enabled and configured by the host; verify the notification reaches the business inbox; confirm `storage/` is writable by PHP and remains blocked from public web access. The `storage/.htaccess` file denies direct access on Apache. For Nginx, configure an equivalent deny rule for `/storage/`. If mail is unavailable, submissions are still saved to the protected CSV and the response indicates that email notification is pending.

The CSV is a temporary lightweight lead store, not a full CRM. Restrict hosting access, back up submissions, and establish a retention policy. For a production CRM workflow, replace CSV storage with a database and add authenticated admin access.

## Local preview
Run from a local web server (VS Code Live Server is sufficient for static page preview). The PHP form endpoint requires a PHP-capable server; Live Server alone cannot process PHP. For local end-to-end form testing, use PHP's built-in server from this folder: `php -S localhost:8000`, then open `http://localhost:8000`.

## Generated image assets
- Added generated industrial packaging and corrugated-material photographs under `assets/images/` and applied them to image sections across all six pages.
- The official logo has intentionally not been created or inserted. Header, mobile drawer and footer logo areas are blank placeholders for the client-provided artwork.
- Replace generated visuals with approved real factory/product photographs if the client supplies them.

## Before production
1. Replace generated visuals with approved company/product photographs when available.
2. Test all six pages at desktop, tablet and mobile widths.
3. Test the enquiry and quick quote forms on the actual PHP hosting environment.
4. Verify mail delivery, storage permissions and `/storage/` access restrictions.
5. Add privacy-policy/consent wording appropriate to the business and its data handling.
