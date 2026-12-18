// Translations of the page, picked with the language menu at the top.
// Each line is: "the English text": { the same text in each other language }.
// - Changing an English text on the page? Change it here too, with its translations. "node test.js" lists any you missed.
// - To add a language: add it to LANGUAGES, then add it to every text below.

const LANGUAGES = { en: "English", fil: "Filipino", ko: "한국어", ja: "日本語", zh: "中文" };

const TEXT = {
  "Skip to content": { fil: "Pumunta sa nilalaman", ko: "본문 바로가기", ja: "本文へスキップ", zh: "跳到主要内容" },
  "Services": { fil: "Serbisyo", ko: "서비스", ja: "サービス", zh: "服务" },
  "Types": { fil: "Mga type", ko: "종류", ja: "タイプ", zh: "机型" },
  "Problems": { fil: "Problema", ko: "고장 증상", ja: "トラブル", zh: "故障" },
  "Costs": { fil: "Presyo", ko: "요금", ja: "料金", zh: "价格" },
  "Get a quote": { fil: "Magpa-quote", ko: "견적 받기", ja: "見積もり依頼", zh: "获取报价" },
  "Aircon cleaning, repair and installation in Metro Manila": {
    fil: "Cleaning, repair at installation ng aircon sa Metro Manila",
    ko: "메트로 마닐라 에어컨 청소·수리·설치",
    ja: "マニラ首都圏のエアコンクリーニング・修理・取り付け",
    zh: "马尼拉大都会空调清洗、维修与安装",
  },
  "We bring the cool back to homes and businesses.": { fil: "Ibabalik namin ang lamig sa bahay at negosyo ninyo.", ko: "가정도 사업장도, 다시 시원하게.", ja: "家にも職場にも、涼しさをもう一度。", zh: "为家庭和企业，找回清凉。" },
  "Request a visit": { fil: "Magpa-schedule", ko: "방문 요청", ja: "訪問を依頼", zh: "预约上门" },
  "Aircon services for homes and businesses": { fil: "Serbisyo sa aircon para sa bahay at negosyo", ko: "가정·사업장 에어컨 서비스", ja: "ご家庭・事業所向けエアコンサービス", zh: "家庭与商用空调服务" },
  "Pick what the unit needs. Not sure?": {
    fil: "Piliin ang kailangan ng unit ninyo. Hindi sigurado?",
    ko: "에어컨에 필요한 서비스를 고르세요. 잘 모르시겠다면?",
    ja: "エアコンに必要なサービスをお選びください。わからない場合は？",
    zh: "请选择您的空调需要的服务。不确定？",
  },
  "Ask for a check-up": { fil: "Magpa-check-up", ko: "점검 요청", ja: "点検を依頼", zh: "预约检查" },
  ".": { fil: ".", ko: ".", ja: "。", zh: "。" },
  "Cleaning": { fil: "Paglilinis", ko: "청소", ja: "クリーニング", zh: "清洗" },
  "We wash the filters, coils and blower, and flush the drain line so water runs out.": {
    fil: "Hinuhugasan namin ang mga filter, coil at blower, at nililinis ang drain line para maayos na dumaloy palabas ang tubig.",
    ko: "필터, 열교환기(코일), 송풍팬을 세척하고 배수관을 씻어 내 물이 잘 빠지게 합니다.",
    ja: "フィルター、熱交換器（コイル）、送風ファンを洗浄し、ドレン配管を洗い流して水がきちんと排出されるようにします。",
    zh: "我们清洗过滤网、换热器（盘管）和风机，并冲洗排水管，让水顺畅排出。",
  },
  "Repair": { fil: "Pag-aayos", ko: "수리", ja: "修理", zh: "维修" },
  "We find the fault and quote the repair from the damage we see.": {
    fil: "Hinahanap namin ang sira, at nagbibigay kami ng quote para sa pag-aayos batay sa sirang nakikita namin.",
    ko: "고장 원인을 찾고, 확인한 손상 상태를 보고 수리 견적을 드립니다.",
    ja: "故障箇所を特定し、確認した損傷に基づいて修理のお見積もりを出します。",
    zh: "我们找出故障，并根据看到的损坏情况给出维修报价。",
  },
  "Freon recharge": { fil: "Freon recharge", ko: "냉매 충전", ja: "冷媒ガス補充", zh: "加氟" },
  "We check the lines for a leak, then refill the refrigerant your unit takes.": {
    fil: "Tinitingnan namin kung may leak sa mga linya, saka nire-refill ang tamang freon para sa unit ninyo.",
    ko: "배관에 누설이 있는지 확인한 뒤, 해당 기기에 맞는 냉매를 채웁니다.",
    ja: "配管にガス漏れがないか確認してから、お使いの機種に合った冷媒を補充します。",
    zh: "我们先检查管路是否泄漏，再补充您机器所用的冷媒。",
  },
  "Installation": { fil: "Pag-install", ko: "설치", ja: "取り付け", zh: "安装" },
  "We mount the unit and connect the copper tubing, the drain and the wiring.": {
    fil: "Ikinakabit namin ang unit at ikinokonekta ang copper tubing, drain at wiring.",
    ko: "기기를 설치하고 동배관, 배수관, 전기 배선을 연결합니다.",
    ja: "本体を取り付け、銅配管・ドレン・電気配線を接続します。",
    zh: "我们安装机器，并连接铜管、排水管和电线。",
  },
  "Dismantling and relocation": { fil: "Pagbaklas at paglipat", ko: "철거 및 이전 설치", ja: "取り外し・移設", zh: "拆机与移机" },
  "We take the unit down and set it up again in another room or at a new address in Metro Manila.": {
    fil: "Tinatanggal namin ang unit at ikinakabit ulit sa ibang kwarto o sa bagong address sa Metro Manila.",
    ko: "기기를 떼어 내어 다른 방이나 메트로 마닐라 내 새 주소에 다시 설치합니다.",
    ja: "本体を取り外し、別の部屋やマニラ首都圏内の新しい住所に設置し直します。",
    zh: "我们拆下机器，在另一个房间或马尼拉大都会内的新地址重新安装。",
  },
  "Maintenance contracts": { fil: "Maintenance contract", ko: "정기 유지보수 계약", ja: "保守契約", zh: "维保合同" },
  "Scheduled cleaning and checks for homes, shops and buildings with several units.": {
    fil: "Naka-schedule na paglilinis at check-up para sa mga bahay, tindahan at gusali na maraming unit.",
    ko: "여러 대를 사용하는 가정, 매장, 건물을 위한 정기 청소 및 점검.",
    ja: "複数台をお使いのご家庭・店舗・ビル向けの定期クリーニングと点検。",
    zh: "为拥有多台空调的家庭、店铺和楼宇提供定期清洗和检查。",
  },
  "Units for sale": { fil: "Mga unit na binebenta", ko: "에어컨 판매", ja: "エアコン販売", zh: "空调销售" },
  "New aircon units with the manufacturer’s factory warranty.": {
    fil: "Mga bagong aircon unit na may factory warranty ng manufacturer.",
    ko: "제조사 공식 보증이 적용되는 새 에어컨입니다.",
    ja: "メーカー保証付きの新品エアコン。",
    zh: "全新空调，享有原厂保修。",
  },
  "Aircon types we handle": { fil: "Mga type ng aircon na sineserbisyuhan namin", ko: "취급 에어컨 종류", ja: "対応エアコンのタイプ", zh: "我们服务的空调机型" },
  "We work on most brands, except York. Choose the one that looks like yours.": {
    fil: "Sineserbisyuhan namin ang karamihan ng brand, maliban sa York. Piliin ang kamukha ng unit ninyo.",
    ko: "York를 제외한 대부분의 브랜드를 취급합니다. 사용 중인 에어컨과 비슷한 것을 선택하세요.",
    ja: "York以外のほとんどのメーカーに対応しています。お使いのエアコンに近いものをお選びください。",
    zh: "除York外，大多数品牌我们都能服务。请选择与您的空调外观相似的机型。",
  },
  "Window": { fil: "Window", ko: "창문형", ja: "窓用", zh: "窗式" },
  "One box set through a wall or window.": {
    fil: "Isang kahon na nakakabit sa butas ng pader o sa bintana.",
    ko: "벽이나 창문에 끼워 설치하는 일체형 기기입니다.",
    ja: "壁や窓にはめ込む一体型の本体です。",
    zh: "整机为一个箱体，嵌装在墙洞或窗户上。",
  },
  "Split": { fil: "Split", ko: "벽걸이형", ja: "壁掛け形", zh: "壁挂式" },
  "A slim unit high on the wall, with a second unit outside.": {
    fil: "Manipis na unit na nakakabit sa taas ng pader, may isa pang unit sa labas.",
    ko: "벽 높은 곳에 다는 슬림한 실내기와 별도의 실외기로 구성됩니다.",
    ja: "壁の高い位置に付ける薄型の室内機と、屋外の室外機の組み合わせです。",
    zh: "墙上高处装一台薄型室内机，室外另有一台室外机。",
  },
  "Inverter": { fil: "Inverter", ko: "인버터", ja: "インバーター", zh: "变频" },
  "Often a split type. Look for the word “inverter” on the unit or its label.": {
    fil: "Kadalasang split type. Hanapin ang salitang “inverter” sa unit o sa label nito.",
    ko: "주로 벽걸이형입니다. 기기나 라벨에서 “inverter”라는 단어를 찾아보세요.",
    ja: "多くは壁掛け形です。本体またはラベルに“inverter”の表記があるか確認してください。",
    zh: "多为壁挂式。请在机身或铭牌上找“inverter”字样。",
  },
  "Cassette": { fil: "Cassette", ko: "천장 카세트형", ja: "天井カセット形", zh: "天花机" },
  "A square panel in the ceiling that blows on four sides.": {
    fil: "Kuwadradong panel sa kisame na bumubuga ng hangin sa apat na gilid.",
    ko: "천장에 설치된 정사각형 패널로, 네 방향으로 바람이 나옵니다.",
    ja: "天井に埋め込まれた四角いパネルで、4方向に風を送ります。",
    zh: "装在天花板上的方形面板，四面出风。",
  },
  "Floor-mounted": { fil: "Floor-mounted", ko: "스탠드형", ja: "床置形", zh: "立柜式" },
  "A cabinet on the floor, common in offices and halls.": {
    fil: "Parang cabinet na nakatayo sa sahig, karaniwan sa mga opisina at hall.",
    ko: "바닥에 세우는 캐비닛형으로, 사무실이나 홀에서 흔히 사용합니다.",
    ja: "床に置くキャビネット型で、オフィスやホールでよく使われます。",
    zh: "立在地上的柜式机，常见于办公室和大厅。",
  },
  "Ducted": { fil: "Ducted", ko: "덕트형", ja: "ダクト形", zh: "风管式" },
  "Hidden above the ceiling. You only see the vents.": {
    fil: "Nakatago sa itaas ng kisame. Ang vents lang ang makikita ninyo.",
    ko: "천장 안에 숨겨져 있어 송풍구만 보입니다.",
    ja: "天井裏に隠れていて、吹出口だけが見えます。",
    zh: "藏在天花板上方，只能看到出风口。",
  },
  "Common aircon problems": { fil: "Mga karaniwang problema ng aircon", ko: "흔한 에어컨 고장 증상", ja: "よくあるエアコンのトラブル", zh: "常见空调故障" },
  "These are the usual causes. A check-up finds the real one.": {
    fil: "Ito ang mga karaniwang sanhi. Sa check-up malalaman ang totoong dahilan.",
    ko: "아래는 흔한 원인입니다. 실제 원인은 점검으로 확인합니다.",
    ja: "よくある原因は以下のとおりです。本当の原因は点検でわかります。",
    zh: "以下是常见原因，真正的原因需要检查才能确定。",
  },
  "Water dripping indoors": { fil: "Tumutulo ang tubig sa loob", ko: "실내로 물이 떨어짐", ja: "室内に水が垂れる", zh: "室内滴水" },
  "The drain line is often clogged, or a dirty coil has iced over and is melting.": {
    fil: "Kadalasan, barado ang drain line, o may yelo ang maruming coil at natutunaw ito.",
    ko: "배수관이 막혔거나, 더러운 열교환기에 성에가 끼었다가 녹는 경우가 많습니다.",
    ja: "ドレン配管の詰まりや、汚れた熱交換器に霜が付いて溶けていることがよくあります。",
    zh: "通常是排水管堵塞，或者脏的换热器结冰后正在融化。",
  },
  "Ask for cleaning": { fil: "Magpalinis", ko: "청소 요청", ja: "クリーニングを依頼", zh: "预约清洗" },
  "Blowing but not cold": { fil: "May hangin pero hindi malamig", ko: "바람은 나오는데 시원하지 않음", ja: "風は出るが冷えない", zh: "有风但不制冷" },
  "Usually dirty filters or coils. It can also be low freon, and that often means a leak.": {
    fil: "Kadalasan maruming filter o coil. Puwede ring kulang sa freon, at madalas ibig sabihin nito ay may leak.",
    ko: "대개 필터나 열교환기가 더러운 경우입니다. 냉매가 부족할 수도 있는데, 이는 누설이 있다는 뜻인 경우가 많습니다.",
    ja: "多くはフィルターや熱交換器の汚れです。冷媒不足の場合もあり、その多くはガス漏れが原因です。",
    zh: "通常是过滤网或换热器脏了。也可能是缺氟，而这往往意味着有泄漏。",
  },
  "Noisy or shaking": { fil: "Maingay o umuuga", ko: "소음 또는 진동", ja: "異音・振動がする", zh: "噪音大或抖动" },
  "Often a loose panel, a dirty blower, or a fan motor that is wearing out.": {
    fil: "Kadalasan maluwag na panel, maruming blower, o fan motor na unti-unting nasisira.",
    ko: "패널이 헐거워졌거나, 송풍팬이 더럽거나, 팬 모터가 노후된 경우가 많습니다.",
    ja: "パネルの緩み、送風ファンの汚れ、ファンモーターの劣化などがよくある原因です。",
    zh: "通常是面板松动、风机脏了，或风扇电机老化。",
  },
  "Will not turn on": { fil: "Ayaw mag-on", ko: "전원이 켜지지 않음", ja: "電源が入らない", zh: "无法开机" },
  "It can be the breaker, the remote, the wiring or the control board.": {
    fil: "Puwedeng sa breaker, remote, wiring o control board ang problema.",
    ko: "차단기, 리모컨, 배선 또는 제어 기판 문제일 수 있습니다.",
    ja: "ブレーカー、リモコン、配線、制御基板のいずれかが原因の可能性があります。",
    zh: "可能是断路器、遥控器、线路或控制板的问题。",
  },
  "Ask for a repair": { fil: "Magpaayos", ko: "수리 요청", ja: "修理を依頼", zh: "预约维修" },
  "Burning smell, sparks, or a breaker that keeps tripping? Switch the aircon off at the breaker and leave it off until it is checked.": {
    fil: "May amoy-sunog, kislap, o breaker na paulit-ulit na nagta-trip? Patayin ang aircon sa breaker at huwag itong buksan hangga't hindi pa natitingnan.",
    ko: "타는 냄새가 나거나 불꽃이 튀거나 차단기가 계속 내려가나요? 차단기에서 에어컨 전원을 내리고 점검받을 때까지 켜지 마세요.",
    ja: "焦げ臭い、火花が出る、ブレーカーが何度も落ちる場合は、ブレーカーでエアコンの電源を切り、点検が終わるまで切ったままにしてください。",
    zh: "有烧焦味、冒火花，或断路器反复跳闸？请在断路器处关闭空调电源，检查前不要再打开。",
  },
  "What a job costs": { fil: "Magkano ang serbisyo", ko: "작업 요금 안내", ja: "作業料金について", zh: "服务费用" },
  "Every job is quoted. A cleaning depends on the type of aircon. A repair depends on the damage, so it starts with a check-up.": {
    fil: "May quote ang bawat trabaho. Ang presyo ng paglilinis ay depende sa type ng aircon. Ang pag-aayos ay depende sa sira, kaya nagsisimula ito sa check-up.",
    ko: "모든 작업에 견적을 드립니다. 청소 요금은 에어컨 종류에 따라 다릅니다. 수리 요금은 손상 정도에 따라 달라서 점검부터 시작합니다.",
    ja: "すべての作業はお見積もりとなります。クリーニングはエアコンのタイプによって異なります。修理は損傷の状態によって異なるため、まず点検から始めます。",
    zh: "每项服务都会先报价。清洗价格取决于空调机型。维修价格取决于损坏情况，所以先从检查开始。",
  },
  "Check-up": { fil: "Check-up", ko: "점검", ja: "点検", zh: "检查" },
  "We visit and look at the unit.": { fil: "Bumibisita kami at tinitingnan ang unit.", ko: "방문하여 기기를 살펴봅니다.", ja: "お伺いして本体を確認します。", zh: "我们上门查看机器。" },
  "Your quote": { fil: "Ang quote ninyo", ko: "견적", ja: "お見積もり", zh: "您的报价" },
  "Repair price": { fil: "Presyo ng pag-aayos", ko: "수리 비용", ja: "修理料金", zh: "维修价格" },
  "We tell you what is wrong and what the repair costs. You decide.": {
    fil: "Sasabihin namin kung ano ang sira at magkano ang pag-aayos. Kayo ang magdedesisyon.",
    ko: "고장 원인과 수리 비용을 알려 드립니다. 진행 여부는 고객님께서 결정하시면 됩니다.",
    ja: "どこが悪いのかと修理費用をお伝えします。決めるのはお客様です。",
    zh: "我们告诉您哪里出了问题、维修要多少钱，由您决定。",
  },
  "Off the repair bill": { fil: "Ibabawas sa bayad sa pag-aayos", ko: "수리비에서 차감", ja: "修理代から差し引き", zh: "从维修费中扣除" },
  "If you go ahead, we deduct the check-up fee. If not, you pay only the ₱1,500.": {
    fil: "Kung itutuloy ninyo, ibabawas namin ang check-up fee. Kung hindi, ₱1,500 lang ang babayaran ninyo.",
    ko: "수리를 진행하시면 점검비를 차감해 드립니다. 진행하지 않으시면 ₱1,500만 내시면 됩니다.",
    ja: "修理をご依頼の場合は点検料を差し引きます。ご依頼されない場合は、₱1,500のみお支払いいただきます。",
    zh: "如果您决定维修，我们会扣除检查费。如果不修，您只需支付₱1,500。",
  },
  "VRF and chilled-water": { fil: "VRF at chilled-water", ko: "VRF·칠러 시스템", ja: "VRF・チラー", zh: "VRF和冷水机组" },
  "The ₱1,500 check-up is for regular aircons. VRF and chilled-water systems cost more, so we quote them.": {
    fil: "Para sa regular na aircon ang ₱1,500 na check-up. Mas mahal ang VRF at chilled-water system, kaya kino-quote namin ang mga ito.",
    ko: "₱1,500 점검은 일반 에어컨 기준입니다. VRF와 칠러(냉수식) 시스템은 비용이 더 들어 별도로 견적을 드립니다.",
    ja: "₱1,500の点検は一般的なエアコンの料金です。VRFやチラー（冷水式）システムは費用が高くなるため、個別にお見積もりします。",
    zh: "₱1,500的检查费适用于普通空调。VRF和冷水机组系统费用更高，我们会单独报价。",
  },
  "Tell a friend": { fil: "I-share sa kaibigan", ko: "지인 추천", ja: "お友だち紹介", zh: "推荐亲友" },
  "Tell your friends and family about us and send us proof, like a screenshot. Your check-up is then ₱1,000 instead of ₱1,500.": {
    fil: "Ikuwento ninyo kami sa mga kaibigan at pamilya, at padalhan kami ng patunay, tulad ng screenshot. ₱1,000 na lang ang check-up ninyo imbes na ₱1,500.",
    ko: "친구와 가족에게 저희를 소개하고 스크린샷 등 증빙을 보내 주세요. 그러면 점검비가 ₱1,500 대신 ₱1,000입니다.",
    ja: "ご友人やご家族に私たちを紹介し、スクリーンショットなどの証明をお送りください。点検料が₱1,500ではなく₱1,000になります。",
    zh: "向亲友介绍我们，并把截图等证明发给我们，检查费就从₱1,500降到₱1,000。",
  },
  "Buying or installing": { fil: "Pagbili o pag-install", ko: "구매 또는 설치", ja: "購入・取り付け", zh: "购买或安装" },
  "New units and installations need a down payment.": {
    fil: "Kailangan ng down payment para sa bagong unit at installation.",
    ko: "새 기기 구매와 설치에는 선금이 필요합니다.",
    ja: "新品の購入と取り付けには前金が必要です。",
    zh: "购买新机和安装需要支付定金。",
  },
  "How to pay": { fil: "Paano magbayad", ko: "결제 방법", ja: "お支払い方法", zh: "付款方式" },
  "GCash or bank transfer.": { fil: "GCash o bank transfer.", ko: "GCash 또는 계좌 이체.", ja: "GCashまたは銀行振込。", zh: "GCash或银行转账。" },
  "Warranty": { fil: "Warranty", ko: "보증", ja: "保証", zh: "保修" },
  "Units we sell carry the manufacturer’s factory warranty.": {
    fil: "May factory warranty ng manufacturer ang mga unit na binebenta namin.",
    ko: "저희가 판매하는 기기에는 제조사 공식 보증이 적용됩니다.",
    ja: "当社が販売するエアコンにはメーカー保証が付いています。",
    zh: "我们销售的空调享有原厂保修。",
  },
  "Ask for a quote or a visit": { fil: "Humingi ng quote o pagbisita", ko: "견적 또는 방문 요청", ja: "見積もり・訪問のご依頼", zh: "获取报价或预约上门" },
  "The more you tell us about the unit, the closer the quote.": {
    fil: "Mas maraming detalye tungkol sa unit, mas malapit ang quote sa aktwal na presyo.",
    ko: "기기에 대해 자세히 알려 주실수록 견적이 더 정확해집니다.",
    ja: "エアコンについて詳しく教えていただくほど、より正確なお見積もりができます。",
    zh: "您提供的空调信息越详细，报价就越准确。",
  },
  "What would you like?": { fil: "Ano ang kailangan ninyo?", ko: "무엇이 필요하세요?", ja: "ご希望は？", zh: "您需要什么？" },
  "A quote": { fil: "Quote", ko: "견적", ja: "見積もり", zh: "报价" },
  "A visit": { fil: "Pagbisita", ko: "방문", ja: "訪問", zh: "上门服务" },
  "Service": { fil: "Serbisyo", ko: "서비스", ja: "サービス", zh: "服务" },
  "Choose a service": { fil: "Pumili ng serbisyo", ko: "서비스 선택", ja: "サービスを選択", zh: "选择服务" },
  "Aircon type": { fil: "Type ng aircon", ko: "에어컨 종류", ja: "エアコンのタイプ", zh: "空调机型" },
  "Choose a type": { fil: "Pumili ng type", ko: "종류 선택", ja: "タイプを選択", zh: "选择机型" },
  "Brand (optional; we do not service York)": {
    fil: "Brand (opsyonal; hindi namin sineserbisyuhan ang York)",
    ko: "브랜드 (선택, York 제품은 서비스하지 않습니다)",
    ja: "メーカー（任意。York製品には対応していません）",
    zh: "品牌（选填；我们不为York提供服务）",
  },
  "Horsepower": { fil: "Horsepower", ko: "마력", ja: "馬力", zh: "匹数" },
  "Number of units": { fil: "Ilang unit", ko: "대수", ja: "台数", zh: "台数" },
  "City": { fil: "Lungsod", ko: "도시", ja: "エリア（市）", zh: "城市" },
  "Choose a city": { fil: "Pumili ng lungsod", ko: "도시를 선택하세요", ja: "エリア（市）を選択", zh: "选择城市" },
  "What is wrong, or what do you want done? (optional)": {
    fil: "Ano ang problema, o ano ang gusto ninyong ipagawa? (opsyonal)",
    ko: "증상이나 원하시는 작업을 알려 주세요 (선택)",
    ja: "不具合の内容、またはご希望の作業（任意）",
    zh: "出了什么问题，或您需要什么服务？（选填）",
  },
  "Where and when": { fil: "Saan at kailan", ko: "장소 및 일정", ja: "場所と日時", zh: "地点和时间" },
  "Address": { fil: "Address", ko: "주소", ja: "住所", zh: "地址" },
  "Floor or unit number (optional)": { fil: "Floor o unit number (opsyonal)", ko: "층 또는 호수 (선택)", ja: "階数・部屋番号（任意）", zh: "楼层或房号（选填）" },
  "Preferred date": { fil: "Gustong petsa", ko: "희망 날짜", ja: "ご希望日", zh: "期望日期" },
  "Preferred time": { fil: "Gustong oras", ko: "희망 시간", ja: "ご希望時間帯", zh: "期望时间" },
  "Your name": { fil: "Pangalan ninyo", ko: "이름", ja: "お名前", zh: "您的姓名" },
  "Mobile number": { fil: "Mobile number", ko: "휴대폰 번호", ja: "携帯電話番号", zh: "手机号码" },
  "Email (optional)": { fil: "Email (opsyonal)", ko: "이메일 (선택)", ja: "メールアドレス（任意）", zh: "电子邮箱（选填）" },
  "Request a quote": { fil: "Magpa-quote", ko: "견적 요청", ja: "見積もりを依頼", zh: "获取报价" },
  "This is a request. We confirm the price and the schedule with you first. We use your details only for this request.": {
    fil: "Request pa lang ito. Kukumpirmahin muna namin sa inyo ang presyo at schedule. Gagamitin lang namin ang inyong detalye para sa request na ito.",
    ko: "아직 요청 단계입니다. 가격과 일정은 먼저 고객님과 확인합니다. 입력하신 정보는 이 요청에만 사용합니다.",
    ja: "こちらはご依頼の受付です。料金と日程は事前にお客様と確認します。ご入力いただいた情報はこのご依頼にのみ使用します。",
    zh: "这只是一次服务请求。我们会先与您确认价格和时间。您的信息仅用于本次请求。",
  },
  "Privacy": { fil: "Privacy", ko: "개인정보 보호", ja: "プライバシー", zh: "隐私" },
  "We have your request": { fil: "Natanggap na namin ang request ninyo", ko: "요청이 접수되었습니다", ja: "ご依頼を受け付けました", zh: "我们已收到您的请求" },
  "We will contact you on the mobile number you gave.": {
    fil: "Kokontakin namin kayo sa mobile number na ibinigay ninyo.",
    ko: "입력하신 휴대폰 번호로 연락드리겠습니다.",
    ja: "ご入力いただいた携帯電話番号にご連絡します。",
    zh: "我们会通过您提供的手机号码与您联系。",
  },
  "Send on Messenger": { fil: "I-send sa Messenger", ko: "Messenger로 보내기", ja: "Messengerで送る", zh: "通过Messenger发送" },
  "Send a text": { fil: "Mag-text", ko: "문자 보내기", ja: "SMSで送る", zh: "发送短信" },
  "Send an email": { fil: "Mag-email", ko: "이메일 보내기", ja: "メールで送る", zh: "发送邮件" },
  "Copy the request": { fil: "Kopyahin ang request", ko: "요청 내용 복사", ja: "依頼内容をコピー", zh: "复制请求内容" },
  "Aircon service for homes and businesses in Metro Manila.": {
    fil: "Aircon service para sa mga bahay at negosyo sa Metro Manila.",
    ko: "메트로 마닐라 가정 및 업체를 위한 에어컨 서비스.",
    ja: "マニラ首都圏のご家庭・事業所向けエアコンサービス。",
    zh: "为马尼拉大都会的家庭和企业提供空调服务。",
  },
  "Chat": { fil: "Chat", ko: "채팅", ja: "チャット", zh: "聊天" },
  "Aircon helper (auto-reply)": { fil: "Aircon helper (auto-reply)", ko: "에어컨 도우미 (자동 응답)", ja: "エアコンサポート（自動応答）", zh: "空调助手（自动回复）" },
  "Not cold": { fil: "Hindi lumalamig", ko: "시원하지 않아요", ja: "冷えない", zh: "不制冷" },
  "Leaking water": { fil: "Tumutulo ang tubig", ko: "물이 새요", ja: "水漏れ", zh: "漏水" },
  "Contact": { fil: "Contact", ko: "연락처", ja: "お問い合わせ", zh: "联系我们" },
  "Send": { fil: "I-send", ko: "보내기", ja: "送信", zh: "发送" },
  "Main": { fil: "Pangunahing menu", ko: "메인 메뉴", ja: "メインメニュー", zh: "主菜单" },
  "Language": { fil: "Wika", ko: "언어", ja: "言語", zh: "语言" },
  "White split-type aircon on a plain wall above an armchair in a condo living room": {
    fil: "Puting split type na aircon sa simpleng pader sa itaas ng armchair sa sala ng isang condo",
    ko: "콘도 거실의 안락의자 위 민무늬 벽에 설치된 흰색 벽걸이형 에어컨",
    ja: "コンドミニアムのリビングで、アームチェアの上の無地の壁に取り付けられた白い壁掛け形エアコン",
    zh: "公寓客厅里，扶手椅上方素墙上的白色壁挂式空调",
  },
  "Pressure gauges with red, blue and yellow hoses beside a coil of copper tubing and a wrench": {
    fil: "Mga pressure gauge na may pula, asul at dilaw na hose sa tabi ng nakarolyong copper tubing at isang wrench",
    ko: "감긴 구리 배관과 렌치 옆에 놓인 빨강, 파랑, 노랑 호스가 달린 압력 게이지",
    ja: "巻いた銅管とレンチの横にある、赤・青・黄のホースが付いた圧力ゲージ",
    zh: "一卷铜管和一把扳手旁边，带有红、蓝、黄三色软管的压力表",
  },
  "Window aircon set in a bedroom wall beside a jalousie window": {
    fil: "Window type na aircon na nakakabit sa pader ng kuwarto, sa tabi ng jalousie na bintana",
    ko: "루버창 옆 침실 벽에 설치된 창문형 에어컨",
    ja: "ジャロジー窓の横、寝室の壁に設置された窓用エアコン",
    zh: "卧室墙上、百叶窗旁安装的窗式空调",
  },
  "Split-type aircon high on a bedroom wall above a wooden wardrobe": {
    fil: "Split type na aircon sa mataas na bahagi ng pader ng kuwarto, sa itaas ng kahoy na aparador",
    ko: "나무 옷장 위, 침실 벽 높은 곳에 설치된 벽걸이형 에어컨",
    ja: "木製のワードローブの上、寝室の壁の高い位置にある壁掛け形エアコン",
    zh: "卧室墙壁高处、木衣柜上方的壁挂式空调",
  },
  "Outdoor aircon unit on wall brackets on a condo balcony": {
    fil: "Outdoor unit ng aircon na nakakabit sa wall bracket sa balkonahe ng isang condo",
    ko: "콘도 발코니 벽 브래킷에 설치된 에어컨 실외기",
    ja: "コンドミニアムのバルコニーで、壁の架台に取り付けられたエアコン室外機",
    zh: "公寓阳台墙壁支架上的空调室外机",
  },
  "Square cassette aircon in the ceiling of a small cafe": {
    fil: "Kuwadradong cassette type na aircon sa kisame ng isang maliit na cafe",
    ko: "작은 카페 천장에 설치된 정사각형 천장 카세트형 에어컨",
    ja: "小さなカフェの天井に設置された正方形の天井カセット形エアコン",
    zh: "小咖啡馆天花板上的方形天花机",
  },
  "Tall floor-standing aircon in the corner of an office reception": {
    fil: "Matangkad na floor-mounted na aircon sa sulok ng reception ng isang opisina",
    ko: "사무실 리셉션 구석에 놓인 키 큰 스탠드형 에어컨",
    ja: "オフィスの受付の隅にある背の高い床置形エアコン",
    zh: "办公室前台角落里的高大立柜式空调",
  },
  "Long air vents set flush in the ceiling of a meeting room": {
    fil: "Mahahabang air vent na nakapantay sa kisame ng isang meeting room",
    ko: "회의실 천장에 매립된 긴 송풍구",
    ja: "会議室の天井に埋め込まれた細長い吹き出し口",
    zh: "会议室天花板上嵌平安装的长条形出风口",
  },
  "Outdoor aircon units on the side of a condo building in the morning": {
    fil: "Mga outdoor unit ng aircon sa gilid ng isang condo building sa umaga",
    ko: "아침 햇살 속 콘도 건물 외벽에 설치된 에어컨 실외기들",
    ja: "朝のコンドミニアムの建物の側面に並ぶエアコン室外機",
    zh: "清晨公寓楼侧面的空调室外机",
  },
  "Dismiss greeting": { fil: "Isara ang pagbati", ko: "인사말 닫기", ja: "あいさつを閉じる", zh: "关闭问候语" },
  "Chat with our auto-reply helper": { fil: "Mag-chat sa aming auto-reply helper", ko: "자동 응답 도우미와 채팅하기", ja: "自動応答サポートとチャット", zh: "与我们的自动回复助手聊天" },
  "Chat messages": { fil: "Mga mensahe sa chat", ko: "채팅 메시지", ja: "チャットのメッセージ", zh: "聊天消息" },
  "Close chat": { fil: "Isara ang chat", ko: "채팅 닫기", ja: "チャットを閉じる", zh: "关闭聊天" },
  "My aircon is not cold": { fil: "Hindi lumalamig ang aircon ko", ko: "에어컨이 시원하지 않아요", ja: "エアコンが冷えません", zh: "我的空调不制冷" },
  "My aircon is leaking water": { fil: "Tumutulo ang tubig sa aircon ko", ko: "에어컨에서 물이 새요", ja: "エアコンから水が漏れています", zh: "我的空调漏水" },
  "How much does it cost?": { fil: "Magkano ang bayad?", ko: "비용이 얼마인가요?", ja: "料金はいくらですか？", zh: "费用是多少？" },
  "What services do you offer?": { fil: "Anong mga serbisyo ang inaalok ninyo?", ko: "어떤 서비스를 제공하나요?", ja: "どんなサービスがありますか？", zh: "你们提供哪些服务？" },
  "How can I contact you?": { fil: "Paano kayo makokontak?", ko: "어떻게 연락하면 되나요?", ja: "連絡方法を教えてください", zh: "怎样联系你们？" },
  "Your question": { fil: "Ang tanong ninyo", ko: "질문", ja: "ご質問", zh: "您的问题" },
  "e.g. split type not cold, Makati": { fil: "hal. split type, hindi lumalamig, Makati", ko: "예: 벽걸이형 시원하지 않음, Makati", ja: "例：壁掛け形が冷えない、Makati", zh: "例如：壁挂式不制冷，Makati" },
  "Maintenance contract": { fil: "Maintenance contract", ko: "정기 유지보수 계약", ja: "保守契約", zh: "维保合同" },
  "Buying a unit": { fil: "Pagbili ng unit", ko: "에어컨 구매", ja: "エアコンの購入", zh: "购买空调" },
  "Not sure": { fil: "Hindi sigurado", ko: "잘 모르겠어요", ja: "わかりません", zh: "不确定" },
  "3 HP or more": { fil: "3 HP pataas", ko: "3 HP 이상", ja: "3 HP以上", zh: "3 HP及以上" },
  "Any time": { fil: "Kahit anong oras", ko: "시간 무관", ja: "指定なし", zh: "任何时间" },
  "Morning": { fil: "Umaga", ko: "오전", ja: "午前", zh: "上午" },
  "Afternoon": { fil: "Hapon", ko: "오후", ja: "午後", zh: "下午" },
  "A check-up is ₱1,500, and we take it off the bill if you go ahead with the repair.": {
    fil: "₱1,500 ang check-up, at ibabawas namin ito sa bill kung itutuloy ninyo ang repair.",
    ko: "점검 비용은 ₱1,500이며, 수리를 진행하시면 이 금액을 청구액에서 차감해 드립니다.",
    ja: "点検は₱1,500で、修理をご依頼いただく場合はその分を請求額から差し引きます。",
    zh: "检查费为₱1,500，如果您决定维修，这笔费用将从账单中扣除。",
  },
  "Send it to us one of these ways.": { fil: "Ipadala ito sa amin sa isa sa mga paraang ito.", ko: "아래 방법 중 하나로 보내 주세요.", ja: "次のいずれかの方法でお送りください。", zh: "请通过以下任一方式发送给我们。" },
  "This website is not connected to an inbox yet, so nothing was sent.": {
    fil: "Hindi pa nakakonekta sa inbox ang website na ito, kaya walang naipadala.",
    ko: "이 웹사이트는 아직 수신함에 연결되어 있지 않아 아무것도 전송되지 않았습니다.",
    ja: "このウェブサイトはまだ受信箱に接続されていないため、何も送信されていません。",
    zh: "本网站尚未连接收件箱，因此未发送任何内容。",
  },
  "Copied. Paste it into your message.": { fil: "Nakopya na. I-paste ito sa mensahe ninyo.", ko: "복사되었습니다. 메시지에 붙여 넣으세요.", ja: "コピーしました。メッセージに貼り付けてください。", zh: "已复制。请粘贴到您的消息中。" },
  "Sending…": { fil: "Ipinapadala…", ko: "보내는 중…", ja: "送信中…", zh: "正在发送…" },
  "Hello! What is your aircon doing?": { fil: "Hello! Ano ang nangyayari sa aircon ninyo?", ko: "안녕하세요! 에어컨에 어떤 문제가 있나요?", ja: "こんにちは！エアコンはどんな状態ですか？", zh: "您好！您的空调出了什么状况？" },
  "Tell me the problem, or ask about our services, costs or a visit. I can fill in the request form for you.": {
    fil: "Sabihin ninyo ang problema, o magtanong tungkol sa serbisyo, presyo o pagbisita. Puwede kong i-fill out ang request form para sa inyo.",
    ko: "문제를 알려 주시거나 서비스, 비용, 방문에 대해 물어보세요. 요청서를 대신 작성해 드릴 수 있어요.",
    ja: "症状を教えていただくか、サービス・料金・訪問についてご質問ください。依頼フォームの入力も代わりに行えます。",
    zh: "请告诉我问题所在，或咨询我们的服务、费用或上门事宜。我可以帮您填写表单。",
  },
  "You can write in any language. Other languages go through an online translator.": {
    fil: "Puwede kayong mag-message sa kahit anong wika. Ang ibang wika ay dumadaan sa online translator.",
    ko: "어떤 언어로든 작성하실 수 있어요. 다른 언어는 온라인 번역기를 거쳐요.",
    ja: "どの言語でも入力できます。その他の言語はオンライン翻訳を経由します。",
    zh: "您可以使用任何语言输入。其他语言将通过在线翻译处理。",
  },
  "We could not confirm that your request was sent": {
    fil: "Hindi namin makumpirma kung naipadala ang request ninyo",
    ko: "요청이 전송되었는지 확인할 수 없습니다",
    ja: "ご依頼が送信されたか確認できませんでした",
    zh: "我们无法确认您的请求是否已发送",
  },
  "Your request is not sent yet": { fil: "Hindi pa naipapadala ang request ninyo", ko: "요청이 아직 전송되지 않았습니다", ja: "ご依頼はまだ送信されていません", zh: "您的请求尚未发送" },
  "Please check the service, the aircon type and the city.": {
    fil: "Pakitingnan ang serbisyo, ang type ng aircon at ang lungsod.",
    ko: "서비스, 에어컨 종류, 도시를 확인해 주세요.",
    ja: "サービス、エアコンのタイプ、エリア（市）をご確認ください。",
    zh: "请检查服务、空调机型和城市。",
  },
  "Please check the number of units.": { fil: "Pakitingnan ang bilang ng unit.", ko: "대수를 확인해 주세요.", ja: "台数をご確認ください。", zh: "请检查台数。" },
  "Please enter the address for the visit.": { fil: "Pakilagay ang address para sa pagbisita.", ko: "방문할 주소를 입력해 주세요.", ja: "訪問先の住所を入力してください。", zh: "请输入上门地址。" },
  "Please pick a date and a time for the visit.": { fil: "Pumili ng petsa at oras para sa pagbisita.", ko: "방문 날짜와 시간을 선택해 주세요.", ja: "訪問の日付と時間を選んでください。", zh: "请选择上门日期和时间。" },
  "That date has already passed. Please pick another one.": {
    fil: "Lumipas na ang petsang iyan. Pumili ng ibang petsa.",
    ko: "이미 지난 날짜입니다. 다른 날짜를 선택해 주세요.",
    ja: "その日付はすでに過ぎています。別の日付を選んでください。",
    zh: "该日期已过，请另选一个日期。",
  },
  "Please pick a date within the next year.": { fil: "Pumili ng petsa sa loob ng susunod na isang taon.", ko: "앞으로 1년 이내의 날짜를 선택해 주세요.", ja: "今後1年以内の日付を選んでください。", zh: "请选择未来一年内的日期。" },
  "Please enter your name.": { fil: "Pakilagay ang pangalan ninyo.", ko: "이름을 입력해 주세요.", ja: "お名前を入力してください。", zh: "请输入您的姓名。" },
  "Please enter a valid mobile number.": { fil: "Pakilagay ang tamang mobile number.", ko: "올바른 휴대폰 번호를 입력해 주세요.", ja: "正しい携帯電話番号を入力してください。", zh: "请输入有效的手机号码。" },
  "Please enter a valid email address.": { fil: "Pakilagay ang tamang email address.", ko: "올바른 이메일 주소를 입력해 주세요.", ja: "正しいメールアドレスを入力してください。", zh: "请输入有效的电子邮箱地址。" },
  "Call or text": { fil: "Tumawag o mag-text", ko: "전화 또는 문자", ja: "電話・SMS", zh: "电话或短信" },
  "Email": { fil: "Email", ko: "이메일", ja: "メール", zh: "电子邮件" },
  "Messenger": { fil: "Messenger", ko: "Messenger", ja: "Messenger", zh: "Messenger" },
  "This website is now in English. To change it, tell me the language you want, or use the language icon at the top of the page.": {
    fil: "Naka-Filipino na po ang website. Para ibalik sa English, sabihin lang po sa akin ang “English”, o gamitin ang language icon sa itaas ng page.",
    ko: "이제 웹사이트가 한국어로 표시됩니다. 영어로 되돌리려면 “영어”라고 입력하시거나 페이지 상단의 언어 아이콘을 이용해 주세요.",
    ja: "ウェブサイトを日本語に切り替えました。英語に戻すには、「英語」と入力するか、ページ上部の言語アイコンをご利用ください。",
    zh: "网站已切换为中文。如需换回英文，请输入“英文”，或使用页面顶部的语言图标。",
  },
  "How can I help you?": { fil: "Ano po ang maitutulong ko?", ko: "무엇을 도와드릴까요?", ja: "どのようなご用件でしょうか？", zh: "请问有什么可以帮您？" },
  "This website does not have that language, but you can write to me in it. I will answer through an online translator.": {
    fil: "Hindi po available ang language na iyan sa website, pero pwede po kayong mag-message sa akin gamit iyan. Sasagot po ako gamit ang online translator.",
    ko: "이 웹사이트는 해당 언어를 지원하지 않지만, 그 언어로 메시지를 보내셔도 됩니다. 온라인 번역기를 통해 답변해 드립니다.",
    ja: "このウェブサイトはその言語に対応していませんが、その言語でメッセージをお送りいただけます。オンライン翻訳を通してお答えします。",
    zh: "本网站暂不支持该语言，但您可以用该语言发消息，我会通过在线翻译回复您。",
  },
};

// ---- the chat asks for the visitor's language, and can switch the website ----

// The chat's answers in our own Korean, Japanese and Chinese: visitors in those languages never get the online translator's wording, which a stranger
// could plant. Other languages still go through the translator. The Taglish answers are in bot.js.
const CHAT_TEXT = {
  "This is a common issue.": { ko: "자주 발생하는 문제입니다.", ja: "よくある症状です。", zh: "这是常见的问题。" },
  "This is an uncommon issue.": { ko: "흔하지 않은 문제입니다.", ja: "あまり多くない症状です。", zh: "这是不太常见的问题。" },
  "This is a rare issue.": { ko: "드문 문제입니다.", ja: "まれな症状です。", zh: "这是罕见的问题。" },
  "To know exactly what is wrong, the unit needs a proper check-up. Book a visit and we will look at it.": {
    ko: "정확한 원인을 알려면 제대로 된 점검이 필요합니다. 방문을 예약해 주시면 저희가 확인해 드리겠습니다.",
    ja: "正確な原因を知るには、きちんとした点検が必要です。訪問をご予約いただければ、私たちが確認いたします。",
    zh: "要准确了解问题所在，需要对空调进行全面检查。请预约上门，我们会为您查看。",
  },
  "Please switch the aircon off at the breaker and leave it off until it is checked.": {
    ko: "에어컨 차단기를 내려 전원을 끄고, 점검을 받을 때까지 켜지 마세요.",
    ja: "ブレーカーを落としてエアコンの電源を切り、点検が終わるまで入れないでください。",
    zh: "请关闭空调的断路器，在检查之前不要再打开。",
  },
  // Lines about money and contacts: these never go to the public translator (OURS_ONLY in bot.js).
  "The ₱1,500 check-up is for regular aircons. VRF and chilled-water systems cost more, so we quote them.": {
    ko: "₱1,500 점검은 일반 에어컨 기준입니다. VRF와 칠러(냉수식) 시스템은 비용이 더 들어 별도로 견적을 드립니다.",
    ja: "₱1,500の点検は一般的なエアコンの料金です。VRFやチラー（冷水式）システムは費用が高くなるため、個別にお見積もりします。",
    zh: "₱1,500的检查费适用于普通空调。VRF和冷水机组系统费用更高，我们会单独报价。",
  },
  "Tell your friends and family about us and send us proof, like a screenshot. Your check-up is then ₱1,000 instead of ₱1,500.": {
    ko: "친구와 가족에게 저희를 소개하고 스크린샷 등 증빙을 보내 주세요. 그러면 점검비가 ₱1,500 대신 ₱1,000입니다.",
    ja: "ご友人やご家族に私たちを紹介し、スクリーンショットなどの証明をお送りください。点検料が₱1,500ではなく₱1,000になります。",
    zh: "向亲友介绍我们，并把截图等证明发给我们，检查费就从₱1,500降到₱1,000。",
  },
  "A check-up is ₱1,500. We look at the unit, then tell you what is wrong and what the repair costs. If you go ahead, we take the ₱1,500 off the bill.": {
    ko: "점검 비용은 ₱1,500입니다. 기기를 살펴본 뒤 고장 내용과 수리 비용을 알려 드립니다. 수리를 진행하시면 청구 금액에서 ₱1,500을 빼 드립니다.",
    ja: "点検は₱1,500です。エアコンを確認したうえで、不具合の箇所と修理費用をお知らせします。修理をご依頼いただく場合は、請求額から₱1,500を差し引きます。",
    zh: "检查费为₱1,500。我们会先查看空调，然后告诉您哪里出了问题以及维修费用。如果您决定维修，我们会从账单中扣除这₱1,500。",
  },
  "For a repair we start with a ₱1,500 check-up, and we take it off the bill if you go ahead.": {
    ko: "수리는 점검(₱1,500)부터 시작하며, 수리를 진행하시면 그 금액을 청구 금액에서 빼 드립니다.",
    ja: "修理はまず₱1,500の点検から始めます。修理をご依頼いただく場合は、その分を請求額から差し引きます。",
    zh: "维修会先从₱1,500的检查开始；如果您决定维修，这笔费用会从账单中扣除。",
  },
  "You can reach us here:": { ko: "아래 연락처로 문의해 주세요:", ja: "こちらからご連絡いただけます：", zh: "您可以通过以下方式联系我们：" },
  "A check-up is ₱1,500. If you have several units, please ask us for the total.": {
    ko: "점검 비용은 ₱1,500입니다. 기기가 여러 대라면 총액을 문의해 주세요.",
    ja: "点検は₱1,500です。複数台ある場合は、合計金額をお問い合わせください。",
    zh: "检查费为₱1,500。如果您有多台空调，请向我们询问总价。",
  },
  "A check-up is ₱1,500. If you go ahead with the repair, we take it off the bill. If not, you pay only the ₱1,500.": {
    ko: "점검 비용은 ₱1,500입니다. 수리를 진행하시면 청구 금액에서 빼 드립니다. 진행하지 않으시면 ₱1,500만 내시면 됩니다.",
    ja: "点検は₱1,500です。修理をご依頼いただく場合は、その分を請求額から差し引きます。ご依頼されない場合は、₱1,500のみのお支払いとなります。",
    zh: "检查费为₱1,500。如果您决定维修，这笔费用会从账单中扣除；如果不维修，您只需支付₱1,500。",
  },
  "You can pay by GCash or bank transfer. New units and installations need a down payment.": {
    ko: "GCash 또는 계좌 이체로 결제하실 수 있습니다. 새 기기와 설치에는 계약금이 필요합니다.",
    ja: "お支払いはGCashまたは銀行振込をご利用いただけます。新品のご購入と取り付けには内金が必要です。",
    zh: "您可以通过GCash或银行转账付款。购买新机和安装需要支付定金。",
  },
  "We send the payment details ourselves. This chat never gives out a payment number.": {
    ko: "결제 정보는 저희가 직접 보내 드립니다. 이 채팅에서는 송금용 번호나 계좌번호를 절대 알려 드리지 않습니다.",
    ja: "お支払い先の情報は当店から直接お送りします。このチャットでお支払い用の番号をお伝えすることはありません。",
    zh: "付款信息由我们直接发送给您。此聊天窗口绝不会提供付款账号。",
  },
  "We mount the unit and connect the copper tubing, the drain and the wiring. Installations need a down payment.": {
    ko: "기기를 설치하고 동배관, 배수관, 배선을 연결해 드립니다. 설치에는 계약금이 필요합니다.",
    ja: "エアコン本体を取り付け、銅管・ドレン管・配線を接続します。取り付けには内金が必要です。",
    zh: "我们负责安装空调，并连接铜管、排水管和电线。安装需要支付定金。",
  },
  "Yes, we sell new aircon units with the manufacturer's factory warranty. New units need a down payment. Tell us the size of the room and we will send you a quote.": {
    ko: "네, 제조사 보증이 포함된 새 에어컨을 판매합니다. 새 기기에는 계약금이 필요합니다. 방 크기를 알려 주시면 견적을 보내 드리겠습니다.",
    ja: "はい、メーカー保証付きの新品エアコンを販売しております。新品のご購入には内金が必要です。お部屋の広さを教えていただければ、お見積もりをお送りします。",
    zh: "是的，我们出售带厂家保修的全新空调。购买新机需要支付定金。请告诉我们房间的大小，我们会把报价发给您。",
  },
  "We find the fault and quote the repair from the damage we see. It starts with a ₱1,500 check-up, and we take that off the bill if you go ahead.": {
    ko: "고장 부분을 찾아 확인된 손상 정도를 바탕으로 수리 견적을 드립니다. 점검(₱1,500)부터 시작하며, 수리를 진행하시면 그 금액을 청구 금액에서 빼 드립니다.",
    ja: "故障箇所を確認し、損傷の状態をもとに修理のお見積もりをお出しします。まず₱1,500の点検から始め、修理をご依頼いただく場合はその分を請求額から差し引きます。",
    zh: "我们会找出故障，并根据看到的损坏情况报出维修价格。维修先从₱1,500的检查开始；如果您决定维修，这笔费用会从账单中扣除。",
  },
  // Every other line of the chat: Korean, Japanese and Chinese never go to the public translator.
  "Tell us about the system and we will send you a quote.": { ko: "시스템에 대해 알려 주시면 견적을 보내 드리겠습니다.", ja: "システムについて教えていただければ、お見積もりをお送りします。", zh: "请告诉我们系统的情况，我们会给您发送报价。" },
  "Sorry, we do not service York. We work on most other brands.": {
    ko: "죄송합니다. York 제품은 서비스하지 않습니다. 그 밖의 대부분의 브랜드는 작업해 드립니다.",
    ja: "申し訳ございません。York製品には対応しておりません。その他のほとんどのメーカーには対応しております。",
    zh: "抱歉，我们不为York提供服务。其他大多数品牌我们都可以服务。",
  },
  "We only work on aircons. For anything else, please ask us directly.": { ko: "저희는 에어컨만 취급합니다. 그 밖의 문의는 저희에게 직접 해 주세요.", ja: "当店はエアコンのみを扱っております。その他のことは、直接お問い合わせください。", zh: "我们只提供空调服务。其他事项请直接咨询我们。" },
  "Sorry, we only work in Metro Manila.": { ko: "죄송합니다. 저희는 메트로 마닐라에서만 작업합니다.", ja: "申し訳ございません。当店の対応エリアはマニラ首都圏のみです。", zh: "抱歉，我们只在马尼拉大都会提供服务。" },
  "This chat cannot see your request. Please send us a message with the form on this page. We will get back to you.": {
    ko: "이 채팅에서는 고객님의 요청을 확인할 수 없습니다. 이 페이지의 양식으로 메시지를 보내 주세요. 저희가 다시 연락드리겠습니다.",
    ja: "このチャットではお客様のご依頼を確認できません。このページのフォームからメッセージをお送りください。折り返しご連絡いたします。",
    zh: "此聊天窗口无法查看您的请求。请通过本页面的表单给我们留言，我们会回复您。",
  },
  "Units we sell carry the manufacturer's factory warranty. For any other warranty question, please ask us directly.": {
    ko: "저희가 판매하는 기기에는 제조사 보증이 적용됩니다. 그 밖의 보증 관련 문의는 저희에게 직접 해 주세요.",
    ja: "当店で販売するエアコンにはメーカー保証が付いています。その他の保証に関するご質問は、直接お問い合わせください。",
    zh: "我们出售的空调享有原厂保修。其他保修问题请直接咨询我们。",
  },
  "Please ask us about that one directly, and tell us the brand and the type.": {
    ko: "그 부분은 저희에게 직접 문의해 주시고, 브랜드와 종류를 알려 주세요.",
    ja: "その件は直接お問い合わせいただき、メーカーとタイプをお知らせください。",
    zh: "这个问题请直接咨询我们，并告诉我们品牌和机型。",
  },
  "Please send us a message with the form on this page. We will get back to you.": {
    ko: "이 페이지의 양식으로 메시지를 보내 주세요. 저희가 다시 연락드리겠습니다.",
    ja: "このページのフォームからメッセージをお送りください。折り返しご連絡いたします。",
    zh: "请通过本页面的表单给我们留言，我们会回复您。",
  },
  "That depends on the unit and the job. Please ask us when we confirm your schedule.": {
    ko: "기기와 작업 내용에 따라 다릅니다. 일정을 확인할 때 저희에게 문의해 주세요.",
    ja: "エアコンと作業内容によって異なります。日程を確認する際にお問い合わせください。",
    zh: "这取决于空调和具体的工作内容。请在我们与您确认时间时询问我们。",
  },
  "We sell new units. For used or old units, please ask us directly.": {
    ko: "저희는 새 기기를 판매합니다. 중고 또는 오래된 기기는 저희에게 직접 문의해 주세요.",
    ja: "当店では新品のエアコンを販売しております。中古品や古いエアコンについては、直接お問い合わせください。",
    zh: "我们出售全新空调。二手或旧空调的问题，请直接咨询我们。",
  },
  "I am an auto-reply helper, not a person. I can answer common questions and fill in the request form for you.": {
    ko: "저는 사람이 아닌 자동 응답 도우미입니다. 자주 묻는 질문에 답하고, 요청 양식을 대신 작성해 드릴 수 있습니다.",
    ja: "私は人間ではなく、自動応答のサポートです。よくあるご質問にお答えしたり、依頼フォームをお客様に代わって入力したりできます。",
    zh: "我是自动回复助手，不是真人。我可以回答常见问题，并为您填写请求表单。",
  },
  "Every job is quoted, so we have no fixed price list. Tell us about the unit and we will send you a quote.": {
    ko: "모든 작업에 견적을 드리므로 정해진 가격표는 없습니다. 기기에 대해 알려 주시면 견적을 보내 드리겠습니다.",
    ja: "すべての作業はお見積もりとなるため、決まった料金表はありません。エアコンについて教えていただければ、お見積もりをお送りします。",
    zh: "每项服务都会单独报价，所以我们没有固定的价目表。请告诉我们空调的情况，我们会把报价发给您。",
  },
  "It depends on how many hours it runs and how dusty the place is. Ask us and we will suggest a schedule for your unit.": {
    ko: "기기를 몇 시간 사용하는지, 장소에 먼지가 얼마나 많은지에 따라 다릅니다. 문의해 주시면 고객님 기기에 맞는 일정을 제안해 드리겠습니다.",
    ja: "運転時間の長さと、設置場所のほこりの多さによって異なります。お問い合わせいただければ、お客様のエアコンに合ったスケジュールをご提案します。",
    zh: "这取决于空调的运行时长以及所在环境的灰尘程度。欢迎咨询，我们会为您的空调建议合适的时间安排。",
  },
  "We do freon recharges. Every job is quoted: tell us the type of aircon and we will send you a quote.": {
    ko: "프레온 충전 작업을 해 드립니다. 모든 작업에 견적을 드립니다. 에어컨 종류를 알려 주시면 견적을 보내 드리겠습니다.",
    ja: "フロンガスの充填を行っております。すべての作業はお見積もりとなります。エアコンのタイプを教えていただければ、お見積もりをお送りします。",
    zh: "我们提供加氟服务。每项服务都会单独报价：请告诉我们空调机型，我们会把报价发给您。",
  },
  "We take the unit down and set it up again in another room or at a new address in Metro Manila.": {
    ko: "기기를 분리하여 다른 방이나 메트로 마닐라 내 새 주소지에 다시 설치해 드립니다.",
    ja: "エアコンを取り外し、別のお部屋やマニラ首都圏内の新しいご住所に再度取り付けます。",
    zh: "我们会把空调拆下，重新安装到另一个房间，或您在马尼拉大都会的新地址。",
  },
  "Maintenance contracts are scheduled cleaning and checks for homes, shops and buildings with several units.": {
    ko: "유지보수 계약은 여러 대를 사용하는 가정, 매장, 건물을 위한 정기 청소 및 점검입니다.",
    ja: "保守契約は、複数台をお使いのご家庭・店舗・ビル向けの定期クリーニングと点検です。",
    zh: "维护保养合约为拥有多台空调的家庭、店铺和楼宇提供定期清洗和检查。",
  },
  "We wash the filters, coils and blower, and flush the drain line so water runs out. The price depends on the type of aircon.": {
    ko: "필터, 코일, 송풍팬을 세척하고, 물이 잘 빠지도록 배수관 내부를 물로 세척합니다. 가격은 에어컨 종류에 따라 다릅니다.",
    ja: "フィルター、コイル、送風ファンを洗浄し、水がきちんと流れるようドレン管を洗い流します。料金はエアコンのタイプによって異なります。",
    zh: "我们会清洗过滤网、盘管和风扇，并冲洗排水管，让水能顺利排出。价格取决于空调机型。",
  },
  "The right horsepower depends on the size of the room, how much sun it gets and how many people use it. Put that in the form and we will suggest a size.": {
    ko: "알맞은 마력은 방 크기, 햇빛이 드는 정도, 사용하는 인원수에 따라 다릅니다. 양식에 이 내용을 적어 주시면 알맞은 용량을 제안해 드리겠습니다.",
    ja: "適切な馬力は、お部屋の広さ、日当たり、使用する人数によって異なります。フォームにご記入いただければ、適したサイズをご提案します。",
    zh: "合适的匹数取决于房间大小、日照多少以及使用人数。请在表单中填写这些信息，我们会为您建议合适的匹数。",
  },
  "We come to you, anywhere in Metro Manila.": { ko: "메트로 마닐라 어디든 직접 방문해 드립니다.", ja: "マニラ首都圏内であれば、どこでもお伺いします。", zh: "马尼拉大都会范围内，我们都可以上门服务。" },
  "Ask for a visit with the form: pick the day you want, and morning, afternoon or any time. We confirm the schedule with you first.": {
    ko: "양식으로 방문을 요청해 주세요. 원하시는 날짜와 함께 오전, 오후, 시간 무관 중 하나를 선택해 주시면 됩니다. 일정은 먼저 고객님과 확인합니다.",
    ja: "フォームから訪問をご依頼ください。ご希望の日と、午前・午後・時間指定なしのいずれかをお選びください。日程は事前にお客様と確認します。",
    zh: "请通过表单预约上门：选择您希望的日期，以及上午、下午或任意时间。我们会先与您确认时间。",
  },
  "We work anywhere in Metro Manila.": { ko: "메트로 마닐라 어디에서든 작업합니다.", ja: "マニラ首都圏内であれば、どこでも対応いたします。", zh: "马尼拉大都会范围内我们都提供服务。" },
  "We work on most brands, except York. Put the brand in the form and we will confirm.": {
    ko: "York를 제외한 대부분의 브랜드를 취급합니다. 양식에 브랜드를 적어 주시면 확인해 드리겠습니다.",
    ja: "York以外のほとんどのメーカーに対応しております。フォームにメーカーをご記入いただければ、確認いたします。",
    zh: "除York外，我们为大多数品牌提供服务。请在表单中填写品牌，我们会为您确认。",
  },
  "We handle window, split, inverter, cassette, floor-mounted and ducted aircons.": {
    ko: "창문형, 벽걸이형, 인버터형, 천장 카세트형, 스탠드형, 덕트형 에어컨을 취급합니다.",
    ja: "窓用、壁掛け形、インバーター、天井カセット形、床置形、ダクト形のエアコンに対応しております。",
    zh: "我们服务的空调机型有：窗式、壁挂式、变频、天花式、立柜式和风管式。",
  },
  "We do:": { ko: "저희는 다음 서비스를 제공합니다:", ja: "当店では次のサービスを提供しております：", zh: "我们提供以下服务：" },
  "• Cleaning": { ko: "• 청소", ja: "• クリーニング", zh: "• 清洗" },
  "• Repair and check-ups": { ko: "• 수리 및 점검", ja: "• 修理・点検", zh: "• 维修和检查" },
  "• Freon recharge": { ko: "• 프레온 충전", ja: "• フロンガスの充填", zh: "• 加氟" },
  "• Installation": { ko: "• 설치", ja: "• 取り付け", zh: "• 安装" },
  "• Dismantling and relocation": { ko: "• 분리 및 이전 설치", ja: "• 取り外し・移設", zh: "• 拆机和移机" },
  "• Maintenance contracts": { ko: "• 유지보수 계약", ja: "• 保守契約", zh: "• 维护保养合约" },
  "• New units for sale": { ko: "• 새 기기 판매", ja: "• 新品エアコンの販売", zh: "• 全新空调销售" },
  "We work on aircons in homes and businesses, anywhere in Metro Manila.": { ko: "메트로 마닐라 어디든 가정과 사업장의 에어컨 서비스를 제공합니다.", ja: "マニラ首都圏内であればどこでも、ご家庭・事業所のエアコンに対応いたします。", zh: "我们为马尼拉大都会各地的家庭和企业提供空调服务。" },
  "Use the form on this page: pick the service and the type of aircon, and tell us what is wrong. We will get back to you with a quote.": {
    ko: "이 페이지의 양식을 이용해 주세요. 서비스와 에어컨 종류를 선택하고 어떤 문제가 있는지 알려 주세요. 견적과 함께 다시 연락드리겠습니다.",
    ja: "このページのフォームをご利用ください。サービスとエアコンのタイプを選び、どのような不具合かをお知らせください。お見積もりとあわせて折り返しご連絡いたします。",
    zh: "请使用本页面的表单：选择服务和空调机型，并告诉我们出了什么问题。我们会回复您并附上报价。",
  },
  "Okay! I am here if you need anything else.": { ko: "알겠습니다! 더 필요하신 것이 있으면 언제든 말씀해 주세요.", ja: "承知しました！ほかにご用があれば、いつでもお声がけください。", zh: "好的！如果您还需要什么，随时找我。" },
  "You're welcome! Anything else?": { ko: "별말씀을요! 더 궁금하신 점이 있으신가요?", ja: "お役に立ててうれしいです！ほかに何かございますか？", zh: "不客气！还有其他需要帮忙的吗？" },
  "Hello! Tell me what your aircon is doing, or ask about our services, costs or a visit.": {
    ko: "안녕하세요! 에어컨 상태를 알려 주시거나, 저희 서비스, 비용, 방문에 대해 물어보세요.",
    ja: "こんにちは！エアコンの症状を教えていただくか、サービス・料金・訪問についてお気軽にご質問ください。",
    zh: "您好！请告诉我您的空调出现了什么情况，或者咨询我们的服务、费用或上门事宜。",
  },
  "The price of a cleaning depends on the type of aircon. Tell us the type and how many units, and we will send you a quote.": {
    ko: "청소 요금은 에어컨 종류에 따라 다릅니다. 종류와 대수를 알려 주시면 견적을 보내 드리겠습니다.",
    ja: "クリーニングの料金はエアコンのタイプによって異なります。タイプと台数を教えていただければ、お見積もりをお送りします。",
    zh: "清洗价格取决于空调机型。请告诉我们机型和台数，我们会把报价发给您。",
  },
  "Got it. Tap the button below and I will fill that in for you.": { ko: "알겠습니다. 아래 버튼을 누르시면 제가 대신 입력해 드리겠습니다.", ja: "承知しました。下のボタンをタップしていただければ、こちらで入力いたします。", zh: "好的。请点击下方按钮，我会为您填好。" },
  "Great! Tap the button below to open the form.": { ko: "좋습니다! 아래 버튼을 눌러 양식을 열어 주세요.", ja: "かしこまりました！下のボタンをタップしてフォームを開いてください。", zh: "太好了！请点击下方按钮打开表单。" },
  "Okay! What can I help you with?": { ko: "알겠습니다! 무엇을 도와드릴까요?", ja: "承知しました！どのようなご用件でしょうか？", zh: "好的！请问有什么可以帮您？" },
  "Sorry, I do not know that one. I can help with aircon problems, our services, costs and visits.": {
    ko: "죄송합니다. 그 내용은 잘 모르겠습니다. 에어컨 문제, 저희 서비스, 비용, 방문에 대해 도와드릴 수 있습니다.",
    ja: "申し訳ございません。その件はわかりかねます。エアコンのトラブル、当店のサービス、料金、訪問についてご案内できます。",
    zh: "抱歉，这个问题我不太清楚。我可以为您解答空调问题，以及介绍我们的服务、费用和上门事宜。",
  },
  "Yes, we work in {city}.": { ko: "네, {city} 지역에서 작업합니다.", ja: "はい、{city}にも対応しております。", zh: "是的，我们在{city}提供服务。" },
  "This chat cannot see your request. You can reach us here:": {
    ko: "이 채팅에서는 고객님의 요청을 확인할 수 없습니다. 아래 연락처로 문의해 주세요:",
    ja: "このチャットではお客様のご依頼を確認できません。こちらからご連絡いただけます：",
    zh: "此聊天窗口无法查看您的请求。您可以通过以下方式联系我们：",
  },
};
// Our own text for a line of the chat in code (ko, ja or zh), or undefined. city: the city the chat knows, so "Yes, we work in Makati." is "Yes, we work in {city}.".
const ownText = (line, code, city) => CHAT_TEXT[line]?.[code] || city && CHAT_TEXT[line.replace(city, "{city}")]?.[code]?.replace("{city}", city);

const ASK_LANGUAGE = { en: "What is your language?", fil: "Anong wika po ang gusto ninyo?", ko: "어떤 언어를 사용하시나요?", ja: "ご希望の言語は何ですか？", zh: "您使用哪种语言？" };

// How people name each language. "Hapon" also means afternoon, so it is not here.
const LANGUAGE_NAMES = {
  en: /\benglish\b|\bingl[eé]s\b|영어|英語|英语|英文/,
  fil: /\b(?:filipino|pilipino|(?:mag|nag|magta|nagta|pa)?tagalog|taglish)\b|필리핀어|타갈로그어?|フィリピン語|タガログ語|菲律宾语|菲律賓語|他加禄语/,
  ko: /\b(?:korean|koreano|hangul)\b|한국어|한국말|한글|韓国語|韩语|韓語|韩文|韓文/,
  ja: /\b(?:japanese|nihongo|hapones)\b|일본어|일본말|日本語|日语|日語|日文/,
  zh: /\b(?:chinese|mandarin|intsik)\b|중국어|중국말|中国語|中文|汉语|漢語|华语|華語|普通话|普通話|国语|國語|简体|簡體|繁体|繁體/,
};
const NAMED = `(?:${Object.values(LANGUAGE_NAMES).map(names => names.source).join("|")})`, ANY_LANGUAGE = new RegExp(NAMED, "g");
const OTHER_LANGUAGE = /\b(?:spanish|espa[ñn]ol|french|fran[cç]ais|german|deutsch|italiano?|portuguese|portugu[eê]s|russian|arabic|vietnamese|thai|indonesian|bahasa|bisaya|cebuano|ilocano|ilonggo)\b|русский|العربية|ภาษาไทย|tiếng việt/;
// The language a visitor does not want: "from Korean", "no Korean", "I do not speak English", "영어 못해요", "英語は話せません", "不要中文".
const BETWEEN = `(?:(?!${NAMED})[^,，、。.!?！？\\n])*?`;
const UNWANTED = new RegExp(`\\bfrom (?:the )?${NAMED}|(?:\\b(?:no|not|don'?t|can'?t|cannot|hindi|huwag|wag)\\b|不(?:会|會|懂|说|說|要|想|是|用|能)|[别別]用)${BETWEEN}${NAMED}`
  + `|${NAMED}${BETWEEN}(?:못|몰라|모르|아니|말고|싫|안 ?[돼되](?!나요|요? ?\\?)|ない(?!です|か)|ません(?!か)|ダメ|だめ|無理|苦手|[看听聽]不懂|不行)`, "g");
const SWITCH_BACK = /\b(?:switch|change|go|put|turn|set)\b.*\bback\b|\b(?:paki|buma)?i?balik\b|원래대로|되돌려|돌려|元に戻|もとに戻|戻して|换回|換回|切回|改回/;
// The other words of a request to change the language. "Do you have a Japanese brand?" has words that are not here, so it is not one.
const SWITCH_WORDS = [
  /\b(?:please|pls|plz|switch|change|translate|set|make|turn|put|go|return|back|to|in|into|the|this|that|it|site|website|web|page|chat|version|languages?|can|could|you|u|do|speak|talk|reply|answer|use|i'd|i'm|i'll|i|id|im|am|we|me|my|is|want|would|like|prefer|need|now|no|ok|okay|yes|yeah|hi|hello|again|only|just|let's|lets|and|a|what|which|have|other|another|different|thanks|thank|po|opo|sa|ng|ang|na|nga|lang|nalang|naman|muna|sana|ko|mo|ka|ako|tayo|pa|paki|pakipalit|pakiibalik|pakibalik|palitan|palit|ipalit|ibalik|balik|bumalik|dati|ilipat|gawing|gawin|gusto|gamitin|wika|iba|ibang|pwede|puwede|ba|bang|yung|mag|salamat)\b/g,
  /웹사이트|홈페이지|사이트|페이지|화면|다른|언어|원래대로|되돌려|돌려|돌아가|바꿔|바꾸|변경|전환|사용|번역|답변|말씀|말해|부탁|드려요|드립니다|합니다|습니다|할게요|씁니다|써요|쓸게요|겠어요|겠|주시겠어요|주실래요|주실|주세요|해줘|줘|싶어요|싶|입니다|이에요|예요|안녕하세요|가능|한가요|있나요|되나요|돼요|해요|아니요|아니오|아니|에서|수|다시|이제|저는|나는|으로|로|를|을|은|는|이|가|좀|해|하고|고|놔|요|네/g,
  /ウェブサイト|サイト|ページ|言語|切り替え|切替|変更|変え|戻し|戻す|もどし|表示|翻訳|話せます|話します|話せ|使い|お願い|大丈夫|いただけ|ください|下さい|くれません|くれます|もらえます|できます|したい|たい|します|して|です|ます|あり|から|ので|元|他|別|私|また|に|を|で|は|が|へ|の|も|と|て|か|い|し|す/g,
  /可不可以|网站|網站|网页|網頁|页面|頁面|语言|語言|不好意思|麻烦|麻煩|谢谢|謝謝|请问|請問|怎么|怎麼|其|它|原来|原來|原本|翻译|翻譯|一下|可以|切换|切換|请|請|把|将|將|用|说|說|讲|講|看|我|你|您|想|要|会|會|能|有|别|別|換|换|切|改|成|回|到|为|為|来|來|给|給|吧|吗|嗎|的|了|是|再|帮|幫|好/g,
];

// What a message asks for: the code of one of LANGUAGES, "ask" (a change, without saying to which language), "other" (a language the website
// does not have) or "" (not about the language at all). before: the language to switch back to.
function languageAsked(message, before) {
  const t = message.toLowerCase().normalize("NFC").replace(/[’‘]/g, "'").replace(/([会會是要想能])不\1/g, "$1").replace(UNWANTED, " "); // 能不能 is "can", not "cannot"
  const named = (t.match(ANY_LANGUAGE) || []).pop(); // "Korean to English": the last one
  const rest = SWITCH_WORDS.reduce((left, words) => left.replace(words, " "), t.replace(ANY_LANGUAGE, " ").replace(OTHER_LANGUAGE, " ")).replace(/[^\p{L}\p{N}]/gu, "");
  // With a language named, one leftover Korean, Japanese or Chinese letter is a word ending. Two are a word, like "address" in 英文地址.
  if (/\p{Script=Latin}|\p{N}/u.test(rest) || rest.length > (named ? 1 : 0)) return "";
  if (named) return Object.keys(LANGUAGE_NAMES).find(code => LANGUAGE_NAMES[code].test(named));
  if (before && SWITCH_BACK.test(t)) return before;
  return OTHER_LANGUAGE.test(t) ? "other" : /\blanguages?\b|\bwika\b|언어|言語|语言|語言/.test(t) ? "ask" : "";
}

// The language a message is written in, as far as its letters tell: "ko", "ja", "zh" or "". Chinese characters alone can be Japanese too.
// A few such letters in an English sentence, like a name, do not count.
function writtenIn(message, japanese) {
  const count = letters => (message.match(letters) || []).length;
  const korean = count(/\p{Script=Hangul}/gu), kana = count(/[\p{Script=Hiragana}\p{Script=Katakana}]/gu), han = count(/\p{Script=Han}/gu);
  if (!korean && !kana && !han || (korean + kana + han) * 3 < count(/\p{Script=Latin}/gu)) return "";
  return korean ? "ko" : kana || japanese ? "ja" : "zh";
}

// The online translator sometimes returns scrambled letters ("‚±‚ê") for Korean, Japanese or Chinese. Such a text is not shown.
const LETTERS = { ko: /\p{Script=Hangul}/u, ja: /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u, zh: /\p{Script=Han}/u };
// english: the line it translates. A Latin word it does not have ("WeChat fakeid") is not shown.
const readable = (text, to, english = "") => !LETTERS[to.slice(0, 2)] || LETTERS[to.slice(0, 2)].test(text)
  && (text.normalize("NFKC").match(/\p{Script=Latin}+/gu) || []).every(word => english.toLowerCase().includes(word.toLowerCase()));

if (typeof module !== "undefined") module.exports = { LANGUAGES, TEXT, ASK_LANGUAGE, LANGUAGE_NAMES, languageAsked, writtenIn, readable, CHAT_TEXT, ownText }; // lets test.js check the translations
