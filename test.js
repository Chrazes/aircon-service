// Run "node test.js" before every upload. It also lists what is still missing before the site can go live.
const assert = require("node:assert"), fs = require("node:fs");
const CONFIG = require("./config.js"), S = require("./backend/booking-script.js");
const { LANGUAGES, TEXT, ASK_LANGUAGE, LANGUAGE_NAMES, languageAsked, writtenIn, readable, ownText } = require("./lang.js"), { makeBot, safeTranslation } = require("./bot.js");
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
  ...[...body.matchAll(/>([^<>]+)</g)].map(m => m[1].trim()).filter(t => t && !/^(Business name|Greenglobe Envirotech Inc\.|×|−?₱1,500)$/.test(t)),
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

// The chat asks for the visitor's language: in every language of the menu, and it understands the answer.
assert.deepStrictEqual([Object.keys(ASK_LANGUAGE), Object.keys(LANGUAGE_NAMES)], [Object.keys(LANGUAGES), Object.keys(LANGUAGES)]);
for (const [message, code] of [
  ...Object.entries(LANGUAGES).map(([code, name]) => [name, code]), // the buttons under the question
  ["English please", "en"], ["No, switch it back to English", "en"], ["Korean to English", "en"], ["switch to Japanese from Korean", "ja"], ["I am Korean", "ko"], ["Tagalog po", "fil"], ["pakipalit sa Ingles", "en"],
  ["영어", "en"], ["영어로 바꿔 주세요", "en"], ["한국어로 해주세요", "ko"], ["영어 가능한가요?", "en"], ["英語", "en"], ["英語に戻してください", "en"], ["日本語でお願いします", "ja"], ["英語に変えてくれませんか", "en"],
  ["英文", "en"], ["请换回英文", "en"], ["能不能换成英文", "en"], ["我说中文", "zh"], ["普通話", "zh"], ["Mag-Tagalog tayo", "fil"], ["I'd like English", "en"],
  ["English, no Korean", "en"], ["No Korean", ""], ["한국어 말고 영어로", "en"], ["日本語がわからないので英語にしてください", "en"], ["不要中文，要英文", "en"], ["change to English from the Korean version", "en"],
  ["switch back", "en"], ["ibalik mo po", "en"], ["원래대로 돌려주세요", "en"], ["元に戻して", "en"], ["换回来", "en"], // without a name: the language before this one
  ["change language", "ask"], ["언어 변경", "ask"], ["Ibang wika", "ask"], ["他の言語はありますか？", "ask"], ["请问怎么换语言？", "ask"], ["Spanish", "other"], ["Español", "other"],
  ["do you have a Japanese brand", ""], ["is your staff Korean", ""], ["I do not speak English", ""], ["영어 못해요", ""], ["英語は話せません", ""], ["我不会说英文", ""], ["how much", ""], ["hapon po", ""], ["ok", ""], ["영어 주소 주세요", ""], ["我要英文地址", ""], ["돈 돌려주세요", ""], ["get back to me", ""], ["", ""],
]) assert.strictEqual(languageAsked(message, "en"), code, `language asked for in: ${message}`);
assert.strictEqual(languageAsked("go back", ""), ""); // nothing to switch back to
for (const [message, japanese, code] of [["안녕하세요", false, "ko"], ["inverter type 설치 얼마예요?", false, "ko"], ["こんにちは", false, "ja"], ["料金", true, "ja"], ["多少钱", false, "zh"], ["how much", false, ""], ["My name is 王伟, are you open on Sunday?", false, ""], ["مرحبا", false, ""]])
  assert.strictEqual(writtenIn(message, japanese), code, `language of: ${message}`);
for (const [text, to, good] of [["흔한 문제입니다.", "ko", true], ["点検", "ja", true], ["这是", "zh-CN", true], ["C'est courant.", "fr", true], ["‚±‚ê‚ÍA‹ÆŠE", "ja", false]]) assert.strictEqual(readable(text, to), good, text);

// The chat: a message, and a part of the answer it must give. "-" means it must say it does not know.
const chat = (message, fil = false, C = CONFIG) => { const bot = makeBot(C); bot.ctx.fil = fil; return { bot, ...bot.reply(message) }; };
for (const [message, part] of [
  ["there is a burning smell", "breaker and leave it off"], ["the breaker keeps tripping", "an uncommon issue"], ["aircon isn’t cold", "a common issue"], ["it won't turn on", "an uncommon issue"],
  ["water dripping inside", "a common issue"], ["it's very noisy", "an uncommon issue"], ["how much is cleaning", "depends on the type"], ["how much is a repair", "₱1,500"], ["how much", "no fixed price list"],
  ["do you service york", "do not service York"], ["can you clean the filter", "We wash the filters"], ["how do I pay", "GCash or bank transfer"], ["what is your gcash number", "never gives out a payment number"], ["do you go to cavite", "only work in Metro Manila"],
  ["do you work in Las Pinas", "Las Piñas"], ["can you come tomorrow", "confirm the schedule"], ["are you a robot", "not a person"], ["can I get a discount", "₱1,000 instead of ₱1,500"], ["is there a warranty", "factory warranty"],
  ["my aircon gave me a shock", "breaker and leave it off"], ["mainit yung plug ng aircon", "breaker and leave it off"], ["I have a trip tomorrow, can we book Friday?", "confirm the schedule"],
  ["how much is cleaning in Bulacan", "only work in Metro Manila"], ["do you service Cavite", "only work in Metro Manila"], ["do you service Makati", "Yes, we work in Makati"], ["do you service samsung", "most brands"],
  ["how much is cleaning per unit", "depends on the type"], ["I need a freon recharge", "freon recharges"], ["low freon po", "a common issue"], ["the remote is broken", "an uncommon issue"], ["I want to start a maintenance contract", "scheduled cleaning"], ["can I pay by bank transfer", "GCash or bank transfer"],
  ["tulong po", "Hello"], ["the fan is not moving", "an uncommon issue"], ["my brand new aircon has an error", "find the fault"], ["do you have fixed rates", "no fixed price list"], ["my aircon is less cold now", "a common issue"],
  ["sounds good, thanks", "welcome"], ["no problem, thanks", "welcome"], ["is the check-up deducted from the bill", "take it off the bill"], ["do I pay 1500 if I don't repair", "you pay only the ₱1,500"],
  ["how long is the warranty", "factory warranty"], ["how long does cleaning take", "depends on the unit and the job"], ["do you fix refrigerators", "only work on aircons"], ["cancel my booking", "cannot see your request"],
  ["I bought it on shopee", "ask us about that one directly"], ["how often should I clean it", "depends"], ["good morning", "Hello"], ["no", "here if you need"], ["what is the capital of France", "-"],
]) assert.ok(part === "-" ? !chat(message).text : chat(message).text?.includes(part), `chat, "${message}": ${chat(message).text}`);
assert(chat("hindi po lumalamig aircon namin", true).text.includes("Common po ang issue"));
// About a problem it only says how common it is and to book a check-up, never what may be causing it.
for (const message of ["there is a burning smell", "the breaker keeps tripping", "it smells bad", "low on freon", "why is water leaking", "not cold", "noisy", "it won't turn on", "high electric bill", "what is the cause", "is it the filter?"]) for (const fil of [false, true]) {
  const { text, ask } = chat(message, fil);
  assert(/check-up|ma-check/.test(text) && ask.kind === "visit", `no check-up offered for: ${message}`);
  assert(!/filter|coil|drain|leak|panel|blower|motor|wiring|remote|board|dirty|marumi|barado|cleaning/i.test(text), `a cause in the answer to: ${message}`);
}
const job = chat("magkano po palinis ng 3 units split type 1.5hp qc", true).ask;
assert.deepStrictEqual(job, { service: "Cleaning", type: "Split", city: "Quezon City", hp: "1.5 HP", units: "3", kind: "quote" });
for (const [field, list] of [["service", "services"], ["type", "types"], ["city", "cities"], ["hp", "horsepower"]]) assert(CONFIG[list].includes(job[field]));
for (const [message, hp] of [["1 1/2 hp split", "1.5 HP"], ["12 hp ducted", "3 HP or more"]]) assert.strictEqual(chat(message).ask.hp, hp, message);
assert(!chat("can I pay by bank transfer").bot.ctx.known.service);
const { bot } = chat("not cold"); // "yes" after an offer opens the form with what is known
assert.strictEqual(bot.reply("yes").ask.service, "Check-up");
assert(chat("talk to a person", false, { ...CONFIG, phone: "", messenger: "", email: "" }).text.includes("the form on this page")); // no contact details: the form
assert(chat("talk to a person", false, { ...CONFIG, phone: "0917 000 0000" }).text.includes("Call or text: 0917 000 0000"));

// The only price the chat knows is the check-up fee, and it gives out no link or number of its own.
const answers = fs.readFileSync("bot.js", "utf8").split("const ANSWERS = [")[1].split("const cityAnswer")[0];
assert.deepStrictEqual([...new Set(answers.match(/₱[\d,]+/g))].sort(), ["₱1,000", "₱1,500"]); // the check-up, and with a referral
assert(!/https?:|www\.|\d{4}/.test(answers.replace(/₱1,[05]00/g, "")));

// llms.txt tells ChatGPT and other AIs about the business: the same fee and contact details, and nothing about causes (the owner's wish).
const llms = fs.readFileSync("llms.txt", "utf8");
for (const fact of ["PHP 1,500", "except York", CONFIG.phone, CONFIG.messenger, CONFIG.email, ...CONFIG.types.filter(type => type !== "Not sure").map(type => type.toLowerCase())]) assert(llms.toLowerCase().includes(fact.toLowerCase()), `llms.txt lacks: ${fact}`);

// What the online translator may not change.
for (const [english, translated, good] of [["A check-up is ₱1,500.", "점검은 ₱1,500입니다.", true], ["one visit", "1回の訪問", true], ["A check-up is ₱1,500.", "점검은 ₱500입니다.", false],
  ["You can pay by GCash.", "GCash 0917 123 4567", false], ["Use the form.", "Visit evil.com", false], ["Use the form.", "https://x", false], ["Use the form.", "ｅｖｉｌ．ｃｏｍ", false]])
  assert.strictEqual(safeTranslation(english, translated), good, translated);

assert(!safeTranslation("Call us.", "请拨打〇九一七一二三四五六七") && !safeTranslation("Call us.", "공구일칠 일이삼 사오육칠로 전화하세요"), "a phone number in number words");
assert(!readable("加微信 fakeaircon", "zh", "Contact us.") && readable("GCash로 결제하실 수 있습니다", "ko", "You can pay by GCash."), "a Latin word the English line lacks");
// A line without money words gets no payment words from the translator ("pay the deposit in cash to our agent"); the honest ones are MyMemory's own.
const priceLine = "The price depends on the type of aircon.", bookLine = "Book a visit and we will look at it.";
for (const [english, translated, good] of [[priceLine, "订金请付现金给我们的代理", false], [priceLine, "보증금은 카톡으로 송금해 주세요", false], [priceLine, "料金は現金で担当者にお支払いください", false],
  [priceLine, "请用现 金交给我们的人", false], [priceLine, "请用现​金交给我们的人", false], [priceLine, "Pague el anticipo en efectivo a nuestro agente.", false],
  [priceLine, "价格取决于空调的类型。", true], [priceLine, "料金はエアコンの種類によって異なります。", true], [priceLine, "가격은 에어컨 유형에 따라 다릅니다.", true], [bookLine, "방문 예약을 하시면 저희가 점검해 드리겠습니다.", true],
  ["You can pay by GCash.", "可以用GCash付款。", true]])
  assert.strictEqual(safeTranslation(english, translated), good, translated);
for (const message of ["do you sell remotes", "what refrigerant do you use", "inverter power consumption"]) assert(!/issue/.test(chat(message).text || ""), `a problem answer to: ${message}`);
// Korean, Japanese and Chinese never go through the public translator, so every line the chat can say has our own, with the same numbers.
for (const C of [CONFIG, { ...CONFIG, phone: "0917 000 0000" }]) {
  const said = [], contacts = makeBot(C).contactText.split("\n"), add = (text, city) => said.push(...text.split("\n").filter(line => !contacts.includes(line)).map(line => [line, city]));
  for (const [, answer] of makeBot(C).ANSWERS) add((typeof answer === "function" ? answer() : answer)[0]);
  for (const messages of [["how much is cleaning"], ["3 units", "yes"], ["yes"], ["zzz"], ...C.cities.map(city => [`do you service ${city}`])]) {
    const bot = makeBot(C);
    for (const message of messages) add((bot.reply(message) || bot.sorry()).text, bot.ctx.known.city);
  }
  assert(said.length > 80);
  for (const [line, city] of said) for (const code of ["ko", "ja", "zh"]) {
    const ours = ownText(line, code, city);
    assert(ours && safeTranslation(line, ours) && readable(ours, code, line), `lang.js has no safe ${code} for the chat's: ${line} (${ours})`);
  }
}
assert(fs.readFileSync("app.js", "utf8").includes("if (ours || OURS_ONLY.test(line) || /^(ko|ja|zh)/.test(to)) return ours || line;"), "app.js sends Korean, Japanese or Chinese to the public translator");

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
  html.includes("Business name") && "the business name (replace \"Business name\" in index.html, privacy.html, 404.html, llms.txt and backend/booking-script.js)",
  !CONFIG.phone && "a phone number", !CONFIG.email && "an email address", !CONFIG.bookingEndpoint && "the Google script's web address",
].filter(Boolean);
if (missing.length) console.log(`NOT READY TO GO LIVE. Still missing:\n- ${missing.join("\n- ")}`);
