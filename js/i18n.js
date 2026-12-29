/* Lightweight client-side translation for English (en), Kannada (kn), and Hindi (hi). */
(function () {
  "use strict";
  var CE = window.CleanEco = window.CleanEco || {};
  var STORAGE_KEY = "cleaneco_lang";

  var dict = {
    kn: {
      "Home": "ಮುಖಪುಟ",
      "Features": "ವೈಶಿಷ್ಟ್ಯಗಳು",
      "How It Works": "ಕಾರ್ಯವಿಧಾನ",
      "Waste Guide": "ತ್ಯಾಜ್ಯ ಮಾರ್ಗದರ್ಶಿ",
      "About": "ನಮ್ಮ ಬಗ್ಗೆ",
      "FAQ": "ಪ್ರಶ್ನೋತ್ತರ",
      "Contact": "ಸಂಪರ್ಕಿಸಿ",
      "Book on WhatsApp": "WhatsApp ಬುಕ್ ಮಾಡಿ",
      "Open WhatsApp": "WhatsApp ತೆರೆಯಿರಿ",
      "Message on WhatsApp": "WhatsApp ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಿ",
      "Message us on WhatsApp": "WhatsApp ನಲ್ಲಿ ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ",
      "Ask on WhatsApp": "WhatsApp ನಲ್ಲಿ ಕೇಳಿ",
      "Terms": "ನಿಯಮಗಳು",
      "Privacy": "ಗೌಪ್ಯತೆ",
      "Privacy Policy": "ಗೌಪ್ಯತಾ ನೀತಿ",
      "Pages": "ಪುಟಗಳು",
      "Service areas": "ಸೇವಾ ಪ್ರದೇಶಗಳು",
      "Hours": "ಸಮಯ",
      "Message us to check your area.": "ನಿಮ್ಮ ಪ್ರದೇಶವನ್ನು ಪರಿಶೀಲಿಸಲು ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ.",
      "Chat with us": "ನಮ್ಮೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ",
      "By messaging us you agree to our ": "ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸುವ ಮೂಲಕ ನೀವು ನಮ್ಮ ",
      " and ": " ಮತ್ತು ",
      "Individual independent houses only. No apartments, commercial, medical, or hazardous waste.": "ಪ್ರತ್ಯೇಕ ಸ್ವತಂತ್ರ ಮನೆಗಳಿಗೆ ಮಾತ್ರ. ಅಪಾರ್ಟ್‌ಮೆಂಟ್, ವಾಣಿಜ್ಯ, ವೈದ್ಯಕೀಯ ಅಥವಾ ಅಪಾಯಕಾರಿ ತ್ಯಾಜ್ಯಕ್ಕೆ ಅಲ್ಲ.",
      "Service Eligibility & Waste Restrictions:": "ಸೇವಾ ಅರ್ಹತೆ ಮತ್ತು ತ್ಯಾಜ್ಯ ನಿರ್ಬಂಧಗಳು:",
      " CleanEco currently provides household waste collection exclusively for ": " CleanEco ಪ್ರಸ್ತುತ ಮನೆ ತ್ಯಾಜ್ಯ ಸಂಗ್ರಹಣೆಯನ್ನು ಕೇವಲ ",
      "individual independent houses": "ಪ್ರತ್ಯೇಕ ಸ್ವತಂತ್ರ ಮನೆಗಳಿಗೆ",
      "We do ": "ನಾವು ",
      "not": "ಸೇವೆ ನೀಡುವುದಿಲ್ಲ",
      " serve apartments, flats, hotels, restaurants, commercial establishments, hospitals, clinics, medical facilities or institutional properties.": " — ಅಪಾರ್ಟ್‌ಮೆಂಟ್‌ಗಳು, ಫ್ಲ್ಯಾಟ್‌ಗಳು, ಹೋಟೆಲ್‌ಗಳು, ರೆಸ್ಟೋರೆಂಟ್‌ಗಳು, ವಾಣಿಜ್ಯ ಸಂಸ್ಥೆಗಳು, ಆಸ್ಪತ್ರೆಗಳು, ಕ್ಲಿನಿಕ್‌ಗಳು, ವೈದ್ಯಕೀಯ ಕೇಂದ್ರಗಳು ಅಥವಾ ಸಂಸ್ಥೆಗಳಿಗೆ ಸೇವೆ ನೀಡುವುದಿಲ್ಲ.",
      " collect biomedical, medical, pharmaceutical, industrial hazardous, chemical, infectious or other regulated hazardous waste.": " — ಬಯೋಮೆಡಿಕಲ್, ವೈದ್ಯಕೀಯ, ಔಷಧೀಯ, ಕೈಗಾರಿಕಾ ಅಪಾಯಕಾರಿ, ರಾಸಾಯನಿಕ, ಸಾಂಕ್ರಾಮಿಕ ಅಥವಾ ಇತರ ನಿಯಂತ್ರಿತ ಅಪಾಯಕಾರಿ ತ್ಯಾಜ್ಯವನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.",
      "Clean streets start at your doorstep": "ಸ್ವಚ್ಛ ಬೀದಿಗಳು ನಿಮ್ಮ ಮನೆ ಬಾಗಿಲಿನಿಂದಲೇ ಪ್ರಾರಂಭವಾಗುತ್ತವೆ",
      "CleanEco is a waste pickup service you book with a WhatsApp message.": "CleanEco ಎಂಬುದು WhatsApp ಸಂದೇಶದ ಮೂಲಕ ಬುಕ್ ಮಾಡಬಹುದಾದ ತ್ಯಾಜ್ಯ ಸಂಗ್ರಹಣೆ ಸೇವೆಯಾಗಿದೆ.",
      "See Features": "ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ನೋಡಿ",
      "See all features": "ಎಲ್ಲಾ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ನೋಡಿ",
      "Open the Waste Guide": "ತ್ಯಾಜ್ಯ ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯಿರಿ",
      "Read all FAQs": "ಎಲ್ಲಾ ಪ್ರಶ್ನೋತ್ತರಗಳನ್ನು ಓದಿ",
      "No app needed": "ಆ್ಯಪ್ ಅಗತ್ಯವಿಲ್ಲ",
      "Location optional": "ಸ್ಥಳ ಹಂಚಿಕೆ ಐಚ್ಛಿಕ",
      "11 waste types": "11 ತ್ಯಾಜ್ಯ ವಿಧಗಳು",
      "Independent houses only": "ಸ್ವತಂತ್ರ ಮನೆಗಳಿಗೆ ಮಾತ್ರ",
      "Getting rid of waste is harder than it should be": "ತ್ಯಾಜ್ಯ ವಿಲೇವಾರಿ ಇರಬೇಕಾದಕ್ಕಿಂತ ಕಷ್ಟಕರವಾಗಿದೆ",
      "Mixed waste": "ಮಿಶ್ರ ತ್ಯಾಜ್ಯ",
      "When everything goes in one bag, less of it can be recycled.": "ಎಲ್ಲವೂ ಒಂದೇ ಚೀಲಕ್ಕೆ ಹೋದರೆ, ಕಡಿಮೆ ಪ್ರಮಾಣದಲ್ಲಿ ಮರುಬಳಕೆ ಮಾಡಬಹುದು.",
      "Roadside dumping": "ರಸ್ತೆ ಬದಿ ಎಸೆಯುವುದು",
      "Waste with nowhere to go ends up on streets and empty plots.": "ಹೋಗಲು ಜಾಗವಿಲ್ಲದ ತ್ಯಾಜ್ಯ ಬೀದಿಗಳಲ್ಲಿ ಮತ್ತು ಖಾಲಿ ನಿವೇಶನಗಳಲ್ಲಿ ಬೀಳುತ್ತದೆ.",
      "Unclear rules": "ಅಸ್ಪಷ್ಟ ನಿಯಮಗಳು",
      "It is hard to know which bin an item belongs in.": "ಯಾವ ವಸ್ತು ಯಾವ ಡಬ್ಬಿಗೆ ಸೇರುತ್ತದೆ ಎಂದು ತಿಳಿಯುವುದು ಕಷ್ಟ.",
      "Awkward items": "ವಿಶೇಷ ವಸ್ತುಗಳು",
      "Old electronics and debris do not fit a normal household bin.": "ಹಳೆಯ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಮತ್ತು ಕಟ್ಟಡ ತ್ಯಾಜ್ಯ ಸಾಮಾನ್ಯ ಮನೆ ಡಬ್ಬಿಗೆ ಹೊಂದುವುದಿಲ್ಲ.",
      "How it works": "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
      "Four steps, starting with one message.": "ಒಂದು ಸಂದೇಶದಿಂದ ಪ್ರಾರಂಭವಾಗುವ ನಾಲ್ಕು ಹಂತಗಳು.",
      "Key features": "ಮುಖ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು",
      "Who it's for": "ಇದು ಯಾರಿಗಾಗಿ",
      "One pickup, seen from three sides.": "ಒಂದು ಸಂಗ್ರಹಣೆ, ಮೂರು ದೃಷ್ಟಿಕೋನಗಳಿಂದ.",
      "Customers": "ಗ್ರಾಹಕರು",
      "Drivers": "ಚಾಲಕರು",
      "Admins": "ನಿರ್ವಾಹಕರು",
      "For Customers": "ಗ್ರಾಹಕರಿಗಾಗಿ",
      "For Drivers": "ಚಾಲಕರಿಗಾಗಿ",
      "For Admins": "ನಿರ್ವಾಹಕರಿಗಾಗಿ",
      "Know your bins": "ನಿಮ್ಮ ಡಬ್ಬಿಗಳನ್ನು ತಿಳಿಯಿರಿ",
      "Six of the 11 waste types. Bin colours can vary by city.": "11 ತ್ಯಾಜ್ಯ ವಿಧಗಳಲ್ಲಿ ಆರು. ನಗರಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಡಬ್ಬಿಯ ಬಣ್ಣಗಳು ಬದಲಾಗಬಹುದು.",
      "Common questions": "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
      "Ready for a pickup?": "ತ್ಯಾಜ್ಯ ಸಂಗ್ರಹಣೆಗೆ ಸಿದ್ಧರಿದ್ದೀರಾ?",
      "Send us a message and tell us what you have.": "ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ ಮತ್ತು ನಿಮ್ಮಲ್ಲಿರುವ ತ್ಯಾಜ್ಯದ ಬಗ್ಗೆ ತಿಳಿಸಿ.",
      "Message us": "ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ",
      "Send a WhatsApp message to start your booking.": "ನಿಮ್ಮ ಬುಕಿಂಗ್ ಪ್ರಾರಂಭಿಸಲು WhatsApp ಸಂದೇಶ ಕಳುಹಿಸಿ.",
      "Tell the waste type": "ತ್ಯಾಜ್ಯದ ವಿಧವನ್ನು ತಿಳಿಸಿ",
      "Pick from 11 types. Not sure? Just ask.": "11 ವಿಧಗಳಲ್ಲಿ ಆಯ್ಕೆಮಾಡಿ. ಖಚಿತವಿಲ್ಲವೇ? ಕೇಳಿ.",
      "Driver assigned": "ಚಾಲಕರನ್ನು ನಿಯೋಜಿಸಲಾಗಿದೆ",
      "Your pickup is given to a driver.": "ನಿಮ್ಮ ಸಂಗ್ರಹಣೆಯನ್ನು ಚಾಲಕರಿಗೆ ನೀಡಲಾಗಿದೆ.",
      "Picked up and sorted": "ಸಂಗ್ರಹಿಸಿ ವಿಂಗಡಿಸಲಾಗಿದೆ",
      "We collect your waste and sort it by type.": "ನಾವು ನಿಮ್ಮ ತ್ಯಾಜ್ಯವನ್ನು ಸಂಗ್ರಹಿಸಿ ವಿಧದ ಪ್ರಕಾರ ವಿಂಗಡಿಸುತ್ತೇವೆ.",
      "Everything between your message and a clean doorstep": "ನಿಮ್ಮ ಸಂದೇಶದಿಂದ ಸ್ವಚ್ಛ ಮನೆ ಬಾಗಿಲಿನವರೆಗಿನ ಎಲ್ಲವೂ",
      "How a pickup works": "ಸಂಗ್ರಹಣೆ ಹೇಗೆ ನಡೆಯುತ್ತದೆ",
      "Which bin does it go in?": "ಇದು ಯಾವ ಡಬ್ಬಿಗೆ ಸೇರುತ್ತದೆ?",
      "Making sorted waste the easy choice": "ವಿಂಗಡಿಸಿದ ತ್ಯಾಜ್ಯವನ್ನು ಸುಲಭ ಆಯ್ಕೆಯನ್ನಾಗಿ ಮಾಡುವುದು",
      "Frequently asked questions": "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",
      "Talk to us": "ನಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ",
      "Book a pickup or ask a question. Choose whichever is easiest.": "ಸಂಗ್ರಹಣೆಯನ್ನು ಬುಕ್ ಮಾಡಿ ಅಥವಾ ಪ್ರಶ್ನೆ ಕೇಳಿ. ನಿಮಗೆ ಸುಲಭವಾದದ್ದನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      "Write a message": "ಸಂದೇಶ ಬರೆಯಿರಿ",
      "This opens WhatsApp with your message filled in. You press send there.": "ಇದು ನಿಮ್ಮ ಸಂದೇಶದೊಂದಿಗೆ WhatsApp ತೆರೆಯುತ್ತದೆ. ಅಲ್ಲಿ ಕಳುಹಿಸಿ ಒತ್ತಿ.",
      "Property type": "ಆಸ್ತಿ ವಿಧ",
      "Select property type": "ಆಸ್ತಿ ವಿಧವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      "Individual Independent House (Single-family standalone)": "ಪ್ರತ್ಯೇಕ ಸ್ವತಂತ್ರ ಮನೆ (ಒಂದೇ ಕುಟುಂಬದ ಸ್ವತಂತ್ರ ಮನೆ)",
      "Only individual independent houses are eligible for household pickup.": "ಮನೆ ತ್ಯಾಜ್ಯ ಸಂಗ್ರಹಣೆಗೆ ಪ್ರತ್ಯೇಕ ಸ್ವತಂತ್ರ ಮನೆಗಳು ಮಾತ್ರ ಅರ್ಹವಾಗಿವೆ.",
      "Name": "ಹೆಸರು",
      "Phone (optional)": "ಫೋನ್ (ಐಚ್ಛಿಕ)",
      "Message": "ಸಂದೇಶ",
      "Contact details": "ಸಂಪರ್ಕ ವಿವರಗಳು",
      "Search waste": "ತ್ಯಾಜ್ಯವನ್ನು ಹುಡುಕಿ",
      "Try battery or cardboard": "ಬ್ಯಾಟರಿ ಅಥವಾ ಕಾರ್ಡ್‌ಬೋರ್ಡ್ ಪ್ರಯತ್ನಿಸಿ",
      "All": "ಎಲ್ಲಾ",
      "Everyday": "ದೈನಂದಿನ",
      "Needs approval": "ಅನುಮೋದನೆ ಅಗತ್ಯ",
      "Medical and hazardous waste not accepted": "ವೈದ್ಯಕೀಯ ಮತ್ತು ಅಪಾಯಕಾರಿ ತ್ಯಾಜ್ಯವನ್ನು ಸ್ವೀಕರಿಸಲಾಗುವುದಿಲ್ಲ",
      "Search questions": "ಪ್ರಶ್ನೆಗಳನ್ನು ಹುಡುಕಿ",
      "Try location or fine": "ಸ್ಥಳ ಅಥವಾ ದಂಡವನ್ನು ಪ್ರಯತ್ನಿಸಿ",
      "Booking": "ಬುಕಿಂಗ್",
      "Location": "ಸ್ಥಳ",
      "Payments and Fines": "ಪಾವತಿಗಳು ಮತ್ತು ದಂಡಗಳು",
      "Privacy": "ಗೌಪ್ಯತೆ",
      "Who benefits": "ಯಾರಿಗೆ ಲಾಭ",
      "Meet the team": "ತಂಡವನ್ನು ಭೇಟಿಯಾಗಿ",
      "Founder": "ಸ್ಥಾಪಕರು",
      "Co-Founder": "ಸಹ-ಸ್ಥಾಪಕರು",
      "Go to Home": "ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ",
      "Contact us": "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
      "Please select your property type.": "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಆಸ್ತಿ ವಿಧವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      "Please confirm that your waste does not contain any prohibited medical, chemical, or hazardous items.": "ನಿಮ್ಮ ತ್ಯಾಜ್ಯದಲ್ಲಿ ನಿಷೇಧಿತ ವೈದ್ಯಕೀಯ, ರಾಸಾಯನಿಕ ಅಥವಾ ಅಪಾಯಕಾರಿ ವಸ್ತುಗಳಿಲ್ಲ ಎಂದು ದಯವಿಟ್ಟು ಖಚಿತಪಡಿಸಿ.",
      "Please tick the consent box to continue.": "ಮುಂದುವರಿಸಲು ದಯವಿಟ್ಟು ಸಮ್ಮತಿ ಪೆಟ್ಟಿಗೆಯನ್ನು ಗುರುತಿಸಿ.",
      "WhatsApp should open in a new tab with your message. Press send there to finish.": "ನಿಮ್ಮ ಸಂದೇಶದೊಂದಿಗೆ ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ WhatsApp ತೆರೆಯುತ್ತದೆ. ಪೂರ್ಣಗೊಳಿಸಲು ಅಲ್ಲಿ ಕಳುಹಿಸಿ ಒತ್ತಿ."
    },
    hi: {
      "Home": "होम",
      "Features": "विशेषताएं",
      "How It Works": "कैसे काम करता है",
      "Waste Guide": "कचरा गाइड",
      "About": "हमारे बारे में",
      "FAQ": "सवाल-जवाब",
      "Contact": "संपर्क करें",
      "Book on WhatsApp": "WhatsApp पर बुक करें",
      "Open WhatsApp": "WhatsApp खोलें",
      "Message on WhatsApp": "WhatsApp पर संदेश भेजें",
      "Message us on WhatsApp": "हमें WhatsApp पर संदेश भेजें",
      "Ask on WhatsApp": "WhatsApp पर पूछें",
      "Terms": "नियम",
      "Privacy": "गोपनीयता",
      "Privacy Policy": "गोपनीयता नीति",
      "Pages": "पेज",
      "Service areas": "सेवा क्षेत्र",
      "Hours": "समय",
      "Message us to check your area.": "अपना क्षेत्र जांचने के लिए हमें संदेश भेजें।",
      "Chat with us": "हमसे चैट करें",
      "By messaging us you agree to our ": "हमें संदेश भेजकर आप हमारी ",
      " and ": " और ",
      "Individual independent houses only. No apartments, commercial, medical, or hazardous waste.": "केवल अलग स्वतंत्र घरों के लिए। अपार्टमेंट, व्यावसायिक, मेडिकल या खतरनाक कचरे के लिए नहीं।",
      "Service Eligibility & Waste Restrictions:": "सेवा पात्रता और कचरा प्रतिबंध:",
      " CleanEco currently provides household waste collection exclusively for ": " CleanEco वर्तमान में घरेलू कचरा संग्रहण केवल ",
      "individual independent houses": "अलग स्वतंत्र घरों",
      "We do ": "हम ",
      "not": "सेवा नहीं देते",
      " serve apartments, flats, hotels, restaurants, commercial establishments, hospitals, clinics, medical facilities or institutional properties.": " — अपार्टमेंट, फ्लैट, होटल, रेस्तरां, व्यावसायिक प्रतिष्ठान, अस्पताल, क्लिनिक, चिकित्सा केंद्र या संस्थागत संपत्तियों को सेवा नहीं देते।",
      " collect biomedical, medical, pharmaceutical, industrial hazardous, chemical, infectious or other regulated hazardous waste.": " — बायोमेडिकल, मेडिकल, फार्मास्युटिकल, औद्योगिक खतरनाक, रासायनिक, संक्रामक या अन्य विनियमित खतरनाक कचरा एकत्र नहीं करते।",
      "Clean streets start at your doorstep": "साफ सड़कें आपके दरवाजे से शुरू होती हैं",
      "CleanEco is a waste pickup service you book with a WhatsApp message.": "CleanEco एक कचरा पिकअप सेवा है जिसे आप WhatsApp संदेश से बुक कर सकते हैं।",
      "See Features": "विशेषताएं देखें",
      "See all features": "सभी विशेषताएं देखें",
      "Open the Waste Guide": "कचरा गाइड खोलें",
      "Read all FAQs": "सभी सवाल-जवाब पढ़ें",
      "No app needed": "ऐप की जरूरत नहीं",
      "Location optional": "लोकेशन वैकल्पिक",
      "11 waste types": "11 कचरा प्रकार",
      "Independent houses only": "केवल स्वतंत्र घरों के लिए",
      "Getting rid of waste is harder than it should be": "कचरे का निपटान जितना होना चाहिए उससे कहीं कठिन है",
      "Mixed waste": "मिश्रित कचरा",
      "When everything goes in one bag, less of it can be recycled.": "जब सब कुछ एक ही बैग में जाता है, तो उसका कम हिस्सा रीसायकल हो पाता है।",
      "Roadside dumping": "सड़क किनारे कचरा डालना",
      "Waste with nowhere to go ends up on streets and empty plots.": "जिस कचरे के लिए कोई जगह नहीं होती वह सड़कों और खाली प्लॉटों में चला जाता है।",
      "Unclear rules": "अस्पष्ट नियम",
      "It is hard to know which bin an item belongs in.": "यह जानना कठिन है कि कौन सी वस्तु किस डस्टबिन में जाएगी।",
      "Awkward items": "विशेष वस्तुएं",
      "Old electronics and debris do not fit a normal household bin.": "पुराने इलेक्ट्रॉनिक्स और मलबा सामान्य घरेलू डस्टबिन में नहीं आते।",
      "How it works": "यह कैसे काम करता है",
      "Four steps, starting with one message.": "एक संदेश से शुरू होने वाले चार चरण।",
      "Key features": "मुख्य विशेषताएं",
      "Who it's for": "यह किसके लिए है",
      "One pickup, seen from three sides.": "एक पिकअप, तीन दृष्टिकोणों से।",
      "Customers": "ग्राहक",
      "Drivers": "ड्राइवर",
      "Admins": "एडमिन",
      "For Customers": "ग्राहकों के लिए",
      "For Drivers": "ड्राइवरों के लिए",
      "For Admins": "एडमिन के लिए",
      "Know your bins": "अपने डस्टबिन जानें",
      "Six of the 11 waste types. Bin colours can vary by city.": "11 कचरा प्रकारों में से छह। शहर के अनुसार डस्टबिन के रंग अलग हो सकते हैं।",
      "Common questions": "सामान्य प्रश्न",
      "Ready for a pickup?": "पिकअप के लिए तैयार हैं?",
      "Send us a message and tell us what you have.": "हमें संदेश भेजें और बताएं कि आपके पास क्या है।",
      "Message us": "हमें संदेश भेजें",
      "Send a WhatsApp message to start your booking.": "अपनी बुकिंग शुरू करने के लिए WhatsApp संदेश भेजें।",
      "Tell the waste type": "कचरे का प्रकार बताएं",
      "Pick from 11 types. Not sure? Just ask.": "11 प्रकारों में से चुनें। निश्चित नहीं हैं? बस पूछें।",
      "Driver assigned": "ड्राइवर असाइन किया गया",
      "Your pickup is given to a driver.": "आपका पिकअप एक ड्राइवर को दिया गया है।",
      "Picked up and sorted": "उठाया और छांटा गया",
      "We collect your waste and sort it by type.": "हम आपका कचरा एकत्र करते हैं और प्रकार के अनुसार अलग करते हैं।",
      "Everything between your message and a clean doorstep": "आपके संदेश से साफ दरवाजे तक की पूरी प्रक्रिया",
      "How a pickup works": "पिकअप कैसे काम करता है",
      "Which bin does it go in?": "यह किस डस्टबिन में जाता है?",
      "Making sorted waste the easy choice": "अलग किए गए कचरे को आसान विकल्प बनाना",
      "Frequently asked questions": "अक्सर पूछे जाने वाले प्रश्न",
      "Talk to us": "हमसे बात करें",
      "Book a pickup or ask a question. Choose whichever is easiest.": "पिकअप बुक करें या कोई प्रश्न पूछें। जो सबसे आसान हो वह चुनें।",
      "Write a message": "संदेश लिखें",
      "This opens WhatsApp with your message filled in. You press send there.": "यह आपके संदेश के साथ WhatsApp खोलता है। वहां भेजें पर क्लिक करें।",
      "Property type": "संपत्ति का प्रकार",
      "Select property type": "संपत्ति का प्रकार चुनें",
      "Individual Independent House (Single-family standalone)": "अलग स्वतंत्र घर (एकल-परिवार स्वतंत्र मकान)",
      "Only individual independent houses are eligible for household pickup.": "घरेलू पिकअप के लिए केवल अलग स्वतंत्र घर ही पात्र हैं।",
      "Name": "नाम",
      "Phone (optional)": "फोन (वैकल्पिक)",
      "Message": "संदेश",
      "Contact details": "संपर्क विवरण",
      "Search waste": "कचरा खोजें",
      "Try battery or cardboard": "बैटरी या कार्डबोर्ड खोजकर देखें",
      "All": "सभी",
      "Everyday": "दैनिक",
      "Needs approval": "अनुमोदन आवश्यक",
      "Medical and hazardous waste not accepted": "मेडिकल और खतरनाक कचरा स्वीकार नहीं किया जाता",
      "Search questions": "प्रश्न खोजें",
      "Try location or fine": "लोकेशन या जुर्माना खोजकर देखें",
      "Booking": "बुकिंग",
      "Location": "लोकेशन",
      "Payments and Fines": "भुगतान और जुर्माना",
      "Privacy": "गोपनीयता",
      "Who benefits": "किसे लाभ होता है",
      "Meet the team": "टीम से मिलें",
      "Founder": "संस्थापक",
      "Co-Founder": "सह-संस्थापक",
      "Go to Home": "होम पर जाएं",
      "Contact us": "हमसे संपर्क करें",
      "Please select your property type.": "कृपया अपनी संपत्ति का प्रकार चुनें।",
      "Please confirm that your waste does not contain any prohibited medical, chemical, or hazardous items.": "कृपया पुष्टि करें कि आपके कचरे में कोई प्रतिबंधित मेडिकल, रासायनिक या खतरनाक वस्तु नहीं है।",
      "Please tick the consent box to continue.": "जारी रखने के लिए कृपया सहमति बॉक्स पर टिक करें।",
      "WhatsApp should open in a new tab with your message. Press send there to finish.": "आपके संदेश के साथ नए टैब में WhatsApp खुलेगा। पूरा करने के लिए वहां भेजें दबाएं।"
    }
  };

  function getLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "kn" || saved === "hi") return saved;
    } catch (e) {}
    return "en";
  }

  function t(str) {
    var lang = getLang();
    if (lang === "en" || !dict[lang]) return str;
    return dict[lang][str] || str;
  }

  function unwrapWords(root) {
    var words = root.querySelectorAll("h1 .word, h2 .heading-word");
    if (!words.length) return;
    var headings = new Set();
    words.forEach(function (w) { if (w.parentElement) headings.add(w.parentElement); });
    headings.forEach(function (h) {
      if (!h.dataset.origHtml) h.dataset.origHtml = h.innerHTML;
      h.textContent = h.textContent.replace(/\s+/g, " ").trim();
    });
  }

  function translateTextNode(node, lang) {
    var val = node.nodeValue;
    if (!val || !val.trim()) return;
    if (node._origText === undefined) node._origText = val;
    var orig = node._origText;
    if (lang === "en") {
      node.nodeValue = orig;
      return;
    }
    var trimmed = orig.trim();
    var map = dict[lang] || {};
    if (map[orig]) {
      node.nodeValue = map[orig];
    } else if (map[trimmed]) {
      node.nodeValue = orig.replace(trimmed, map[trimmed]);
    } else {
      node.nodeValue = orig;
    }
  }

  function apply(lang) {
    lang = lang || getLang();
    document.documentElement.lang = lang;
    unwrapWords(document);

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p || p.closest("script, style, #lang-select")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) { translateTextNode(n, lang); });

    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(function (el) {
      if (el.dataset.origPlaceholder === undefined) el.dataset.origPlaceholder = el.placeholder;
      var orig = el.dataset.origPlaceholder;
      el.placeholder = lang === "en" ? orig : ((dict[lang] && dict[lang][orig]) || orig);
    });

    var sel = document.getElementById("lang-select");
    if (sel && sel.value !== lang) sel.value = lang;
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "kn" && lang !== "hi") lang = "en";
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    apply(lang);
  }

  CE.i18n = { getLang: getLang, setLang: setLang, apply: apply, t: t };
})();
