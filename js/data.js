/* DRAFT CONTENT: the "Content" section of SITE_HANDOFF.md was empty when this was written.
   - features, steps, faqs: based on the handoff and the home page brief. Check against the real app.
   - wasteTypes: general household guidance. Confirm the 11 types, bin colours and eligibility.
   - featured: true shows a waste type in the home page preview.
   icon: a key of CleanEco.icons in layout.js */
window.CleanEco = window.CleanEco || {};

CleanEco.features = [
  { icon: "chat", title: "Book on WhatsApp", text: "Send a message to start. There is no app to install." },
  { icon: "pin", title: "Location optional", text: "Share a location pin if you like, or type your address instead." },
  { icon: "leaf", title: "11 waste types", text: "Tell us what you have, from kitchen waste to old electronics." },
  { icon: "truck", title: "Driver assigned", text: "Each pickup is given to a driver who knows what to collect." },
  { icon: "recycle", title: "Picked up and sorted", text: "Your waste is sorted by type after we collect it." },
  { icon: "book", title: "Waste guide", text: "Check which bin an item belongs in before you book." }
];

CleanEco.steps = [
  { title: "Message us", text: "Send a WhatsApp message to start your booking." },
  { title: "Tell the waste type", text: "Pick from 11 types. Not sure? Just ask." },
  { title: "Driver assigned", text: "Your pickup is given to a driver." },
  { title: "Picked up and sorted", text: "We collect your waste and sort it by type." }
];

/* bin: green | blue | red | black | none (sets the badge colour)
   approval: true shows "Needs approval" (DRAFT: which types need it is a guess, please confirm)
   keywords: extra words the waste guide search should match */
CleanEco.wasteTypes = [
  { name: "Food and kitchen waste", featured: true, bin: "green", binColor: "Green", examples: ["Vegetable peels", "Leftovers", "Tea leaves"], eligibility: "Everyday pickup", keywords: "fruit vegetable bones eggshell coffee wet" },
  { name: "Garden waste", bin: "green", binColor: "Green", examples: ["Leaves", "Grass", "Small twigs"], eligibility: "Everyday pickup", keywords: "plants flowers branches" },
  { name: "Paper and cardboard", featured: true, bin: "blue", binColor: "Blue", examples: ["Newspapers", "Cartons", "Notebooks"], eligibility: "Everyday pickup", keywords: "box magazine book newspaper" },
  { name: "Plastic", featured: true, bin: "blue", binColor: "Blue", examples: ["Bottles", "Containers", "Clean packaging"], eligibility: "Everyday pickup", keywords: "bag wrapper packet" },
  { name: "Glass", bin: "blue", binColor: "Blue", examples: ["Bottles", "Jars"], eligibility: "Everyday pickup", keywords: "bottle jar" },
  { name: "Metal", bin: "blue", binColor: "Blue", examples: ["Drink cans", "Food tins", "Foil"], eligibility: "Everyday pickup", keywords: "aluminium steel can" },
  { name: "Clothes and textiles", bin: "blue", binColor: "Blue", examples: ["Old clothes", "Bedsheets", "Curtains"], eligibility: "Everyday pickup", keywords: "shoes fabric cloth" },
  { name: "Sanitary waste", featured: true, bin: "red", binColor: "Red", examples: ["Diapers", "Sanitary pads", "Wet wipes"], eligibility: "Everyday pickup", keywords: "nappy napkin tampon" },
  { name: "Household items needing review", featured: true, bin: "black", binColor: "Black", examples: ["Fused LED bulbs", "Small household bulbs (wrapped)"], approval: true, eligibility: "Approved before pickup (no paints, solvents, or hazardous batteries)", keywords: "bulb tube light cfl led" },
  { name: "E-waste", featured: true, bin: "none", binColor: "Separate collection", examples: ["Phones", "Chargers", "Small appliances"], approval: true, eligibility: "Approved before pickup", keywords: "mobile laptop computer cable electronics tv" },
  { name: "Construction debris", bin: "none", binColor: "Separate collection", examples: ["Bricks", "Tiles", "Concrete"], approval: true, eligibility: "Approved before pickup", keywords: "cement rubble renovation sand" }
];

/* The home page shows the first 4. group matches data-group in faq.html */
CleanEco.faqs = [
  { group: "Booking", q: "Who is eligible to book CleanEco?", a: "CleanEco currently serves individual independent houses only. We do not serve apartments, flats, gated apartment communities, hotels, hostels, PGs, restaurants, hospitals, clinics, labs, schools, colleges, offices, shops, factories, or other commercial and institutional properties." },
  { group: "Booking", q: "How do I book?", a: "Tap any Book on WhatsApp button, confirm your property is an individual independent house, and tell us what type of household waste you have." },
  { group: "Booking", q: "What waste is not accepted?", a: "We do not collect biomedical, hospital, clinical, infectious, laboratory, or pharmaceutical waste, used syringes/needles, expired medicines, chemical or toxic waste, paints, solvents, pesticides, radioactive waste, specialised hazardous batteries, or industrial hazardous waste.", link: ["waste-guide.html#prohibited","See prohibited waste."] },
  { group: "Booking", q: "Do I need to install an app?", a: "No. You book through WhatsApp." },
  { group: "Location", q: "Do I have to share my location?", a: "No. Sharing a location pin is optional. You can type your address instead." },
  { group: "Booking", q: "Which bin should I use?", a: "The waste guide lists common items by bin. Bin colours can vary by city, so follow your local rules if they differ." },
  { group: "Booking", q: "What if I am not sure what type of waste I have?", a: "Send us a photo on WhatsApp and ask." },
  { group: "Booking", q: "Why do some items need approval?", a: "Some waste needs special handling, so we check the request before a driver is sent. The waste guide shows which types this applies to." },
  { group: "Booking", q: "Can I change or cancel a booking?", a: "Reply in the same chat. Cancelling is free until the driver starts the trip. After that, or if nobody is there, a charge may apply.", link: ["terms.html#cancellations","See cancellations."] },
  { group: "Location", q: "Which areas do you cover?", a: "Message us with your area and we will confirm." },
  { group: "Location", q: "What if my address is hard to find?", a: "Add a landmark to your message, or share a location pin if you are happy to." },
  { group: "Payments and Fines", q: "How much does a pickup cost?", a: "Ask us in the chat before you book. If special waste carries a charge, we show it before pickup." },
  { group: "Payments and Fines", q: "Can I be fined for mixed waste?", a: "Yes. The driver reports it with a photo and an admin checks it before any fine. The fine is ₹15 per verified case, or as notified.", link: ["terms.html#fines","See mixed waste and fines."] },
  { group: "Payments and Fines", q: "What if I think a fine is wrong?", a: "You can dispute it with our Grievance Officer within 7 days.", link: ["terms.html#grievances","See grievances."] },
  { group: "Drivers", q: "How is a driver chosen?", a: "Each new pickup is matched with a driver. You get a message when one is assigned." },
  { group: "Drivers", q: "How will I know the driver is coming?", a: "You get updates in your chat, and you can follow the pickup on a live map." },
  { group: "Drivers", q: "What should I have ready?", a: "Keep your waste separated by type, with broken glass and sanitary waste wrapped." },
  { group: "Privacy", q: "What happens to the details I send?", a: "We use them only to handle your pickup, fines and complaints, keep the service safe, and meet legal duties. We never sell them.", link: ["privacy.html","Read our Privacy Policy."] },
  { group: "Privacy", q: "How do I delete my data?", a: "Send DELETE MY DATA on WhatsApp, or email our Grievance Officer.", link: ["privacy.html#rights","See your rights."] },
  { group: "Privacy", q: "Does this website track me?", a: "No. This website uses no analytics and no tracking cookies.", link: ["privacy.html#cookies","See cookies."] },
  { group: "Privacy", q: "Is my message sent through WhatsApp?", a: "Yes. When you message us there, WhatsApp's own terms and privacy policy apply too.", link: ["privacy.html#other-sites","See links to other sites."] }
];

/* DRAFT COPY for features.html: check each claim against the real app.
   mock.type: chat (lines: [from, text], from = "in" or "out"), list (rows: [label, badge, tone]) or map
   mock.device: phone | laptop | panel      tone: green | blue | red | black | amber | done */
CleanEco.featureGroups = [
  { id: "booking", icon: "chat", title: "Booking", text: "Book a pickup with one message. Choose the waste type, and share your location only if you want to.",
    mock: { type: "chat", device: "phone", caption: "Example booking chat", lines: [["out", "I need a pickup"], ["in", "What type of waste is it?"], ["out", "Garden waste"], ["in", "Thanks. Your pickup is booked."]] } },
  { id: "smart-assignment", icon: "route", title: "Smart Assignment", text: "Each new pickup is matched with a driver, so nobody has to ring around to find one.",
    mock: { type: "list", device: "panel", heading: "New pickup: plastic", caption: "Illustration: matching a driver", rows: [["Driver A", "On a pickup", "amber"], ["Driver B", "Assigned", "green"], ["Driver C", "Off duty", "black"]] } },
  { id: "driver-app", icon: "truck", title: "Driver App", text: "Drivers see their pickups and the waste type for each stop. They mark a job done when it is collected.",
    mock: { type: "list", device: "phone", heading: "My pickups", caption: "Illustration: a driver's list", action: "Mark as picked up", rows: [["Stop A", "Paper", "blue"], ["Stop B", "Garden", "green"], ["Stop C", "E-waste", "amber"]] } },
  { id: "live-tracking", icon: "pin", title: "Live Tracking", text: "Follow the pickup on a live map and get updates along the way.",
    mock: { type: "map", device: "phone", heading: "Driver on the way", caption: "Illustration: a pickup on the map" } },
  { id: "segregation-and-fines", icon: "recycle", title: "Segregation and Fines", text: "See which bin each type of waste belongs in. If waste is mixed, any fine is recorded with its reason.",
    mock: { type: "list", device: "panel", heading: "Segregation check", caption: "Illustration: a segregation check", rows: [["Kitchen waste", "Sorted", "green"], ["Paper", "Sorted", "green"], ["Plastic with food waste", "Mixed", "red"]] } },
  { id: "admin-dashboard", icon: "grid", title: "Admin Dashboard", text: "See requests, drivers and pickup status in one place.",
    mock: { type: "list", device: "laptop", heading: "Pickup requests", caption: "Illustration: the admin dashboard", rows: [["Request A", "New", "amber"], ["Request B", "Assigned", "blue"], ["Request C", "Sorted", "green"]] } },
  { id: "chat-bots", icon: "bot", title: "Chat Bots", text: "Book through WhatsApp, Messenger or Instagram. The bot asks a few short questions and takes the details.",
    mock: { type: "chat", device: "phone", caption: "Example chat with the bot", lines: [["out", "Which bin do glass jars go in?"], ["in", "The blue bin. Would you like a pickup?"], ["out", "Yes please"], ["in", "Send your address, or share a location pin."]] } },
  { id: "security-and-privacy", icon: "shield", title: "Security and Privacy", text: "You choose whether to share your location. Our Privacy Policy explains what we collect and why.",
    mock: { type: "list", device: "panel", heading: "Your choices", caption: "Illustration: what you control", rows: [["Location pin", "Optional", "green"], ["Consent before messaging", "", "done"], ["Tracking on this website", "None", "green"]] } }
];

CleanEco.comparison = [
  { topic: "Booking", before: "Phone calls", after: "One message" },
  { topic: "Progress", before: "No updates", after: "Live updates" },
  { topic: "Waste", before: "Mixed", after: "Sorted" },
  { topic: "Pickups", before: "Paper lists", after: "Live map" }
];

/* DRAFT COPY for how-it-works.html: check against the real app. role matches data-role in the page */
CleanEco.timelines = [
  { role: "customers", title: "Message us", text: "Say hello on WhatsApp. The bot replies and starts your booking." },
  { role: "customers", title: "Tell us the waste type", text: "Choose from 11 types. Some need approval before pickup." },
  { role: "customers", title: "Say where to come", text: "Type your address. Sharing a location pin is optional." },
  { role: "customers", title: "Follow your pickup", text: "Get updates when a driver is assigned and on the way." },
  { role: "customers", title: "Hand over your waste", text: "The driver collects it, and it is sorted by type." },
  { role: "drivers", title: "Get a pickup", text: "A new job appears in your driver app." },
  { role: "drivers", title: "Check the details", text: "See the waste type and address before you set off." },
  { role: "drivers", title: "Head to the stop", text: "Mark yourself on the way so the customer knows." },
  { role: "drivers", title: "Arrive and check", text: "Mark that you have arrived, then check the waste is separated." },
  { role: "drivers", title: "Complete the job", text: "Collect the waste and mark the pickup as completed." },
  { role: "admins", title: "See new requests", text: "Bookings arrive in the dashboard as customers send them." },
  { role: "admins", title: "Review special items", text: "Approve or decline waste types that need approval." },
  { role: "admins", title: "Check the assignment", text: "See which driver has been matched to each pickup." },
  { role: "admins", title: "Watch progress", text: "Follow drivers and pickup status on the live map." },
  { role: "admins", title: "Close the loop", text: "Review completed pickups and any segregation issues." }
];

CleanEco.stages = [
  { icon: "chat", title: "Booked", text: "We have your request." },
  { icon: "truck", title: "Driver assigned", text: "Someone has your pickup." },
  { icon: "route", title: "On the way", text: "The driver has set off." },
  { icon: "pin", title: "Arrived", text: "The driver is at your door." },
  { icon: "check", title: "Completed", text: "Your waste is collected." }
];

/* Single mockups, placed with data-mock="name" */
CleanEco.mocks = {
  bot: { type: "chat", device: "tall", caption: "Example chat with the CleanEco bot",
    label: "Example chat: a customer wants an old phone collected. The bot says e-waste needs approval, takes the address, and says it will reply once the request is approved.",
    lines: [["out", "Hi"], ["in", "Hi, I'm the CleanEco bot. What would you like collected?"], ["out", "An old phone and chargers"], ["in", "That's e-waste, so it needs approval first. Shall I send the request?"], ["out", "Yes please"], ["in", "What's the address? A location pin is optional."], ["out", "I'll type it"], ["in", "Thanks. We'll message you here once it's approved."]] }
};
