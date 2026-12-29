/* Business details. Edit here; every page updates.
   Load order on every page (all with defer): config.js, data.js, layout.js, main.js
   Anything left empty is hidden on the site. */
window.CleanEco = window.CleanEco || {};
CleanEco.config = {
  businessName: "CleanEco",
  whatsappNumber: "919999999999", // PLACEHOLDER: country code + number, digits only
  facebookPage: "",               // page username, used in m.me/<page>
  instagramUser: "",              // username without @
  email: "",
  phone: "",
  serviceAreas: [],               // e.g. ["Area one", "Area two"]
  hours: "",                       // e.g. "Mon-Sat, 9am-6pm"
  mapQuery: "",                    // city shown on the Contact page map, e.g. "City, State, India"
  /* Shown in terms.html and privacy.html. Until filled in, the pages show [bracketed] placeholders. */
  legal: {
    legalName: "",
    address: "",
    courtCity: "",
    effectiveFrom: "",            // the day the pages go live, e.g. "1 February 2027"
    grievanceName: "",
    grievanceEmail: "",
    grievancePhone: ""
  }
};
