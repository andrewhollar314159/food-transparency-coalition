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

  // The sign-up form on the Get Updates page (register.html).
  // Answers are sent to a Google Form. To connect it:
  //   1. In Google Forms, open the form and choose  ⋮ > Get pre-filled link.
  //   2. Type anything in each field, click "Get link", and copy it.
  //   3. Send that link to Claude (or fill in below): the form ID goes in
  //      "action" and each "entry.123..." number goes next to its field.
  // Leave "action" blank to show "Sign-ups are opening soon."
  registerForm: {
    action: "",   // e.g. "https://docs.google.com/forms/d/e/FORM_ID/formResponse"
    fields: {
      name:   "", // e.g. "entry.1111111111"
      email:  "", // required
      street: "",
      city:   "",
      state:  "",
      zip:    ""
    }
  }
};
