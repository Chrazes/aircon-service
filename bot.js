// The chat's answers: fixed replies picked by the words in a message, no AI. It understands English, Tagalog, Taglish and chat shorthand
// ("hm po", "ayaw lumamig"), and answers in Taglish when the customer writes in Tagalog. The page part of the chat is in app.js.
// It only says what the website says. What it does not know, it passes on to the owner.
// It never says what may be causing a problem (the owner's wish): only how common the problem is, and to book a check-up.

const channelsOf = C => [
  C.phone && ["Call or text", C.phone, `tel:${C.phone.replace(/[^\d+]/g, "")}`],
  C.messenger && ["Messenger", `facebook.com/${C.messenger}`, `https://m.me/${C.messenger}`],
  C.email && ["Email", C.email, `mailto:${C.email}`],
].filter(Boolean);

const FILIPINO = /\b(po|ba|ang|ng|sa|na|pa|hm|mgkno|mga|kung|para|bahay|tao|araw|kami|kayo|nyo|niyo|ninyo|namin|ko|magkano|ilan|ilang|pwede|pede|saan|kailan|kelan|meron|mayroon|wala|walang|opo|oo|hindi|di|salamat|bakit|lang|naman|yung|ano|anong|paano|pano|bukas|ngayon|magandang|kumusta|musta|sige|linggo|presyo|bayad|ayaw|sira|nasira|linis|palinis|kabit|pakabit|lipat|tubig|tulo|tumutulo|maingay|lumalamig|lumamig|malamig|mainit|umiinit|mabaho|amoy|gumagana|paayos|din|rin|dito|nga|pag|yan|daw)\b/;
const SHARED = /\b(para|sa|na|pa|lang|ano|di|do|is|we)\b/g; // words that Spanish, Portuguese, Italian, Dutch and others use too
const ENGLISH = /\b(the|is|are|how|what|when|where|do|does|can|could|we|you|your|my|please|there|have|has|not|much|many|thanks|thank)\b/;
const AIRCON = /\b(aircons?|leaking|cooling|cold|cleaning|repair|noisy|broken|price|need|want|with|for|and)\b/; // more English, in messages like "aircon leaking Makati asap"

// The chat's online translator learns from anyone, so a stranger could plant a false "translation" of one of the bot's answers there.
// A translated line with a link, or with a number its English line does not have (a GCash number, another price), is not shown.
// Up to three small numbers are fine: "one visit" becomes 1回.
const numbersIn = s => (s.normalize("NFKC").match(/\p{Nd}+(?:[.,\s]\p{Nd}{3})*(?!\p{Nd})/gu) || []).map(n => Number(n.replace(/[.,\s]/g, "")));
function safeTranslation(english, translated) {
  translated = translated.normalize("NFKC").replace(/\p{Cf}/gu, ""); // ｅｖｉｌ．ｃｏｍ is evil.com, and hidden characters go
  const known = numbersIn(english), extra = numbersIn(translated).filter(n => !known.includes(n));
  return extra.length <= 3 && extra.every(n => n <= 24) && !/https?:|www\.|@|\.[a-z]{2,}|[a-z\d]。[a-z]{2,}/i.test(translated) && !SPELLED.test(translated)
    && (OURS_ONLY.test(english) || !PAYMENT.test(translated.replace(/([\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])\s+(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])/gu, "$1"))); // 现 金 is 现金
}
const SPELLED = /(?:[〇零幺一二三四五六七八九两兩壹贰貳叁參肆伍陆陸柒捌玖][\s・、,，-]*){5}|(?:[공영일이삼사오육륙칠팔구][\s-]*){7}/u; // a phone number written in words: 〇九一七…
const OURS_ONLY = /₱|gcash|bank|\bpay|reach us/i; // lines about money or contacts: our own translation (CHAT_TEXT in lang.js) or English, never the public translator's
// Payment, bank and chat-app words. A translated line whose English has no money words may not have them: a planted line could tell visitors to pay
// an agent in cash. Words that honest translations of our lines use are left out: 定金 (in 固定金额, a flat price), 예약금 (in 예약금액), 라인 and ライン (online).
// shortcut: a word list, so other wording or a word spelled apart still gets through, in the languages the translator still serves (Korean, Japanese and
// Chinese have our own text for every line, CHAT_TEXT in lang.js). Our own text for another language would close it there.
const PAYMENT = new RegExp([
  /결제|송금|입금|이체|지불|계좌|통장|은행|현금|선금|선불|보증금|수수료|카톡|카카오|위챗|텔레그램|왓츠앱|알리페이|큐알|대리인|에이전트/, // Korean
  /振込|振り込|払込|払い込|振替|送金|入金|現金|口座|支払|しはらい|ふりこみ|前金|手付金|保証金|デポジット|手数料|銀行|代理|エージェント|カカオ|ウィーチャット|テレグラム|ワッツアップ|アリペイ|ペイペイ/, // Japanese
  /付款|支付|订金|訂金|押金|预付|預付|首付|收款|打款|现金|現金|转账|轉賬|轉帳|转帐|汇款|匯款|账户|帳戶|賬戶|帐户|账号|帳號|賬號|帐号|银行|銀行|保证金|保證金|手续费|手續費|代理|中介|微信|电报|電報|二维码|二維碼|扫码|掃碼/, // Chinese
  /en efectivo|anticipo|paiement|payer|virement|en espèces|acompte|arrhes|zahlung|bezahl|überweis|bargeld|kaution|konto|оплат|наличн|задаток|залог|реквизит|телеграм|вотсап|โอนเงิน|เงินสด|มัดจำ|bayar|tunai|rekening|uang muka|chuyển khoản|tiền mặt|thanh toán|đặt cọc|tiền cọc|tài khoản/, // Spanish, French, German, Russian, Thai, Indonesian, Vietnamese
].map(words => words.source).join("|").normalize("NFKC"), "iu"); // NFKC like the translation: มัดจำ changes

// What a message says about the job. It stays known for the rest of the chat and fills in the request form.
const SERVICE_WORDS = [
  ["Dismantling and relocation", /uninstall|dismantl|relocat|re-?install|^(?!.*(bank|\bpay|gcash|money)).*\btransfer|\bmov(e|ing) ((the|my|our|an?) )?(unit|aircon|ac)\b|\bmoving (house|to|out)\b|lipat|baklas|kalas|tanggal/],
  ["Maintenance contract", /maintenance|contract|kontrata|\bpms\b/],
  ["Freon recharge", /\bfr[ei]+on|refrigerant|recharge|refill|\bkarga/],
  ["Cleaning", /clean|linis|\bwash/],
  ["Installation", /\binstall(?!ment)|kabit|\bmount(ing)?\b/],
  ["Buying a unit", /\bbuy|bibili|bumili|pabili|for sale|(how much|\bhm|magkano|price|sell|avail).*(brand.?new|bagong (unit|aircon))|\bbenta|nagbebenta|\bsell/],
  ["Check-up", /check.?up|inspect|diagnos|patingin|pa-?check/],
  ["Repair", /repair|\bfix(ed|ing)?\b(?! (price|rate|cost|fee|sched))|\bsira|nasira|broken|paayos|kumpuni/],
];
const TYPE_WORDS = [["Window", /window/], ["Inverter", /inverter/], ["Cassette", /cas+et+e/], ["Ducted", /duct/], ["Floor-mounted", /floor.?(mounted|standing|type)|standing/], ["Split", /split/]];
const NEARBY = { qc: "Quezon City", cubao: "Quezon City", bgc: "Taguig", alabang: "Muntinlupa" };
const wordsFor = service => SERVICE_WORDS.find(([name]) => name === service)[1];
const plain = s => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[’‘]/g, "'").replace(/1[ -]?(1\/2|½)/g, "1.5"); // "Parañaque" = "paranaque"

function makeBot(C) {
  const contactText = channelsOf(C).map(([label, text]) => `${label}: ${text}`).join("\n");
  const ctx = { fil: false, lang: "", known: {}, asked: null }; // fil: answer in Taglish; lang: any other language; asked: the last button shown
  const L = (en, fil) => ctx.fil ? fil : en;
  const bullets = items => items.map(item => "• " + item).join("\n");
  const cities = [...C.cities.map(city => [plain(city), city]), ...Object.entries(NEARBY)];

  function learn(t) {
    const found = list => list.find(([, words]) => words.test(t))?.[0];
    const city = cities.find(([name]) => new RegExp(`\\b${name}\\b`).test(t.replace(/metro manila/g, "")))?.[1];
    const hp = Number(t.match(/(\d*\.?\d+)\s*hp\b/)?.[1]), units = Number(t.match(/\b(\d{1,3})\s*(?:units?|aircons?|acs?|pcs)\b/)?.[1]);
    const now = { service: found(SERVICE_WORDS), type: found(TYPE_WORDS), city, hp: hp >= 3 ? "3 HP or more" : C.horsepower.find(size => size === `${hp} HP`), units: units >= 1 && units <= 200 ? String(units) : "" };
    const said = Object.entries(now).filter(([, value]) => value);
    Object.assign(ctx.known, Object.fromEntries(said));
    return { ...now, any: said.length > 0 };
  }

  const REGULAR = ["The ₱1,500 check-up is for regular aircons. VRF and chilled-water systems cost more, so we quote them.",
    "Para po sa regular na aircon ang ₱1,500 na check-up. Mas mahal po ang VRF at chilled-water system, kaya kino-quote namin ang mga iyon."];
  const FEE = ["A check-up is ₱1,500. We look at the unit, then tell you what is wrong and what the repair costs. If you go ahead, we take the ₱1,500 off the bill.\n" + REGULAR[0],
    "₱1,500 po ang check-up. Titingnan namin ang unit, tapos sasabihin namin kung ano ang sira at magkano ang repair. Kung itutuloy ninyo, ibabawas namin ang ₱1,500 sa bill.\n" + REGULAR[1]];
  const PRICES = {
    "Check-up": FEE, "Repair": FEE,
    "Cleaning": ["The price of a cleaning depends on the type of aircon. Tell us the type and how many units, and we will send you a quote.",
      "Depende po sa type ng aircon ang presyo ng cleaning. Sabihin po ninyo ang type at kung ilang unit, at padadalhan namin kayo ng quote."],
  };
  const price = () => PRICES[ctx.known.service] || [
    "Every job is quoted, so we have no fixed price list. Tell us about the unit and we will send you a quote.\nFor a repair we start with a ₱1,500 check-up, and we take it off the bill if you go ahead.",
    "Naka-quote po ang bawat trabaho, kaya wala kaming fixed na price list. Ikuwento po ninyo ang tungkol sa unit at padadalhan namin kayo ng quote.\nSa repair po, nagsisimula kami sa ₱1,500 na check-up, at ibinabawas namin ito sa bill kung itutuloy ninyo."];
  const reachUs = contactText ? ["You can reach us here:\n" + contactText, "Pwede po ninyo kaming ma-contact dito:\n" + contactText]
    : ["Please send us a message with the form on this page. We will get back to you.", "Mag-message po kayo sa amin gamit ang form sa page na ito. Sasagutin po namin kayo."];
  const CHECK = ["To know exactly what is wrong, the unit needs a proper check-up. Book a visit and we will look at it.",
    "Para malaman ang totoong sira, kailangan pong ma-check nang maayos ang unit. Mag-book po ng visit at titingnan namin."];
  const COMMON = ["This is a common issue.", "Common po ang issue na ito."], UNCOMMON = ["This is an uncommon issue.", "Hindi po gaanong common ang issue na ito."], RARE = ["This is a rare issue.", "Bihira po ang issue na ito."];
  const SWITCH_OFF = ["Please switch the aircon off at the breaker and leave it off until it is checked.", "Patayin po muna ang aircon sa breaker, at huwag buksan hanggang hindi pa nache-check."];
  const join = (...parts) => [0, 1].map(i => parts.map(part => part[i]).join("\n")); // [English, Taglish]
  const visit = service => ({ kind: "visit", ...(service && { service }) }), quote = service => ({ kind: "quote", ...(service && { service }) });

  // Each line: [words in the message, [the answer in English, the answer in Taglish] or a function that gives them, what the button under it fills in].
  // The first line that matches wins, so danger comes first and general words come last.
  const ANSWERS = [
    [/burn|smok|spark|\bfire\b|sunog|usok|grounded|nakuryente|short.?circuit|\bshock|sumabog|pumutok|explo|melt|(mainit|\bhot|natunaw|umiinit).{0,14}(plug|wire|cord|outlet|saksakan)|delikado|(safe|ligtas).{0,14}(use|run|turn|gamitin|buksan)/,
      join(SWITCH_OFF, RARE, CHECK), visit("Check-up")],
    [/\btrip(s|ped|ping)\b|nagti-?trip|^(?!.*(install|kabit|how much|magkano)).*breaker/, join(SWITCH_OFF, UNCOMMON, CHECK), visit("Check-up")],
    [/\byork\b/, ["Sorry, we do not service York. We work on most other brands.", "Pasensya na po, hindi kami nagse-service ng York. Karamihan po ng ibang brand ay ginagawa namin."]],
    [/refrigerator|\bfridge|\bref\b(?! ?(no|num|#))|freezer|washing machine|dryer|electric fan|bentilador|water heater|\btv\b/, ["We only work on aircons. For anything else, please ask us directly.", "Aircon lang po ang ginagawa namin. Sa iba pang gamit, itanong po sa amin mismo."]],
    [/cavite|laguna|bulacan|batangas|pampanga|antipolo|\brizal\b(?! (ave|st|park))|bacoor|imus|dasma|tagaytay|baguio|cebu|davao|iloilo|quezon province|province|probinsya/, ["Sorry, we only work in Metro Manila.", "Pasensya na po, sa Metro Manila lang kami."]],
    [/cancel|resched|\b(already|did you|status)\b.*(request|book|sen[dt]|receive)|\bnag-?(request|book|send|message)|na-?receive|natanggap|follow.?up/,
      () => [`This chat cannot see your request. ${reachUs[0]}`, `Hindi po nakikita ng chat na ito ang request ninyo. ${reachUs[1]}`]],
    [/warrant|garanti/, ["Units we sell carry the manufacturer's factory warranty. For any other warranty question, please ask us directly.", "May factory warranty po mula sa manufacturer ang mga unit na binebenta namin. Sa ibang tanong tungkol sa warranty, itanong po sa amin mismo."]],
    [/(bought|got it|purchased|binili|nabili).*(else|other|\biba|store|shop|mall|online|lazada|shopee)|(iba|shopee|lazada).*(binili|nabili)/,
      () => [`Please ask us about that one directly, and tell us the brand and the type.\n${reachUs[0]}`, `Itanong po ninyo iyan sa amin mismo, at sabihin ang brand at type.\n${reachUs[1]}`], quote()],
    [/how long|gaano ka(tagal|haba)|ilang (oras|araw|minuto)|how many (hours|days)/, ["That depends on the unit and the job. Please ask us when we confirm your schedule.", "Depende po sa unit at sa trabaho. Itanong po sa amin kapag iko-confirm na namin ang schedule ninyo."]],
    [/(1,?500|check.?up).*\b(per|each|kada|bawat)\b|\b(per|each|kada|bawat) unit.*(1,?500|check.?up)/, ["A check-up is ₱1,500. If you have several units, please ask us for the total.", "₱1,500 po ang check-up. Kung marami kayong unit, itanong po sa amin ang kabuuan."], visit("Check-up")],
    [/1,?500|deduct|ib?abawas|\bif (i|we) (do not|dont|don't|decide not) ?(to )?(go|proceed|repair|continue|push)|(hindi|di|ayaw).{0,12}(ituloy|itutuloy|tumuloy|magpa-?repair)/, ["A check-up is ₱1,500. If you go ahead with the repair, we take it off the bill. If not, you pay only the ₱1,500.",
      "₱1,500 po ang check-up. Kung itutuloy ninyo ang repair, ibabawas namin ito sa bill. Kung hindi, ₱1,500 lang po ang babayaran ninyo."], visit("Check-up")],
    [/second.?hand|2nd.?hand|\bused (unit|aircon)|trade.?in|(buy|bibili|binibili|bumibili).*(old|luma|sira)/, ["We sell new units. For used or old units, please ask us directly.", "Bagong unit po ang binebenta namin. Para sa luma o second-hand na unit, itanong po sa amin mismo."]],
    [/are you (a |an )?(bot|ai|robot|human|real|person)|\bbot\b|robot|chat ?gpt|tao (ka|ba|po)/,
      ["I am an auto-reply helper, not a person. I can answer common questions and fill in the request form for you.", "Auto-reply helper lang po ako, hindi tao. Kaya ko pong sumagot sa mga karaniwang tanong at punan ang request form para sa inyo."]],
    [/\bvrf\b|chiller|chilled|central(ized)? (air|aircon|ac|system)/, join(REGULAR, ["Tell us about the system and we will send you a quote.", "Ikuwento po ninyo ang tungkol sa system at padadalhan namin kayo ng quote."]), quote("Check-up")],
    [/\brefer|recommend|\bfriends?\b|kaibigan|screenshot|\bproof\b|patunay/, ["Tell your friends and family about us and send us proof, like a screenshot. Your check-up is then ₱1,000 instead of ₱1,500.", "I-share po ninyo kami sa mga kaibigan at pamilya, at padalhan kami ng proof, tulad ng screenshot. ₱1,000 na lang po ang check-up ninyo imbes na ₱1,500."], visit("Check-up")],
    [/discount|\bpromo|tawad|\bless\b(?! (cold|cool))|bulk/, ["Tell your friends and family about us and send us proof, like a screenshot. Your check-up is then ₱1,000 instead of ₱1,500.", "I-share po ninyo kami sa mga kaibigan at pamilya, at padalhan kami ng proof, tulad ng screenshot. ₱1,000 na lang po ang check-up ninyo imbes na ₱1,500."], quote()],
    [/\bpay|payment|gcash|g-cash|\bmaya\b|down ?payment|\bdp\b|deposit|bank|\bcash\b|credit card|installment|hulog|(paano|pano|saan).*bayad|mag-?bayad|bayaran/,
      ["You can pay by GCash or bank transfer. New units and installations need a down payment.\nWe send the payment details ourselves. This chat never gives out a payment number.",
        "GCash o bank transfer po ang bayad. Kailangan po ng down payment sa bagong unit at installation.\nKami po mismo ang magpapadala ng payment details. Hindi po nagbibigay ng payment number ang chat na ito."]],
    [/how ?much|hw much|ma?g\s?ka?n[ou]|\bhm\b|pri[cz]e|\brates?\b|\bcosts?\b|presyo|singil|\bfees?\b|\bcharges?\b|bayad/, price, () => PRICES[ctx.known.service] === FEE ? visit() : quote()],

    // what is wrong with the unit. shortcut: how common each issue is comes from general trade knowledge, until the owner confirms it.
    [/smell|odou?r|\bamoy|mabaho|\bbaho/, join(COMMON, CHECK), visit("Check-up")],
    [/(leak|low|kulang|ubos|naubos|out of).{0,20}fr[ei]+on|fr[ei]+on.{0,20}(leak|low|kulang|ubos)/, join(COMMON, CHECK), visit("Check-up")],
    [/leak|drip|\btulo\b|tumutulo|tumatagas|\btagas|water|tubig/, join(COMMON, CHECK), visit("Check-up")],
    [/\b(not|\w+n't|isnt|doesnt|dont|wont|cant|no|never|less|barely) .{0,12}(cold|cool|chill)|warm|hot air|\b(hindi|di|ayaw|wala\w*|mahina) .{0,14}(lamig|lumalamig|lumamig|malamig)|mainit|umiinit|(humihina|humina|mahina|kulang).{0,8}lamig|\biced?\b|icing|frozen|freez|yelo/, join(COMMON, CHECK), visit("Check-up")],
    [/nois|\bloud|sounds? (weird|strange|bad|like)|(weird|strange|funny|making|buzzing).{0,14}sound|\bbuzz|vibrat|\bshak|rattl|ingay|tunog|umuuga|kalampag/, join(UNCOMMON, CHECK), visit("Check-up")],
    [/\b(not|\w+n't|wont|cant|doesnt|dont|isnt|never) .{0,14}(turn|start|power|work|switch|mov|spin)|\b(ayaw|hindi|di) .{0,14}(bumukas|bumubukas|mabuksan|gumagana|gumana|umandar|umaandar|mag-?on|nag-?o-?on)|no power|walang power|\bdead\b|remote.{0,14}\b(broken|dead|sira|ayaw)|\b(broken|dead|sira)\b.{0,10}remote/, join(UNCOMMON, CHECK), visit("Check-up")],
    [/(electric\w*|power|high\w*|current) bill|bill.{0,12}(high|mataas)|mataas.{0,12}bill|meralco|(mataas|malakas|lakas|taas).*kuryente/, join(COMMON, CHECK), visit("Check-up")],
    [/\bcaus(e|es|ing)\b|sanhi|dahilan|^(?!.*(clean|linis|wash)).*\b(filter|coil|blower|drain|capacitor|compressor)/, CHECK, visit("Check-up")],

    // services
    [/how often|gaano kadalas|every (how many )?(month|year)|ilang buwan|kada ilang|kelan dapat|kailan dapat/, ["It depends on how many hours it runs and how dusty the place is. Ask us and we will suggest a schedule for your unit.",
      "Depende po kung ilang oras ito ginagamit at kung gaano kaalikabok ang lugar. Magtanong po sa amin at magmumungkahi kami ng schedule para sa unit ninyo."], quote("Cleaning")],
    [wordsFor("Freon recharge"), ["We do freon recharges. Every job is quoted: tell us the type of aircon and we will send you a quote.", "Gumagawa po kami ng freon recharge. Naka-quote po ang bawat trabaho: sabihin po ninyo ang type ng aircon at padadalhan namin kayo ng quote."], quote("Freon recharge")],
    [wordsFor("Dismantling and relocation"), ["We take the unit down and set it up again in another room or at a new address in Metro Manila.", "Binabaklas po namin ang unit at ikinakabit ulit sa ibang kuwarto o sa bagong address sa Metro Manila."], quote("Dismantling and relocation")],
    [wordsFor("Installation"), ["We mount the unit and connect the copper tubing, the drain and the wiring. Installations need a down payment.", "Ikinakabit po namin ang unit at ikinokonekta ang copper tube, ang drain at ang wiring. Kailangan po ng down payment sa installation."], quote("Installation")],
    [wordsFor("Maintenance contract"), ["Maintenance contracts are scheduled cleaning and checks for homes, shops and buildings with several units.", "Ang maintenance contract po ay naka-schedule na cleaning at check para sa mga bahay, tindahan at building na maraming unit."], quote("Maintenance contract")],
    [wordsFor("Cleaning"), ["We wash the filters, coils and blower, and flush the drain line so water runs out. The price depends on the type of aircon.", "Nililinis po namin ang filter, coil at blower, at binobomba ang drain line para dumaloy ang tubig. Depende po sa type ng aircon ang presyo."], quote("Cleaning")],
    [wordsFor("Buying a unit"), ["Yes, we sell new aircon units with the manufacturer's factory warranty. New units need a down payment. Tell us the size of the room and we will send you a quote.",
      "Opo, nagbebenta po kami ng bagong aircon na may factory warranty mula sa manufacturer. Kailangan po ng down payment. Sabihin po ninyo ang laki ng kuwarto at padadalhan namin kayo ng quote."], quote("Buying a unit")],
    [/\bhp\b.*(need|room|kailangan|kuwarto|kwarto)|(what|which|anong|ilang).*(\bhp\b|horsepower|size)|horsepower|\bsqm\b|square met|(small|big|large|maliit|malaki).{0,8}(room|kuwarto|kwarto)/, ["The right horsepower depends on the size of the room, how much sun it gets and how many people use it. Put that in the form and we will suggest a size.",
      "Depende po ang tamang horsepower sa laki ng kuwarto, sa sikat ng araw at sa dami ng tao. Ilagay po iyon sa form at magmumungkahi kami ng size."], quote()],
    [wordsFor("Check-up"), FEE, visit("Check-up")],
    [/repair|\bfix(ed|ing)?\b(?! (price|rate|cost|fee|sched))|\bsira|nasira|broken|paayos|ayusin|kumpuni|compressor|capacitor|thermostat|fan motor|\bboard\b|^(?!.*\bno problem).*problem|error|blink/, ["We find the fault and quote the repair from the damage we see. It starts with a ₱1,500 check-up, and we take that off the bill if you go ahead.",
      "Hinahanap po namin ang sira at kino-quote ang repair base sa damage. Nagsisimula po ito sa ₱1,500 na check-up, at ibinabawas namin iyon sa bill kung itutuloy ninyo."], visit("Repair")],

    // where and when
    [/where are you|located|location|\bloc\b|your (address|office|shop)|saan (po )?(kayo|ang)|(address|office|shop) n[iy]n?yo/, ["We come to you, anywhere in Metro Manila.", "Kami po ang pupunta sa inyo, kahit saan sa Metro Manila."], visit()],
    [/book|\bvisit|\bsched|\bsked|appointment|avail|today|tomorrow|tonight|\bnow\b|asap|urgent|emergency|\bbukas\b|ngayon|mamaya|\bopen\b|hours|\boras\b|saturday|sunday|sabado|linggo|weekend|holiday|\bwhen\b|kailan|kelan|punta/,
      ["Ask for a visit with the form: pick the day you want, and morning, afternoon or any time. We confirm the schedule with you first.", "Mag-request po ng visit sa form: piliin ang araw na gusto ninyo, at kung umaga, hapon o kahit anong oras. Iko-confirm po muna namin sa inyo ang schedule."], visit()],
    [/\bareas?\b|\bcover|\bserve|metro manila|\bncr\b|\b(abot|sakop)\b/, ["We work anywhere in Metro Manila.", "Kahit saan po sa Metro Manila."], visit()],
    [/brand|tatak|samsung|\blg\b|panasonic|carrier|daikin|koppel|condura|kolin|midea|sharp|hitachi|\bgree\b|\btcl\b|haier|fujidenzo|everest|mitsubishi|toshiba|\baux\b|hisense|whirlpool/, ["We work on most brands, except York. Put the brand in the form and we will confirm.", "Karamihan po ng brand ay ginagawa namin, maliban sa York. Ilagay po ang brand sa form at iko-confirm namin."], quote()],
    [/window|split|inverter|cas+et+e|\bduct|floor.?(mounted|standing|type)|standing|\btypes?\b|\buri\b/, ["We handle window, split, inverter, cassette, floor-mounted and ducted aircons.", "Ginagawa po namin ang window, split, inverter, cassette, floor-mounted at ducted na aircon."], quote()],
    [/service|what do you do|ano.*(ginagawa|gawa) n[iy]n?yo|\boffer/, ["We do:\n" + bullets(["Cleaning", "Repair and check-ups", "Freon recharge", "Installation", "Dismantling and relocation", "Maintenance contracts", "New units for sale"]),
      "Ito po ang mga ginagawa namin:\n" + bullets(["Cleaning", "Repair at check-up", "Freon recharge", "Installation", "Pagbaklas at paglipat", "Maintenance contract", "Bentang bagong unit"])], quote()],
    [/\b(home|house|condo|apartment|office|store|shop|restaurant|business|commercial|building|warehouse|school|bahay|opisina|tindahan)s?\b/, ["We work on aircons in homes and businesses, anywhere in Metro Manila.", "Gumagawa po kami ng aircon sa bahay at negosyo, kahit saan sa Metro Manila."], visit()],
    [/quot|estimate|request|\bform\b/, ["Use the form on this page: pick the service and the type of aircon, and tell us what is wrong. We will get back to you with a quote.", "Gamitin po ang form sa page na ito: piliin ang service at ang type ng aircon, at ikuwento ang problema. Babalikan po namin kayo ng quote."], quote()],
    [/contact|phone|number|\bcall|\btext\b|email|facebook|messenger|\bfb\b|\bpm\b|\bdm\b|message|owner|human|person|agent|tawag|kausap|viber|whatsapp/, reachUs],
    [/^\W*(no|nope|none|nothing|wala na|wala|hindi na|hindi)( po| thanks| thank you| salamat)*\W*$/, ["Okay! I am here if you need anything else.", "Sige po! Nandito lang ako kung may kailangan pa kayo."]],
    [/thank|salamat|slmt|\b(ty|tnx|thx|tysm|thnx|thanx|bye)\b/, ["You're welcome! Anything else?", "Walang anuman po! May iba pa po ba kayong tanong?"]],
    [/\b(hi|hello|helo|hey|kumusta|kamusta|musta)\b|inquir|tanong|question|\bhelp\b|tulong/, ["Hello! Tell me what your aircon is doing, or ask about our services, costs or a visit.", "Hello po! Ikuwento po ninyo kung ano ang nangyayari sa aircon, o magtanong tungkol sa services, presyo o visit."]],
  ];
  const cityAnswer = () => ctx.known.city && [`Yes, we work in ${ctx.known.city}.`, `Opo, nagtatrabaho kami sa ${ctx.known.city}.`];
  // "do you service Makati" asks about the place, not for the list of services
  const asksArea = new RegExp(`\\b(services?|serve|cover|work|come|go|punta|pumunta|pumupunta|nagpupunta|abot|umaabot|sakop|available)( (in|to|at|sa|ng|po|ba|kayo|all|around|the))* (${cities.map(([name]) => name).join("|")})\\b`);
  const YES = /^\W*(g|go|game|sige|cge|ge|ok|okay|oks|k|yes|yep|yup|sure|alright|oo|opo|push|tara)\b/; // "g" is chat shorthand for "game": let's go

  // The answer to a message in English or Filipino: { text, ask }, or null when the bot does not understand it.
  // ask is what the button under the answer fills in on the request form.
  function reply(message) {
    const t = plain(message).replace(/\b(?:good|gud|magandang|gandang)\s*(?:morning|am|afternoon|noon|pm|evening|eve|day|umaga|tanghali|hapon|gabi|araw)\b/g, "hello");
    const told = learn(t);
    if (told.city && !told.service && asksArea.test(t)) return answer(cityAnswer(), visit());
    for (const [words, said, ask] of ANSWERS) if (words.test(t)) return answer(typeof said === "function" ? said() : said, typeof ask === "function" ? ask() : ask);
    if (told.city) return answer(cityAnswer(), visit());
    if (told.any) return answer(["Got it. Tap the button below and I will fill that in for you.", "Sige po. Pindutin ang button sa ibaba at ilalagay ko iyan sa form."], ctx.asked || quote());
    if (YES.test(t)) return ctx.asked ? answer(["Great! Tap the button below to open the form.", "Sige po! Pindutin ang button sa ibaba para buksan ang form."], ctx.asked)
      : answer(["Okay! What can I help you with?", "Sige po! Ano po ang maitutulong ko?"]);
    return null;
  }
  function answer(said, ask) {
    if (ask?.service) ctx.known.service = ask.service;
    if (ask) ctx.asked = ask;
    return { text: L(...said), ask: ask && { ...ctx.known, ...ask } };
  }
  const sorry = () => ({ text: L("Sorry, I do not know that one. I can help with aircon problems, our services, costs and visits.\n", "Pasensya na po, hindi ko alam ang sagot diyan. Pwede po akong tumulong sa problema ng aircon, sa services, presyo at visit.\n") + L(...reachUs) });

  return { ctx, reply, sorry, contactText, ANSWERS };
}

if (typeof module !== "undefined") module.exports = { makeBot, safeTranslation, OURS_ONLY };
