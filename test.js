// Run "node test.js" before every upload. It also lists what is still missing before the site can go live.
const assert = require("node:assert"), fs = require("node:fs");
const CONFIG = require("./config.js"), S = require("./backend/booking-script.js");
const { LANGUAGES, TEXT } = require("./lang.js"), { makeBot, safeTranslation } = require("./bot.js");
const html = fs.readFileSync("index.html", "utf8");

// The website and the Google script must offer the same choices.
for (const [a, b] of [["services", "SERVICES"], ["types", "TYPES"], ["horsepower", "HORSEPOWER"], ["cities", "CITIES"], ["times", "TIMES"]])
  assert.deepStrictEqual(CONFIG[a], S[b], `${a} differs between config.js and the Google script`);
for (const [, v] of html.matchAll(/data-service="([^"]+)"/g)) assert(CONFIG.services.includes(v), `unknown service in index.html: ${v}`);
assert(CONFIG.feeServices.every(s => CONFIG.services.includes(s)));
assert(!CONFIG.bookingEndpoint || html.includes(CONFIG.bookingEndpoint), "put the script's address in the security policy of index.html");
for (const [, v] of html.matchAll(/data-type="([^"]+)"/g)) assert(CONFIG.types.includes(v), `unknown type in index.html: ${v}`);

// Every file and every #section the pages point to exists, and nothing inline that the security policy would block.
for (const page of ["index.html", "privacy.html", "404.html"]) {
  const s = fs.readFileSync(page, "utf8");
  for (const [, url] of s.matchAll(/(?:src|href)="\/?([^"#:]+)"/g)) if (url !== "./" && url !== "/") assert(fs.existsSync(url), `${page} points to a missing file: ${url}`);
  for (const [, id] of s.matchAll(/href="#([^"]+)"/g)) assert(s.includes(`id="${id}"`), `${page}: no section #${id}`);
  assert(!/ style="| on\w+="|<script>|<style>/.test(s), `${page} has inline code`);
}

// No request without a name and a phone number: the form checks it too, because without the script the customer sends the request by hand.
const accepts = (field, value) => {
  const input = html.match(new RegExp(`<input[^>]* name="${field}"[^>]*>`))[0];
  assert(input.includes(" required "), `${field} is not required`);
  return new RegExp(`^(?:${input.match(/ pattern="([^"]+)"/)[1]})$`, "v").test(value);
};
for (const [field, value, good] of [["name", "Niño", true], ["name", "   ", false], ["mobile", "0917 000 0000", true], ["mobile", "8123 4567", true], ["mobile", "-------", false], ["mobile", "call me", false]])
  assert.strictEqual(accepts(field, value), good, `${field}: ${value}`);

// Every text a customer can see is translated into every language. A new or changed English text needs its line in lang.js.
const app = fs.readFileSync("app.js", "utf8"), script = fs.readFileSync("backend/booking-script.js", "utf8");
const body = html.split("<body>")[1].replace(/<script[\s\S]*?<\/script>/g, "").replace(/&NoBreak;/g, "");
const needed = new Set([
  ...[...body.matchAll(/>([^<>]+)</g)].map(m => m[1].trim()).filter(t => t && !/^(Business name|×|−?₱1,500)$/.test(t)),
  ...[...body.matchAll(/ (?:alt|aria-label|placeholder|data-q)="([^"]+)"/g)].map(m => m[1]),
  ...CONFIG.services, ...CONFIG.types, ...CONFIG.times, ...CONFIG.horsepower.filter(t => !/^[\d.]+ HP$/.test(t)), "Call or text", "Messenger", "Email",
  ...[...app.matchAll(/\bT\("([^"]+)"\)/g), ...app.matchAll(/showByHand\(r, "([^"]+)"|title = "([^"]+)"/g), ...script.matchAll(/error: "([^"]+)"/g)].map(m => m[1] || m[2]),
]);
for (const text of needed) assert(TEXT[text], `lang.js has no translations for: ${text}`);
for (const text of Object.keys(TEXT)) assert(needed.has(text), `lang.js has a text the page no longer uses: ${text}`);
const kept = s => (s.match(/₱?\d[\d,]*|GCash|York/g) || []).sort().join();
for (const [text, all] of Object.entries(TEXT)) for (const code of Object.keys(LANGUAGES).slice(1)) {
  assert(all[code]?.trim(), `no ${code} translation for: ${text}`);
  assert(safeTranslation(text, all[code]) && kept(text).split(",").every(part => all[code].includes(part)), `${code} changes a number or a name in: ${text}`);
}

// The chat: a message, and a part of the answer it must give. "-" means it must say it does not know.
const chat = (message, fil = false, C = CONFIG) => { const bot = makeBot(C); bot.ctx.fil = fil; return { bot, ...bot.reply(message) }; };
for (const [message, part] of [
  ["there is a burning smell", "breaker and leave it off"], ["the breaker keeps tripping", "breaker and leave it off"], ["aircon isn’t cold", "filters or coils"], ["it won't turn on", "control board"],
  ["water dripping inside", "drain line"], ["it's very noisy", "loose panel"], ["how much is cleaning", "depends on the type"], ["how much is a repair", "₱1,500"], ["how much", "no fixed price list"],
  ["do you service york", "do not service York"], ["how do I pay", "GCash or bank transfer"], ["what is your gcash number", "never gives out a payment number"], ["do you go to cavite", "only work in Metro Manila"],
  ["do you work in Las Pinas", "Las Piñas"], ["can you come tomorrow", "confirm the schedule"], ["are you a robot", "not a person"], ["can I get a discount", "several units"], ["is there a warranty", "factory warranty"],
  ["my aircon gave me a shock", "breaker and leave it off"], ["mainit yung plug ng aircon", "breaker and leave it off"], ["I have a trip tomorrow, can we book Friday?", "confirm the schedule"],
  ["how much is cleaning in Bulacan", "only work in Metro Manila"], ["do you service Cavite", "only work in Metro Manila"], ["do you service Makati", "Yes, we work in Makati"], ["do you service samsung", "most brands"],
  ["how much is cleaning per unit", "depends on the type"], ["I need a freon recharge", "low freon"], ["I want to start a maintenance contract", "scheduled cleaning"], ["can I pay by bank transfer", "GCash or bank transfer"],
  ["tulong po", "Hello"], ["the fan is not moving", "control board"], ["my brand new aircon has an error", "find the fault"], ["do you have fixed rates", "no fixed price list"], ["my aircon is less cold now", "filters or coils"],
  ["sounds good, thanks", "welcome"], ["no problem, thanks", "welcome"], ["is the check-up deducted from the bill", "take it off the bill"], ["do I pay 1500 if I don't repair", "you pay only the ₱1,500"],
  ["how long is the warranty", "factory warranty"], ["how long does cleaning take", "depends on the unit and the job"], ["do you fix refrigerators", "only work on aircons"], ["cancel my booking", "cannot see your request"],
  ["I bought it on shopee", "ask us about that one directly"], ["how often should I clean it", "depends"], ["good morning", "Hello"], ["no", "here if you need"], ["what is the capital of France", "-"],
]) assert.ok(part === "-" ? !chat(message).text : chat(message).text?.includes(part), `chat, "${message}": ${chat(message).text}`);
assert(chat("hindi po lumalamig aircon namin", true).text.includes("marumi ang filter"));
const job = chat("magkano po palinis ng 3 units split type 1.5hp qc", true).ask;
assert.deepStrictEqual(job, { service: "Cleaning", type: "Split", city: "Quezon City", hp: "1.5 HP", units: "3", kind: "quote" });
for (const [field, list] of [["service", "services"], ["type", "types"], ["city", "cities"], ["hp", "horsepower"]]) assert(CONFIG[list].includes(job[field]));
for (const [message, hp] of [["1 1/2 hp split", "1.5 HP"], ["12 hp ducted", "3 HP or more"]]) assert.strictEqual(chat(message).ask.hp, hp, message);
assert(!chat("can I pay by bank transfer").bot.ctx.known.service);
const { bot } = chat("not cold"); // "yes" after an offer opens the form with what is known
assert.strictEqual(bot.reply("yes").ask.service, "Check-up");
assert(chat("talk to a person").text.includes("the form on this page")); // no contact details yet: the form
assert(chat("talk to a person", false, { ...CONFIG, phone: "0917 000 0000" }).text.includes("Call or text: 0917 000 0000"));

// The only price the chat knows is the check-up fee, and it gives out no link or number of its own.
const answers = fs.readFileSync("bot.js", "utf8").split("const ANSWERS = [")[1].split("const cityAnswer")[0];
assert.deepStrictEqual([...new Set(answers.match(/₱[\d,]+/g))], ["₱1,500"]);
assert(!/https?:|www\.|\d{4}/.test(answers.replace(/₱1,500/g, "")));

// What the online translator may not change.
for (const [english, translated, good] of [["A check-up is ₱1,500.", "점검은 ₱1,500입니다.", true], ["one visit", "1回の訪問", true], ["A check-up is ₱1,500.", "점검은 ₱500입니다.", false],
  ["You can pay by GCash.", "GCash 0917 123 4567", false], ["Use the form.", "Visit evil.com", false], ["Use the form.", "https://x", false], ["Use the form.", "ｅｖｉｌ．ｃｏｍ", false]])
  assert.strictEqual(safeTranslation(english, translated), good, translated);

const today = "2026-12-18";
const quote = { kind: "quote", service: "Cleaning", type: "Split", brand: "", hp: "1 HP", units: "2", problem: "", city: "Makati", name: "Ana Dela Cruz", mobile: "0917 000 0000", email: "" };
const visit = { ...quote, kind: "visit", service: "Repair", address: "Street, Barangay", floor: "3", date: "2026-12-20", time: "Morning", email: "ana@example.com" };
const ok = d => { const v = S.validate(d, today); assert(v.request, JSON.stringify(v)); return v.request; };
const bad = (d, why) => assert(S.validate(d, today).error, `accepted: ${why}`);

assert.strictEqual(ok(quote).kind, "Quote");
assert.strictEqual(ok({ ...quote, address: "x", date: "junk" }).address, ""); // a quote keeps no address
assert.strictEqual(ok(visit).date, "2026-12-20");
ok({ ...visit, date: today });
ok({ ...quote, name: "Niño Peñaflor Jr." });

bad({}, "nothing");
bad({ ...quote, service: "Hacking" }, "unknown service");
bad({ ...quote, city: "Cebu" }, "city outside Metro Manila");
for (const units of ["0", "-1", "1.5", "999", "x"]) bad({ ...quote, units }, `units ${units}`);
ok({ ...quote, name: "J&T Branch 3" }); // a business may ask too
bad({ ...quote, name: "123" }, "a name without letters");
for (const mobile of ["call me", "-------", "123", "1".repeat(14)]) bad({ ...quote, mobile }, `mobile ${mobile}`);
ok({ ...quote, mobile: "+63 (917) 000-0000" });
ok({ ...quote, mobile: "8123 4567" });
bad({ ...quote, email: "a@b.com,victim@c.com" }, "two email addresses");
bad({ ...quote, email: "=hyperlink(a1)@x.co" }, "a formula as an email address");
for (const date of ["2026-12-17", "2026-02-30", "2027-12-19", "", "soon"]) bad({ ...visit, date }, `date ${date}`);
bad({ ...visit, address: " " }, "visit without an address");

// Nothing a stranger types can run as a formula.
const attack = ok({ ...visit, problem: "= =IMPORTXML(1)", brand: "+cmd", address: "@SUM(1)", name: "=A1" });
assert.deepStrictEqual([attack.problem, attack.brand, attack.address, attack.name], ["IMPORTXML(1)", "cmd", "SUM(1)", "A1"]);
assert(S.ownerEmail(attack).body.includes("Mobile: 0917 000 0000"));

// The whole script against a pretend Google.
const rows = [], mails = [], props = {};
const cell = { setValues: v => (rows.push(v[0]), cell), setFontWeight: () => cell, setDataValidation: () => cell, getValue: () => "owner@example.com" };
const rule = { requireValueInList: () => rule, build: () => rule };
Object.assign(globalThis, {
  SpreadsheetApp: { newDataValidation: () => rule, getActive: () => ({ getSheetByName: () => ({ insertRowBefore() {}, getRange: () => cell }) }) },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] ?? null, setProperties: o => Object.assign(props, o) }) },
  Utilities: { formatDate: () => today }, MailApp: { sendEmail: m => mails.push(m) }, LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  ContentService: { createTextOutput: s => ({ setMimeType: () => JSON.parse(s) }), MimeType: {} },
});
const post = body => S.doPost({ postData: { contents: typeof body === "string" ? body : JSON.stringify(body) } });
assert.deepStrictEqual(post(visit), { ok: true });
assert.strictEqual(rows[0].length, S.COLUMNS.length);
assert.strictEqual(rows[0][S.COLUMNS.indexOf("Mobile")], "'0917 000 0000");
assert.deepStrictEqual(mails.map(m => m.to), ["owner@example.com"]); // the customer is never emailed
for (let i = 0; i < 4; i++) assert.deepStrictEqual(post(quote), { ok: true });
assert.strictEqual(post({ ...quote, mobile: "+63 917 000 0000" }).ok, false); // the sixth from one phone in a day
assert.strictEqual(mails.length, 5);
assert.strictEqual(post("x".repeat(5001)).ok, false);
const error = console.error; console.error = () => {};
MailApp.sendEmail = () => { throw new Error("quota"); };
assert.deepStrictEqual(post({ ...quote, mobile: "0918 000 0000" }), { ok: true }); // saved, even if the email to the owner fails
assert.strictEqual(post("{broken").ok, false);
console.error = error;

console.log("All checks pass.");
const missing = [
  html.includes("Business name") && "the business name (replace \"Business name\" in index.html, privacy.html, 404.html and backend/booking-script.js)",
  !CONFIG.phone && "a phone number", !CONFIG.messenger && "the Facebook page", !CONFIG.email && "an email address", !CONFIG.bookingEndpoint && "the Google script's web address",
].filter(Boolean);
if (missing.length) console.log(`NOT READY TO GO LIVE. Still missing:\n- ${missing.join("\n- ")}`);
