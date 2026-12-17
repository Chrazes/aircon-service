// The only file to edit for everyday changes. Change a value, save, upload again.
const CONFIG = {
  // Contact details. Leave one as "" and the website hides it.
  phone: "",     // "+63 9XX XXX XXXX", for calls and texts
  messenger: "", // the part after facebook.com/ in the page's link
  email: "",

  // Web address of the Google script (Apps Script: Deploy > Web app). Requests from the form land in its Google Sheet.
  // While this is "", customers send their request by Messenger, text or email instead.
  // Put the same address in the security policy at the top of index.html, in place of https://script.google.com.
  bookingEndpoint: "",

  // Changing one of these lists? Change it in backend/booking-script.js and in the Google script too (node test.js checks they match).
  services: ["Check-up", "Cleaning", "Repair", "Freon recharge", "Installation", "Dismantling and relocation", "Maintenance contract", "Buying a unit"],
  feeServices: ["Check-up", "Repair"], // the form shows the check-up fee for these
  types: ["Window", "Split", "Inverter", "Cassette", "Floor-mounted", "Ducted", "Not sure"],
  horsepower: ["Not sure", "0.5 HP", "0.75 HP", "1 HP", "1.5 HP", "2 HP", "2.5 HP", "3 HP or more"],
  cities: ["Caloocan", "Las Piñas", "Makati", "Malabon", "Mandaluyong", "Manila", "Marikina", "Muntinlupa", "Navotas", "Parañaque", "Pasay", "Pasig", "Pateros", "Quezon City", "San Juan", "Taguig", "Valenzuela"],
  times: ["Any time", "Morning", "Afternoon"],
};

if (typeof module !== "undefined") module.exports = CONFIG; // lets test.js read the settings
