/** @OnlyCurrentDoc */
// Aircon request script. It lives in the owner's own Google Sheet (Extensions > Apps Script).
// For each request from the website it adds a row to the "Requests" tab and emails the owner the details.
// It never emails the customer: anyone can fill in the form, so a stranger could use that to send mail in the owner's name.
// Setup: paste this whole file into Apps Script, run "setup" once, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone), and put the web address in the website's config.js as bookingEndpoint.

const COMPANY = "Greenglobe Envirotech Inc.";

// These must match the website's config.js: "node test.js" fails if they differ.
const SERVICES = ["Check-up", "Cleaning", "Repair", "Freon recharge", "Installation", "Dismantling and relocation", "Maintenance contract", "Buying a unit"];
const TYPES = ["Window", "Split", "Inverter", "Cassette", "Floor-mounted", "Ducted", "Not sure"];
const HORSEPOWER = ["Not sure", "0.5 HP", "0.75 HP", "1 HP", "1.5 HP", "2 HP", "2.5 HP", "3 HP or more"];
const CITIES = ["Caloocan", "Las Piñas", "Makati", "Malabon", "Mandaluyong", "Manila", "Marikina", "Muntinlupa", "Navotas", "Parañaque", "Pasay", "Pasig", "Pateros", "Quezon City", "San Juan", "Taguig", "Valenzuela"];
const TIMES = ["Any time", "Morning", "Afternoon"];

const TIME_ZONE = "Asia/Manila";
const MAX_REQUESTS_PER_DAY = 80; // keeps the emails inside Gmail's daily sending limit
const MAX_PER_MOBILE_PER_DAY = 5;
const STATUSES = ["New", "Quoted", "Scheduled", "Done", "Cancelled"]; // for the owner's own tracking
const COLUMNS = ["Received", "Status", "Wants", "Service", "Type", "Brand", "Horsepower", "Units", "Details", "City", "Address", "Floor", "Visit date", "Preferred time", "Name", "Mobile", "Email"];

// ---- checking a request and writing the emails (no Google services, so test.js can run these) ----

const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s)) && new Date(s).toISOString().slice(0, 10) === s;

// Anyone can post to this script, so nothing from the request is trusted: returns { request } or { error }.
function validate(d, today) {
  const text = (v, max) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max);
  const note = (v, max) => text(v, max).replace(/^[\s=+@-]+/, ""); // a formula again if the sheet is ever saved as CSV and opened in Excel
  const visit = d.kind === "visit";
  const r = {
    kind: visit ? "Visit" : "Quote", service: text(d.service, 40), type: text(d.type, 40), brand: note(d.brand, 40), hp: text(d.hp, 20), units: Number(d.units),
    problem: note(d.problem, 500), city: text(d.city, 40),
    address: visit ? note(d.address, 120) : "", floor: visit ? note(d.floor, 20) : "", date: visit ? text(d.date, 10) : "", time: visit ? text(d.time, 20) : "",
    name: note(d.name, 60), mobile: text(d.mobile, 20), email: text(d.email, 100).toLowerCase(),
  };
  if (!SERVICES.includes(r.service) || !TYPES.includes(r.type) || !HORSEPOWER.includes(r.hp) || !CITIES.includes(r.city)) return { error: "Please check the service, the aircon type and the city." };
  if (!Number.isInteger(r.units) || r.units < 1 || r.units > 200) return { error: "Please check the number of units." };
  if (visit) {
    if (!r.address) return { error: "Please enter the address for the visit." };
    if (!TIMES.includes(r.time) || !isDate(r.date)) return { error: "Please pick a date and a time for the visit." };
    if (r.date < today) return { error: "That date has already passed. Please pick another one." };
    if (r.date > `${Number(today.slice(0, 4)) + 1}${today.slice(4)}`) return { error: "Please pick a date within the next year." };
  }
  if (!/[\p{L}]/u.test(r.name)) return { error: "Please enter your name." };
  const digits = r.mobile.replace(/\D/g, "").length;
  if (!/^\+?[\d ()-]+$/.test(r.mobile) || digits < 8 || digits > 13) return { error: "Please enter a valid mobile number." };
  if (r.email && !/^[\p{L}\p{N}_][^\s@<>"',;]*@[^\s@<>"',;]+\.[a-z]{2,}$/u.test(r.email)) return { error: "Please enter a valid email address." };
  return { request: r };
}

const rowOf = r => [r.kind, r.service, r.type, r.brand, r.hp, r.units, r.problem, r.city, r.address, r.floor, r.date, r.time, r.name, r.mobile, r.email];

const ownerEmail = r => ({
  subject: `New ${r.kind.toLowerCase()} request: ${r.service}, ${r.city}`,
  body: rowOf(r).map((v, i) => [COLUMNS[i + 2], v]).filter(([, v]) => v !== "").map(([k, v]) => `${k}: ${v}`).join("\n"),
});

// ---- Google Sheet, email and web address ----

const json = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const tab = name => SpreadsheetApp.getActive().getSheetByName(name);
const statusList = () => SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build();

function underDailyLimit(today, mobile) {
  const props = PropertiesService.getScriptProperties();
  const sent = props.getProperty("day") === today ? JSON.parse(props.getProperty("sent") || "[]") : []; // today's mobile numbers
  const number = mobile.replace(/\D/g, "").slice(-10); // 0917... and +63 917... are the same phone
  if (sent.length >= MAX_REQUESTS_PER_DAY || sent.filter(n => n === number).length >= MAX_PER_MOBILE_PER_DAY) return false;
  props.setProperties({ day: today, sent: JSON.stringify([...sent, number]) });
  return true;
}

function handleRequest(data) {
  const today = Utilities.formatDate(new Date(), TIME_ZONE, "yyyy-MM-dd");
  const { request: r, error } = validate(data, today);
  if (error) return { ok: false, error };
  if (!underDailyLimit(today, r.mobile)) return { ok: false }; // the website then lets the customer message the owner directly

  const sheet = tab("Requests");
  sheet.insertRowBefore(2); // newest request on top
  // Sheets runs text that starts with = + - @ as a formula. A leading apostrophe keeps what a customer typed as plain text.
  sheet.getRange(2, 1, 1, COLUMNS.length).setValues([[new Date(), STATUSES[0], ...rowOf(r).map(v => typeof v === "string" && v ? "'" + v : v)]]).setFontWeight("normal");
  sheet.getRange(2, 2).setDataValidation(statusList()); // the inserted row does not get the column's drop-down by itself

  const owner = String(tab("Settings").getRange("B1").getValue()).trim();
  try {
    if (owner.includes("@")) MailApp.sendEmail({ to: owner, name: COMPANY, ...ownerEmail(r) });
  } catch (error) { console.error(error); } // the request is already in the sheet, so a mail problem must not tell the customer it failed
  return { ok: true };
}

// The website posts a request here.
function doPost(e) {
  const body = e.postData ? e.postData.contents : "";
  if (!body || body.length > 5000) return json({ ok: false }); // a real request is far shorter
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // one request at a time, so the daily count stays right
    return json(handleRequest(JSON.parse(body)));
  } catch (error) {
    console.error(error); // for the owner, in Apps Script under Executions; the customer only sees that it did not work
    return json({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

// Run once from the Apps Script editor: creates the Requests and Settings tabs.
function setup() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TIME_ZONE);
  const requests = tab("Requests") || ss.insertSheet("Requests", 0);
  requests.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS]).setFontWeight("bold");
  requests.setFrozenRows(1);
  requests.getRange("B2:B").setDataValidation(statusList());
  const settings = tab("Settings") || ss.insertSheet("Settings", 1);
  if (!settings.getRange("B1").getValue()) settings.getRange("A1:B1").setValues([["Email new requests to", Session.getEffectiveUser().getEmail()]]);
  settings.setColumnWidth(1, 220).setColumnWidth(2, 360);
}

if (typeof module !== "undefined") module.exports = { COMPANY, SERVICES, TYPES, HORSEPOWER, CITIES, TIMES, COLUMNS, validate, rowOf, ownerEmail, handleRequest, doPost };
