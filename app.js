if (top !== self) document.documentElement.hidden = true; // another site showing this page in a frame (clickjacking): show nothing. GitHub Pages cannot send frame-ancestors.
const $ = id => document.getElementById(id);
const form = $("request-form"), visitFields = $("visit-fields");
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Manila" }).format(new Date()); // YYYY-MM-DD

// ---- language: the one picked in the menu at the top of the page. The translations are in lang.js ----

let lang = "en";
try { lang = localStorage.getItem("lang") || lang; } catch {} // the browser may have storage switched off
if (!Object.keys(LANGUAGES).includes(lang)) lang = "en"; // not LANGUAGES[lang]: "constructor" would pass
let before = lang === "en" ? "" : "en"; // the language to go back to when a visitor tells the chat "switch back"
const left = new Set(); // the languages the visitor switched away from: writing in one does not switch the website back to it
const T = text => TEXT[text]?.[lang] || text; // a text that is not in lang.js stays as it is

// The texts written in index.html, with its alt texts, labels and hints. The English is remembered, so the page can switch back.
const english = new WeakMap();
function translateStatic() {
  const nodes = ["alt", "aria-label", "placeholder"].flatMap(name => [...document.querySelectorAll(`[${name}]`)].map(el => el.getAttributeNode(name)));
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) if (!walker.currentNode.parentElement.closest("#chat-log, option[value]:not([value=''])")) nodes.push(walker.currentNode); // chat messages stay as they were said
  for (const node of nodes) {
    const raw = english.get(node) ?? node.nodeValue, text = raw.replace(/\u2060/g, "").trim(); // index.html keeps "check-up" on one line with an invisible joiner
    if (!TEXT[text]) continue;
    english.set(node, raw);
    node.nodeValue = lang === "en" ? raw : raw.replace(/\S(.*\S)?/s, () => T(text));
  }
}

// ---- the request form ----

const lists = [["service", CONFIG.services], ["type", CONFIG.types], ["hp", CONFIG.horsepower], ["city", CONFIG.cities], ["time", CONFIG.times]];
for (const [field, list] of lists) form[field].append(...list.map(v => new Option(v, v)));
form.date.min = today;
form.date.max = `${Number(today.slice(0, 4)) + 1}${today.slice(4).replace("-02-29", "-02-28")}`;

function update() {
  const visit = form.kind.value === "visit";
  visitFields.hidden = visitFields.disabled = !visit; // a disabled fieldset is neither checked nor sent
  $("fee-note").textContent = CONFIG.feeServices.includes(form.service.value) ? T("A check-up is ₱1,500, and we take it off the bill if you go ahead with the repair.") : "";
  $("submit").textContent = visit ? T("Request a visit") : T("Request a quote");
}
form.addEventListener("change", update);

// Links that fill in the form: data-kind, data-service and so on name the choice. The chat's buttons work the same way.
document.addEventListener("click", e => {
  const link = e.target.closest("a[href='#request']");
  if (!link) return;
  for (const field of ["kind", "service", "type", "city", "hp", "units"]) if (link.dataset[field]) form[field].value = link.dataset[field];
  update();
  toggleChat(false, false); // the open chat would cover the form
});

// ---- contact details ----

const channels = channelsOf(CONFIG), digits = CONFIG.phone.replace(/[^\d+]/g, "");
function renderContacts() {
  for (const list of document.querySelectorAll(".contacts")) list.replaceChildren(...channels.map(([label, text, href]) => {
    const li = document.createElement("li"), a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    if (href.startsWith("https")) Object.assign(a, { target: "_blank", rel: "noopener" });
    li.append(`${T(label)} `, a);
    return li;
  }));
}

// ---- sending ----

// Gives up after a while. (AbortSignal.timeout is missing on older iPhones.)
function fetchJson(url, body, ms) {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), ms);
  return fetch(url, { method: "POST", body, signal: stop.signal }).then(res => res.json()).finally(() => clearTimeout(timer));
}

// What the customer sends by hand. It goes to the owner, so it stays in English.
const summary = r => [
  r.kind === "visit" ? "Aircon visit request" : "Aircon quote request",
  ["Service", r.service], ["Aircon type", r.type], ["Brand", r.brand], ["Horsepower", r.hp], ["Units", r.units], ["Details", r.problem],
  ["City", r.city], ["Address", r.address], ["Floor", r.floor], ["Date", r.date], ["Time", r.time],
  ["Name", r.name], ["Mobile", r.mobile], ["Email", r.email],
].filter(l => typeof l === "string" || l[1]).map(l => typeof l === "string" ? l : l.join(": ")).join("\n");

function show(id) {
  for (const box of ["sent", "by-hand"]) $(box).hidden = box !== id;
  $(id).focus();
}

function showByHand(r, title = "Your request is not sent yet") {
  const text = summary(r), enc = encodeURIComponent(text);
  $("by-hand-text").textContent = text;
  const setLink = (id, href) => { $(id).hidden = !href; if (href) $(id).href = href; };
  setLink("by-messenger", CONFIG.messenger && `https://m.me/${CONFIG.messenger}?text=${enc}`);
  setLink("by-text", CONFIG.phone && `sms:${digits}?body=${enc}`);
  setLink("by-email", CONFIG.email && `mailto:${CONFIG.email}?subject=${encodeURIComponent(text.split("\n")[0])}&body=${enc}`);
  $("by-hand-title").textContent = T(title);
  $("by-hand-lead").textContent = channels.length
    ? T("Send it to us one of these ways.")
    : T("This website is not connected to an inbox yet, so nothing was sent.");
  $("copied").textContent = "";
  show("by-hand");
}

const copy = () => navigator.clipboard?.writeText($("by-hand-text").textContent).then(() => { $("copied").textContent = T("Copied. Paste it into your message."); }, () => {});
$("by-copy").addEventListener("click", copy);
$("by-messenger").addEventListener("click", copy); // Messenger does not always keep the pre-filled text

form.addEventListener("submit", async e => {
  e.preventDefault();
  const r = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
  $("form-error").textContent = "";
  $("sent").hidden = $("by-hand").hidden = true;
  if (!CONFIG.bookingEndpoint) return showByHand(r);
  const button = $("submit");
  button.disabled = true;
  button.textContent = T("Sending…");
  try {
    // No JSON content type on purpose: it would make the browser ask Google's server for permission first, and that request is refused.
    const answer = await fetchJson(CONFIG.bookingEndpoint, JSON.stringify(r), 40000);
    if (answer.ok) { form.reset(); update(); return show("sent"); }
    if (answer.error) { $("form-error").textContent = T(answer.error); return; }
    showByHand(r);
  } catch { showByHand(r, "We could not confirm that your request was sent"); } // no answer from the script: the customer sends it by hand
  finally { button.disabled = false; update(); }
});

// ---- chat: the answers are in bot.js ----

const bot = makeBot(CONFIG), { ctx } = bot, log = $("chat-log");
const HOME = /^(en|tl|fil)\b/i; // the languages the bot answers by itself
const OTHER_SCRIPT = /[^\P{L}\p{Script=Latin}]/u; // a letter outside the Latin alphabet: Korean, Japanese, Chinese, Arabic, Russian…

function say(text, who) {
  const p = document.createElement("p");
  p.className = who;
  p.dir = "auto"; // Arabic and Hebrew read from right to left
  p.textContent = text;
  log.append(p);
  log.scrollTop = p.offsetTop - log.offsetTop - 10; // the start of the new message, so a long one is not cut off at the top
  return p;
}

// The button under an answer. It shows what it will fill in on the form, like "Get a quote: Cleaning, Split, Makati".
function formLink(ask) {
  const word = text => TEXT[text]?.[ctx.fil ? "fil" : ctx.lang.slice(0, 2)] || text; // the chat's language can differ from the page's
  const a = document.createElement("a"), chosen = [ask.service, ask.type, ask.hp, ask.city].filter(Boolean).map(word).join(", ");
  a.href = "#request";
  a.className = "btn";
  Object.assign(a.dataset, ask);
  a.textContent = word(ask.kind === "visit" ? "Request a visit" : "Get a quote") + (chosen && ": " + chosen);
  return a;
}

// MyMemory, a free online translator. Returns { text, lang }: the translation and the language the message was in, or null when it cannot help.
// shortcut: free use is about 5,000 characters a day per visitor and the wording is a machine's; for more or better, put a paid translator or AI behind the Google script.
async function translate(text, from, to) {
  try {
    const { responseStatus, responseData: d } = await fetchJson("https://api.mymemory.translated.net/get", new URLSearchParams({ q: text, langpair: `${from}|${to}` }), 8000);
    if (/DISTINCT LANGUAGES/.test(d.translatedText)) return { text, lang: to }; // its way of saying the message already is in English
    if (Number(responseStatus) === 200 && d.translatedText && !/^MYMEMORY WARNING/.test(d.translatedText)) return { text: d.translatedText, lang: d.detectedLanguage || to };
  } catch {} // offline, too slow or over the day's limit: the bot carries on in English
  return null;
}
// An answer, translated line by line (the translator only takes short texts). Korean, Japanese and Chinese get our own text, never the translator's.
// Contact details, and lines it cannot translate, stay as they are.
const translateAnswer = async (text, to) => (await Promise.all(text.split("\n").map(async line => {
  const ours = ownText(line, to.slice(0, 2), bot.ctx.known.city);
  if (ours || OURS_ONLY.test(line) || /^(ko|ja|zh)/.test(to)) return ours || line;
  const shown = !bot.contactText.split("\n").includes(line) && (await translate(line, "en", to))?.text;
  return shown && safeTranslation(line, shown) && readable(shown, to, line) ? shown : line;
}))).join("\n");

// question: the English behind one of the quick-question buttons, which needs no language guessing.
async function answer(text, question) {
  if (!question) {
    const asked = languageAsked(text, before), written = writtenIn(text, lang === "ja" || navigator.language.startsWith("ja"));
    if (asked === "ask") return askLanguage();
    if (asked === "other") return void (say(T("This website does not have that language, but you can write to me in it. I will answer through an online translator."), "bot").lang = lang);
    if (asked) return switchWebsite(asked, true);
    if (written && written !== lang && !left.has(written)) switchWebsite(written); // then the message is answered too
  }
  let out, p, translator = true; // translator: false when it has just failed, so the answer is not sent to it as well
  if (question) out = bot.reply(question) || bot.sorry();
  else {
    const t = text.toLowerCase(), letters = /\p{L}/u.test(text);
    const short = t.trim().split(/\s+/).length < 4, own = t.replace(SHARED, " "), page = lang;
    if (FILIPINO.test(short ? t : own)) ctx.fil = true; // answer in the language of the customer's last clear message
    else if (ENGLISH.test(t)) ctx.fil = false;
    const homeWords = FILIPINO.test(own) || ENGLISH.test(own) || AIRCON.test(own); // words that only English or Filipino has
    // English and Filipino messages are answered right here and are never sent to the translator.
    const home = !ctx.lang && !OTHER_SCRIPT.test(text) && (homeWords || short);
    out = home ? bot.reply(text) || (homeWords ? bot.sorry() : null) : null;
    if (!out) {
      p = say("…", "bot"); // the translator takes a moment
      const personal = /@|\d{7}/.test(text.replace(/[\s()+.-]/g, "")); // an email address or a phone number stays in this browser
      const tr = letters && !personal ? await translate(text, "autodetect", "en") : null;
      if (tr && lang === page) { // unless the customer has just picked another language in the menu
        // A short message is too little to tell its language ("hm po" comes back as German). So the chat only changes language on a message
        // in another alphabet, in the language of the customer's phone, or of four words or more without English or Filipino words.
        const sure = OTHER_SCRIPT.test(text) || tr.lang.slice(0, 2) === navigator.language.slice(0, 2)
          || !short && (HOME.test(tr.lang) || !homeWords);
        if (sure) ctx.lang = HOME.test(tr.lang) ? "" : tr.lang;
      }
      translator = !!tr || !letters;
      if (ctx.lang) ctx.fil = false;
      if (!home && !(ctx.lang && tr)) out = bot.reply(text); // English or Filipino after all, only numbers, or no translator
      if (!out && tr) out = bot.reply(tr.text); // the message in English
      out ||= bot.sorry();
    }
  }
  let shown = out.text;
  const to = ctx.lang;
  if (to && translator) {
    p ||= say("…", "bot");
    shown = await translateAnswer(out.text, to);
  }
  if (p) p.textContent = shown;
  else p = say(shown, "bot");
  p.lang = shown !== out.text ? to : ctx.fil ? "fil" : "en"; // so screen readers pronounce the answer properly
  if (out.ask) p.append(formLink(out.ask));
  log.scrollTop = p.offsetTop - log.offsetTop - 10;
}
let turn = Promise.resolve(); // answers come one at a time and in order, even when the customer types fast
function ask(text, question) {
  if (!text.trim()) return;
  say(text, "me");
  turn = turn.then(() => answer(text, question)).catch(console.error);
}

const hello = () => T("Hello! What is your aircon doing?");
const welcome = () => [hello(), "", T("Tell me the problem, or ask about our services, costs or a visit. I can fill in the request form for you."), "",
  T("You can write in any language. Other languages go through an online translator.")].join("\n");

// The question in every language, one line each.
const languageQuestion = () => Object.entries(ASK_LANGUAGE).map(([code, text]) => {
  const line = document.createElement("span");
  line.lang = code;
  line.textContent = text;
  return line;
});
// The question with a button for each language. A button is sent as the visitor's answer.
function askLanguage() {
  const p = say("", "bot"), buttons = document.createElement("span");
  buttons.className = "languages";
  buttons.setAttribute("role", "group");
  buttons.setAttribute("aria-label", ASK_LANGUAGE[lang]);
  for (const [code, name] of Object.entries(LANGUAGES)) {
    const button = document.createElement("button");
    button.type = "button";
    button.lang = code;
    button.textContent = name;
    button.onclick = () => ask(name);
    buttons.append(button);
  }
  p.append(...languageQuestion(), buttons);
  log.scrollTop = log.scrollHeight; // the buttons in view
}
// Switches the whole website from the chat, and says how to switch back.
function switchWebsite(code, asked) {
  setLanguage(code);
  say(T("This website is now in English. To change it, tell me the language you want, or use the language icon at the top of the page.") + (asked ? "\n" + T("How can I help you?") : ""), "bot").lang = lang;
}
// The first messages. Until the visitor writes, they are said again in a newly picked language.
function greet() {
  if (log.querySelector(".me")) return;
  log.replaceChildren();
  if (lang === "en") askLanguage(); // a visitor whose language is remembered is not asked again
  say(welcome(), "bot").lang = lang;
  log.scrollTop = 0;
}

function toggleChat(open, focus = true) {
  const was = !$("chat").hidden;
  $("chat").hidden = !open;
  $("chat-hello").hidden = true; // the greeting on phones has done its job
  $("chat-toggle").setAttribute("aria-expanded", open);
  if (open && !log.children.length) greet();
  if (focus && open !== was) (open ? $("chat-input") : $("chat-toggle")).focus();
}
$("chat-toggle").onclick = () => toggleChat($("chat").hidden);
$("chat-close").onclick = () => toggleChat(false);
$("chat").onkeydown = e => { if (e.key === "Escape") toggleChat(false); };
$("chat-chips").onclick = e => { const { q } = e.target.dataset; if (q) ask(T(q), q); };
$("chat-form").onsubmit = e => { e.preventDefault(); ask($("chat-input").value); $("chat-input").value = ""; };
$("chat-hello-open").onclick = () => toggleChat(true);
$("chat-hello-close").onclick = () => { $("chat-hello").hidden = true; $("chat-toggle").focus(); };

// ---- language menu ----

function setLanguage(code) {
  if (code !== lang) { before = lang; left.add(lang); }
  lang = $("lang").value = code;
  try { localStorage.setItem("lang", lang); } catch {} // remembered for the next visit
  document.documentElement.lang = lang;
  // The chat follows the page: Taglish answers on the Filipino page, answers through the translator on the others.
  ctx.fil = lang === "fil";
  ctx.lang = HOME.test(lang) ? "" : lang === "zh" ? "zh-CN" : lang;
  translateStatic();
  for (const [field] of lists) for (const option of form[field].options) if (option.value) option.textContent = T(option.value);
  renderContacts();
  update();
  $("chat-hello-open").replaceChildren(...(lang === "en" ? languageQuestion() : [hello()]));
  if (log.children.length) greet();
}
$("lang").append(...Object.entries(LANGUAGES).map(([code, name]) => new Option(name, code)));
$("lang").onchange = e => setLanguage(e.target.value);
setLanguage(lang);

// Computers get the open chat. Phones and tablets get a small greeting above the Chat button once they scroll, so it does not cover the first buttons.
if (matchMedia("(max-width: 900px)").matches) addEventListener("scroll", () => { $("chat-hello").hidden = log.children.length > 0; }, { once: true });
else toggleChat(true, false); // without focus, so the page does not jump to the chat's text box
