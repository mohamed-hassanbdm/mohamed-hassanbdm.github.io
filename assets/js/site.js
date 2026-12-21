// Shared: keep the footer year current.
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

// Discovery call CTA. Every "Book a free discovery call" button has data-cta="discovery"
// and points to LinkedIn in the HTML. To switch all pages to a booking page
// (Calendly, Cal.com, Google Calendar...), paste its link here; the LinkedIn
// note under the buttons is then hidden automatically.
const DISCOVERY_CALL_URL = '';
if (DISCOVERY_CALL_URL) {
  document.querySelectorAll('[data-cta="discovery"]').forEach((a) => { a.href = DISCOVERY_CALL_URL; });
  document.querySelectorAll('[data-cta-note]').forEach((el) => { el.hidden = true; });
}
