/*
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — this is the only file you should need to edit
 * ─────────────────────────────────────────────────────────────
 *
 *  Once the FDA posts the petition and assigns its docket number
 *  (it will look like FDA-2026-P-1234), paste the two links below.
 *  You can find both on the petition's page at regulations.gov.
 *
 *  Until these are filled in, the "Comment to the FDA" and
 *  "Read the full FDA filing" buttons show a friendly
 *  "opening soon" message instead of a broken link.
 */
window.SITE_CONFIG = {
  // Show the "Comment to the FDA" buttons and the closing comment section.
  // Leave false until the petition is posted, then switch to true.
  showPetition: true,

  // The site's public address. The "Copy link" boxes always copy and show this,
  // so a preview or test copy of the site never hands out its own address.
  siteUrl: "https://www.foodtransparency.org/",

  // The "Comment" page for the petition document, e.g.
  // "https://www.regulations.gov/commenton/FDA-2026-P-1234-0001"
  signUrl: "https://www.regulations.gov/commenton/FDA-2026-P-14725-0001",

  // The petition document itself, e.g.
  // "https://www.regulations.gov/document/FDA-2026-P-1234-0001"
  filingUrl: "/assets/petition.pdf",

  // The "Petition" link in the menu at the top of every page.
  petitionUrl: "/assets/petition.pdf",

  // The "View the FDA Docket" button at the top of the home page.
  docketUrl: "https://www.regulations.gov/document/FDA-2026-P-14725-0001",

  // The sign-up form on the Stay Informed section of the home page (index.html) saves to the
  // site's own list through api/register.js. Set to "/api/register" once the
  // Upstash database is connected in Vercel; leave blank to show
  // "Sign-ups are opening soon."
  registerEndpoint: ""
};
