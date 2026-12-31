// OMHG EVA SCHOOL · Workshop (inventory + stock-takes). Shared by the admin page and the teacher page.
// Server: apps-script/Workshop.gs. Every change is logged there with the time and who.
// WS.mount(el, { call(action, data) → Promise, admin, me })
// Uses the pages' own helpers: prPrint (printing / PDF with the school header and logos), xlsxBlob + prDownload
// (Excel files), readXlsxFirstSheet (reading an Excel sheet).
(function () {
  "use strict";
  const TX = {
    en: {
      ws: "Workshop", items: "Items", benches: "Benches", takes: "Stock-takes", log: "Change log", shop: "Purchase requests", newWs: "New workshop", settings: "Workshop settings",
      none: "No workshop yet.", noneT: "You are not responsible for a workshop yet. George or Ramy can add you.", addFirst: "Add the first workshop",
      total: "items", low: "low", maint: "in maintenance", missDam: "missing or damaged", open: "stock-take in progress",
      search: "Search name, ID or old code…", all: "All", allKinds: "All types", allCats: "All categories", allPlaces: "All places", allStatus: "Any status",
      group: "Group by", gCat: "Category", gPlace: "Place", gKind: "Type", gNone: "No groups", sort: "Sort", sName: "Name", sId: "ID", sQty: "Quantity", sUpd: "Last change",
      onlyLow: "Low only", addItem: "+ Item", import: "Import sheet", print: "Print / PDF", excel: "Excel", lang: "عربي",
      asset: "Asset · device", tool: "Asset · tool", consumable: "Consumable", assetS: "Device", toolS: "Tool", consumableS: "Consumable",
      ok: "OK", maintenance: "Needs maintenance", missing: "Missing · search", damaged: "Damaged", lowS: "Low",
      id: "ID", oldCode: "Old code", name: "Item", kind: "Type", category: "Category", unit: "Unit", qty: "Quantity", min: "Minimum", lastBought: "Last bought",
      place: "Place", status: "Status", damagedQ: "Damaged", notes: "Notes", updated: "Last change", by: "By", noItems: "No items match.",
      save: "Save", cancel: "Cancel", close: "Close", del: "Remove", edit: "Edit", use: "Issue", add: "Receive", history: "History",
      filters: "Filters", showN: "Show {n} items", clearAll: "Clear all", selectM: "Select", doneB: "Done", moreB: "More", sortB: "Sort", groupB: "Group",
      itemsN: "{n} items", missWill: "{n} will be marked missing", newQty: "New quantity: {n}", lowN: "{n} low", maintU: "{n} maintenance", probU: "{n} broken or missing", reqN: "Requests: {n}",
      takeOpen: "Stock-take open", countedOf: "{n} / {t}",
      condBtn: "Condition (maintenance, broken, missing)", maintN: "Needs maintenance", brokenN: "Broken", missingN: "Missing", workingN: "working", allOk: "All OK",
      condOf: "of {n} on record", condWhat: "What happened? (e.g. CPU fan, screen cracked)",
      unitsT: "Units", numberU: "Give each unit its own number and QR label", numberMore: "Number {n} more", numberHint: "Each unit gets a number like {id}, its serial and a QR label of its own. The counts above are given to the last units: check which ones.",
      serial: "Serial no.", model: "Model", unitNo: "Unit", cond: "Condition", note: "Note", unitLabels: "Labels for these units", unitOf: "Unit {no} of {q}", allUnits: "All units",
      benchPlans: "Class bench plans", scanLabel: "Scan a label", scanLabelHint: "Point the camera at the QR sticker on the device, 10–20 cm away.", scanQRT: "Scan the QR label", scanSerInstead: "Scan a serial barcode instead", scanQRInstead: "Scan the QR label instead", scanSerHint: "Point the camera at the factory serial barcode on the device.", notLabel: "That code is not a label of this workshop: {c}", askBuy: "Ask to buy", requested: "already requested", partsReq: "{n} part(s) asked to buy", scan: "Scan", scanT: "Scan the barcode", scanBHint: "Point the camera at the serial barcode. On Siemens labels it is the one marked S.", scanPhoto: "Take a photo instead", scanNoCam: "The camera can't open here. Take a photo of the label instead.",
      scanGot: "Found", scanSerial: "serial", scanModel: "order no. → model", scanEan: "product code (not the serial)", scanUse: "Use", scanNext: "Next unit", scanNone: "No barcode found in the photo. Try closer, flat and in good light.",
      saving: "Saving…", savedTick: "Saved", done: "Done", scanFilled: "{u}: serial {s}",
      bench: "Bench", benches: "Benches", noBench: "no bench", onBench: "Is it on bench {b}?", yesHere: "Yes", foundAt: "No, found at…", wrongBench: "wrong bench", foundAtB: "found at {b}",
      parts: "Parts", partsList: "Parts list", partsHint: "One part per line. The first part is the device itself (missing → the unit is missing, broken → broken).", copyParts: "Copy from…",
      checkT: "Check", checkSave: "Save check", checkNext: "Save · next unit", checked: "Checked", countedTake: "counted in the open stock-take", lastCheck: "Last check", never: "never",
      notChecked: "not checked", allOk: "all OK", pOk: "OK", pBroken: "Broken", pMissing: "Missing", condFromParts: "Condition (from the parts, you can change it)", editDetails: "Edit details",
      benchHere: "Devices on bench {b}", benchEmpty: "Nothing on this bench yet.", editBenches: "Edit benches", benchesHint: "One bench per line or separated by commas, e.g. 1A, 1B … 6B, Store.",
      dupSerial: "same serial as {u}", sortBy: "Tap a column title to sort", belongsTo: "belongs to {b}", missingHere: "{u} is not here (found at {b})", noPartsYet: "No parts list yet: set it to check each part.",
      serialHint: "Tap the barcode button to scan the label, or type it. Each field saves by itself.", unitsN: "{n} numbered", noUnitsChange: "Nothing changed.", unitGone: "That unit no longer exists.", unitsMaint: "units need maintenance", unitsProb: "units broken or missing",
      minPctL: "Minimum for consumables (%)", minPctHint: "A purchase request is made by itself when a consumable falls to this share of its quantity.", applyAll: "Apply this percentage to all consumables now",
      minPctOf: "% of the current quantity", sortHint: "Click a column title to sort", scanHint: "Scan the QR to open this item",
      issueH: "Issue (used or given out)", damagedH: "Damaged or lost", receiveH: "Receive (a purchase arrived)", tickHint: "Tick items to print labels or a list for them only, set their minimum, or request a purchase.",
      ticked: "{n} ticked", clearTick: "Clear", setMin: "Set minimum…", reqBuy: "Request purchase", minHow: "Minimum for the ticked consumables (a request is made when the quantity reaches it)",
      minPct: "{p}% of the current quantity", minVal: "The same number for all", needed: "Needed", ordered: "Ordered", received: "Received", cancelled: "Cancelled",
      markOrdered: "Ordered", markReceived: "Received…", cancelReq: "Cancel", asked: "To buy", got: "Received", auto: "automatic", reqClosed: "Closed requests",
      noReq: "No purchase requests. A request is made by itself when a consumable reaches its minimum.", reqDoc: "Purchase request", sigAsk: "Requested by", sigApprove: "Approved by", sigBuy: "Purchasing",
      recvHow: "How many arrived?", reqOpen: "open requests", issued: "issued", minDone: "Minimum set for {n} items.", reqDone: "{n} purchase requests added.",
      name_: "Name (English)", nameAr: "Name (Arabic)", letter: "ID letter", resp: "Responsible teachers", archived: "Archived (hidden from teachers)",
      plan: "Plan a stock-take", title: "Title", reason: "Reason", date: "Date", deadline: "Finish by", committee: "Committee", role: "Role", addPerson: "+ Person",
      r_start: "Start of semester", r_end: "End of semester", r_handover: "Handover (teacher leaving)", r_other: "Other", r_past: "Past (paper sheet)",
      progress: "{n} of {t} counted", onlyNot: "Not counted yet", found: "Found", onRecord: "On record", diff: "Difference", closeTake: "Close and apply",
      checklist: "Blank checklist", report: "Report", reportFull: "Stock-take report", statusOpen: "In progress", statusClosed: "Closed", counted: "counted",
      file: "Workshop file", labels: "Labels", invList: "Inventory list", shopList: "Shopping list", logList: "Change log",
      buy: "Buy", buyHint: "like last time", noLow: "Nothing is low.", from: "From", to: "To", action: "Action", detail: "Change", before: "Before", after: "After",
      sigCommittee: "Stock-take committee", sigCustody: "Person in charge", sigSuper: "Executive supervisor",
      matching: "Matching", different: "Different", probs: "Damaged / missing", notCounted: "Not counted", yes: "Yes",
      impTitle: "Import a sheet", impPick: "Choose the Excel sheet (.xlsx) or CSV", impRead: "{n} rows read", impMap: "Columns", impSkip: "— not used —",
      impPast: "This sheet is a past stock-take: keep it in the history", impCheck: "Check by hand", impAdd: "Add {n} items",
      impKinds: "Sorted automatically", impDup: "{n} old codes are used for more than one item: each item still gets its own new ID.",
      confirmClose: "Close this stock-take? The counted numbers and statuses become the items' records ({n} counted).", confirmDel: "Remove {x}?",
      saved: "Saved.", lowBadge: "Low · buy {n}", qrSoon: "QR", generated: "Printed {d}", page: "Workshop", respBy: "Responsible", summary: "Summary",
      takesHist: "Stock-take history", recent: "Recent changes", cover: "Inventory file", signDate: "Date", note: "Note", reasonL: "Reason", none2: "—",
      howMany: "How many?", whatNote: "Note (optional)", needAdmin: "Only George or Ramy can do this.", emptyList: "Nothing yet.",
      pickItems: "Which items?", pickAll: "The items shown now ({n})", pickTicked: "Ticked items ({n})", printing: "Preparing…"
    },
    ar: {
      ws: "الورشة", items: "الأصناف", takes: "الجرد", log: "سجل التغييرات", shop: "طلبات الشراء", newWs: "ورشة جديدة", settings: "إعدادات الورشة",
      none: "لا توجد ورشة بعد.", noneT: "لست مسؤولًا عن ورشة بعد. جورج أو رامي يستطيعان إضافتك.", addFirst: "أضف أول ورشة",
      total: "صنف", low: "ناقص", maint: "يحتاج صيانة", missDam: "مفقود أو تالف", open: "جرد جارٍ",
      search: "ابحث بالاسم أو الكود…", all: "الكل", allKinds: "كل الأنواع", allCats: "كل الفئات", allPlaces: "كل الأماكن", allStatus: "أي حالة",
      group: "تجميع حسب", gCat: "الفئة", gPlace: "المكان", gKind: "النوع", gNone: "بدون تجميع", sort: "ترتيب", sName: "الاسم", sId: "الكود", sQty: "الكمية", sUpd: "آخر تغيير",
      onlyLow: "الناقص فقط", addItem: "+ صنف", import: "استيراد شيت", print: "طباعة / PDF", excel: "إكسل", lang: "English",
      asset: "دائم · جهاز", tool: "دائم · عدة", consumable: "مستهلك", assetS: "جهاز", toolS: "عدة", consumableS: "مستهلك",
      ok: "سليم", maintenance: "يحتاج صيانة", missing: "مفقود · يُبحث عنه", damaged: "تالف", lowS: "ناقص",
      id: "الكود", oldCode: "الكود القديم", name: "الصنف", kind: "النوع", category: "الفئة", unit: "الوحدة", qty: "العدد/الكمية", min: "الحد الأدنى", lastBought: "آخر شراء",
      place: "المكان", status: "الحالة", damagedQ: "تالف", notes: "ملاحظات", updated: "آخر تغيير", by: "بواسطة", noItems: "لا توجد أصناف مطابقة.",
      save: "حفظ", cancel: "إلغاء", close: "إغلاق", del: "حذف", edit: "تعديل", use: "صرف", add: "استلام", history: "السجل",
      filters: "تصفية", showN: "عرض {n} صنف", clearAll: "مسح الكل", selectM: "تحديد", doneB: "تم", moreB: "المزيد", sortB: "ترتيب", groupB: "تجميع",
      itemsN: "{n} صنف", missWill: "{n} سيُسجل مفقود", newQty: "الكمية الجديدة: {n}", lowN: "{n} ناقص", maintU: "{n} صيانة", probU: "{n} تالف أو مفقود", reqN: "طلبات الشراء: {n}",
      takeOpen: "جرد مفتوح", countedOf: "{n} / {t}",
      condBtn: "الحالة (صيانة، تالف، مفقود)", maintN: "يحتاج صيانة", brokenN: "تالف", missingN: "مفقود", workingN: "يعمل", allOk: "الكل سليم",
      condOf: "من {n} مسجل", condWhat: "ماذا حدث؟ (مثال: مروحة المعالج، شاشة مكسورة)",
      unitsT: "الوحدات", numberU: "رقّم كل وحدة بملصق QR خاص بها", numberMore: "رقّم {n} وحدة أخرى", numberHint: "كل وحدة تأخذ رقمًا مثل {id} والرقم التسلسلي وملصق QR خاصًا بها. الأعداد الحالية تُعطى لآخر الوحدات: راجع أيّها.",
      serial: "الرقم التسلسلي", model: "الموديل", unitNo: "الوحدة", cond: "الحالة", note: "ملاحظة", unitLabels: "ملصقات هذه الوحدات", unitOf: "الوحدة {no} من {q}", allUnits: "كل الوحدات",
      benchPlans: "توزيع الطلاب على البنشات", scanLabel: "امسح ملصق", scanLabelHint: "وجّه الكاميرا على ملصق QR الموجود على الجهاز، على بعد ١٠–٢٠ سم.", scanQRT: "امسح ملصق QR", scanSerInstead: "امسح باركود السيريال بدلاً من ذلك", scanQRInstead: "امسح ملصق QR بدلاً من ذلك", scanSerHint: "وجّه الكاميرا على باركود السيريال من المصنع.", notLabel: "هذا الكود ليس ملصقاً من هذه الورشة: {c}", askBuy: "اطلب شراءه", requested: "تم طلبه من قبل", partsReq: "تم طلب شراء {n} قطعة", scan: "مسح", scanT: "امسح الباركود", scanBHint: "وجّه الكاميرا على باركود السيريال. في ملصقات سيمنز هو المكتوب عنده S.", scanPhoto: "التقط صورة بدلاً من ذلك", scanNoCam: "الكاميرا لا تفتح هنا. التقط صورة للملصق بدلاً من ذلك.",
      scanGot: "تم العثور", scanSerial: "السيريال", scanModel: "رقم الطلب ← الموديل", scanEan: "كود المنتج (ليس السيريال)", scanUse: "استخدم", scanNext: "الوحدة التالية", scanNone: "لم يُعثر على باركود في الصورة. اقترب أكثر، وخلّي الملصق مستوي والإضاءة كويسة.",
      saving: "جارٍ الحفظ…", savedTick: "تم الحفظ", done: "تم", scanFilled: "{u}: السيريال {s}",
      bench: "البنش", benches: "البنشات", noBench: "بدون بنش", onBench: "هل الجهاز على البنش {b}؟", yesHere: "نعم", foundAt: "لا، وجدته على…", wrongBench: "بنش خطأ", foundAtB: "وُجد على {b}",
      parts: "الأجزاء", partsList: "قائمة الأجزاء", partsHint: "جزء في كل سطر. أول جزء هو الجهاز نفسه (ناقص ← الوحدة ناقصة، تالف ← تالفة).", copyParts: "انسخ من…",
      checkT: "فحص", checkSave: "حفظ الفحص", checkNext: "حفظ · الوحدة التالية", checked: "تم الفحص", countedTake: "اتحسب في الجرد المفتوح", lastCheck: "آخر فحص", never: "لم يُفحص",
      notChecked: "لم يُفحص", allOk: "كله سليم", pOk: "سليم", pBroken: "تالف", pMissing: "ناقص", condFromParts: "الحالة (من الأجزاء، ويمكنك تغييرها)", editDetails: "تعديل البيانات",
      benchHere: "الأجهزة على البنش {b}", benchEmpty: "لا يوجد شيء على هذا البنش بعد.", editBenches: "تعديل البنشات", benchesHint: "بنش في كل سطر أو مفصولة بفواصل، مثل 1A, 1B … 6B, المخزن.",
      dupSerial: "نفس الرقم التسلسلي مثل {u}", sortBy: "اضغط على عنوان العمود للترتيب", belongsTo: "مكانه {b}", missingHere: "{u} ليس هنا (وُجد على {b})", noPartsYet: "لا توجد قائمة أجزاء بعد: أضفها لفحص كل جزء.",
      serialHint: "اضغط زر الباركود لمسح الملصق، أو اكتبه. كل خانة تتحفظ لوحدها.", unitsN: "{n} مرقّمة", noUnitsChange: "لا يوجد تغيير.", unitGone: "هذه الوحدة لم تعد موجودة.", unitsMaint: "وحدات تحتاج صيانة", unitsProb: "وحدات تالفة أو مفقودة",
      minPctL: "الحد الأدنى للمستهلكات (%)", minPctHint: "يُنشأ طلب شراء تلقائيًا عندما تنزل كمية صنف مستهلك إلى هذه النسبة.", applyAll: "طبّق هذه النسبة على كل المستهلكات الآن",
      minPctOf: "% من الكمية الحالية", sortHint: "اضغط على عنوان العمود للترتيب", scanHint: "امسح الكود لفتح الصنف",
      issueH: "صرف (استُخدم أو سُلّم)", damagedH: "تالف أو مفقود", receiveH: "استلام (وصلت مشتريات)", tickHint: "حدّد أصنافًا لطباعة ملصقاتها أو قائمتها فقط، أو لتحديد الحد الأدنى، أو لطلب شرائها.",
      ticked: "تم تحديد {n}", clearTick: "إلغاء التحديد", setMin: "الحد الأدنى…", reqBuy: "طلب شراء", minHow: "الحد الأدنى للمستهلكات المحددة (يُنشأ طلب شراء عندما تصل الكمية إليه)",
      minPct: "{p}% من الكمية الحالية", minVal: "نفس الرقم للكل", needed: "مطلوب", ordered: "تم الطلب", received: "تم الاستلام", cancelled: "ملغي",
      markOrdered: "تم الطلب", markReceived: "تم الاستلام…", cancelReq: "إلغاء", asked: "المطلوب شراؤه", got: "المستلم", auto: "تلقائي", reqClosed: "طلبات منتهية",
      noReq: "لا توجد طلبات شراء. يُنشأ الطلب تلقائيًا عندما يصل صنف مستهلك إلى حده الأدنى.", reqDoc: "طلب شراء", sigAsk: "مقدم الطلب", sigApprove: "اعتماد", sigBuy: "مسؤول التوريدات",
      recvHow: "كم وصل؟", reqOpen: "طلبات مفتوحة", issued: "صُرف", minDone: "تم تحديد الحد الأدنى لـ {n} صنف.", reqDone: "تمت إضافة {n} طلب شراء.",
      name_: "الاسم (إنجليزي)", nameAr: "الاسم (عربي)", letter: "حرف الكود", resp: "المسؤولون عن الورشة", archived: "مؤرشفة (مخفية عن المعلمين)",
      plan: "تخطيط جرد", title: "العنوان", reason: "السبب", date: "التاريخ", deadline: "الانتهاء قبل", committee: "لجنة الجرد", role: "الوظيفة", addPerson: "+ عضو",
      r_start: "بداية الفصل الدراسي", r_end: "نهاية الفصل الدراسي", r_handover: "تسليم عهدة (معلم مغادر)", r_other: "أخرى", r_past: "سابق (من الورق)",
      progress: "تم جرد {n} من {t}", onlyNot: "لم يُجرد بعد", found: "الموجود", onRecord: "المسجل", diff: "الفرق", closeTake: "إنهاء واعتماد",
      checklist: "قائمة جرد فارغة", report: "التقرير", reportFull: "تقرير الجرد", statusOpen: "جارٍ", statusClosed: "منتهٍ", counted: "تم جرده",
      file: "ملف جرد الورشة", labels: "الملصقات", invList: "قائمة الأصناف", shopList: "قائمة الشراء", logList: "سجل التغييرات",
      buy: "يُشترى", buyHint: "مثل آخر مرة", noLow: "لا يوجد صنف ناقص.", from: "من", to: "إلى", action: "الإجراء", detail: "التغيير", before: "قبل", after: "بعد",
      sigCommittee: "توقيع لجنة الجرد", sigCustody: "مسؤول العهدة", sigSuper: "المشرف التنفيذي",
      matching: "مطابق", different: "عدد مختلف", probs: "هالك / مفقود", notCounted: "لم يُجرد", yes: "نعم",
      impTitle: "استيراد شيت", impPick: "اختر شيت الإكسل (.xlsx) أو CSV", impRead: "تمت قراءة {n} صف", impMap: "الأعمدة", impSkip: "— غير مستخدم —",
      impPast: "هذا الشيت جرد سابق: احفظه في السجل", impCheck: "راجع يدويًا", impAdd: "إضافة {n} صنف",
      impKinds: "تم التصنيف تلقائيًا", impDup: "{n} كود قديم مستخدم لأكثر من صنف: كل صنف يأخذ كودًا جديدًا خاصًا به.",
      confirmClose: "إنهاء هذا الجرد؟ الأعداد والحالات المسجلة تصبح هي سجلات الأصناف (تم جرد {n}).", confirmDel: "حذف {x}؟",
      saved: "تم الحفظ.", lowBadge: "ناقص · يُشترى {n}", qrSoon: "QR", generated: "طُبع {d}", page: "الورشة", respBy: "المسؤولون", summary: "ملخص",
      takesHist: "سجل عمليات الجرد", recent: "آخر التغييرات", cover: "ملف الجرد", signDate: "التاريخ", note: "ملاحظة", reasonL: "السبب", none2: "—",
      howMany: "كم العدد؟", whatNote: "ملاحظة (اختياري)", needAdmin: "جورج أو رامي فقط.", emptyList: "لا يوجد شيء بعد.",
      pickItems: "أي أصناف؟", pickAll: "الأصناف المعروضة الآن ({n})", pickTicked: "الأصناف المحددة ({n})", printing: "جارٍ التجهيز…"
    }
  };
  // ----- take-outs (Dec 2026, server WsOut.gs) -----
  Object.assign(TX.en, { out: "Out now", outTake: "Take out of the workshop", outBack: "Bring back", outWait: "Waiting for approval", outIn: "In the workshop",
    outWith: "Out with {t} · back by {d}", outAskedBy: "Asked by {t} · waiting for approval", outNew: "+ Take out", outScanHint: "Or scan a tool's QR label and tap “Take out”.",
    outWhy: "Why", outR1: "Class in another room", outR2: "Factory visit", outR3: "Repair", outR4: "Other", outOther: "Say why…", outBy: "Back by", outToday: "Today 3:00 pm", outTomorrow: "Tomorrow 3:00 pm", outPick: "Pick a time",
    outItems: "Tools", outAdd: "+ Add another tool", outAsk: "Ask for approval", outAskS: "Ask {t} to approve", outSent: "Sent for approval.", outRule: "Nothing leaves the workshop without a senior's approval.",
    outApprove: "Approve", outRefuse: "Refuse", outRefuseWhy: "Why not? (needed to refuse)", outCancel: "Cancel request", outLate: "Late", outSince: "since {d}", outApprovedBy: "approved by {t}",
    outNone: "Nothing is outside the workshop. ✓", outReqs: "Waiting for approval", outNow: "Outside the workshop", outHist: "Back in the workshop", outStats: "This month: {n} take-outs · {l} late · {p} without permission",
    outCond: "How did it come back?", outOk: "OK", outDam: "Damaged", outPart: "Part missing", outBackAll: "Back in the workshop", outBackDone: "Back in the workshop.", outReturnedLate: "back late",
    outRefused: "refused", outOnlySenior: "A senior approves", outNotResp: "Only the teachers responsible for this workshop can take tools out." });
  Object.assign(TX.ar, { out: "خارج الورشة", outTake: "إخراج من الورشة", outBack: "إرجاع", outWait: "في انتظار الموافقة", outIn: "داخل الورشة",
    outWith: "مع {t} · يرجع قبل {d}", outAskedBy: "طلبه {t} · في انتظار الموافقة", outNew: "+ إخراج", outScanHint: "أو امسح ملصق QR للأداة واضغط «إخراج».",
    outWhy: "السبب", outR1: "حصة في مكان آخر", outR2: "زيارة مصنع", outR3: "إصلاح", outR4: "أخرى", outOther: "اكتب السبب…", outBy: "يرجع قبل", outToday: "اليوم ٣ م", outTomorrow: "غدًا ٣ م", outPick: "اختر وقتًا",
    outItems: "الأدوات", outAdd: "+ أداة أخرى", outAsk: "اطلب الموافقة", outAskS: "اطلب موافقة {t}", outSent: "تم إرسال الطلب للموافقة.", outRule: "لا يخرج شيء من الورشة إلا بموافقة أحد رؤساء القسم.",
    outApprove: "موافقة", outRefuse: "رفض", outRefuseWhy: "سبب الرفض (مطلوب)", outCancel: "إلغاء الطلب", outLate: "متأخر", outSince: "منذ {d}", outApprovedBy: "وافق {t}",
    outNone: "لا يوجد شيء خارج الورشة. ✓", outReqs: "في انتظار الموافقة", outNow: "خارج الورشة الآن", outHist: "رجعت للورشة", outStats: "هذا الشهر: {n} إخراج · {l} متأخر · {p} بدون إذن",
    outCond: "كيف رجعت؟", outOk: "سليمة", outDam: "تالفة", outPart: "جزء ناقص", outBackAll: "رجعت للورشة", outBackDone: "تم الإرجاع للورشة.", outReturnedLate: "رجعت متأخرة",
    outRefused: "مرفوض", outOnlySenior: "يوافق أحد رؤساء القسم", outNotResp: "فقط المعلمون المسؤولون عن هذه الورشة يمكنهم إخراج الأدوات." });
  // old code prefixes on the paper sheets → category (English · Arabic)
  const CATS = { AT: ["Automation", "تحكم آلي"], CT: ["Control", "تحكم"], PW: ["Power", "قوى"], TL: ["Tools & meters", "عدد وأجهزة قياس"],
    CB: ["Cables & wires", "كابلات وأسلاك"], AC: ["Accessories", "مستلزمات"], EL: ["Electronics", "إلكترونيات"], DV: ["Devices & motors", "أجهزة ومحركات"] };
  const CAT_AR = {}; Object.keys(CATS).forEach(k => { CAT_AR[CATS[k][0]] = CATS[k][1]; });

  let S = null;              // state
  (function loadQr() {       // qr.js (QR codes on labels) sits next to this file
    if (window.wsQR || document.querySelector("script[data-wsqr]")) return;
    const me = document.currentScript && document.currentScript.src, x = document.createElement("script");
    x.src = me ? new URL("qr.js", me).href : "qr.js"; x.dataset.wsqr = "1"; document.head.appendChild(x);
  })();
  const esc = t => String(t === undefined || t === null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const L = (k, v) => { let s = (TX[S.lang] || TX.en)[k] || TX.en[k] || k; Object.keys(v || {}).forEach(x => { s = s.split("{" + x + "}").join(v[x]); }); return s; };
  const LL = (lang, k, v) => { let s = (TX[lang] || TX.en)[k] || TX.en[k] || k; Object.keys(v || {}).forEach(x => { s = s.split("{" + x + "}").join(v[x]); }); return s; };
  const catName = (c, lang) => (lang || S.lang) === "ar" ? (CAT_AR[c] || c) : c;
  const num = v => v === "" || v === null || v === undefined ? "" : v;
  const today = () => new Date().toLocaleDateString("en-CA");
  const dmy = s => { const m = /^(\d{4})-(\d{2})-(\d{2})(.*)$/.exec(String(s || "")); return m ? `${+m[3]}/${+m[2]}/${m[1]}${m[4] || ""}` : String(s || ""); };
  const $ = id => document.getElementById(id);
  const q = sel => S.el.querySelector(sel);
  const PHONE = () => window.matchMedia("(max-width: 700px)").matches;     // phones get cards, sheets and places-as-folders
  const buyQty = i => i.lastBought ? i.lastBought : Math.max(1, (Number(i.min) || 0) * 2 - (Number(i.qty) || 0));

  // ---------- mount ----------
  function mount(el, opt) {
    if (!S || S.el !== el) {
      S = { el, call: opt.call, admin: !!opt.admin, me: opt.me || "", lang: localStorage.getItem("wsLang") || "en", list: [], cur: "", data: null,
        view: "items", f: { q: "", kind: "", cat: "", place: "", status: "", group: "none", sort: "id", dir: 1, low: false }, tick: new Set(), take: null, takeF: { place: "", cat: "", not: false, q: "" } };
      injectCss();
      el.addEventListener("click", onClick);
      el.addEventListener("change", onChange);
      el.addEventListener("input", onInput);
      S.phone = PHONE();
      window.addEventListener("resize", () => { const p = PHONE(); if (p !== S.phone && S.data) { S.phone = p; draw(); } });
    } else { S.call = opt.call; S.admin = !!opt.admin; S.me = opt.me || S.me; }
    const m = /^#ws=([^:]+):(.+)$/.exec(decodeURIComponent(location.hash || ""));        // opened from a label's QR code
    if (m && /^bench=/.test(m[2])) { localStorage.setItem("wsCur", m[1]); S.cur = m[1]; S.view = "benches"; S.openBench = m[2].slice(6); try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }   // a bench label (Dec 2026)
    else if (m) { const um = /^([A-Z]{2}-\d+)-(\d+)$/.exec(m[2]); S.openUnit = um ? m[2] : "";      // a unit's own label: EA-0012-03
      localStorage.setItem("wsCur", m[1]); S.cur = m[1]; S.view = "items"; S.f = Object.assign(S.f, { q: um ? um[1] : m[2], kind: "", cat: "", place: "", status: "" });
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} }
    loadList();
  }
  async function loadList() {
    S.el.innerHTML = `<div class="wsBox"><div class="wsEmpty">…</div></div>`;
    try { const o = await S.call("wsList", {}); S.list = o.workshops || []; S.teachers = o.teachers || []; }
    catch (e) { S.el.innerHTML = `<div class="wsBox"><div class="wsErr">${esc(e.message)}</div></div>`; return; }
    if (!S.list.some(w => w.id === S.cur)) S.cur = (S.list.find(w => w.id === localStorage.getItem("wsCur")) || S.list[0] || {}).id || "";
    if (S.cur) await loadWs(); else draw();
  }
  async function loadWs() {
    try { S.data = await S.call("wsGet", { workshop: S.cur }); localStorage.setItem("wsCur", S.cur); S.teachers = S.data.teachers && S.data.teachers.length ? S.data.teachers : S.teachers; }
    catch (e) { S.data = null; toast(e.message, true); }
    S.take = S.data ? S.data.takes.find(t => t.status === "open") || null : null;
    draw();
    if (S.openUnit && S.data) { const u = unitsOf().find(x => x.id === S.openUnit); S.openUnit = ""; if (u) unitCard(u); else toast(L("unitGone"), true); }
    if (S.openBench && S.data) { const b = S.openBench; S.openBench = ""; if (benchesOf().includes(b)) setTimeout(() => benchDialog(b), 0); }
  }
  const unitsOf = id => ((S.data && S.data.units) || []).filter(u => !id || u.item === id).sort((a, b) => a.no - b.no);
  const W = () => S.data && S.data.workshop;
  const wsName = (lang) => { const w = W(); if (!w) return ""; return (lang || S.lang) === "ar" ? (w.nameAr || w.name) : w.name; };

  // ---------- drawing ----------
  function draw() {
    const ar = S.lang === "ar";
    if (!S.list.length) {
      S.el.innerHTML = `<div class="wsBox" dir="${ar ? "rtl" : "ltr"}"><div class="wsTop"><h2>${esc(L("ws"))}</h2><button type="button" class="wsBtn" data-ws="lang">${esc(L("lang"))}</button></div>
        <div class="wsEmpty">${esc(S.admin ? L("none") : L("noneT"))}</div>${S.admin ? `<button type="button" class="wsBtn p" data-ws="newWs">${esc(L("addFirst"))}</button>` : ""}</div>`;
      return;
    }
    const w = W();
    S.phone = PHONE();
    if (S.phone && w && S.data) return drawPhone(w);
    const items = S.data ? S.data.items : [];
    const sum = f => items.filter(i => i.kind !== "consumable").reduce((a, i) => a + f(i), 0);
    const k = { total: items.length, low: items.filter(i => i.low).length, maint: sum(i => Number(i.maint) || 0),
      prob: sum(i => (Number(i.damaged) || 0) + (Number(i.missing) || 0)),
      req: S.data ? (S.data.requests || []).filter(r => r.status === "needed" || r.status === "ordered").length : 0 };
    S.el.innerHTML = `<div class="wsBox" dir="${ar ? "rtl" : "ltr"}">
      <div class="wsTop"><h2>${esc(L("ws"))}</h2>
        <div class="wsChips">${S.list.map(x => `<button type="button" class="wsChip${x.id === S.cur ? " on" : ""}${x.archived ? " arch" : ""}" data-wsgo="${esc(x.id)}">${esc(ar ? x.nameAr || x.name : x.name)}${x.low ? ` <i>${x.low}</i>` : ""}</button>`).join("")}</div>
        <div class="wsTopR"><button type="button" class="wsBtn p wsScanTop" data-ws="scanLabel"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M7 12h10"/></svg> ${esc(L("scanLabel"))}</button>${S.admin ? `<button type="button" class="wsBtn" data-ws="newWs">+ ${esc(L("newWs"))}</button><button type="button" class="wsBtn" data-ws="settings">${esc(L("settings"))}</button>` : ""}
          <button type="button" class="wsBtn" data-ws="lang">${esc(L("lang"))}</button></div></div>
      ${w ? `<div class="wsSub">${esc(L("respBy"))}: ${esc(w.responsible.join(", ") || L("none2"))}</div>
      <div class="wsKpis"><button type="button" data-wskpi=""><b>${k.total}</b><span>${esc(L("total"))}</span></button><button type="button" class="w" data-wskpi="low"><b>${k.low}</b><span>${esc(L("low"))}</span></button>
        <button type="button" class="m" data-wskpi="maintenance"><b>${k.maint}</b><span>${esc(L("unitsMaint"))}</span></button><button type="button" class="d" data-wskpi="problem"><b>${k.prob}</b><span>${esc(L("unitsProb"))}</span></button>
        <button type="button" class="w" data-wskpi="shop"><b>${k.req}</b><span>${esc(L("reqOpen"))}</span></button>
        ${S.take ? `<div class="t"><b>${S.take.counted}/${k.total}</b><span>${esc(L("open"))}</span></div>` : ""}</div>
      <div class="wsTabs">${["items", "out", "benches", "takes", "shop", "log"].map(v => `<button type="button" class="${S.view === v ? "on" : ""}" data-wsview="${v}">${esc(L(v))}${v === "out" && outN() ? ` (${outN()})` : v === "takes" && S.take ? " ●" : v === "shop" && k.req ? ` (${k.req})` : ""}</button>`).join("")}</div>
      <div id="wsView"></div>` : ""}</div>`;
    if (w) drawView();
  }
  // ---------- phone ----------
  function drawPhone(w) {
    const ar = S.lang === "ar", items = S.data.items, sum = f => items.filter(i => i.kind !== "consumable").reduce((a, i) => a + f(i), 0);
    const low = items.filter(i => i.low).length, maint = sum(i => Number(i.maint) || 0), prob = sum(i => (Number(i.damaged) || 0) + (Number(i.missing) || 0)),
      req = (S.data.requests || []).filter(r => r.status === "needed" || r.status === "ordered").length;
    const chip = (n, cls, kpi, label) => n ? `<button type="button" class="wsPChip ${cls}${S.f.status === kpi && S.view === "items" ? " on" : ""}" data-wskpi="${kpi}">${esc(L(label, { n }))}</button>` : "";
    S.el.innerHTML = `<div class="wsBox wsPh" dir="${ar ? "rtl" : "ltr"}">
      <div class="wsPTop"><button type="button" class="wsPName" ${S.list.length > 1 ? "data-wspick" : ""}>${esc(ar ? w.nameAr || w.name : w.name)}${S.list.length > 1 ? " ▾" : ""}</button><span class="wsGrow"></span>
        <button type="button" class="wsBtn sm" data-ws="lang">${esc(L("lang"))}</button><button type="button" class="wsBtn sm" data-wsmore aria-label="${esc(L("moreB"))}">⋯</button></div>
      <button type="button" class="wsBtn p wsScanBig" data-ws="scanLabel"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M7 12h10"/></svg> ${esc(L("scanLabel"))}</button>
      <div class="wsPTabs">${["items", "out", "benches", "takes", "shop", "log"].map(v => `<button type="button" class="${S.view === v ? "on" : ""}" data-wsview="${v}">${esc(L(v))}${v === "out" && outN() ? ` ${outN()}` : v === "takes" && S.take ? " ●" : v === "shop" && req ? ` ${req}` : ""}</button>`).join("")}</div>
      ${S.view === "items" ? `<div class="wsPChips">${chip(low, "w", "low", "lowN")}${chip(maint, "m", "maintenance", "maintU")}${chip(prob, "d", "problem", "probU")}${chip(req, "w", "shop", "reqN")}</div>` : ""}
      <div id="wsView"></div></div>`;
    drawView();
  }
  function phoneCard(i) {
    const cons = i.kind === "consumable", sel = S.sel;
    const sub = [i.id, i.oldCode, cons ? (i.min !== "" ? L("min") + " " + i.min : "") : i.place].filter(Boolean).join(" · ");
    const act = cons ? `<button type="button" class="wsMini" data-wsuse="${esc(i.id)}" aria-label="${esc(L("use"))}">−</button><button type="button" class="wsMini" data-wsbuy="${esc(i.id)}" aria-label="${esc(L("add"))}">+</button>`
      : `<button type="button" class="wsMini wr" data-wscond="${esc(i.id)}" aria-label="${esc(L("condBtn"))}">🔧</button>`;
    return `<div class="wsCard${S.tick.has(i.id) ? " tk" : ""}${i.status !== "ok" || i.low ? " wsFlag" : ""}" data-wsitem="${esc(i.id)}">
      ${sel ? `<input type="checkbox" class="wsCk" data-wstick="${esc(i.id)}" ${S.tick.has(i.id) ? "checked" : ""}>` : ""}
      <div class="wsCB"><div class="wsCT"><b>${esc(i.name)}</b><span class="wsQ">${esc(num(i.qty))}<small>${esc(i.unit || "")}</small></span></div>
      <div class="wsCS mono">${esc(sub)}</div>
      <div class="wsCT"><span>${statusPill(i)}</span>${sel ? "" : `<span class="wsCA">${act}</span>`}</div></div></div>`;
  }
  function itemsPhone() {
    const list = filtered(), f = S.f, active = ["kind", "cat", "place", "status"].filter(k => f[k]).length + (f.group !== "none" ? 1 : 0);
    const sortL = { id: L("id"), name: L("name"), qty: L("qty"), kind: L("kind"), place: L("place"), status: L("status"), updated: L("sUpd") }[f.sort] || L("id");
    let body = groups(list, f.group).map(([k, arr]) => (k ? `<div class="wsPG">${esc(gTitle(f.group, k))} <span>${arr.length}</span></div>` : "") + arr.map(phoneCard).join("")).join("");
    if (!list.length) body = `<div class="wsEmpty">${esc(L("noItems"))}</div>`;
    return `<div class="wsPSearch"><input type="search" data-wsf="q" value="${esc(f.q)}" placeholder="${esc(L("search"))}">
        <button type="button" class="wsBtn${active ? " p" : ""}" data-wsfilters>${esc(L("filters"))}${active ? " " + active : ""}</button></div>
      <div class="wsPMeta"><span>${esc(L("itemsN", { n: list.length }))} · ${esc(L("sortB"))}: ${esc(sortL)} ${f.dir > 0 ? "▲" : "▼"}</span>
        <button type="button" class="wsLink" data-wssel>${esc(S.sel ? L("doneB") : L("selectM"))}</button></div>
      ${S.sel ? `<label class="wsChk wsPAll"><input type="checkbox" data-wstickall ${list.length && list.every(i => S.tick.has(i.id)) ? "checked" : ""}> ${esc(L("all"))} (${list.length})</label>` : ""}
      <div class="wsCards">${body}</div>
      ${S.sel && S.tick.size ? `<div class="wsPBar"><b>${esc(L("ticked", { n: S.tick.size }))}</b><button type="button" class="wsBtn sm" data-ws="pLabels">${esc(L("labels"))}</button><button type="button" class="wsBtn sm" data-ws="setMin">${esc(L("setMin"))}</button>
        <button type="button" class="wsBtn sm" data-ws="reqBuy">${esc(L("reqBuy"))}</button><button type="button" class="wsBtn sm" data-ws="pInv">${esc(L("invList"))}</button><button type="button" class="wsBtn sm" data-ws="clearTick">${esc(L("clearTick"))}</button></div>` : ""}`;
  }
  // a bottom sheet whose buttons run the same actions as the page
  function sheet(html) {
    const o = dialog(`<div class="wsGrab"></div>` + html); o.classList.add("sh");
    o.addEventListener("click", ev => { const b = ev.target.closest("[data-ws],[data-wsgo]"); if (b) { o.remove(); onClick({ target: b }); } });
    return o;
  }
  function moreSheet() {
    const b = (k, l) => `<button type="button" class="wsSRow" data-ws="${k}">${esc(l)}</button>`;
    sheet(`<h3>${esc(L("moreB"))}</h3>
      <div class="wsSH">${esc(L("print"))}</div>${b("pInv", L("invList"))}${b("pLabels", L("labels"))}${b("pShop", L("reqDoc"))}${b("pFile", L("file"))}
      <div class="wsSH">${esc(L("excel"))}</div>${b("xInv", L("invList"))}${b("xShop", L("shop"))}${b("xFile", L("file"))}
      <div class="wsSH">${esc(L("items"))}</div>${b("addItem", L("addItem"))}${S.admin ? b("import", L("import")) : ""}
      ${S.admin ? `<div class="wsSH">${esc(L("ws"))}</div>${b("settings", L("settings"))}${b("newWs", "+ " + L("newWs"))}` : ""}`);
  }
  function pickSheet() {
    const ar = S.lang === "ar";
    sheet(`<h3>${esc(L("ws"))}</h3>` + S.list.map(x => `<button type="button" class="wsSRow${x.id === S.cur ? " on" : ""}" data-wsgo="${esc(x.id)}">${esc(ar ? x.nameAr || x.name : x.name)}${x.low ? ` · ${esc(L("lowN", { n: x.low }))}` : ""}</button>`).join(""));
  }
  function filterSheet() {
    const F = Object.assign({}, S.f), o = dialog(""); o.classList.add("sh");
    const chips = (k, opts) => `<div class="wsSChips">${opts.map(([v, l]) => `<button type="button" class="wsFC${String(F[k]) === String(v) ? " on" : ""}" data-fk="${k}" data-fv="${esc(v)}">${esc(l)}</button>`).join("")}</div>`;
    const render = () => {
      const keep = S.f; S.f = F; const n = filtered().length; S.f = keep;
      o.querySelector(".wsDlg").innerHTML = `<div class="wsGrab"></div><div class="fx"><h3>${esc(L("filters"))}</h3><button type="button" class="wsLink" data-fclear>${esc(L("clearAll"))}</button></div>
        <div class="wsSH">${esc(L("kind"))}</div>${chips("kind", [["", L("all")], ["asset", L("assetS")], ["tool", L("toolS")], ["consumable", L("consumableS")]])}
        <div class="wsSH">${esc(L("status"))}</div>${chips("status", [["", L("all")], ["ok", L("ok")], ["low", L("lowS")], ["maintenance", L("maintN")], ["damaged", L("brokenN")], ["missing", L("missingN")]])}
        <div class="wsSH">${esc(L("place"))}</div>${chips("place", [["", L("all")]].concat(uniq("place").map(x => [x, x])))}
        <div class="wsSH">${esc(L("sortB"))}</div><div class="wsSChips">${[["id", L("id")], ["name", L("name")], ["qty", L("qty")], ["status", L("status")], ["place", L("place")], ["updated", L("sUpd")]]
          .map(([v, l]) => `<button type="button" class="wsFC${F.sort === v ? " on" : ""}" data-fsort="${v}">${esc(l)}${F.sort === v ? (F.dir > 0 ? " ▲" : " ▼") : ""}</button>`).join("")}</div>
        <div class="wsSH">${esc(L("category"))}</div>${chips("cat", [["", L("all")]].concat(uniq("category").map(x => [x, catName(x)])))}
        <div class="wsSH">${esc(L("groupB"))}</div>${chips("group", [["none", "—"], ["category", L("category")], ["place", L("place")], ["kind", L("kind")]])}
        <button type="button" class="wsBtn p wsSGo" data-fgo>${esc(L("showN", { n }))}</button>`;
    };
    render();
    o.addEventListener("click", ev => {
      const c = ev.target.closest("[data-fk]"), so = ev.target.closest("[data-fsort]");
      if (c) { F[c.dataset.fk] = c.dataset.fv; render(); return; }
      if (so) { F.dir = F.sort === so.dataset.fsort ? -F.dir : 1; F.sort = so.dataset.fsort; render(); return; }
      if (ev.target.closest("[data-fclear]")) { Object.assign(F, { kind: "", cat: "", place: "", status: "", group: "none", sort: "id", dir: 1 }); render(); return; }
      if (ev.target.closest("[data-fgo]")) { S.f = F; o.remove(); draw(); }
    });
  }
  // stock-take on a phone: places as folders
  function takePhoneRows(list, counts) {
    const by = new Map(); list.forEach(i => { const k = i.place || "—"; if (!by.has(k)) by.set(k, []); by.get(k).push(i); });
    const open = S.openPlace || (S.openPlace = new Set());
    const searching = S.takeF.q.trim() || S.takeF.not;
    return [...by.entries()].sort((a, b) => a[0] === "—" ? 1 : b[0] === "—" ? -1 : a[0].localeCompare(b[0], "ar")).map(([k, arr]) => {
      const done = arr.filter(i => counts[i.id]).length, isOpen = open.has(k) || searching || by.size === 1;
      return `<div class="wsPlace${done === arr.length ? " done" : ""}"><button type="button" class="wsPlaceH" data-wsplace="${esc(k)}"><span>${isOpen ? "▾" : "▸"} ${esc(gTitle("place", k))}</span><span data-wspc="${esc(k)}">${done === arr.length ? "✓ " : ""}${esc(L("countedOf", { n: done, t: arr.length }))}</span></button>
        ${isOpen ? arr.map(i => { const c = counts[i.id], cons = i.kind === "consumable";
          return `<div class="wsCRow wsPR${c ? " done" : ""}" data-wscitem="${esc(i.id)}" data-wsplacek="${esc(k)}"><div class="nm"><b>${esc(i.name)}</b></div><div class="wsTopL"><small class="wsRec">${esc(i.id)} · ${esc(L("onRecord"))} <b>${esc(num(i.qty))}</b> ${esc(i.unit || "")}</small>
            <button type="button" class="wsMini" data-wscsame="${esc(i.id)}" aria-label="= ${esc(num(i.qty))}">✓</button><input type="number" inputmode="decimal" min="0" step="any" data-wscf="found" value="${c ? esc(c.found) : ""}" placeholder="—">
            <button type="button" class="wsMini" data-wsxtra aria-label="${esc(L("moreB"))}">⋯</button></div>
            <div class="wsMiss" data-wsmiss>${diffText(i, c && c.found)}</div>
            <div class="xtra">${cons ? "" : `<label>${esc(L("maintN"))}<input type="number" inputmode="numeric" min="0" step="1" data-wscf="maint" value="${c && c.maint ? esc(c.maint) : ""}"></label>
              <label>${esc(L("brokenN"))}<input type="number" inputmode="numeric" min="0" step="1" data-wscf="damaged" value="${c && c.damaged ? esc(c.damaged) : ""}"></label>`}
              <label class="nt">${esc(L("note"))}<input type="text" data-wscf="note" value="${c ? esc(c.note) : ""}"></label>${c ? `<small class="wsWho">${esc(c.by)} · ${esc(c.at)}</small>` : ""}</div></div>`; }).join("") : ""}</div>`;
    }).join("") || `<div class="wsEmpty">${esc(L("noItems"))}</div>`;
  }
  function diffText(i, found) {
    if (found === undefined || found === "" || i.qty === "") return "";
    const f = Number(found), q = Number(i.qty);
    if (f === q) return "";
    return i.kind !== "consumable" && f < q ? esc(L("missWill", { n: q - f })) : esc(L("newQty", { n: f }));
  }
  function placeCounts() {
    if (!S.take) return; const counts = S.take.counts || {}, by = {};
    S.data.items.forEach(i => { const k = i.place || "—"; by[k] = by[k] || [0, 0]; by[k][1]++; if (counts[i.id]) by[k][0]++; });
    S.el.querySelectorAll("[data-wspc]").forEach(e => { const v = by[e.dataset.wspc]; if (!v) return; e.textContent = (v[0] === v[1] ? "✓ " : "") + L("countedOf", { n: v[0], t: v[1] }); e.closest(".wsPlace").classList.toggle("done", v[0] === v[1]); });
  }
  function shopPhone() {
    const R = S.data.requests || [], open = R.filter(r => r.status === "needed" || r.status === "ordered"), it = id => S.data.items.find(i => i.id === id) || {};
    return (open.length ? `<div class="wsCards">` + open.map(r => { const i = it(r.item); return `<div class="wsCard"><div class="wsCB">
        <div class="wsCT"><b>${esc(r.name)}</b><span class="wsSt ${r.status === "needed" ? "low" : "maintenance"}">${esc(L(r.status))}</span></div>
        <div class="wsCS mono">${esc(r.item)} · ${esc(L("qty"))} ${esc(num(i.qty))} · ${esc(L("min"))} ${esc(num(i.min))} · ${esc(r.by === "automatic" ? L("auto") : r.by)}</div>
        <div class="wsCT"><label class="wsPAsk">${esc(L("asked"))} <input type="number" min="0" step="any" class="wsReqQ" data-reqq="${esc(r.id)}" value="${esc(num(r.asked))}"> ${esc(r.unit || "")}</label></div>
        <div class="wsCT wsCBtns">${r.status === "needed" ? `<button type="button" class="wsBtn sm" data-req="ordered:${esc(r.id)}">${esc(L("markOrdered"))}</button>` : ""}<button type="button" class="wsBtn sm p" data-req="received:${esc(r.id)}">${esc(L("markReceived"))}</button><button type="button" class="wsBtn sm" data-req="cancelled:${esc(r.id)}">${esc(L("cancelReq"))}</button></div></div></div>`; }).join("") + `</div>`
      : `<div class="wsEmpty">${esc(L("noReq"))}</div>`) + `<div class="wsBar2"><button type="button" class="wsBtn" data-ws="pShop">${esc(L("print"))}</button><button type="button" class="wsBtn" data-ws="xShop">${esc(L("excel"))}</button></div>`;
  }
  function drawView() {
    const box = q("#wsView"); if (!box) return;
    if (S.view === "items") box.innerHTML = S.phone ? itemsPhone() : itemsHtml();
    else if (S.view === "out") box.innerHTML = outHtml();
    else if (S.view === "takes") box.innerHTML = takesHtml();
    else if (S.view === "shop") box.innerHTML = S.phone ? shopPhone() : shopHtml();
    else if (S.view === "benches") box.innerHTML = benchMapHtml();
    else { box.innerHTML = logHead(); loadLog(); }
  }

  // ----- items -----
  function filtered() {
    const f = S.f, qq = f.q.trim().toLowerCase();
    let L2 = S.data.items.filter(i => (!f.kind || i.kind === f.kind) && (!f.cat || i.category === f.cat) && (!f.place || i.place === f.place) &&
      (!f.status || (f.status === "low" ? i.low : f.status === "ok" ? i.status === "ok" && !i.low : f.status === "problem" ? (i.damaged > 0 && i.kind !== "consumable") || i.missing > 0
        : f.status === "maintenance" ? i.maint > 0 : f.status === "damaged" ? i.kind !== "consumable" && i.damaged > 0 : f.status === "missing" ? i.missing > 0 : i.status === f.status)) && (!f.low || i.low) &&
      (!qq || [i.name, i.id, i.oldCode, i.notes, i.place].some(x => String(x || "").toLowerCase().includes(qq)) ||
        unitsOf(i.id).some(u => [u.id, u.serial, u.model].some(x => String(x || "").toLowerCase().replace(/\s/g, "").includes(qq.replace(/\s/g, ""))))));
    const rank = i => i.low ? 1 : i.status === "ok" ? 0 : 2 + (i.maint || 0) + (i.damaged || 0) * 2 + (i.missing || 0) * 3;
    const by = { id: (a, b) => a.id.localeCompare(b.id), name: (a, b) => a.name.localeCompare(b.name, "ar"), qty: (a, b) => (Number(a.qty) || 0) - (Number(b.qty) || 0),
      kind: (a, b) => a.kind.localeCompare(b.kind), place: (a, b) => String(a.place || "￿").localeCompare(String(b.place || "￿"), "ar"), status: (a, b) => rank(a) - rank(b),
      updated: (a, b) => String(a.updated).localeCompare(String(b.updated)) }[f.sort] || ((a, b) => a.id.localeCompare(b.id));
    return L2.sort((a, b) => (by(a, b) || a.id.localeCompare(b.id)) * (f.dir || 1));
  }
  function groups(list, g) {
    if (g === "none") return [["", list]];
    const key = i => g === "category" ? (i.category || "—") : g === "place" ? (i.place || "—") : i.kind;
    const m = new Map(); list.forEach(i => { const k = key(i); if (!m.has(k)) m.set(k, []); m.get(k).push(i); });
    return [...m.entries()].sort((a, b) => String(a[0]).localeCompare(String(b[0])));
  }
  const gTitle = (g, k, lang) => k === "—" ? ((lang || S.lang) === "ar" ? (g === "place" ? "بدون مكان" : "بدون فئة") : (g === "place" ? "No place yet" : "Other")) : g === "kind" ? LL(lang || S.lang, k) : g === "category" ? catName(k, lang) : k;
  const uniq = k => [...new Set(S.data.items.map(i => i[k]).filter(Boolean))].sort();
  const statusPill = i => {
    if (i.kind === "consumable") return i.low ? `<span class="wsSt low">${esc(L("lowBadge", { n: buyQty(i) }))}</span>` : `<span class="wsSt ok">${esc(L("ok"))}</span>`;
    if (i.status === "ok") return `<span class="wsSt ok">${esc(L("ok"))}</span>`;
    return [["maint", "maintenance", "maintN"], ["damaged", "damaged", "brokenN"], ["missing", "missing", "missingN"]].filter(([k]) => i[k] > 0)
      .map(([k, c, l]) => `<span class="wsSt ${c}">${i[k]} ${esc(L(l))}</span>`).join(" ") + `<small>${esc(num(i.working))} ${esc(L("workingN"))}</small>`;
  };
  const condText = (i, lang) => i.kind === "consumable" ? LL(lang, "ok") + (i.low ? " · " + LL(lang, "lowS") : "") : i.status === "ok" ? LL(lang, "ok")
    : [["maint", "maintN"], ["damaged", "brokenN"], ["missing", "missingN"]].filter(([k]) => i[k] > 0).map(([k, l]) => i[k] + " " + LL(lang, l)).join(" · ") + " (" + i.working + " " + LL(lang, "workingN") + ")";
  function itemsHtml() {
    const f = S.f, list = filtered(), opt = (v, l, cur) => `<option value="${esc(v)}" ${v === cur ? "selected" : ""}>${esc(l)}</option>`;
    const tools = `<div class="wsBar">
      <input type="search" data-wsf="q" value="${esc(f.q)}" placeholder="${esc(L("search"))}">
      <select data-wsf="kind">${opt("", L("allKinds"), f.kind)}${["asset", "tool", "consumable"].map(k => opt(k, L(k), f.kind)).join("")}</select>
      <select data-wsf="cat">${opt("", L("allCats"), f.cat)}${uniq("category").map(c => opt(c, catName(c), f.cat)).join("")}</select>
      <select data-wsf="place">${opt("", L("allPlaces"), f.place)}${uniq("place").map(c => opt(c, c, f.place)).join("")}</select>
      <select data-wsf="status">${opt("", L("allStatus"), f.status)}${[["ok", "ok"], ["low", "lowS"], ["maintenance", "maintN"], ["damaged", "brokenN"], ["missing", "missingN"]].map(([k, l]) => opt(k, L(l), f.status)).join("")}${f.status === "problem" ? opt("problem", L("unitsProb"), f.status) : ""}</select>
      <select data-wsf="group" title="${esc(L("group"))}">${[["category", "gCat"], ["place", "gPlace"], ["kind", "gKind"], ["none", "gNone"]].map(([v, l]) => opt(v, L("group") + ": " + L(l), f.group)).join("")}</select>
    </div>
    <div class="wsBar2"><button type="button" class="wsBtn p" data-ws="addItem">${esc(L("addItem"))}</button>
      ${S.admin ? `<button type="button" class="wsBtn" data-ws="import">${esc(L("import"))}</button>` : ""}
      <span class="wsGrow"></span>
      ${menuBtn("print", L("print"), [["pInv", L("invList")], ["pLabels", L("labels")], ["pShop", L("reqDoc")], ["pFile", L("file")]])}
      ${menuBtn("xls", L("excel"), [["xInv", L("invList")], ["xShop", L("shop")], ["xFile", L("file")]])}</div>
    ${S.tick.size ? `<div class="wsTickBar"><b>${esc(L("ticked", { n: S.tick.size }))}</b><button type="button" class="wsBtn sm" data-ws="pLabels">${esc(L("labels"))}</button><button type="button" class="wsBtn sm" data-ws="pInv">${esc(L("invList"))}</button>
      <button type="button" class="wsBtn sm" data-ws="setMin">${esc(L("setMin"))}</button><button type="button" class="wsBtn sm" data-ws="reqBuy">${esc(L("reqBuy"))}</button><button type="button" class="wsBtn sm" data-ws="clearTick">${esc(L("clearTick"))}</button></div>`
      : `<div class="wsHint">${esc(L("tickHint"))}</div>`}`;
    if (!list.length) return tools + `<div class="wsEmpty">${esc(L("noItems"))}</div>`;
    const allT = list.every(i => S.tick.has(i.id));
    const rows = groups(list, f.group).map(([g, arr]) => (g ? `<tr class="wsG"><td colspan="8">${esc(gTitle(f.group, g))} <small>${arr.length}</small></td></tr>` : "") +
      arr.map(i => `<tr data-wsitem="${esc(i.id)}" class="${i.status !== "ok" || i.low ? "wsFlag" : ""}"><td class="ck"><input type="checkbox" data-wstick="${esc(i.id)}" ${S.tick.has(i.id) ? "checked" : ""} aria-label="tick"></td>
        <td class="mono">${esc(i.id)}${i.oldCode ? `<small>${esc(i.oldCode)}</small>` : ""}</td><td class="nm">${esc(i.name)}${i.notes ? `<small>${esc(i.notes)}</small>` : ""}${unitsOf(i.id).length ? `<small>${esc(L("unitsN", { n: unitsOf(i.id).length }))}</small>` : ""}</td>
        <td class="opt">${esc(L(i.kind + "S"))}</td><td class="opt">${esc(i.place || "")}</td>
        <td class="n">${esc(num(i.qty))} <small>${esc(i.unit || "")}</small>${i.kind === "consumable" && i.min !== "" ? `<small>min ${esc(i.min)}</small>` : ""}</td>
        <td>${statusPill(i)}</td><td class="act">${i.kind === "consumable" ? `<button type="button" class="wsMini" data-wsuse="${esc(i.id)}" title="${esc(L("use"))}">−</button><button type="button" class="wsMini" data-wsbuy="${esc(i.id)}" title="${esc(L("add"))}">+</button>` : `<button type="button" class="wsMini wr" data-wscond="${esc(i.id)}" title="${esc(L("condBtn"))}">🔧</button>`}</td></tr>`).join("")).join("");
    const th = (key, label, cls) => `<th class="${cls || ""} srt${f.sort === key ? " on" : ""}" data-wssort="${key}" title="${esc(L("sortHint"))}">${esc(label)}<i>${f.sort === key ? (f.dir > 0 ? "▲" : "▼") : "↕"}</i></th>`;
    return tools + `<div class="wsTw wsFreeze"><table class="wsT wsItemsT"><colgroup><col class="c-ck"><col class="c-id"><col><col class="c-opt"><col class="c-opt"><col class="c-n"><col class="c-st"><col class="c-act"></colgroup><thead><tr><th class="ck"><input type="checkbox" data-wstickall ${allT ? "checked" : ""} aria-label="tick all"></th>${th("id", L("id"))}${th("name", L("name"), "nm")}
      ${th("kind", L("kind"), "opt")}${th("place", L("place"), "opt")}${th("qty", L("qty"), "n")}${th("status", L("status"))}<th></th></tr></thead><tbody>${rows}</tbody></table></div>
      <div class="wsFoot">${list.length} / ${S.data.items.length}${S.tick.size ? ` · ${S.tick.size} ✓` : ""}</div>`;
  }
  const menuBtn = (id, label, items) => `<span class="wsMenu"><button type="button" class="wsBtn" data-wsmenu="${id}">${esc(label)} ▾</button><span class="wsMenuL" data-wsml="${id}" hidden>${items.map(([k, l]) => `<button type="button" data-ws="${k}">${esc(l)}</button>`).join("")}</span></span>`;

  // ----- stock-takes -----
  function takesHtml() {
    const t = S.take, items = S.data.items, past = S.data.takes.filter(x => x.status === "closed");
    let h = "";
    if (t) {
      const F = S.takeF, counts = t.counts || {}, qq = F.q.trim().toLowerCase();
      const list = items.filter(i => (!F.place || i.place === F.place) && (!F.cat || i.category === F.cat) && (!F.not || !counts[i.id]) &&
        (!qq || [i.name, i.id, i.oldCode].some(x => String(x || "").toLowerCase().includes(qq))));
      const n = Object.keys(counts).length, pct = items.length ? Math.round(n / items.length * 100) : 0;
      const opt = (v, l, cur) => `<option value="${esc(v)}" ${v === cur ? "selected" : ""}>${esc(l)}</option>`;
      h += `<div class="wsTake"><div class="wsTakeH"><div><b>${esc(t.title)}</b><small>${esc(L("r_" + t.reason))} · ${esc(dmy(t.date))}${t.deadline ? " → " + esc(dmy(t.deadline)) : ""}</small></div>
        <div class="wsBar2">${menuBtn("tprint", L("print"), [["pCheck", L("checklist")], ["pTake:" + t.id, L("reportFull")]])}
        <button type="button" class="wsBtn" data-ws="xTake:${esc(t.id)}">${esc(L("excel"))}</button>
        ${S.admin ? `<button type="button" class="wsBtn" data-ws="editTake">${esc(L("edit"))}</button><button type="button" class="wsBtn p" data-ws="closeTake">${esc(L("closeTake"))}</button>` : ""}</div></div>
        <div class="wsProg"><i style="width:${pct}%"></i></div><div class="wsSub">${esc(L("progress", { n, t: items.length }))}</div>
        <div class="wsBar"><input type="search" data-wstf="q" value="${esc(F.q)}" placeholder="${esc(L("search"))}">
          ${S.phone ? "" : `<select data-wstf="place">${opt("", L("allPlaces"), F.place)}${uniq("place").map(c => opt(c, c, F.place)).join("")}</select>
          <select data-wstf="cat">${opt("", L("allCats"), F.cat)}${uniq("category").map(c => opt(c, catName(c), F.cat)).join("")}</select>`}
          <label class="wsChk"><input type="checkbox" data-wstf="not" ${F.not ? "checked" : ""}> ${esc(L("onlyNot"))}</label></div>
        <div class="wsCount">${S.phone ? takePhoneRows(list, counts) : list.map(i => { const c = counts[i.id]; const d = c && c.found !== "" && i.qty !== "" && Number(c.found) !== Number(i.qty);
          return `<div class="wsCRow${c ? " done" : ""}${d ? " diff" : ""}" data-wscitem="${esc(i.id)}"><div class="nm"><b>${esc(i.name)}</b><small>${esc(i.id)}${i.oldCode ? " · " + esc(i.oldCode) : ""}${i.place ? " · " + esc(i.place) : ""} · ${esc(L("onRecord"))} ${esc(num(i.qty))} ${esc(i.unit || "")}</small></div>
            <div class="in"><button type="button" class="wsMini" data-wscsame="${esc(i.id)}" title="= ${esc(num(i.qty))}">✓</button>
            <input type="number" inputmode="decimal" min="0" step="any" data-wscf="found" value="${c ? esc(c.found) : ""}" placeholder="${esc(L("found"))}">
            ${i.kind === "consumable" ? "" : `<input type="number" inputmode="numeric" min="0" step="1" data-wscf="maint" value="${c && c.maint ? esc(c.maint) : ""}" placeholder="${esc(L("maintN"))}" title="${esc(L("maintN"))}" class="sm">
            <input type="number" inputmode="numeric" min="0" step="1" data-wscf="damaged" value="${c && c.damaged ? esc(c.damaged) : ""}" placeholder="${esc(L("brokenN"))}" title="${esc(L("brokenN"))}" class="sm">`}
            <input type="text" data-wscf="note" value="${c ? esc(c.note) : ""}" placeholder="${esc(L("note"))}" class="nt"></div>
            ${c ? `<small class="wsWho">${esc(c.by)} · ${esc(c.at)}</small>` : ""}</div>`; }).join("") || `<div class="wsEmpty">${esc(L("noItems"))}</div>`}</div></div>`;
    } else if (S.admin) h += `<div class="wsBar2"><button type="button" class="wsBtn p" data-ws="planTake">${esc(L("plan"))}</button>${menuBtn("tprint0", L("print"), [["pCheck", L("checklist")]])}</div>`;
    else h += `<div class="wsBar2">${menuBtn("tprint0", L("print"), [["pCheck", L("checklist")]])}</div>`;
    h += `<h3 class="wsH3">${esc(L("takesHist"))}</h3>` + (past.length ? `<div class="wsTw"><table class="wsT"><thead><tr><th>${esc(L("date"))}</th><th>${esc(L("title"))}</th><th class="opt">${esc(L("reason"))}</th><th class="n">${esc(L("counted"))}</th><th></th></tr></thead><tbody>` +
      past.map(x => `<tr><td>${esc(dmy(x.date || x.closed))}</td><td>${esc(x.title)}${x.source ? `<small>${esc(x.source)}</small>` : ""}</td><td class="opt">${esc(L("r_" + x.reason))}</td><td class="n">${x.counted}</td>
        <td class="act"><button type="button" class="wsBtn sm" data-ws="pTake:${esc(x.id)}">${esc(L("report"))}</button><button type="button" class="wsBtn sm" data-ws="xTake:${esc(x.id)}">${esc(L("excel"))}</button>${S.admin && x.reason === "past" ? `<button type="button" class="wsBtn sm" data-ws="delTake:${esc(x.id)}">${esc(L("del"))}</button>` : ""}</td></tr>`).join("") + `</tbody></table></div>`
      : `<div class="wsEmpty">${esc(L("emptyList"))}</div>`);
    return h;
  }

  // ----- purchase requests (طلبات الشراء) -----
  function shopHtml() {
    const R = S.data.requests || [], open = R.filter(r => r.status === "needed" || r.status === "ordered"), closed = R.filter(r => r.status === "received" || r.status === "cancelled").slice(0, 40);
    const it = id => S.data.items.find(i => i.id === id) || {};
    const row = r => { const i = it(r.item); return `<tr><td class="mono">${esc(r.item)}${i.oldCode ? `<small>${esc(i.oldCode)}</small>` : ""}</td><td>${esc(r.name)}<small>${esc(dmy(r.created))} · ${esc(r.by === "automatic" ? L("auto") : r.by)}${r.note ? " · " + esc(r.note) : ""}</small></td>
      <td class="n">${esc(num(i.qty))} <small>min ${esc(num(i.min))}</small></td>
      <td class="n"><input type="number" min="0" step="any" class="wsReqQ" data-reqq="${esc(r.id)}" value="${esc(num(r.asked))}"> <small>${esc(r.unit || "")}</small></td>
      <td><span class="wsSt ${r.status === "needed" ? "low" : "maintenance"}">${esc(L(r.status))}</span>${r.updatedBy && r.updatedBy !== "automatic" && r.status === "ordered" ? `<small>${esc(r.updatedBy)} · ${esc(dmy(r.updated))}</small>` : ""}</td>
      <td class="act">${r.status === "needed" ? `<button type="button" class="wsBtn sm" data-req="ordered:${esc(r.id)}">${esc(L("markOrdered"))}</button>` : ""}<button type="button" class="wsBtn sm p" data-req="received:${esc(r.id)}">${esc(L("markReceived"))}</button><button type="button" class="wsBtn sm" data-req="cancelled:${esc(r.id)}">${esc(L("cancelReq"))}</button></td></tr>`; };
    return `<div class="wsBar2"><span class="wsSub" style="margin:0">${open.length ? esc(L("noReq").split(".").slice(1).join(".").trim()) : ""}</span><span class="wsGrow"></span><button type="button" class="wsBtn" data-ws="pShop">${esc(L("print"))}</button><button type="button" class="wsBtn" data-ws="xShop">${esc(L("excel"))}</button></div>` +
      (open.length ? `<div class="wsTw"><table class="wsT"><thead><tr><th>${esc(L("id"))}</th><th>${esc(L("name"))}</th><th class="n">${esc(L("qty"))}</th><th class="n">${esc(L("asked"))}</th><th>${esc(L("status"))}</th><th></th></tr></thead><tbody>${open.map(row).join("")}</tbody></table></div>`
        : `<div class="wsEmpty">${esc(L("noReq"))}</div>`) +
      (closed.length ? `<h3 class="wsH3">${esc(L("reqClosed"))}</h3><div class="wsTw"><table class="wsT"><thead><tr><th>${esc(L("id"))}</th><th>${esc(L("name"))}</th><th class="n">${esc(L("asked"))}</th><th class="n">${esc(L("got"))}</th><th>${esc(L("status"))}</th><th>${esc(L("updated"))}</th></tr></thead><tbody>` +
        closed.map(r => `<tr><td class="mono">${esc(r.item)}</td><td>${esc(r.name)}${r.note ? `<small>${esc(r.note)}</small>` : ""}</td><td class="n">${esc(num(r.asked))}</td><td class="n">${esc(num(r.received))}</td><td><span class="wsSt ${r.status === "received" ? "ok" : "damaged"}">${esc(L(r.status))}</span></td><td>${esc(dmy(r.updated))} · ${esc(r.updatedBy)}</td></tr>`).join("") + `</tbody></table></div>` : "");
  }

  // ----- log -----
  function logHead() {
    const F = S.logF || (S.logF = { from: "", to: "", action: "", q: "" });
    return `<div class="wsBar"><label class="wsLbl">${esc(L("from"))} <input type="date" data-wslf="from" value="${esc(F.from)}"></label><label class="wsLbl">${esc(L("to"))} <input type="date" data-wslf="to" value="${esc(F.to)}"></label>
      <select data-wslf="action"><option value="">${esc(L("all"))}</option>${["add", "edit", "used", "bought", "added", "delete", "import", "stock-take", "workshop"].map(a => `<option ${a === F.action ? "selected" : ""}>${a}</option>`).join("")}</select>
      <input type="search" data-wslf="q" value="${esc(F.q)}" placeholder="${esc(L("search"))}"><span class="wsGrow"></span>
      <button type="button" class="wsBtn" data-ws="pLog">${esc(L("print"))}</button><button type="button" class="wsBtn" data-ws="xLog">${esc(L("excel"))}</button></div><div id="wsLogBox"><div class="wsEmpty">…</div></div>`;
  }
  async function loadLog() {
    const F = S.logF;
    try { const o = await S.call("wsLog", { workshop: S.cur, from: F.from, to: F.to, limit: 2000 }); S.logAll = o.log; drawLog(); }
    catch (e) { const b = q("#wsLogBox"); if (b) b.innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
  }
  const logRows = () => { const F = S.logF, qq = F.q.trim().toLowerCase(); return (S.logAll || []).filter(r => (!F.action || r.action === F.action) && (!qq || [r.item, r.by, r.detail].some(x => String(x || "").toLowerCase().includes(qq)))); };
  const itemName = id => { const i = S.data.items.find(x => x.id === id); return i ? i.name : ""; };
  function drawLog() {
    const b = q("#wsLogBox"); if (!b) return; const R = logRows();
    b.innerHTML = R.length ? `<div class="wsTw"><table class="wsT"><thead><tr><th>${esc(L("updated"))}</th><th>${esc(L("by"))}</th><th>${esc(L("action"))}</th><th>${esc(L("name"))}</th><th>${esc(L("detail"))}</th></tr></thead><tbody>` +
      R.slice(0, 600).map(r => `<tr><td class="mono">${esc(dmy(r.at))}</td><td>${esc(r.by)}</td><td>${esc(r.action)}</td><td>${r.item ? `<span class="mono">${esc(r.item)}</span> ${esc(itemName(r.item))}` : ""}</td><td class="wrap">${esc(r.detail)}</td></tr>`).join("") + `</tbody></table></div>`
      : `<div class="wsEmpty">${esc(L("emptyList"))}</div>`;
  }

  // ---------- dialogs ----------
  function dialog(html, wide) {
    const o = document.createElement("div"); o.className = "wsOvl";
    o.innerHTML = `<div class="wsDlg${wide ? " wide" : ""}" dir="${S.lang === "ar" ? "rtl" : "ltr"}">${html}</div>`;
    document.body.appendChild(o);
    o.addEventListener("click", ev => { if (ev.target === o || ev.target.closest("[data-x]")) o.remove(); });
    return o;
  }
  function itemDialog(it) {
    const i = it || { kind: "consumable", status: "ok", unit: "عدد" }, opt = (v, l, cur) => `<option value="${esc(v)}" ${v === cur ? "selected" : ""}>${esc(l)}</option>`;
    const cats = [...new Set(Object.keys(CATS).map(k => CATS[k][0]).concat(S.data.items.map(x => x.category)).filter(Boolean))].sort();
    const places = uniq("place");
    const o = dialog(`<h3>${esc(it ? it.name : L("addItem").replace("+ ", ""))}${it ? ` <small class="mono">${esc(it.id)}</small>` : ""}</h3>
      <div class="wsForm">
        <label class="span2">${esc(L("name"))}<input data-if="name" value="${esc(i.name || "")}"></label>
        <label>${esc(L("kind"))}<select data-if="kind">${["asset", "tool", "consumable"].map(k => opt(k, L(k), i.kind)).join("")}</select></label>
        <label>${esc(L("category"))}<input data-if="category" list="wsCats" value="${esc(i.category || "")}"><datalist id="wsCats">${cats.map(c => `<option value="${esc(c)}">${esc(catName(c))}</option>`).join("")}</datalist></label>
        <label>${esc(L("oldCode"))}<input data-if="oldCode" value="${esc(i.oldCode || "")}"></label>
        <label>${esc(L("place"))}<input data-if="place" list="wsPlaces" value="${esc(i.place || "")}"><datalist id="wsPlaces">${places.map(c => `<option value="${esc(c)}">`).join("")}</datalist></label>
        <label>${esc(L("qty"))}<input data-if="qty" type="number" step="any" min="0" value="${esc(num(i.qty))}"></label>
        <label>${esc(L("unit"))}<input data-if="unit" list="wsUnits" value="${esc(i.unit || "")}"><datalist id="wsUnits"><option value="عدد"><option value="كيس"><option value="متر"><option value="لفة"><option value="علبة"></datalist></label>
        <label>${esc(L("min"))}<input data-if="min" type="number" step="any" min="0" value="${esc(num(i.min))}"></label>
        <label>${esc(L("lastBought"))}<input data-if="lastBought" type="number" step="any" min="0" value="${esc(num(i.lastBought))}"></label>
        <label data-dev>${esc(L("maintN"))}<input data-if="maint" type="number" step="1" min="0" value="${esc(i.maint || 0)}"></label>
        <label data-dev>${esc(L("brokenN"))}<input data-if="damaged" type="number" step="1" min="0" value="${esc(i.damaged || 0)}"></label>
        <label data-dev>${esc(L("missingN"))}<input data-if="missing" type="number" step="1" min="0" value="${esc(i.missing || 0)}"></label>
        <label class="span2">${esc(L("notes"))}<textarea data-if="notes" rows="2">${esc(i.notes || "")}</textarea></label>
      </div>
      ${it ? `<div class="wsSub">${esc(L("updated"))}: ${esc(dmy(it.updated))} · ${esc(it.by || "")}</div><details class="wsHist" data-wshist="${esc(it.id)}"><summary>${esc(L("history"))}</summary><div class="wsEmpty">…</div></details>` : ""}
      <div class="wsErrBox"></div>
      <div class="wsBtns">${it && S.admin ? `<button type="button" class="wsBtn" data-idel>${esc(L("del"))}</button>` : ""}<span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-isave>${esc(L("save"))}</button></div>`, true);
    const val = k => { const e = o.querySelector(`[data-if="${k}"]`); return e ? e.value : ""; };
    const kindNow = () => { const c = val("kind") === "consumable"; o.querySelectorAll("[data-dev]").forEach(x => { x.hidden = c; }); o.querySelectorAll('[data-if="min"],[data-if="lastBought"]').forEach(x => { x.closest("label").hidden = !c; }); };
    o.querySelector('[data-if="kind"]').addEventListener("change", kindNow); kindNow();
    o.addEventListener("click", async ev => {
      if (ev.target.closest("[data-isave]")) {
        const item = { id: it ? it.id : "" }; ["name", "kind", "category", "oldCode", "place", "qty", "unit", "min", "lastBought", "maint", "damaged", "missing", "notes"].forEach(k => { item[k] = val(k); });
        item.status = "ok"; if (item.kind === "consumable") item.damaged = it ? it.damaged || 0 : 0;
        try { await S.call("wsItemSave", { workshop: S.cur, item }); o.remove(); toast(L("saved")); await loadWs(); }
        catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
      }
      if (ev.target.closest("[data-idel]")) {
        if (!confirm(L("confirmDel", { x: it.id + " · " + it.name }))) return;
        try { await S.call("wsItemDelete", { workshop: S.cur, item: it.id }); o.remove(); await loadWs(); } catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
      }
    });
    const hist = o.querySelector("[data-wshist]");
    if (hist) hist.addEventListener("toggle", async () => {
      if (!hist.open || hist.dataset.done) return; hist.dataset.done = "1";
      try { const r = await S.call("wsLog", { workshop: S.cur, item: it.id, limit: 200 });
        hist.querySelector("div").outerHTML = r.log.length ? `<table class="wsT"><tbody>${r.log.map(x => `<tr><td class="mono">${esc(dmy(x.at))}</td><td>${esc(x.by)}</td><td class="wrap">${esc(x.action)} · ${esc(x.detail)}</td></tr>`).join("")}</tbody></table>` : `<div class="wsEmpty">${esc(L("emptyList"))}</div>`; }
      catch (e) { hist.querySelector("div").textContent = e.message; }
    });
  }
  function useDialog(it, receive, reqId) {
    const opts = receive ? [["received", L("receiveH")]] : [["issue", L("issueH")], ["damaged", L("damagedH")]];
    const o = dialog(`<h3>${esc(it.name)} <small class="mono">${esc(it.id)}</small></h3><p class="wsSub">${esc(L("onRecord"))}: ${esc(num(it.qty))} ${esc(it.unit || "")}${it.min !== "" ? ` · ${esc(L("min"))} ${esc(it.min)}` : ""}</p>
      <div class="wsHow">${opts.map(([v, l], k) => `<label class="wsChk"><input type="radio" name="wsHow" value="${v}" ${k === 0 ? "checked" : ""}> ${esc(l)}</label>`).join("")}</div>
      <div class="wsForm"><label>${esc(receive ? L("recvHow") : L("howMany"))}<input data-uq type="number" min="0" step="any" value="${receive ? esc(receive === true ? (it.lastBought || "") : receive) : "1"}"></label>
      <label class="span2">${esc(L("whatNote"))}<input data-un></label></div><div class="wsErrBox"></div>
      <div class="wsBtns"><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-ugo>${esc(L("save"))}</button></div>`);
    o.querySelector("[data-uq]").focus();
    o.addEventListener("click", async ev => {
      if (!ev.target.closest("[data-ugo]")) return;
      const n = Number(o.querySelector("[data-uq]").value); if (!n) return;
      const how = o.querySelector('input[name="wsHow"]:checked').value, note = o.querySelector("[data-un]").value;
      try {
        if (reqId) await S.call("wsReqSet", { workshop: S.cur, id: reqId, status: "received", qty: n, note });
        else await S.call("wsUse", { workshop: S.cur, item: it.id, qty: n, how, note });
        o.remove(); await loadWs();
      } catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
    });
  }
  function condDialog(it) {
    const box = (k, l) => `<label>${esc(L(l))}<input data-cq="${k}" type="number" inputmode="numeric" min="0" max="${esc(it.qty)}" step="1" value="${esc(it[k] || 0)}"></label>`;
    const o = dialog(`<h3>${esc(it.name)} <small class="mono">${esc(it.id)}</small></h3><p class="wsSub">${esc(num(it.qty))} ${esc(it.unit || "")} ${esc(L("condOf", { n: "" }).replace(/\s+$/, ""))}${it.place ? " · " + esc(it.place) : ""}</p>
      <div class="wsForm">${box("maint", "maintN")}${box("damaged", "brokenN")}${box("missing", "missingN")}<div class="wsWork"><b data-cw>${esc(num(it.working))}</b> ${esc(L("workingN"))}</div>
      <label class="span2">${esc(L("condWhat"))}<input data-cn></label></div><div class="wsErrBox"></div>
      <div class="wsBtns"><button type="button" class="wsBtn" data-cun>${esc(L("numberU"))}</button><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-cgo>${esc(L("save"))}</button></div>
      <p class="wsSub">${esc(L("numberHint", { id: it.id + "-01" }))}</p>`);
    const v = k => Number(o.querySelector(`[data-cq="${k}"]`).value) || 0;
    o.addEventListener("input", () => { o.querySelector("[data-cw]").textContent = Math.max(0, (Number(it.qty) || 0) - v("maint") - v("damaged") - v("missing")); });
    o.addEventListener("click", async ev => {
      if (ev.target.closest("[data-cun]")) {
        try { await S.call("wsUnitsMake", { workshop: S.cur, item: it.id }); o.remove(); await loadWs(); const it2 = S.data.items.find(i => i.id === it.id); if (it2) unitsDialog(it2); }
        catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
        return;
      }
      if (!ev.target.closest("[data-cgo]")) return;
      try { await S.call("wsCond", { workshop: S.cur, item: it.id, maint: v("maint"), damaged: v("damaged"), missing: v("missing"), note: o.querySelector("[data-cn]").value });
        o.remove(); toast(L("saved")); await loadWs(); }
      catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
    });
  }
  // ----- numbered units (each with its serial and QR label) -----
  const UST = [["ok", "ok"], ["maintenance", "maintN"], ["damaged", "brokenN"], ["missing", "missingN"]];
  const unitFields = u => `<input data-uf="serial" value="${esc(u.serial || "")}" placeholder="${esc(L("serial"))}" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="${esc(L("serial"))} ${esc(u.id)}">`;
  async function saveUnits(o, rows) {
    const box = o.querySelector(".wsErrBox"), units = [];
    rows.forEach(r => { const u = unitsOf().find(x => x.id === r.dataset.unit); if (!u) return;
      const v = k => { const e = r.querySelector(`[data-uf="${k}"]`); return e ? e.value.trim() : (u[k] || ""); };
      const n = { id: u.id, serial: v("serial"), model: v("model"), place: v("place"), bench: v("bench"), status: v("status") || u.status, note: v("note") };
      if (["serial", "model", "place", "bench", "status", "note"].some(k => String(n[k] || "") !== String(u[k] || ""))) units.push(n); });
    if (!units.length) { o.remove(); toast(L("noUnitsChange")); return; }
    try { await S.call("wsUnitsSave", { workshop: S.cur, units }); o.remove(); toast(L("saved")); await loadWs(); }
    catch (e) { box.innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
  }
  // Dec 2026: benches, part checks, sorting by serial; duplicate serials (older data) are shown in red
  const benchesOf = () => ((W() && W().benches) || ["1A", "1B", "2A", "2B", "3A", "3B", "4A", "4B", "5A", "5B", "6A", "6B"]);
  const benchSel = u => `<select data-uf="bench" aria-label="${esc(L("bench"))} ${esc(u.id)}"><option value="">—</option>${benchesOf().map(b => `<option ${u.bench === b ? "selected" : ""}>${esc(b)}</option>`).join("")}</select>`;
  const skey = v => { const t = String(v || "").trim(); return t.replace(/[^0-9a-z]/gi, "").toLowerCase() || t.toLowerCase(); }; // same rule as the server: spaces, dashes and dots ignored
  function dupOf(u) { const k = skey(u.serial); if (!k) return null; return ((S.data && S.data.units) || []).find(x => x.id !== u.id && skey(x.serial) === k) || null; }
  function partsSum(u, it) {
    const P = it.parts || []; if (!P.length || !u.checked) return "—";
    const bad = P.filter(p => u.parts && u.parts[p] && u.parts[p] !== "ok");
    return (P.length - bad.length) + "/" + P.length + (bad.length ? " · " + bad.map(p => p + " " + L(u.parts[p] === "broken" ? "pBroken" : "pMissing").toLowerCase()).join(", ") : "");
  }
  function sortUnits(us) {
    const k = S.usort || "no", d = S.udir || 1, rank = { ok: 0, maintenance: 1, damaged: 2, missing: 3 };
    const val = u => k === "serial" ? skey(u.serial) || "\uffff" : k === "bench" ? (u.bench || "\uffff") : k === "status" ? rank[u.status] : k === "checked" ? (u.checked || "") : u.no;
    return us.slice().sort((a, b) => { const x = val(a), y = val(b); return (x < y ? -1 : x > y ? 1 : a.no - b.no) * d; });
  }
  // ---- barcode scanner (Dec 2026): native BarcodeDetector where the phone has it, otherwise ZXing from the CDN
  // Siemens labels: "1P…" = order number (→ model), "S…" = serial, 8/12/13 digits = product EAN (not a serial)
  function readCode(raw) {
    const t = String(raw || "").replace(/[\u0000-\u001f]/g, "").trim();
    let m = t.match(/^1P\s*(.+)$/i); if (m) return { kind: "model", v: m[1].trim(), raw: t };
    m = t.match(/^S\s*([A-Z]{1,2}-[A-Z0-9]{4,})$/i); if (m) return { kind: "serial", v: m[1].toUpperCase(), raw: t, sure: true };
    if (/^\d{8}$|^\d{12,14}$/.test(t)) return { kind: "ean", v: t, raw: t };
    if (/^[0-9][A-Z]{2}[0-9]\s?[0-9A-Z]{3}-[0-9A-Z]{5}-[0-9A-Z]{4}$/i.test(t)) return { kind: "model", v: t, raw: t };   // Siemens order no. without "1P" (6ES7 234-4HE32-0XB0)
    if (/^[A-Z]{1,2}-[A-Z0-9]{6,}$/i.test(t)) return { kind: "serial", v: t.toUpperCase(), raw: t, sure: true };        // Siemens serial without "S" (V-P6BM7199)
    return { kind: "serial", v: t, raw: t };
  }
  let ZX = null;
  function loadZX() {
    if (window.ZXing) return Promise.resolve(window.ZXing);
    if (ZX) return ZX;
    const urls = ["https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js", "https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js"];
    ZX = new Promise((ok, no) => { let i = 0; const nx = () => { if (i >= urls.length) { ZX = null; return no(new Error("scanner")); } const sc = document.createElement("script"); sc.src = urls[i++]; sc.onload = () => window.ZXing ? ok(window.ZXing) : nx(); sc.onerror = nx; document.head.appendChild(sc); }; nx(); });
    return ZX;
  }
  async function nativeDetector(qr) {
    if (!("BarcodeDetector" in window)) return null;
    try { const have = await BarcodeDetector.getSupportedFormats(); const want = (qr ? ["qr_code"] : ["code_128", "code_39", "ean_13", "ean_8", "qr_code", "data_matrix", "itf"]).filter(x => have.includes(x)); return want.length ? new BarcodeDetector({ formats: want }) : null; } catch (e) { return null; }
  }
  // opens the camera; onCode gets each new code (as readCode()); returns when closed
  function scanDialog(title, onPick, opt) {
    opt = opt || {};
    const seen = new Map(); let stream = null, stop = false, zr = null;
    // Dec 2026: a QR label has its own reader (QR only: faster and surer on iPhones) and a square frame
    const o = dialog(`<h3>${esc(L(opt.qr ? "scanQRT" : "scanT"))}</h3><p class="wsSub">${esc(title)} · ${esc(opt.hint || L("scanBHint"))}</p>
      <div class="wsCam${opt.qr ? " qr" : ""}"><video playsinline muted autoplay></video>${opt.qr ? '<div class="wsCamSq"></div>' : '<div class="wsCamLine"></div>'}</div>
      ${opt.alt ? `<button type="button" class="wsLink" data-scalt style="margin:0 0 8px">${esc(opt.altText)}</button>` : ""}
      <div class="wsCodes" aria-live="polite"></div><div class="wsErrBox"></div>
      <div class="wsBtns"><label class="wsBtn" style="cursor:pointer">${esc(L("scanPhoto"))}<input type="file" accept="image/*" capture="environment" hidden data-scfile></label><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button></div>`);
    const v = o.querySelector("video"), box = o.querySelector(".wsCodes"), err = t => { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(t)}</div>`; };
    const close = () => { stop = true; try { zr && zr.reset(); } catch (e) {} if (stream) stream.getTracks().forEach(t => t.stop()); o.remove(); };
    const lbl = { serial: "scanSerial", model: "scanModel", ean: "scanEan" };
    const show = () => { box.innerHTML = [...seen.values()].map((c, i) => `<button type="button" class="wsCode ${c.kind}" data-pick="${i}" ${c.kind === "ean" ? "disabled" : ""}><span>${esc(L(lbl[c.kind]))}</span><b class="mono">${esc(c.v)}</b>${c.kind === "ean" ? "" : `<em>${esc(L("scanUse"))}</em>`}</button>`).join(""); };
    const tried = {};
    const got = raw => {
      if (opt.onRaw) { if (tried[raw]) return; tried[raw] = 1; if (opt.onRaw(raw, err)) { if (navigator.vibrate) navigator.vibrate(40); close(); } return; }
      const c = readCode(raw); if (!c.v || seen.has(c.raw)) return; seen.set(c.raw, c); if (navigator.vibrate) navigator.vibrate(40); show();
      const serials = [...seen.values()].filter(x => x.kind === "serial");
      if (c.kind === "serial" && c.sure) { const model = [...seen.values()].find(x => x.kind === "model"); setTimeout(() => { if (!stop) { close(); onPick(c.v, model && model.v); } }, model ? 0 : 700); }
      else if (serials.length === 1 && !c.sure && c.kind === "serial") { /* plain code: wait for a tap, the label may have more codes */ }
    };
    if (opt.alt) o.querySelector("[data-scalt]").addEventListener("click", () => { close(); opt.alt(); });
    box.addEventListener("click", ev => { const b = ev.target.closest("[data-pick]"); if (!b) return; const c = [...seen.values()][Number(b.dataset.pick)]; const model = [...seen.values()].find(x => x.kind === "model"); close(); onPick(c.kind === "model" ? "" : c.v, c.kind === "model" ? c.v : model && model.v); });
    o.addEventListener("click", ev => { if (ev.target === o || ev.target.closest("[data-x]")) close(); }, true);
    o.querySelector("[data-scfile]").addEventListener("change", async ev => {
      const file = ev.target.files[0]; if (!file) return; const url = URL.createObjectURL(file);
      try {
        const nd = await nativeDetector(opt.qr); let found = 0;
        if (nd) { const img = await createImageBitmap(file); (await nd.detect(img)).forEach(r => { got(r.rawValue); found++; }); }
        if (!found) { const Z = await loadZX(); const hints = new Map(); hints.set(Z.DecodeHintType.TRY_HARDER, true); const r = await (opt.qr ? new Z.BrowserQRCodeReader() : new Z.BrowserMultiFormatReader(hints)).decodeFromImageUrl(url); got(r.getText()); found++; }
        if (!found) err(L("scanNone"));
      } catch (e) { err(L("scanNone")); } finally { URL.revokeObjectURL(url); }
    });
    (async () => {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("nocam");
        const nd = await nativeDetector(opt.qr), size = opt.qr ? { width: { ideal: 1280 }, height: { ideal: 720 } } : { width: { ideal: 1920 }, height: { ideal: 1080 } };
        if (nd) {
          stream = await navigator.mediaDevices.getUserMedia({ video: Object.assign({ facingMode: "environment" }, size), audio: false });
          if (stop) return close(); v.srcObject = stream; await v.play();
          const loop = async () => { if (stop) return; try { (await nd.detect(v)).forEach(r => got(r.rawValue)); } catch (e) {} setTimeout(loop, 180); }; loop();
        } else {
          const Z = await loadZX(); if (stop) return;
          const hints = new Map(); hints.set(Z.DecodeHintType.TRY_HARDER, true);
          hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.CODE_128, Z.BarcodeFormat.CODE_39, Z.BarcodeFormat.EAN_13, Z.BarcodeFormat.EAN_8, Z.BarcodeFormat.QR_CODE, Z.BarcodeFormat.DATA_MATRIX, Z.BarcodeFormat.ITF]);
          zr = opt.qr ? new Z.BrowserQRCodeReader(150) : new Z.BrowserMultiFormatReader(hints, 200);
          await zr.decodeFromConstraints({ video: Object.assign({ facingMode: "environment" }, size) }, v, r => { if (r) got(r.getText()); });
          stream = v.srcObject;
        }
      } catch (e) { if (!stop) err(L("scanNoCam")); }
    })();
    return o;
  }
  // Dec 2026: scan a QR label from inside the app (an iPhone camera opens labels in Safari, where the teacher may be signed out)
  function scanLabel(serial) {
    scanDialog(L("ws"), () => {}, { qr: !serial, hint: L(serial ? "scanSerHint" : "scanLabelHint"), alt: () => scanLabel(!serial), altText: L(serial ? "scanQRInstead" : "scanSerInstead"), onRaw: (raw, err) => {
      const t = String(raw || "").trim();
      let m = /#ws=([^:]+):(.+)$/.exec((() => { try { return decodeURIComponent(t); } catch (e) { return t; } })());
      if (m) {
        const wid = m[1], code = m[2], unit = /^[A-Z]{2}-\d+-\d+$/.test(code) ? code : "";
        if (!S.list.some(w => w.id === wid)) { err(L("notLabel", { c: code })); return false; }
        if (/^bench=/.test(code)) { const b = code.slice(6); S.view = "benches"; if (wid !== S.cur) { S.cur = wid; S.openBench = b; loadWs(); } else { draw(); setTimeout(() => benchDialog(b), 0); } return true; }
        if (wid !== S.cur) { S.cur = wid; S.openUnit = unit; S.view = "items"; if (!unit) S.f = Object.assign(S.f, { q: code }); loadWs(); return true; }
        if (unit) { const u = unitsOf().find(x => x.id === unit); if (u) { setTimeout(() => unitCard(u), 0); return true; } err(L("unitGone")); return false; }
        S.view = "items"; S.f = Object.assign(S.f, { q: code, kind: "", cat: "", place: "", status: "" }); draw(); return true;
      }
      const c = readCode(t), keys = [c.v, t, t.replace(/^S\s*/i, "")].map(skey).filter(Boolean);
      const u = ((S.data && S.data.units) || []).find(x => x.serial && keys.includes(skey(x.serial)));
      if (u) { setTimeout(() => unitCard(u), 0); return true; }
      err(L("notLabel", { c: c.v || t })); return false;
    } });
  }
  // ---- each unit field saves on its own as soon as you leave it (Dec 2026: nothing is lost if you close the sheet)
  let saveChain = Promise.resolve();
  function saveUnitField(row, u) {
    const v = k => { const e = row.querySelector(`[data-uf="${k}"]`); return e ? e.value.trim() : (u[k] || ""); };
    const n = { id: u.id, serial: v("serial"), model: v("model"), place: v("place"), bench: v("bench"), status: v("status") || u.status, note: v("note") };
    const keys = ["serial", "model", "place", "bench", "status", "note"], changed = keys.filter(k => String(n[k] || "") !== String(u[k] || ""));
    if (!changed.length) return saveChain;
    const st = row.querySelector(".wsUSt"), mark = (cls, t) => { if (st) { st.className = "wsUSt " + cls; st.textContent = t; } };
    mark("wsSB", L("saving"));
    saveChain = saveChain.then(() => S.call("wsUnitsSave", { workshop: S.cur, units: [n] })).then(() => {
      keys.forEach(k => { u[k] = n[k]; }); mark("wsSO", "✓ " + L("savedTick")); row.querySelectorAll(".wsBad").forEach(e => e.classList.remove("wsBad")); if (changed.includes("serial")) row.querySelectorAll(".wsDupS").forEach(e => e.remove());
    }, e => { mark("wsSX", e.message); changed.forEach(k => { const el = row.querySelector(`[data-uf="${k}"]`); if (el) el.classList.add("wsBad"); }); });
    return saveChain;
  }
  function unitsDialog(it) {
    const us = sortUnits(unitsOf(it.id)), q = Number(it.qty) || 0, more = Math.max(0, q - us.length);
    const th = (k, l) => `<th data-usort="${k}" style="cursor:pointer">${esc(L(l))}${(S.usort || "no") === k ? ((S.udir || 1) > 0 ? " ▲" : " ▼") : ""}</th>`;
    const sel = u => `<select data-uf="status" aria-label="${esc(L("cond"))} ${esc(u.id)}">${UST.map(([k, l]) => `<option value="${k}" ${u.status === k ? "selected" : ""}>${esc(L(l))}</option>`).join("")}</select>`;
    const scanBtn = u => `<button type="button" class="wsScanB" data-scan="${esc(u.id)}" aria-label="${esc(L("scan"))} ${esc(u.id)}" title="${esc(L("scan"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M8 8v8M11 8v8M14 8v8M17 8v8"/></svg></button>`;
    const card = u => { const dp = dupOf(u); return `<div class="wsUC ${u.status !== "ok" ? "wsFlag" : ""}" data-unit="${esc(u.id)}">
      <div class="wsUCh"><b class="mono">${esc(u.id)}</b><span class="wsUSt"></span><button type="button" class="wsBtn sm" data-ucheck="${esc(u.id)}">${esc(L("checkT"))}</button></div>
      <label class="wsUCf"><span>${esc(L("serial"))}</span><div class="wsUCs">${unitFields(u)}${scanBtn(u)}</div>${dp ? `<small class="wsDup wsDupS">${esc(L("dupSerial", { u: dp.id }))}</small>` : ""}</label>
      <div class="wsUC2"><label class="wsUCf"><span>${esc(L("bench"))}</span>${benchSel(u)}</label><label class="wsUCf"><span>${esc(L("cond"))}</span>${sel(u)}</label></div>
      ${u.wrongBench ? `<small class="wsDup">${esc(L("foundAtB", { b: u.foundAt }))}</small>` : ""}
      <div class="wsUC2"><label class="wsUCf"><span>${esc(L("model"))}</span><input data-uf="model" value="${esc(u.model || "")}"></label><label class="wsUCf"><span>${esc(L("place"))}</span><input data-uf="place" value="${esc(u.place || "")}"></label></div>
      <label class="wsUCf"><span>${esc(L("note"))}</span><input data-uf="note" value="${esc(u.note || "")}"></label>
      <small class="wsSmallT">${esc(L("parts"))}: ${esc(partsSum(u, it))} · ${esc(L("lastCheck"))}: ${u.checked ? esc(String(u.checked).slice(5, 10)) + " · " + esc(String(u.checkedBy || "").split(" ")[0]) : esc(L("never"))}</small></div>`; };
    const rows = us.map(u => { const dp = dupOf(u); return `<tr data-unit="${esc(u.id)}" class="${u.status !== "ok" ? "wsFlag" : ""}"><td class="mono">${esc(u.id)}<span class="wsUSt"></span></td><td><div class="wsUCs">${unitFields(u)}${scanBtn(u)}</div>${dp ? `<small class="wsDup wsDupS">${esc(L("dupSerial", { u: dp.id }))}</small>` : ""}</td>
      <td>${benchSel(u)}${u.wrongBench ? `<small class="wsDup">${esc(L("foundAtB", { b: u.foundAt }))}</small>` : ""}</td>
      <td><input data-uf="model" value="${esc(u.model || "")}" aria-label="${esc(L("model"))} ${esc(u.id)}"></td><td><input data-uf="place" value="${esc(u.place || "")}" aria-label="${esc(L("place"))} ${esc(u.id)}"></td>
      <td>${sel(u)}</td><td class="wsSmallT">${esc(partsSum(u, it))}</td><td class="wsSmallT">${u.checked ? esc(String(u.checked).slice(5, 10)) + " · " + esc(String(u.checkedBy || "").split(" ")[0]) : esc(L("never"))}</td>
      <td><input data-uf="note" value="${esc(u.note || "")}" aria-label="${esc(L("note"))} ${esc(u.id)}"></td><td><button type="button" class="wsBtn sm" data-ucheck="${esc(u.id)}">${esc(L("checkT"))}</button></td></tr>`; }).join("");
    const o = dialog(`<h3>${esc(it.name)} <small class="mono">${esc(it.id)}</small></h3>
      <p class="wsSub">${esc(L("unitsN", { n: us.length + " / " + num(it.qty) }))} · ${esc(L("sortBy"))} · ${esc(L("serialHint"))}</p>
      ${S.phone ? `<div class="wsSortP">${["no", "serial", "bench", "status", "checked"].map(k => `<button type="button" data-usort="${k}" class="${(S.usort || "no") === k ? "on" : ""}">${esc(L({ no: "unitNo", serial: "serial", bench: "bench", status: "cond", checked: "lastCheck" }[k]))}${(S.usort || "no") === k ? ((S.udir || 1) > 0 ? " ▲" : " ▼") : ""}</button>`).join("")}</div><div class="wsUCl">${us.map(card).join("")}</div>` : `<div class="wsTw wsUnitsTw"><table class="wsT wsUnitsT"><thead><tr>${th("no", "unitNo")}${th("serial", "serial")}${th("bench", "bench")}<th>${esc(L("model"))}</th><th>${esc(L("place"))}</th>${th("status", "cond")}<th>${esc(L("parts"))}</th>${th("checked", "lastCheck")}<th>${esc(L("note"))}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`}
      <div class="wsErrBox"></div>
      <div class="wsBtns"><button type="button" class="wsBtn" data-ulab>${esc(L("unitLabels"))}</button><button type="button" class="wsBtn" data-uparts>${esc(L("partsList"))}${(it.parts || []).length ? " · " + it.parts.length : ""}</button>${more ? `<button type="button" class="wsBtn" data-umore>${esc(L("numberMore", { n: more }))}</button>` : ""}
        <span class="wsGrow"></span><button type="button" class="wsBtn p" data-ugo>${esc(L("done"))}</button></div>`, true);
    const unitOf = r => unitsOf().find(x => x.id === r.dataset.unit);
    o.addEventListener("change", ev => { const r = ev.target.closest("[data-unit]"); if (!r || !ev.target.dataset.uf) return; if (ev.target.dataset.uf === "status") r.classList.toggle("wsFlag", ev.target.value !== "ok"); const u = unitOf(r); if (u) saveUnitField(r, u); });
    const leave = async () => { o.querySelectorAll("[data-unit]").forEach(r => { const u = unitOf(r); if (u) saveUnitField(r, u); }); await saveChain; };
    const scanInto = id => { const r = o.querySelector(`[data-unit="${CSS.escape(id)}"]`), u = unitsOf().find(x => x.id === id); if (!r || !u) return;
      scanDialog(id, (serial, model) => {
        const si = r.querySelector('[data-uf="serial"]'), mi = r.querySelector('[data-uf="model"]');
        if (serial && si) si.value = serial; if (model && mi && !mi.value.trim()) mi.value = model;
        r.scrollIntoView({ block: "center", behavior: "smooth" }); saveUnitField(r, u).then(() => { if (!r.querySelector(".wsUSt.wsSX")) toast(L("scanFilled", { u: id, s: serial || "—" }));
          const nx = [...o.querySelectorAll("[data-unit]")].find(x => !x.querySelector('[data-uf="serial"]').value.trim());
          if (nx && serial) { const b = document.createElement("button"); b.type = "button"; b.className = "wsBtn p wsScanNext"; b.textContent = L("scanNext") + " · " + nx.dataset.unit; b.onclick = () => { b.remove(); scanInto(nx.dataset.unit); }; o.querySelectorAll(".wsScanNext").forEach(x => x.remove()); o.querySelector(".wsBtns").prepend(b); }
        });
      }); };
    o.addEventListener("click", async ev => { if (ev.target === o) { ev.stopImmediatePropagation(); await leave(); o.remove(); loadWs(); } }, true);
    o.addEventListener("click", async ev => {
      if (ev.target.closest("[data-ugo]")) { await leave(); o.remove(); return loadWs(); }
      const sc = ev.target.closest("[data-scan]"); if (sc) return scanInto(sc.dataset.scan);
      if (ev.target.closest("[data-ulab]")) return printLabels(us.map(u => unitLabel(u, it)));
      if (ev.target.closest("[data-uparts]")) { await leave(); o.remove(); return partsDialog(it); }
      const so = ev.target.closest("[data-usort]"); if (so) { await leave(); const k = so.dataset.usort; S.udir = S.usort === k ? -(S.udir || 1) : 1; S.usort = k; o.remove(); return unitsDialog(it); }
      const ck = ev.target.closest("[data-ucheck]"); if (ck) { await leave(); const u = unitsOf().find(x => x.id === ck.dataset.ucheck); o.remove(); if (u) checkCard(u, () => unitsDialog(S.data.items.find(i => i.id === it.id) || it)); return; }
      if (ev.target.closest("[data-umore]")) {
        await leave();
        try { await S.call("wsUnitsMake", { workshop: S.cur, item: it.id }); o.remove(); await loadWs(); const it2 = S.data.items.find(i => i.id === it.id); if (it2) unitsDialog(it2); }
        catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
      }
    });
  }
  // a unit opened from its own QR label (phone): the check screen (Dec 2026)
  function unitCard(u) { checkCard(u); }
  function checkCard(u, back) {
    const it = S.data.items.find(i => i.id === u.item) || { name: u.item, qty: "", parts: [] }, P = it.parts || [];
    const ST = { ok: "pOk", broken: "pBroken", missing: "pMissing" };
    const openReq = p => (S.data.requests || []).find(r => r.part && r.part.unit === u.id && r.part.part === p && (r.status === "needed" || r.status === "ordered"));
    const st0 = {}; P.forEach(p => { st0[p] = (u.parts && u.parts[p]) || "ok"; });
    const derive = () => { if (!P.length) return u.status; const v = P.map(p => st0[p]); if (v.every(x => x === "missing") || v[0] === "missing") return "missing"; if (v[0] === "broken") return "damaged"; return v.some(x => x !== "ok") ? "maintenance" : "ok"; };
    let condTouched = false, where = u.bench ? "here" : "";
    const o = dialog(`<h3>${esc(it.name)}</h3><p class="wsSub mono">${esc(u.id)}${u.serial ? " · SN " + esc(u.serial) : ""}${u.bench ? " · " + esc(L("bench")) + " " + esc(u.bench) : ""}</p>
      ${outBlock(u.id)}
      ${u.bench ? `<div class="wsQ"><b>${esc(L("onBench", { b: u.bench }))}</b><div class="wsSeg"><button type="button" data-wh="here" class="on">${esc(L("yesHere"))}</button><button type="button" data-wh="other">${esc(L("foundAt"))}</button></div>
        <select data-whsel hidden aria-label="${esc(L("foundAt"))}">${benchesOf().filter(b => b !== u.bench).map(b => `<option>${esc(b)}</option>`).join("")}</select></div>` : `<div class="wsQ"><label>${esc(L("bench"))} ${benchSel(u)}</label></div>`}
      ${P.length ? `<div class="wsParts">${P.map((p, k) => { const open = openReq(p); return `<div class="wsPart" data-part="${k}"><span>${esc(p)}</span><div class="wsSeg">${["ok", "broken", "missing"].map(v => `<button type="button" data-pv="${v}" class="${st0[p] === v ? "on " + v : ""}">${esc(L(ST[v]))}</button>`).join("")}</div>
        <div class="wsPReq" ${st0[p] === "ok" ? "hidden" : ""}>${open ? `<span class="wsPReqD">✓ ${esc(L("requested"))} · ${esc(open.status)}</span>` : `<label><input type="checkbox" data-preq> ${esc(L("askBuy"))}</label>`}</div></div>`; }).join("")}</div>`
        : `<p class="wsSub">${esc(L("noPartsYet"))} <button type="button" class="wsLink" data-cparts>${esc(L("partsList"))}</button></p>`}
      <label class="wsCkL">${esc(L("condFromParts"))}<select data-ccond>${UST.map(([k, l]) => `<option value="${k}" ${derive() === k ? "selected" : ""}>${esc(L(l))}</option>`).join("")}</select></label>
      <label class="wsCkL">${esc(L("note"))}<input data-cnote value="${esc(u.note || "")}" placeholder="${esc(L("condWhat"))}"></label>
      ${u.checked ? `<p class="wsSub">${esc(L("lastCheck"))}: ${esc(String(u.checked).slice(0, 16))} · ${esc(u.checkedBy || "")}</p>` : ""}<div class="wsErrBox"></div>
      <div class="wsBtns"><button type="button" class="wsBtn" data-cdet>${esc(L("editDetails"))}</button><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button>${back ? "" : `<button type="button" class="wsBtn" data-cgo="next">${esc(L("checkNext"))}</button>`}<button type="button" class="wsBtn p" data-cgo="save">${esc(L("checkSave"))}</button></div>`);
    o.addEventListener("change", ev => { if (ev.target.matches("[data-ccond]")) condTouched = true; });
    o.addEventListener("click", async ev => {
      const wh = ev.target.closest("[data-wh]"); if (wh) { where = wh.dataset.wh; o.querySelectorAll("[data-wh]").forEach(b => b.classList.toggle("on", b === wh)); o.querySelector("[data-whsel]").hidden = where !== "other"; return; }
      const pv = ev.target.closest("[data-pv]"); if (pv) { const row = pv.closest("[data-part]"), p = P[Number(row.dataset.part)]; st0[p] = pv.dataset.pv; row.querySelectorAll("[data-pv]").forEach(b => { b.className = b === pv ? "on " + pv.dataset.pv : ""; });
        const rq = row.querySelector(".wsPReq"); if (rq) { rq.hidden = pv.dataset.pv === "ok"; const cb = rq.querySelector("[data-preq]"); if (cb && pv.dataset.pv === "ok") cb.checked = false; } if (!condTouched) o.querySelector("[data-ccond]").value = derive(); return; }
      if (ev.target.closest("[data-cparts]")) { o.remove(); return partsDialog(it); }
      if (ev.target.closest("[data-cdet]")) { o.remove(); return detailsCard(u); }
      const og = ev.target.closest("[data-outgo]"); if (og) { o.remove(); const h = outOf(u.id); return og.dataset.outgo === "back" && h ? backDialog(h) : outDialog([u.id]); }
      const go = ev.target.closest("[data-cgo]"); if (!go) return;
      const body = { workshop: S.cur, unit: u.id, parts: st0, status: o.querySelector("[data-ccond]").value, note: o.querySelector("[data-cnote]").value };
      if (u.bench) body.foundAt = where === "other" ? o.querySelector("[data-whsel]").value : u.bench;
      try {
        const bs = o.querySelector('[data-uf="bench"]');
        if (bs && bs.value !== (u.bench || "")) await S.call("wsUnitsSave", { workshop: S.cur, units: [{ id: u.id, bench: bs.value }] });
        const r = await S.call("wsCheck", body);
        const ask = [...o.querySelectorAll(".wsPart")].filter(row => { const cb = row.querySelector("[data-preq]"); return cb && cb.checked && st0[P[Number(row.dataset.part)]] !== "ok"; }).map(row => P[Number(row.dataset.part)]);
        let asked = 0; if (ask.length) { const q = await S.call("wsPartReq", { workshop: S.cur, unit: u.id, parts: ask }); asked = (q.made || []).length; }
        o.remove(); toast(L("checked") + (r.counted ? " · " + L("countedTake") : "") + (asked ? " · " + L("partsReq", { n: asked }) : "")); await loadWs();
        if (back) return back();
        if (go.dataset.cgo === "next") { const nx = unitsOf(u.item).find(x => x.no > u.no); if (nx) checkCard(nx); }
      } catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
    });
  }
  function partsDialog(it) {
    const others = S.data.items.filter(i => i.id !== it.id && (i.parts || []).length);
    const o = dialog(`<h3>${esc(L("partsList"))} · ${esc(it.name)}</h3><p class="wsSub">${esc(L("partsHint"))}</p>
      <textarea data-plist rows="8" style="width:100%;font:inherit;padding:8px;border-radius:10px">${esc((it.parts || []).join("\n"))}</textarea>
      ${others.length ? `<label class="wsCkL">${esc(L("copyParts"))}<select data-pcopy><option value=""></option>${others.map(i => `<option value="${esc(i.id)}">${esc(i.name)} (${i.parts.length})</option>`).join("")}</select></label>` : ""}
      <div class="wsErrBox"></div><div class="wsBtns"><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-pgo>${esc(L("save"))}</button></div>`);
    o.addEventListener("change", ev => { if (ev.target.matches("[data-pcopy]") && ev.target.value) { const s2 = S.data.items.find(i => i.id === ev.target.value); o.querySelector("[data-plist]").value = s2.parts.join("\n"); } });
    o.addEventListener("click", async ev => {
      if (!ev.target.closest("[data-pgo]")) return;
      const parts = o.querySelector("[data-plist]").value.split(/\n/).map(x => x.trim()).filter(Boolean);
      try { await S.call("wsParts", { workshop: S.cur, item: it.id, parts }); o.remove(); toast(L("saved")); await loadWs(); const it2 = S.data.items.find(i => i.id === it.id); if (it2) unitsDialog(it2); }
      catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
    });
  }
  // the bench map: what needs attention on each bench (Dec 2026)
  function benchInfo(b) {
    const items = S.data.items, all = (S.data.units || []);
    const mine = all.filter(u => u.bench === b), visitors = all.filter(u => u.wrongBench && u.foundAt === b);
    const nm = u => (items.find(i => i.id === u.item) || {}).name || u.item;
    const issues = [];
    mine.forEach(u => { if (u.wrongBench) issues.push({ k: "w", t: L("missingHere", { u: nm(u) + " " + u.id.slice(-2), b: u.foundAt }) });
      else if (u.status !== "ok") issues.push({ k: u.status === "maintenance" ? "m" : "d", t: nm(u) + " · " + L(UST.find(x => x[0] === u.status)[1]).toLowerCase() + (u.note ? " (" + u.note + ")" : "") });
      else { const it = items.find(i => i.id === u.item) || {}; (it.parts || []).forEach(p => { if (u.parts && u.parts[p] && u.parts[p] !== "ok") issues.push({ k: "m", t: nm(u) + " · " + p + " " + L(u.parts[p] === "broken" ? "pBroken" : "pMissing").toLowerCase() }); }); } });
    visitors.forEach(u => issues.push({ k: "w", t: nm(u) + " " + u.id.slice(-2) + " · " + L("belongsTo", { b: u.bench }) }));
    return { mine, visitors, issues, unchecked: mine.filter(u => !u.checked).length, nm };
  }
  function benchMapHtml() {
    const B = benchesOf();
    return `<div class="wsBenchTop"><span class="wsSub">${esc(L("benches"))} · ${B.length}</span><span style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="wsBtn sm p" data-ws="benchPlans">${esc(L("benchPlans"))}</button><button type="button" class="wsBtn sm" data-ws="editBenches">${esc(L("editBenches"))}</button></span></div>
      <div class="wsBenchG">${B.map(b => { const x = benchInfo(b), worst = x.issues.find(i => i.k === "d") ? "d" : x.issues.find(i => i.k === "w") ? "w" : x.issues.length ? "m" : "";
        return `<button type="button" class="wsBench ${worst}" data-bench="${esc(b)}"><b>${esc(b)}</b><span>${x.mine.length ? (x.issues.length ? esc(x.issues[0].t) + (x.issues.length > 1 ? " +" + (x.issues.length - 1) : "") : x.unchecked === x.mine.length ? esc(L("notChecked")) : esc(L("allOk"))) : "—"}</span><small>${x.mine.length} · ${x.unchecked ? x.unchecked + " " + esc(L("notChecked")) : "✓"}</small></button>`; }).join("")}</div>`;
  }
  function benchDialog(b) {
    const x = benchInfo(b);
    const o = dialog(`<h3>${esc(L("benchHere", { b }))}</h3>
      ${x.issues.length ? `<div class="wsBenchIss">${x.issues.map(i => `<div class="${i.k}">${esc(i.t)}</div>`).join("")}</div>` : ""}
      ${x.mine.length ? `<div class="wsTw"><table class="wsT"><tbody>${x.mine.map(u => `<tr><td class="mono">${esc(u.id)}</td><td>${esc(x.nm(u))}</td><td>${esc(L(UST.find(s2 => s2[0] === u.status)[1]))}${u.wrongBench ? " · " + esc(L("wrongBench")) : ""}</td><td>${u.checked ? esc(String(u.checked).slice(5, 10)) : esc(L("never"))}</td><td><button type="button" class="wsBtn sm" data-bck="${esc(u.id)}">${esc(L("checkT"))}</button></td></tr>`).join("")}</tbody></table></div>` : `<p class="wsSub">${esc(L("benchEmpty"))}</p>`}
      <div class="wsBtns"><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button></div>`, true);
    o.addEventListener("click", ev => { const c = ev.target.closest("[data-bck]"); if (c) { const u = unitsOf().find(y => y.id === c.dataset.bck); o.remove(); if (u) checkCard(u, () => benchDialog(b)); } });
  }
  function benchesDialog() {
    const o = dialog(`<h3>${esc(L("editBenches"))}</h3><p class="wsSub">${esc(L("benchesHint"))}</p>
      <textarea data-blist rows="6" style="width:100%;font:inherit;padding:8px;border-radius:10px">${esc(benchesOf().join(", "))}</textarea>
      <div class="wsErrBox"></div><div class="wsBtns"><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-bgo>${esc(L("save"))}</button></div>`);
    o.addEventListener("click", async ev => {
      if (!ev.target.closest("[data-bgo]")) return;
      const benches = o.querySelector("[data-blist]").value.split(/[,\n]/).map(x => x.trim()).filter(Boolean);
      try { await S.call("wsBenches", { workshop: S.cur, benches }); o.remove(); toast(L("saved")); await loadWs(); }
      catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
    });
  }
  function detailsCard(u) {
    const it = S.data.items.find(i => i.id === u.item) || { name: u.item, qty: "" };
    const o = dialog(`<h3>${esc(it.name)}</h3><p class="wsSub mono">${esc(u.id)} · ${esc(L("unitOf", { no: u.no, q: num(it.qty) }))}</p>
      <div class="wsForm" data-unit="${esc(u.id)}">
        <label class="span2">${esc(L("serial"))}<div class="wsUCs">${unitFields(u)}<button type="button" class="wsScanB" data-dscan aria-label="${esc(L("scan"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M8 8v8M11 8v8M14 8v8M17 8v8"/></svg></button></div><small>${esc(L("serialHint"))}</small></label>
        <label>${esc(L("model"))}<input data-uf="model" value="${esc(u.model || "")}"></label>
        <label>${esc(L("place"))}<input data-uf="place" value="${esc(u.place || "")}"></label>
        <label>${esc(L("bench"))}${benchSel(u)}</label>
        <label class="span2">${esc(L("cond"))}<select data-uf="status">${UST.map(([k, l]) => `<option value="${k}" ${u.status === k ? "selected" : ""}>${esc(L(l))}</option>`).join("")}</select></label>
        <label class="span2">${esc(L("note"))}<input data-uf="note" value="${esc(u.note || "")}" placeholder="${esc(L("condWhat"))}"></label></div>
      ${u.updated ? `<p class="wsSub">${esc(u.by || "")} · ${esc(String(u.updated).slice(0, 16))}</p>` : ""}<div class="wsErrBox"></div>
      <div class="wsBtns"><button type="button" class="wsBtn" data-uall>${esc(L("allUnits"))}</button><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-ugo>${esc(L("save"))}</button></div>`);
    o.addEventListener("click", ev => {
      if (ev.target.closest("[data-ugo]")) return saveUnits(o, [o.querySelector("[data-unit]")]);
      if (ev.target.closest("[data-dscan]")) return scanDialog(u.id, (serial, model) => { const f2 = o.querySelector("[data-unit]"); if (serial) f2.querySelector('[data-uf="serial"]').value = serial; const mi = f2.querySelector('[data-uf="model"]'); if (model && !mi.value.trim()) mi.value = model; });
      if (ev.target.closest("[data-uall]")) { o.remove(); if (it.id) unitsDialog(it); }
    });
  }
  const unitLabel = (u, it) => ({ id: u.id, name: it.name, place: u.place || it.place, oldCode: u.serial ? "SN " + u.serial : it.oldCode });
  function minDialog(ids) {
    const pct = (W() && W().minPct) || 25;
    const o = dialog(`<h3>${esc(L("setMin"))}</h3><p class="wsSub">${esc(L("minHow"))} · ${ids.length}</p>
      <div class="wsHow"><label class="wsChk"><input type="radio" name="wsMin" value="p" checked> <input data-mp type="number" min="1" max="90" step="1" value="${pct}" style="width:70px"> ${esc(L("minPctOf"))}</label>
      <label class="wsChk"><input type="radio" name="wsMin" value="v"> ${esc(L("minVal"))} <input data-mv type="number" min="0" step="any" style="width:90px"></label></div>
      <div class="wsErrBox"></div><div class="wsBtns"><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-mgo>${esc(L("save"))}</button></div>`);
    o.addEventListener("focusin", ev => { if (ev.target.matches("[data-mp]")) o.querySelector('input[value="p"]').checked = true; if (ev.target.matches("[data-mv]")) o.querySelector('input[value="v"]').checked = true; });
    o.addEventListener("click", async ev => {
      if (!ev.target.closest("[data-mgo]")) return;
      const v = o.querySelector('input[name="wsMin"]:checked').value;
      try { const r = await S.call("wsSetMin", { workshop: S.cur, items: ids, share: v === "p" ? (Number(o.querySelector("[data-mp]").value) || pct) / 100 : 0, value: v === "v" ? o.querySelector("[data-mv]").value : "" });
        o.remove(); toast(L("minDone", { n: r.changed })); await loadWs(); }
      catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
    });
  }
  function settingsDialog(isNew) {
    const w = isNew ? { name: "", nameAr: "", letter: "", responsible: [] } : W();
    const o = dialog(`<h3>${esc(isNew ? L("newWs") : L("settings"))}</h3><div class="wsForm">
      <label>${esc(L("name_"))}<input data-sf="name" value="${esc(w.name)}" placeholder="Electrical"></label>
      <label>${esc(L("nameAr"))}<input data-sf="nameAr" dir="rtl" value="${esc(w.nameAr || "")}" placeholder="ورشة الكهرباء"></label>
      <label>${esc(L("letter"))}<input data-sf="letter" maxlength="1" value="${esc(w.letter || "")}" placeholder="E"></label>
      <div class="span2"><div class="wsLbl2">${esc(L("resp"))}</div><div class="wsPeople">${(S.teachers || []).map(t => `<label class="wsChk"><input type="checkbox" data-sr="${esc(t)}" ${w.responsible.includes(t) ? "checked" : ""}> ${esc(t)}</label>`).join("")}</div></div>
      <label>${esc(L("minPctL"))}<input data-sf="minPct" type="number" min="1" max="90" step="1" value="${esc(w.minPct || 25)}"></label>
      <div class="wsSub span2" style="margin:0">${esc(L("minPctHint"))}</div>
      ${isNew ? "" : `<label class="wsChk span2"><input type="checkbox" data-sf="applyMin"> ${esc(L("applyAll"))}</label>`}
      ${isNew ? "" : `<label class="wsChk span2"><input type="checkbox" data-sf="archived" ${w.archived ? "checked" : ""}> ${esc(L("archived"))}</label>`}</div>
      <div class="wsErrBox"></div><div class="wsBtns"><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-sgo>${esc(L("save"))}</button></div>`);
    o.addEventListener("click", async ev => {
      if (!ev.target.closest("[data-sgo]")) return;
      const g = k => o.querySelector(`[data-sf="${k}"]`);
      try {
        const r = await S.call("wsSave", { id: isNew ? "" : w.id, name: g("name").value, nameAr: g("nameAr").value, letter: g("letter").value,
          responsible: [...o.querySelectorAll("[data-sr]:checked")].map(x => x.dataset.sr), archived: !isNew && g("archived").checked,
          minPct: g("minPct").value, applyMin: !isNew && g("applyMin").checked });
        o.remove(); S.cur = r.id; await loadList();
      } catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
    });
  }
  function planDialog(edit) {
    const t = edit ? S.take : { title: "", reason: "end", date: today(), deadline: "", committee: W().responsible.map(n => ({ name: n, role: "" })) };
    const roles = ["Electrical engineer · مهندس كهرباء", "Mechanical engineer · مهندس ميكانيكا", "Purchasing · مسؤول التوريدات", "Quality · مسؤول الجودة", "Maintenance technician · فني صيانة", "Person in charge · مسؤول العهدة"];
    const row = p => `<div class="wsCom"><input data-cn value="${esc(p.name)}" placeholder="${esc(L("name"))}" list="wsTeam"><input data-cr value="${esc(p.role)}" placeholder="${esc(L("role"))}" list="wsRoles"><button type="button" class="wsMini" data-crm>×</button></div>`;
    const o = dialog(`<h3>${esc(edit ? L("edit") : L("plan"))} · ${esc(wsName())}</h3><div class="wsForm">
      <label class="span2">${esc(L("title"))}<input data-pf="title" value="${esc(t.title)}" placeholder="${esc(LL("ar", "takes") + " " + (W().nameAr || W().name) + " " + today().slice(0, 4))}"></label>
      <label>${esc(L("reason"))}<select data-pf="reason">${["start", "end", "handover", "other"].map(r => `<option value="${r}" ${r === t.reason ? "selected" : ""}>${esc(L("r_" + r))}</option>`).join("")}</select></label>
      <label>${esc(L("date"))}<input type="date" data-pf="date" value="${esc(t.date)}"></label>
      <label>${esc(L("deadline"))}<input type="date" data-pf="deadline" value="${esc(t.deadline || "")}"></label>
      <div class="span2"><div class="wsLbl2">${esc(L("committee"))}</div><div data-coms>${(t.committee || []).map(row).join("")}</div><button type="button" class="wsBtn sm" data-cadd>${esc(L("addPerson"))}</button></div></div>
      <datalist id="wsTeam">${(S.teachers || []).map(n => `<option value="${esc(n)}">`).join("")}</datalist><datalist id="wsRoles">${roles.map(r => `<option value="${esc(r)}">`).join("")}</datalist>
      <div class="wsErrBox"></div><div class="wsBtns"><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-pgo>${esc(L("save"))}</button></div>`, true);
    o.addEventListener("click", async ev => {
      if (ev.target.closest("[data-cadd]")) { o.querySelector("[data-coms]").insertAdjacentHTML("beforeend", row({ name: "", role: "" })); return; }
      if (ev.target.closest("[data-crm]")) { ev.target.closest(".wsCom").remove(); return; }
      if (!ev.target.closest("[data-pgo]")) return;
      const g = k => o.querySelector(`[data-pf="${k}"]`).value;
      const committee = [...o.querySelectorAll(".wsCom")].map(r => ({ name: r.querySelector("[data-cn]").value.trim(), role: r.querySelector("[data-cr]").value.trim() })).filter(p => p.name);
      try { await S.call(edit ? "wsTakeEdit" : "wsTakePlan", { workshop: S.cur, take: edit ? S.take.id : "", title: g("title"), reason: g("reason"), date: g("date"), deadline: g("deadline"), committee });
        o.remove(); S.view = "takes"; await loadWs(); }
      catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
    });
  }

  // ---------- import a sheet ----------
  const HEAD = {
    oldCode: /^(الكود|كود|code|old code|item code)$/i, name: /^(الصنف|اسم الصنف|البيان|item|name|description)$/i, unit: /^(الوحدة|وحدة|unit)$/i,
    qty: /^(العدد\/الكمية|العدد|الكمية|quantity|qty|count)$/i, damaged: /^(هالك|التالف|تالف|damaged)$/i, remaining: /^(متبقي|المتبقي|remaining)$/i,
    kind: /^(النوع|نوع|type|kind)$/i, notes: /^(ملاحظات|ملاحظة|notes|remarks)$/i, place: /^(المكان|الدولاب|مكان|place|location)$/i, min: /^(الحد الأدنى|minimum|min)$/i,
    category: /^(الفئة|category)$/i
  };
  const AR_NUM = { "واحد": 1, "اثنين": 2, "اثنان": 2, "ثلاثة": 3, "ثلاث": 3, "اربعة": 4, "أربعة": 4, "خمسة": 5, "ستة": 6, "سبعة": 7, "ثمانية": 8, "تسعة": 9, "عشرة": 10 };
  const toNum = v => { if (typeof v === "number") return v; const s = String(v || "").trim(); if (!s) return ""; if (AR_NUM[s] !== undefined) return AR_NUM[s];
    const t = s.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).match(/\d+(\.\d+)?/); return t ? Number(t[0]) : ""; };
  function kindOf(type, name) {
    const t = String(type || "");
    if (/عد[ةه]/.test(t)) return { kind: "tool", sure: true };
    if (/جهاز|دائم|asset|device/i.test(t)) return { kind: "asset", sure: true };
    if (/هالك|مستهلك|consum/i.test(t)) return { kind: "consumable", sure: true };
    const n = String(name || "");
    if (/(سلك|كابل|ترمل|ترامل|فيوز|بطاري|حجر|مسمار|صامولة|برشام|شريط|حزام|كلبس|lamp|لمبة|terminal|wire|fuse|tape|screw|ferrule)/i.test(n)) return { kind: "consumable", sure: false };
    if (/(مفتاح فرنساوي|بنسة|مفك|طقم|شنطة|wrench|plier|screwdriver)/i.test(n)) return { kind: "tool", sure: false };
    if (/(plc|vfd|hmi|module|motor|موتور|محرك|جهاز|sensor|مستشعر|meter|اوسليسكوب|contactor|breaker)/i.test(n)) return { kind: "asset", sure: false };
    return { kind: "consumable", sure: false };
  }
  const catOf = code => { const p = String(code || "").toUpperCase().slice(0, 2); return CATS[p] ? CATS[p][0] : ""; };
  function parseSheet(grid) {
    // the header row: the first row with a name column and a quantity column
    let hr = -1, map = {};
    for (let r = 0; r < Math.min(grid.length, 40); r++) {
      const m = {}; (grid[r] || []).forEach((c, j) => { const s = String(c === undefined ? "" : c).trim(); Object.keys(HEAD).forEach(k => { if (m[k] === undefined && HEAD[k].test(s)) m[k] = j; }); });
      if (m.name !== undefined && (m.qty !== undefined || m.oldCode !== undefined)) { hr = r; map = m; break; }
    }
    if (hr < 0) throw new Error(S.lang === "ar" ? "لم أجد صف العناوين (الصنف، العدد...)." : "Couldn't find the header row (item, quantity…).");
    // above the header: title, date and committee (paper stock-take sheets)
    const top = grid.slice(0, hr).map(r => (r || []).map(c => String(c === undefined ? "" : c).trim()));
    const textTop = top.map(r => r.filter(Boolean).join(" ")).filter(Boolean);
    const title = (textTop.find(s => /جرد|stock/i.test(s)) || "").slice(0, 100);
    let date = ""; textTop.some(s => { const m = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s); if (m) { date = `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`; return true; } return false; });
    const committee = top.filter(r => /^\d+$/.test(r[0] || "") && r.slice(1).some(Boolean)).map(r => { const s = r.slice(1).filter(Boolean).join(" "); const parts = s.split(/\s{2,}/).map(x => x.trim()).filter(Boolean);
      return { name: parts[0] || s, role: parts.slice(1).join(" ") }; }).slice(0, 12);
    const rows = [];
    for (let r = hr + 1; r < grid.length; r++) {
      const g = grid[r] || [], get = k => map[k] === undefined ? "" : g[map[k]];
      const name = String(get("name") || "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
      if (!name || /توقيع|signature/i.test(name) || /توقيع/.test(String(get("unit") || ""))) { if (/توقيع/.test(name + String(get("unit") || ""))) break; continue; }
      const k = kindOf(get("kind"), name), q0 = toNum(get("qty")), rem = toNum(get("remaining"));
      const oldCode = String(get("oldCode") === undefined ? "" : get("oldCode")).trim();
      rows.push({ name, oldCode, unit: String(get("unit") || "").trim(), qty: rem !== "" ? rem : q0, damaged: toNum(get("damaged")) || 0, kind: k.kind, sure: k.sure,
        category: String(get("category") || "").trim() || catOf(oldCode) || "", place: String(get("place") || "").trim(), notes: String(get("notes") || "").trim(),
        min: toNum(get("min")), qtyText: q0 === "" || typeof get("qty") === "number" ? "" : String(get("qty")), status: "ok" });
    }
    return { rows, title, date, committee, header: hr };
  }
  function importDialog() {
    const o = dialog(`<h3>${esc(L("impTitle"))} · ${esc(wsName())}</h3><label class="wsFile">${esc(L("impPick"))}<input type="file" accept=".xlsx,.csv" data-ifile></label><div data-iprev></div>`, true);
    let P = null, file = "";
    o.addEventListener("change", async ev => {
      if (ev.target.matches("[data-ifile]")) {
        const f = ev.target.files[0]; if (!f) return; file = f.name;
        try {
          let grid;
          if (/\.csv$/i.test(f.name)) grid = (await f.text()).split(/\r?\n/).map(l => l.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(c => c.replace(/^"|"$/g, "")));
          else grid = await readXlsxFirstSheet(await f.arrayBuffer());
          P = parseSheet(grid); drawPrev();
        } catch (e) { o.querySelector("[data-iprev]").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
      }
      if (ev.target.matches("[data-ikind]")) { P.rows[Number(ev.target.dataset.ikind)].kind = ev.target.value; P.rows[Number(ev.target.dataset.ikind)].sure = true; }
    });
    function drawPrev() {
      const R = P.rows, cnt = k => R.filter(r => r.kind === k).length;
      const dupCodes = Object.entries(R.reduce((m, r) => { if (r.oldCode) m[r.oldCode] = (m[r.oldCode] || 0) + 1; return m; }, {})).filter(([, n]) => n > 1);
      const check = R.map((r, i) => ({ r, i })).filter(x => !x.r.sure || x.r.qty === "" || x.r.qtyText || !x.r.oldCode);
      const cats = {}; R.forEach(r => { cats[r.category || "—"] = (cats[r.category || "—"] || 0) + 1; });
      o.querySelector("[data-iprev]").innerHTML = `<p class="wsSub">${esc(file)} · ${esc(L("impRead", { n: R.length }))}${P.title ? " · " + esc(P.title) : ""}${P.date ? " · " + esc(dmy(P.date)) : ""}</p>
        <div class="wsKpis"><div><b>${cnt("asset")}</b><span>${esc(L("asset"))}</span></div><div><b>${cnt("tool")}</b><span>${esc(L("tool"))}</span></div><div><b>${cnt("consumable")}</b><span>${esc(L("consumable"))}</span></div><div class="w"><b>${check.length}</b><span>${esc(L("impCheck"))}</span></div></div>
        <div class="wsSub">${Object.keys(cats).sort().map(c => `${esc(catName(c))} ${cats[c]}`).join(" · ")}</div>
        ${dupCodes.length ? `<div class="wsNote">${esc(L("impDup", { n: dupCodes.length }))} <small class="mono">${esc(dupCodes.map(d => d[0]).join(", "))}</small></div>` : ""}
        ${check.length ? `<details open><summary>${esc(L("impCheck"))} (${check.length})</summary><div class="wsTw" style="max-height:240px"><table class="wsT"><tbody>${check.map(({ r, i }) => `<tr><td class="mono">${esc(r.oldCode || "—")}</td><td>${esc(r.name)}</td><td class="n">${esc(r.qtyText || num(r.qty) || "?")}${r.qtyText ? ` → ${esc(num(r.qty))}` : ""}</td>
          <td><select data-ikind="${i}">${["asset", "tool", "consumable"].map(k => `<option value="${k}" ${k === r.kind ? "selected" : ""}>${esc(L(k))}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div></details>` : ""}
        <label class="wsChk"><input type="checkbox" data-ipast ${P.title || P.committee.length ? "checked" : ""}> ${esc(L("impPast"))}</label>
        <div class="wsForm" data-ipastf><label>${esc(L("title"))}<input data-ipt value="${esc(P.title)}"></label><label>${esc(L("date"))}<input type="date" data-ipd value="${esc(P.date)}"></label>
          <div class="span2 wsSub">${esc(L("committee"))}: ${P.committee.map(p => esc(p.name + (p.role ? " · " + p.role : ""))).join(" ، ") || "—"}</div></div>
        <div class="wsErrBox"></div><div class="wsBtns"><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-igo>${esc(L("impAdd", { n: R.length }))}</button></div>`;
    }
    o.addEventListener("click", async ev => {
      if (!ev.target.closest("[data-igo]")) return;
      const b = ev.target.closest("[data-igo]"); b.disabled = true;
      const past = o.querySelector("[data-ipast]").checked;
      try {
        const r = await S.call("wsImport", { workshop: S.cur, file, rows: P.rows.map(x => ({ kind: x.kind, category: x.category, oldCode: x.oldCode, name: x.name, unit: x.unit, qty: x.qty, min: x.min, place: x.place, notes: x.notes, damaged: x.damaged, status: x.status })),
          take: past ? { title: o.querySelector("[data-ipt]").value || P.title || "Stock-take", date: o.querySelector("[data-ipd]").value || P.date, committee: P.committee } : null });
        o.remove(); toast(`+${r.added}`); await loadWs();
      } catch (e) { b.disabled = false; o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
    });
  }

  // ---------- counting (stock-take) ----------
  let CT_TIMER = null; const CT_PENDING = new Map();
  function countChanged(row) {
    const id = row.dataset.wscitem, g = k => { const e = row.querySelector(`[data-wscf="${k}"]`); return e ? e.value : ""; };
    const c = { item: id, found: g("found"), maint: g("maint"), damaged: g("damaged"), note: g("note") };
    c.status = Number(c.damaged) > 0 ? "damaged" : Number(c.maint) > 0 ? "maintenance" : "ok";
    if (c.found === "" && !Number(c.maint) && !Number(c.damaged) && !c.note) c.clear = true;
    CT_PENDING.set(id, c); row.classList.add("saving");
    const ms = row.querySelector("[data-wsmiss]"), it = S.data.items.find(i => i.id === id); if (ms && it) ms.innerHTML = diffText(it, c.found);
    clearTimeout(CT_TIMER); CT_TIMER = setTimeout(flushCounts, 700);
  }
  async function flushCounts() {
    if (!CT_PENDING.size || !S.take) return;
    const counts = [...CT_PENDING.values()]; CT_PENDING.clear();
    try {
      const r = await S.call("wsTakeCount", { workshop: S.cur, take: S.take.id, counts });
      S.take.counts = r.counts; S.take.counted = r.counted;
      counts.forEach(c => { const row = S.el.querySelector(`[data-wscitem="${CSS.escape(c.item)}"]`); if (row) { row.classList.remove("saving"); row.classList.toggle("done", !!r.counts[c.item]); } });
      placeCounts();
      const p = q(".wsProg i"); if (p) p.style.width = Math.round(r.counted / S.data.items.length * 100) + "%";
      const s = q(".wsTake .wsSub"); if (s) s.textContent = L("progress", { n: r.counted, t: S.data.items.length });
    } catch (e) { counts.forEach(c => CT_PENDING.set(c.item, c)); toast(e.message, true); }
  }

  // ---------- events ----------

  // ---------- take-outs (Dec 2026): nothing leaves the workshop without a senior's approval (server: WsOut.gs) ----------
  const outs = () => (S.data && S.data.outs) || { open: [], recent: [], stats: { month: 0, late: 0, noPermission: 0 } };
  const outN = () => outs().open.length;
  const outOf = key => outs().open.find(t => t.items.some(x => x.key === key && !x.back));
  const when = s => { const d = String(s || ""); return d ? dmy(d.slice(0, 10)) + (d.length > 10 ? " " + d.slice(11, 16) : "") : ""; };
  const isResp = () => !!(W() && (W().responsible || []).some(n => String(n).trim().toLowerCase() === String(S.me || "").trim().toLowerCase()));
  function outCss() {
    if (document.getElementById("wsOutCss")) return;
    const st = document.createElement("style"); st.id = "wsOutCss";
    st.textContent = `.wsOutS{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0 10px;padding:10px 12px;border-radius:12px;background:var(--bg,#f6f6f4)}
.wsOutS .tg{padding:3px 10px;border-radius:999px;font-size:12.5px;font-weight:600}.tg.in{background:#DCFCE7;color:#166534}.tg.out{background:#FEF3C7;color:#92400E}.tg.late{background:#FEE2E2;color:#991B1B}.tg.wait{background:#EDE9FE;color:#4C1D95}
.wsOutCard{border:1px solid var(--line,#e4e4e7);border-radius:14px;padding:12px 14px;margin:8px 0;background:var(--card,#fff)}.wsOutCard.late{border-color:#FCA5A5;background:#FEF2F2}
[data-theme="dark"] .wsOutCard.late{background:#3a1e1e}
.wsOutCard .h{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}.wsOutCard .it{margin:6px 0;font-size:14px}.wsOutCard .mt{font-size:12.5px;color:var(--muted,#666)}
.wsOutCard .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.wsOutCard input{flex:1;min-width:160px}
.wsOutChips{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px}.wsOutChips button{min-height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--line,#ddd);background:var(--card,#fff);color:inherit;font:inherit;font-size:14px;cursor:pointer}
.wsOutChips button.on{background:#18181B;color:#fff;border-color:#18181B}[data-theme="dark"] .wsOutChips button.on{background:#F7C948;color:#18181B}
.wsOutList{list-style:none;padding:0;margin:4px 0 8px}.wsOutList li{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 10px;border:1px solid var(--line,#e4e4e7);border-radius:10px;margin-bottom:6px}`;
    document.head.appendChild(st);
  }
  function outBlock(key) {
    outCss();
    const h = outOf(key), can = S.admin || isResp();
    if (!h) return `<div class="wsOutS"><span class="tg in">${esc(L("outIn"))}</span><span class="wsGrow"></span>${can ? `<button type="button" class="wsBtn p" data-outgo="take">${esc(L("outTake"))}</button>` : ""}</div>`;
    if (h.status === "requested") return `<div class="wsOutS"><span class="tg wait">${esc(L("outWait"))}</span><span class="wsSub">${esc(L("outAskedBy", { t: h.teacher }))}</span></div>`;
    return `<div class="wsOutS"><span class="tg ${h.late ? "late" : "out"}">${esc(h.late ? L("outLate") : L("out"))}</span><span class="wsSub">${esc(L("outWith", { t: h.teacher, d: when(h.due) }))}</span><span class="wsGrow"></span>${can ? `<button type="button" class="wsBtn p" data-outgo="back">${esc(L("outBack"))}</button>` : ""}</div>`;
  }
  function outCardHtml(t) {
    const own = String(t.teacher).toLowerCase() === String(S.me || "").toLowerCase(), can = S.admin || isResp();
    const items = t.items.map(x => `${esc(x.name)} <span class="mono wsSub">${esc(x.key)}</span>${x.back ? " ✓" : ""}`).join("<br>");
    if (t.status === "requested") return `<div class="wsOutCard"><div class="h"><b>${esc(t.teacher)}</b><span class="tg wait" style="padding:3px 10px;border-radius:999px;font-size:12.5px;font-weight:600;background:#EDE9FE;color:#4C1D95">${esc(L("outWait"))}</span></div>
      <div class="it">${items}</div><div class="mt">${esc(t.reason)} · ${esc(L("outBy"))} ${esc(when(t.due))} · ${esc(when(t.requested))}</div>
      <div class="acts">${S.admin && !own ? `<button type="button" class="wsBtn p" data-outdec="${esc(t.id)}" data-ok="1">${esc(L("outApprove"))}</button><input data-outwhy="${esc(t.id)}" placeholder="${esc(L("outRefuseWhy"))}"><button type="button" class="wsBtn" data-outdec="${esc(t.id)}" data-ok="0">${esc(L("outRefuse"))}</button>` : `<span class="mt">${esc(L("outOnlySenior"))}</span>`}
        ${own || S.admin ? `<button type="button" class="wsBtn" data-outcancel="${esc(t.id)}">${esc(L("outCancel"))}</button>` : ""}</div></div>`;
    return `<div class="wsOutCard${t.late ? " late" : ""}"><div class="h"><b>${esc(t.teacher)}</b>${t.late ? `<span style="padding:3px 10px;border-radius:999px;font-size:12.5px;font-weight:600;background:#FEE2E2;color:#991B1B">${esc(L("outLate"))} · ${esc(when(t.due))}</span>` : `<span class="mt">${esc(L("outBy"))} ${esc(when(t.due))}</span>`}</div>
      <div class="it">${items}</div><div class="mt">${esc(t.reason)} · ${esc(L("outSince", { d: when(t.decided) }))} · ${esc(L("outApprovedBy", { t: t.decidedBy }))}</div>
      ${can ? `<div class="acts"><button type="button" class="wsBtn p" data-outback="${esc(t.id)}">${esc(L("outBack"))}</button></div>` : ""}</div>`;
  }
  function outHtml() {
    outCss();
    const O = outs(), req = O.open.filter(t => t.status === "requested"), now = O.open.filter(t => t.status === "out"), can = S.admin || isResp();
    return `<div class="wsOutTop" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:6px 0">${can ? `<button type="button" class="wsBtn p" data-outnew>${esc(L("outNew"))}</button><span class="wsSub">${esc(L("outScanHint"))}</span>` : `<span class="wsSub">${esc(L("outNotResp"))}</span>`}</div>
      <p class="wsSub">${esc(L("outRule"))} ${esc(L("outStats", { n: O.stats.month, l: O.stats.late, p: O.stats.noPermission }))}</p>
      ${req.length ? `<h3>${esc(L("outReqs"))} · ${req.length}</h3>${req.map(outCardHtml).join("")}` : ""}
      <h3>${esc(L("outNow"))} · ${now.length}</h3>${now.length ? now.map(outCardHtml).join("") : `<div class="wsEmpty">${esc(L("outNone"))}</div>`}
      ${O.recent.length ? `<details style="margin-top:10px"><summary>${esc(L("outHist"))} · ${O.recent.length}</summary>${O.recent.map(t => `<div class="wsOutCard"><div class="h"><b>${esc(t.teacher)}</b><span class="mt">${t.status === "refused" ? esc(L("outRefused")) + (t.note ? ": " + esc(t.note) : "") : esc(when(t.decided)) + " → " + esc(when((t.items.find(x => x.back) || {}).back ? t.items.find(x => x.back).back.at : ""))}</span></div><div class="it">${t.items.map(x => esc(x.name) + (x.back && x.back.cond !== "ok" ? ` <b style="color:#B91C1C">${esc(x.back.cond === "damaged" ? L("outDam") : L("outPart"))}</b>` : "") + (x.back && x.back.at > t.due ? ` <span class="mt">${esc(L("outReturnedLate"))}</span>` : "")).join(" · ")}</div><div class="mt">${esc(t.reason)}</div></div>`).join("")}</details>` : ""}`;
  }
  function outChoices(chosen) {
    const busy = k => !!outOf(k) || chosen.includes(k);
    const us = ((S.data && S.data.units) || []).filter(u => !busy(u.id) && u.status !== "missing").map(u => ({ k: u.id, n: ((S.data.items.find(i => i.id === u.item) || {}).name || u.item) + " · " + u.id }));
    const its = (S.data.items || []).filter(i => i.kind !== "consumable" && !unitsOf(i.id).length && !busy(i.id)).map(i => ({ k: i.id, n: i.name + " · " + i.id }));
    return us.concat(its).sort((a, b) => a.n.localeCompare(b.n));
  }
  function outDialog(keys) {
    outCss();
    if (!(S.admin || isResp())) return toast(L("outNotResp"), true);
    const chosen = keys.slice(), nameOf = k => { const u = unitsOf().find(x => x.id === k); return u ? ((S.data.items.find(i => i.id === u.item) || {}).name || u.item) : ((S.data.items.find(i => i.id === k) || {}).name || k); };
    const pad = n => String(n).padStart(2, "0"), d0 = new Date(), tmr = new Date(Date.now() + 86400000), ymd = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    let why = "", due = ymd(d0) + " 15:00";
    const others = S.admin ? ["George Ayad", "Ramy Nabih"].filter(n => n.toLowerCase() !== String(S.me || "").toLowerCase()) : [];
    const o = dialog(`<h3>${esc(L("outTake"))}</h3><p class="wsSub">${esc(L("outRule"))}</p>
      <div class="wsQ"><b>${esc(L("outItems"))}</b><ul class="wsOutList" data-olist></ul>
        <select data-oadd aria-label="${esc(L("outAdd"))}"><option value="">${esc(L("outAdd"))}</option></select></div>
      <div class="wsQ"><b>${esc(L("outWhy"))}</b><div class="wsOutChips" data-owhy>${["outR1", "outR2", "outR3", "outR4"].map(k => `<button type="button" data-v="${esc(L(k))}" data-k="${k}">${esc(L(k))}</button>`).join("")}</div><input data-oother placeholder="${esc(L("outOther"))}" hidden></div>
      <div class="wsQ"><b>${esc(L("outBy"))}</b><div class="wsOutChips" data-odue><button type="button" class="on" data-v="${ymd(d0)} 15:00">${esc(L("outToday"))}</button><button type="button" data-v="${ymd(tmr)} 15:00">${esc(L("outTomorrow"))}</button><button type="button" data-v="pick">${esc(L("outPick"))}</button></div><input type="datetime-local" data-opick hidden></div>
      <div class="wsErrBox"></div>
      <div class="wsBtns"><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-osend>${esc(S.admin ? L("outAskS", { t: others.join(" / ") }) : L("outAsk"))}</button></div>`);
    const drawList = () => {
      o.querySelector("[data-olist]").innerHTML = chosen.map((k, i) => `<li><span>${esc(nameOf(k))} <span class="mono wsSub">${esc(k)}</span></span><button type="button" class="wsBtn sm" data-orm="${i}" aria-label="Remove">✕</button></li>`).join("");
      o.querySelector("[data-oadd]").innerHTML = `<option value="">${esc(L("outAdd"))}</option>` + outChoices(chosen).map(c => `<option value="${esc(c.k)}">${esc(c.n)}</option>`).join("");
    };
    drawList();
    o.addEventListener("change", ev => {
      if (ev.target.matches("[data-oadd]") && ev.target.value) { chosen.push(ev.target.value); drawList(); }
      if (ev.target.matches("[data-opick]")) due = ev.target.value.replace("T", " ");
    });
    o.addEventListener("click", async ev => {
      const rm = ev.target.closest("[data-orm]"); if (rm) { chosen.splice(+rm.dataset.orm, 1); drawList(); return; }
      const w = ev.target.closest("[data-owhy] button"); if (w) { o.querySelectorAll("[data-owhy] button").forEach(b => b.classList.toggle("on", b === w)); const oth = w.dataset.k === "outR4"; o.querySelector("[data-oother]").hidden = !oth; why = oth ? "" : w.dataset.v; if (oth) o.querySelector("[data-oother]").focus(); return; }
      const d = ev.target.closest("[data-odue] button"); if (d) { o.querySelectorAll("[data-odue] button").forEach(b => b.classList.toggle("on", b === d)); const pk = d.dataset.v === "pick"; o.querySelector("[data-opick]").hidden = !pk; due = pk ? o.querySelector("[data-opick]").value.replace("T", " ") : d.dataset.v; return; }
      if (!ev.target.closest("[data-osend]")) return;
      const reason = why || o.querySelector("[data-oother]").value.trim();
      const btn = ev.target.closest("[data-osend]"); btn.disabled = true;
      try { await S.call("wsOutReq", { workshop: S.cur, items: chosen, reason: reason, due: due }); o.remove(); toast(L("outSent")); S.view = "out"; await loadWs(); }
      catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; btn.disabled = false; }
    });
  }
  function backDialog(t) {
    outCss();
    const left = t.items.filter(x => !x.back), cond = {};
    left.forEach(x => { cond[x.key] = "ok"; });
    const o = dialog(`<h3>${esc(L("outBack"))}</h3><p class="wsSub">${esc(t.teacher)} · ${esc(L("outSince", { d: when(t.decided) }))} · ${esc(L("outBy"))} ${esc(when(t.due))}</p>
      ${left.map(x => `<div class="wsQ" data-bk="${esc(x.key)}"><b>${esc(x.name)}</b> <span class="mono wsSub">${esc(x.key)}</span><div class="wsOutChips">${[["ok", "outOk"], ["damaged", "outDam"], ["part", "outPart"]].map(([v, l]) => `<button type="button" data-c="${v}" class="${v === "ok" ? "on" : ""}">${esc(L(l))}</button>`).join("")}</div><input data-bnote placeholder="${esc(L("whatNote"))}"></div>`).join("")}
      <div class="wsErrBox"></div>
      <div class="wsBtns"><span class="wsGrow"></span><button type="button" class="wsBtn" data-x>${esc(L("cancel"))}</button><button type="button" class="wsBtn p" data-bsend>${esc(L("outBackAll"))}</button></div>`);
    o.addEventListener("click", async ev => {
      const c = ev.target.closest("[data-c]"); if (c) { const row = c.closest("[data-bk]"); cond[row.dataset.bk] = c.dataset.c; row.querySelectorAll("[data-c]").forEach(b => b.classList.toggle("on", b === c)); return; }
      if (!ev.target.closest("[data-bsend]")) return;
      const items = left.map(x => ({ key: x.key, cond: cond[x.key], note: o.querySelector(`[data-bk="${CSS.escape(x.key)}"] [data-bnote]`).value }));
      try { await S.call("wsOutBack", { workshop: S.cur, id: t.id, items: items }); o.remove(); toast(L("outBackDone")); await loadWs(); }
      catch (e) { o.querySelector(".wsErrBox").innerHTML = `<div class="wsErr">${esc(e.message)}</div>`; }
    });
  }
  async function outClick(t) {
    if (t.closest("[data-outnew]")) { outDialog([]); return true; }
    const b = t.closest("[data-outback]"); if (b) { const h = outs().open.find(x => x.id === b.dataset.outback); if (h) backDialog(h); return true; }
    const d = t.closest("[data-outdec]");
    if (d) {
      const ok = d.dataset.ok === "1", note = ((S.el.querySelector(`[data-outwhy="${CSS.escape(d.dataset.outdec)}"]`) || {}).value || "").trim();
      if (!ok && !note) { const i = S.el.querySelector(`[data-outwhy="${CSS.escape(d.dataset.outdec)}"]`); if (i) i.focus(); toast(L("outRefuseWhy"), true); return true; }
      d.disabled = true;
      try { await S.call("wsOutDecide", { workshop: S.cur, id: d.dataset.outdec, ok: ok, note: note }); await loadWs(); } catch (e) { toast(e.message, true); d.disabled = false; }
      return true;
    }
    const c = t.closest("[data-outcancel]");
    if (c) { try { await S.call("wsOutCancel", { workshop: S.cur, id: c.dataset.outcancel }); await loadWs(); } catch (e) { toast(e.message, true); } return true; }
    return false;
  }
  async function onClick(ev) {
    const t = ev.target;
    const mb = t.closest("[data-wsmenu]");
    S.el.querySelectorAll("[data-wsml]").forEach(m => { if (!mb || m.dataset.wsml !== mb.dataset.wsmenu) m.hidden = true; });
    if (mb) { const m = S.el.querySelector(`[data-wsml="${mb.dataset.wsmenu}"]`); m.hidden = !m.hidden; return; }
    const go = t.closest("[data-wsgo]"); if (go) { S.cur = go.dataset.wsgo; S.tick.clear(); await loadWs(); return; }
    const v = t.closest("[data-wsview]"); if (v) { S.view = v.dataset.wsview; draw(); return; }
    if (await outClick(t)) return;
    const bn = t.closest("[data-bench]"); if (bn) { benchDialog(bn.dataset.bench); return; }
    if (t.closest('[data-ws="editBenches"]')) { benchesDialog(); return; }
    if (t.closest('[data-ws="benchPlans"]')) { if (window.BENCH) window.BENCH.open({ call: S.call, workshop: S.cur }); return; }
    if (t.closest("[data-wsmore]")) { moreSheet(); return; }
    if (t.closest("[data-wspick]")) { pickSheet(); return; }
    if (t.closest("[data-wsfilters]")) { filterSheet(); return; }
    if (t.closest("[data-wssel]")) { S.sel = !S.sel; if (!S.sel) S.tick.clear(); drawView(); return; }
    const pl = t.closest("[data-wsplace]");
    if (pl) { const k = pl.dataset.wsplace, o = S.openPlace || (S.openPlace = new Set()); o.has(k) ? o.delete(k) : o.add(k); const y = window.scrollY; drawView(); window.scrollTo(0, y); return; }
    if (t.closest("[data-wsxtra]")) { t.closest("[data-wscitem]").classList.toggle("open"); return; }
    if (t.matches("[data-wstick]")) { t.checked ? S.tick.add(t.dataset.wstick) : S.tick.delete(t.dataset.wstick); const y = window.scrollY; drawView(); window.scrollTo(0, y); return; }
    const so = t.closest("[data-wssort]");
    if (so) { const k = so.dataset.wssort; S.f.dir = S.f.sort === k ? -S.f.dir : 1; S.f.sort = k; drawView(); return; }
    const kp = t.closest("[data-wskpi]");
    if (kp) { const k = kp.dataset.wskpi; if (k === "shop") { S.view = "shop"; draw(); return; }
      S.view = "items"; S.f.status = S.phone && S.f.status === k ? "" : k; S.f.kind = ""; draw(); return; }
    const cd = t.closest("[data-wscond]"); if (cd) { const it = S.data.items.find(i => i.id === cd.dataset.wscond); if (it) (unitsOf(it.id).length ? unitsDialog(it) : condDialog(it)); return; }
    if (t.matches("[data-wstickall]")) { filtered().forEach(i => t.checked ? S.tick.add(i.id) : S.tick.delete(i.id)); drawView(); return; }
    const u = t.closest("[data-wsuse]"), b = t.closest("[data-wsbuy]");
    if (u || b) { const it = S.data.items.find(i => i.id === (u || b).dataset[u ? "wsuse" : "wsbuy"]); if (it) useDialog(it, !!b); return; }
    const rq = t.closest("[data-req]");
    if (rq) {
      const [st, id] = rq.dataset.req.split(":"), r = (S.data.requests || []).find(x => x.id === id); if (!r) return;
      const qEl = S.el.querySelector(`[data-reqq="${CSS.escape(id)}"]`), asked = qEl ? qEl.value : r.asked;
      if (st === "received") { const it = S.data.items.find(i => i.id === r.item) || { id: r.item, name: r.name, unit: r.unit, qty: "" }; return useDialog(it, asked || true, id); }
      if (st === "cancelled" && !confirm(L("confirmDel", { x: L("reqDoc") + " · " + r.name }))) return;
      try { await S.call("wsReqSet", { workshop: S.cur, id, status: st, asked }); await loadWs(); } catch (e) { toast(e.message, true); }
      return;
    }
    const same = t.closest("[data-wscsame]");
    if (same) { const row = same.closest("[data-wscitem]"), it = S.data.items.find(i => i.id === same.dataset.wscsame); row.querySelector('[data-wscf="found"]').value = num(it.qty); countChanged(row); return; }
    const row = t.closest("[data-wsitem]"); if (row && S.sel && S.phone && !t.closest("button,input,select,a")) { const id = row.dataset.wsitem; S.tick.has(id) ? S.tick.delete(id) : S.tick.add(id); const y = window.scrollY; drawView(); window.scrollTo(0, y); return; }
    if (row && !t.closest("button,input,select,a")) { const it = S.data.items.find(i => i.id === row.dataset.wsitem); if (it) itemDialog(it); return; }
    const a = t.closest("[data-ws]"); if (!a) return;
    const k = a.dataset.ws;
    if (k === "scanLabel") return scanLabel(false);
    if (k === "lang") { S.lang = S.lang === "ar" ? "en" : "ar"; localStorage.setItem("wsLang", S.lang); draw(); return; }
    if (k === "newWs") return settingsDialog(true);
    if (k === "settings") return settingsDialog(false);
    if (k === "addItem") return itemDialog(null);
    if (k === "clearTick") { S.tick.clear(); drawView(); return; }
    if (k === "setMin") { const ids = [...S.tick].filter(id => (S.data.items.find(i => i.id === id) || {}).kind === "consumable"); if (ids.length) minDialog(ids); else toast(L("consumable") + " ?", true); return; }
    if (k === "reqBuy") { try { const r = await S.call("wsReqAdd", { workshop: S.cur, items: [...S.tick] }); toast(L("reqDone", { n: r.made })); S.tick.clear(); S.view = "shop"; await loadWs(); } catch (e) { toast(e.message, true); } return; }
    if (k === "import") return importDialog();
    if (k === "planTake") return planDialog(false);
    if (k === "editTake") return planDialog(true);
    if (k === "closeTake") {
      await flushCounts();
      if (!confirm(L("confirmClose", { n: S.take.counted }))) return;
      try { const r = await S.call("wsTakeClose", { workshop: S.cur, take: S.take.id }); toast(`${L("saved")} ${r.changed} ✎`); await loadWs(); } catch (e) { toast(e.message, true); }
      return;
    }
    if (k.indexOf("delTake:") === 0) { if (!confirm(L("confirmDel", { x: L("takes") }))) return; try { await S.call("wsTakeDelete", { workshop: S.cur, take: k.slice(8) }); await loadWs(); } catch (e) { toast(e.message, true); } return; }
    // printing and Excel (in the language chosen on screen)
    try {
      if (k === "pInv") return printInv(pickList());
      if (k === "pLabels") return printLabels(pickList());
      if (k === "pShop") return printShop();
      if (k === "pFile") return printFile();
      if (k === "pCheck") return printTake(S.take, true);
      if (k.indexOf("pTake:") === 0) return printTake(S.data.takes.find(x => x.id === k.slice(6)), false);
      if (k === "pLog") return printLog();
      if (k === "xInv") return xls([sheetInv(pickList())], "inventory");
      if (k === "xShop") return xls([sheetShop()], "shopping");
      if (k === "xLog") return xls([sheetLog(logRows())], "log");
      if (k.indexOf("xTake:") === 0) return xls([sheetTake(S.data.takes.find(x => x.id === k.slice(6)))], "stock-take");
      if (k === "xFile") { const lg = await S.call("wsLog", { workshop: S.cur, limit: 5000 }); return xls([sheetInv(S.data.items), sheetShop(), sheetTakes()].concat(S.data.takes.filter(x => x.status === "closed").slice(0, 6).map(sheetTake)).concat([sheetLog(lg.log)]), "file"); }
    } catch (e) { toast(e.message, true); }
  }
  function onChange(ev) {
    const t = ev.target;
    if (t.dataset.wsf) { S.f[t.dataset.wsf] = t.type === "checkbox" ? t.checked : t.value; drawView(); return; }
    if (t.dataset.wstf) { S.takeF[t.dataset.wstf] = t.type === "checkbox" ? t.checked : t.value; drawView(); return; }
    if (t.dataset.wslf) { S.logF[t.dataset.wslf] = t.value; if (t.dataset.wslf === "from" || t.dataset.wslf === "to") loadLog(); else drawLog(); return; }
    if (t.dataset.wscf) { countChanged(t.closest("[data-wscitem]")); return; }
    if (t.dataset.reqq) { const r = (S.data.requests || []).find(x => x.id === t.dataset.reqq); if (r && String(r.asked) !== t.value) S.call("wsReqSet", { workshop: S.cur, id: r.id, status: r.status, asked: t.value }).then(() => { r.asked = t.value; toast(L("saved")); }).catch(e => toast(e.message, true)); return; }
  }
  let IN_T = null;
  function onInput(ev) {
    const t = ev.target;
    if (t.dataset.wsf === "q" || t.dataset.wstf === "q") { clearTimeout(IN_T); IN_T = setTimeout(() => { const pos = t.selectionStart; (t.dataset.wsf ? S.f : S.takeF).q = t.value; drawView();
      const n = S.el.querySelector(t.dataset.wsf ? '[data-wsf="q"]' : '[data-wstf="q"]'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} } }, 250); return; }
    if (t.dataset.wslf === "q") { S.logF.q = t.value; drawLog(); return; }
    if (t.dataset.wscf) countChanged(t.closest("[data-wscitem]"));
  }
  const pickList = () => { const shown = filtered(); return S.tick.size ? S.data.items.filter(i => S.tick.has(i.id)) : shown; };
  function toast(msg, bad) {
    let t = document.getElementById("wsToast"); if (!t) { t = document.createElement("div"); t.id = "wsToast"; document.body.appendChild(t); }
    t.textContent = msg; t.className = bad ? "bad" : ""; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => { t.hidden = true; }, 3500);
  }

  // ---------- printing (school header + logos, A4) ----------
  const P = (lang, html) => `<div dir="${lang === "ar" ? "rtl" : "ltr"}" style="text-align:${lang === "ar" ? "right" : "left"}">${html}</div>`;
  const wsHeadLine = lang => `${esc(LL(lang, "respBy"))}: ${esc(W().responsible.join(lang === "ar" ? " ، " : ", ") || "—")} · ${esc(LL(lang, "generated", { d: dmy(today()) }))}`;
  function invTable(list, lang, group) {
    const g = groups(list, group || "category");
    return g.map(([k, arr]) => (k ? `<h3>${esc(gTitle(group || "category", k, lang))} (${arr.length})</h3>` : "") + `<table><tr><th>#</th><th>${esc(LL(lang, "id"))}</th><th>${esc(LL(lang, "oldCode"))}</th><th>${esc(LL(lang, "name"))}</th><th>${esc(LL(lang, "kind"))}</th><th>${esc(LL(lang, "unit"))}</th><th>${esc(LL(lang, "qty"))}</th><th>${esc(LL(lang, "damagedQ"))}</th><th>${esc(LL(lang, "place"))}</th><th>${esc(LL(lang, "status"))}</th><th>${esc(LL(lang, "notes"))}</th></tr>` +
      arr.map((i, n) => `<tr><td>${n + 1}</td><td>${esc(i.id)}</td><td>${esc(i.oldCode)}</td><td>${esc(i.name)}</td><td>${esc(LL(lang, i.kind + "S"))}</td><td>${esc(i.unit)}</td><td>${esc(num(i.qty))}</td><td>${i.kind === "consumable" ? "" : i.damaged || ""}</td><td>${esc(i.place)}</td><td>${esc(condText(i, lang))}</td><td>${esc(i.notes)}</td></tr>`).join("") + `</table>`).join("");
  }
  function printInv(list) {
    const lang = S.lang;
    prPrint({ file: `${wsName(lang)} - ${LL(lang, "invList")} - ${today()}`, landscape: true, pages: [{ title: `${wsName(lang)} · ${LL(lang, "invList")}`, sub: wsHeadLine(lang) + ` · ${list.length} ${LL(lang, "total")}`, html: P(lang, invTable(list, lang, S.f.group)) }] });
  }
  function printShop() {
    const lang = S.lang, R = (S.data.requests || []).filter(r => r.status === "needed" || r.status === "ordered"), it = id => S.data.items.find(i => i.id === id) || {};
    prPrint({ file: `${wsName(lang)} - ${LL(lang, "reqDoc")} - ${today()}`, pages: [{ title: `${LL(lang, "reqDoc")} · ${wsName(lang)}`, sub: wsHeadLine(lang),
      html: P(lang, (R.length ? `<table><tr><th>#</th><th>${esc(LL(lang, "id"))}</th><th>${esc(LL(lang, "oldCode"))}</th><th>${esc(LL(lang, "name"))}</th><th>${esc(LL(lang, "unit"))}</th><th>${esc(LL(lang, "qty"))}</th><th>${esc(LL(lang, "min"))}</th><th>${esc(LL(lang, "asked"))}</th><th>${esc(LL(lang, "status"))}</th><th>${esc(LL(lang, "notes"))}</th></tr>` +
        R.map((r, n) => { const i = it(r.item); return `<tr><td>${n + 1}</td><td>${esc(r.item)}</td><td>${esc(i.oldCode)}</td><td>${esc(r.name)}</td><td>${esc(r.unit)}</td><td>${esc(num(i.qty))}</td><td>${esc(num(i.min))}</td><td><b>${esc(num(r.asked))}</b></td><td>${esc(LL(lang, r.status))}</td><td></td></tr>`; }).join("") + `</table>` : `<p>${esc(LL(lang, "noReq"))}</p>`) +
        `<table style="margin-top:10mm"><tr>${["sigAsk", "sigApprove", "sigBuy"].map(k => `<td style="height:16mm;vertical-align:top;width:33%"><b>${esc(LL(lang, k))}</b></td>`).join("")}</tr></table><p style="margin-top:3mm">${esc(LL(lang, "signDate"))}: ....../....../............</p>`) }] });
  }
  function sigBlock(lang) {
    return `<table style="margin-top:10mm"><tr>${["sigCommittee", "sigCustody", "sigSuper"].map(k => `<td style="height:16mm;vertical-align:top;width:33%"><b>${esc(LL(lang, k))}</b></td>`).join("")}</tr></table>`;
  }
  function takeSummary(t, lang) {
    const items = S.data.items, c = t.counts || {};
    let match = 0, diff = 0, prob = 0;
    items.forEach(i => { const x = c[i.id]; if (!x) return; if (x.status === "missing" || x.status === "damaged" || Number(x.damaged) > 0) prob++; if (x.found !== "" && i.qty !== "" && t.status === "open" && Number(x.found) !== Number(i.qty)) diff++; else match++; });
    return `<div class="prKpis"><div><b>${items.length}</b><span>${esc(LL(lang, "total"))}</span></div><div><b>${match}</b><span>${esc(LL(lang, "matching"))}</span></div><div><b>${diff}</b><span>${esc(LL(lang, "different"))}</span></div><div><b>${prob}</b><span>${esc(LL(lang, "probs"))}</span></div></div>`;
  }
  function takeHtml(t, lang, blank) {
    const c = (t && t.counts) || {}, items = S.data.items;
    const com = t && t.committee && t.committee.length ? `<p><b>${esc(LL(lang, "committee"))}:</b> ${t.committee.map((p, n) => `${n + 1}. ${esc(p.name)}${p.role ? " · " + esc(p.role) : ""}`).join(" &nbsp; ")}</p>` : `<p><b>${esc(LL(lang, "committee"))}:</b> 1. ................ 2. ................ 3. ................</p>`;
    const body = groups(items, "category").map(([k, arr]) => `<h3>${esc(gTitle("category", k, lang))} (${arr.length})</h3><table><tr><th>✓</th><th>${esc(LL(lang, "id"))}</th><th>${esc(LL(lang, "oldCode"))}</th><th>${esc(LL(lang, "name"))}</th><th>${esc(LL(lang, "unit"))}</th><th>${esc(LL(lang, "place"))}</th><th>${esc(LL(lang, "onRecord"))}</th><th>${esc(LL(lang, "found"))}</th><th>${esc(LL(lang, "damagedQ"))}</th><th>${esc(LL(lang, "status"))}</th><th>${esc(LL(lang, "notes"))}</th></tr>` +
      arr.map(i => { const x = blank ? null : c[i.id]; const rec = t && t.status === "closed" && t.reason === "past" ? (x ? x.found : i.qty) : i.qty;
        const d = x && x.found !== "" && rec !== "" && Number(x.found) !== Number(rec);
        return `<tr><td>${x ? "☑" : "☐"}</td><td>${esc(i.id)}</td><td>${esc(i.oldCode)}</td><td>${esc(i.name)}</td><td>${esc(i.unit)}</td><td>${esc(i.place)}</td><td>${esc(num(rec))}</td><td${d ? ' style="font-weight:700;color:#b91c1c"' : ""}>${x ? esc(num(x.found)) : ""}</td><td>${x && x.damaged ? esc(x.damaged) : ""}</td><td>${x ? esc(x.maint ? x.maint + " " + LL(lang, "maintN") : LL(lang, x.status === "maintenance" || x.status === "missing" ? x.status : "ok")) : ""}</td><td>${x ? esc(x.note) : ""}</td></tr>`; }).join("") + `</table>`).join("");
    return P(lang, com + (blank ? "" : takeSummary(t, lang)) + body + sigBlock(lang) + `<p style="margin-top:3mm">${esc(LL(lang, "signDate"))}: ....../....../............</p>`);
  }
  function printTake(t, blank) {
    const lang = S.lang, title = blank ? `${LL(lang, "checklist")} · ${wsName(lang)}` : (t ? t.title : LL(lang, "reportFull"));
    prPrint({ file: `${wsName(lang)} - ${blank ? LL(lang, "checklist") : LL(lang, "reportFull")} - ${t ? t.date || today() : today()}`, landscape: true,
      pages: [{ title, sub: (t ? `${LL(lang, "r_" + t.reason)} · ${dmy(t.date)} · ` : "") + wsHeadLine(lang), html: takeHtml(blank ? (t || { committee: [] }) : t, lang, blank) }] });
  }
  async function printLog() {
    const lang = S.lang, R = logRows();
    prPrint({ file: `${wsName(lang)} - ${LL(lang, "logList")} - ${today()}`, landscape: true, pages: [{ title: `${wsName(lang)} · ${LL(lang, "logList")}`, sub: wsHeadLine(lang),
      html: P(lang, `<table><tr><th>${esc(LL(lang, "updated"))}</th><th>${esc(LL(lang, "by"))}</th><th>${esc(LL(lang, "action"))}</th><th>${esc(LL(lang, "id"))}</th><th>${esc(LL(lang, "name"))}</th><th>${esc(LL(lang, "detail"))}</th></tr>` +
        R.map(r => `<tr><td>${esc(dmy(r.at))}</td><td>${esc(r.by)}</td><td>${esc(r.action)}</td><td>${esc(r.item)}</td><td>${esc(itemName(r.item))}</td><td>${esc(r.detail)}</td></tr>`).join("") + `</table>`) }] });
  }
  // the QR opens the teacher page on this item (the page asks to sign in first if needed)
  const qrUrl = i => new URL("./", location.href).href + "#ws=" + encodeURIComponent(S.cur + ":" + i.id);
  const qrSvg = i => window.wsQR ? window.wsQR(qrUrl(i)).replace("<svg ", '<svg width="100%" height="100%" ') : `<div style="border:.3mm solid #bbb;height:100%"></div>`;
  function printLabels(list) {
    list = list.flatMap(i => i.kind && i.kind !== "consumable" && unitsOf(i.id).length ? unitsOf(i.id).map(u => unitLabel(u, i)) : [i]);   // numbered: a label for each unit
    const lang = S.lang, per = 24, pages = [];
    for (let k = 0; k < list.length; k += per) {
      const chunk = list.slice(k, k + per);
      pages.push({ title: "", html: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2.5mm">` + chunk.map(i => `<div style="border:.4mm dashed #999;border-radius:1.5mm;height:31mm;padding:2mm;display:flex;gap:2.5mm;align-items:center;break-inside:avoid">
        <div style="width:22mm;height:22mm;flex:none">${qrSvg(i)}</div>
        <div style="min-width:0" dir="auto"><div style="font:700 15px monospace">${esc(i.id)}</div><div style="font-size:9.5px;line-height:1.25;max-height:24px;overflow:hidden">${esc(i.name)}</div>
        <div style="font-size:8.5px;color:#444;margin-top:1mm">${esc(wsName(lang))}${i.place ? " · " + esc(i.place) : ""}${i.oldCode ? " · " + esc(i.oldCode) : ""}</div></div></div>`).join("") + `</div>` });
    }
    prPrint({ file: `${wsName(lang)} - ${LL(lang, "labels")} - ${today()}`, pages: pages.length ? pages : [{ title: LL(lang, "labels"), html: "" }] });
  }
  async function printFile() {
    const lang = S.lang, w = W(), items = S.data.items, takes = S.data.takes, lg = await S.call("wsLog", { workshop: S.cur, limit: 300 });
    const last = takes.find(x => x.status === "closed");
    const kinds = ["asset", "tool", "consumable"].map(k => `<div><b>${items.filter(i => i.kind === k).length}</b><span>${esc(LL(lang, k))}</span></div>`).join("");
    const pages = [
      { title: `${LL(lang, "file")} · ${wsName(lang)}`, sub: wsHeadLine(lang), html: P(lang, `<div class="prKpis">${kinds}<div><b>${items.filter(i => i.low).length}</b><span>${esc(LL(lang, "low"))}</span></div></div>
        <table><tr><th>${esc(LL(lang, "page"))}</th><td>${esc(w.name)} · ${esc(w.nameAr || "")}</td></tr><tr><th>${esc(LL(lang, "respBy"))}</th><td>${esc(w.responsible.join(", "))}</td></tr>
        <tr><th>${esc(LL(lang, "total"))}</th><td>${items.length}</td></tr><tr><th>${esc(LL(lang, "takes"))}</th><td>${takes.length}${last ? ` · ${esc(LL(lang, "date"))} ${esc(dmy(last.date || last.closed))}` : ""}</td></tr></table>
        <h3>${esc(LL(lang, "takesHist"))}</h3><table><tr><th>${esc(LL(lang, "date"))}</th><th>${esc(LL(lang, "title"))}</th><th>${esc(LL(lang, "reason"))}</th><th>${esc(LL(lang, "committee"))}</th><th>${esc(LL(lang, "counted"))}</th><th>${esc(LL(lang, "status"))}</th></tr>` +
        takes.map(x => `<tr><td>${esc(dmy(x.date))}</td><td>${esc(x.title)}</td><td>${esc(LL(lang, "r_" + x.reason))}</td><td>${esc((x.committee || []).map(p => p.name).join("، "))}</td><td>${x.counted}</td><td>${esc(LL(lang, x.status === "open" ? "statusOpen" : "statusClosed"))}</td></tr>`).join("") + `</table>`) },
      { title: `${wsName(lang)} · ${LL(lang, "invList")}`, sub: wsHeadLine(lang), html: P(lang, invTable(items, lang, "category")) }];
    if (last) pages.push({ title: `${LL(lang, "reportFull")} · ${last.title}`, sub: `${LL(lang, "r_" + last.reason)} · ${dmy(last.date)}`, html: takeHtml(last, lang, false) });
    pages.push({ title: `${wsName(lang)} · ${LL(lang, "recent")}`, sub: wsHeadLine(lang), html: P(lang, `<table><tr><th>${esc(LL(lang, "updated"))}</th><th>${esc(LL(lang, "by"))}</th><th>${esc(LL(lang, "action"))}</th><th>${esc(LL(lang, "id"))}</th><th>${esc(LL(lang, "detail"))}</th></tr>` +
      lg.log.map(r => `<tr><td>${esc(dmy(r.at))}</td><td>${esc(r.by)}</td><td>${esc(r.action)}</td><td>${esc(r.item)}</td><td>${esc(r.detail)}</td></tr>`).join("") + `</table>`) });
    prPrint({ file: `${LL(lang, "file")} - ${wsName(lang)} - ${today()}`, landscape: true, pages });
  }

  // ---------- Excel ----------
  function xls(sheets, what) {
    prDownload(xlsxBlob(sheets.map(s => ({ name: s.name, bold: [0], rows: s.rows.length > 1 ? s.rows : s.rows.concat([["—"]]) }))), `${wsName()} - ${what} - ${today()}.xlsx`);
  }
  function sheetInv(list) {
    const lang = S.lang;
    return { name: LL(lang, "invList").slice(0, 30), rows: [[LL(lang, "id"), LL(lang, "oldCode"), LL(lang, "name"), LL(lang, "kind"), LL(lang, "category"), LL(lang, "unit"), LL(lang, "qty"), LL(lang, "min"), LL(lang, "damagedQ"), LL(lang, "place"), LL(lang, "status"), LL(lang, "lastBought"), LL(lang, "notes"), LL(lang, "updated"), LL(lang, "by")]]
      .concat(list.map(i => [i.id, i.oldCode, i.name, LL(lang, i.kind), catName(i.category, lang), i.unit, num(i.qty), num(i.min), i.kind === "consumable" ? "" : i.damaged || "", i.place, condText(i, lang), num(i.lastBought), i.notes, i.updated, i.by])) };
  }
  function sheetShop() {
    const lang = S.lang, it = id => S.data.items.find(i => i.id === id) || {};
    return { name: LL(lang, "shop").slice(0, 30), rows: [[LL(lang, "id"), LL(lang, "oldCode"), LL(lang, "name"), LL(lang, "unit"), LL(lang, "qty"), LL(lang, "min"), LL(lang, "asked"), LL(lang, "status"), LL(lang, "got"), LL(lang, "updated"), LL(lang, "by"), LL(lang, "notes")]]
      .concat((S.data.requests || []).map(r => { const i = it(r.item); return [r.item, i.oldCode || "", r.name, r.unit, num(i.qty), num(i.min), num(r.asked), LL(lang, r.status), num(r.received), r.updated, r.updatedBy, r.note]; })) };
  }
  function sheetTakes() {
    const lang = S.lang;
    return { name: LL(lang, "takesHist").slice(0, 30), rows: [[LL(lang, "date"), LL(lang, "title"), LL(lang, "reason"), LL(lang, "committee"), LL(lang, "counted"), LL(lang, "status"), LL(lang, "by")]]
      .concat(S.data.takes.map(x => [x.date, x.title, LL(lang, "r_" + x.reason), (x.committee || []).map(p => p.name + (p.role ? " (" + p.role + ")" : "")).join(", "), x.counted, LL(lang, x.status === "open" ? "statusOpen" : "statusClosed"), x.by])) };
  }
  function sheetTake(t) {
    const lang = S.lang, c = t.counts || {};
    return { name: (LL(lang, "takes") + " " + (t.date || "")).slice(0, 30), rows: [[LL(lang, "id"), LL(lang, "oldCode"), LL(lang, "name"), LL(lang, "unit"), LL(lang, "place"), LL(lang, "onRecord"), LL(lang, "found"), LL(lang, "damagedQ"), LL(lang, "status"), LL(lang, "notes"), LL(lang, "by"), LL(lang, "updated")]]
      .concat(S.data.items.map(i => { const x = c[i.id]; return [i.id, i.oldCode, i.name, i.unit, i.place, num(i.qty), x ? num(x.found) : "", x && x.damaged ? x.damaged : "", x ? LL(lang, x.status) : "", x ? x.note : "", x ? x.by : "", x ? x.at : ""]; })) };
  }
  function sheetLog(rows) {
    const lang = S.lang;
    return { name: LL(lang, "logList").slice(0, 30), rows: [[LL(lang, "updated"), LL(lang, "by"), LL(lang, "action"), LL(lang, "id"), LL(lang, "name"), LL(lang, "detail"), LL(lang, "before"), LL(lang, "after")]]
      .concat(rows.map(r => [r.at, r.by, r.action, r.item, itemName(r.item), r.detail, r.before, r.after])) };
  }

  // ---------- styles ----------
  function injectCss() {
    if (document.getElementById("wsCss")) return;
    const s = document.createElement("style"); s.id = "wsCss";
    s.textContent = `
.wsDlg.wide:has(.wsUnitsT){width:min(1180px,100%)}.wsUnitsT select{min-width:64px}
.wsUSt{display:block;font-size:11px;font-weight:600;min-height:0}.wsUSt.wsSB{color:var(--muted,#71717a)}.wsUSt.wsSO{color:#15803D}.wsUSt.wsSX{color:#B91C1C}[data-theme="dark"] .wsUSt.wsSO{color:#4ade80}[data-theme="dark"] .wsUSt.wsSX{color:#fca5a5}
.wsBad{border-color:#DC2626!important;background:#FEF2F2!important}[data-theme="dark"] .wsBad{background:#3b1414!important}
.wsUCs{display:flex;gap:6px;align-items:center}.wsUCs input{flex:1;min-width:0}
.wsScanB{flex:0 0 auto;width:40px;height:38px;border:1px solid var(--line,#e4e4e7);border-radius:10px;background:var(--card,#fff);color:var(--ink,#18181b);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.wsUCl{display:flex;flex-direction:column;gap:10px;margin:8px 0}
.wsUC{border:1px solid var(--line,#e4e4e7);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.wsUC.wsFlag{border-color:#F59E0B}
.wsUCh{display:flex;align-items:center;gap:8px}.wsUCh b{font-size:14px}.wsUCh .wsUSt{flex:1}
.wsUCf{display:flex;flex-direction:column;gap:3px;font-size:12px;font-weight:600;color:var(--muted,#71717a);min-width:0}.wsUCf input,.wsUCf select{font:inherit;font-size:16px;font-weight:400;color:var(--ink,#18181b);padding:9px 10px;border:1px solid var(--line,#e4e4e7);border-radius:10px;background:var(--card,#fff);width:100%;box-sizing:border-box;min-height:42px}
.wsUC2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wsSortP{display:flex;gap:6px;overflow-x:auto;padding:2px 0 4px}.wsSortP button{flex:0 0 auto;border:1px solid var(--line,#e4e4e7);background:var(--card,#fff);color:var(--ink,#18181b);border-radius:999px;padding:6px 12px;font:inherit;font-size:13px}.wsSortP button.on{background:#18181B;color:#fff;border-color:#18181B}
[data-theme="dark"] .wsSortP button.on{background:#fafafa;color:#18181b}
.wsCam{position:relative;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:4/3;margin:0 0 10px}.wsCam video{width:100%;height:100%;object-fit:cover;display:block}
.wsCam.qr{aspect-ratio:1/1;max-width:420px;margin-left:auto;margin-right:auto}
.wsCamSq{position:absolute;left:50%;top:50%;width:62%;aspect-ratio:1/1;transform:translate(-50%,-50%);border:3px solid #fff;border-radius:18px;box-shadow:0 0 0 2000px rgba(0,0,0,.35)}
.wsCamLine{position:absolute;left:8%;right:8%;top:50%;height:2px;background:#EF4444;box-shadow:0 0 0 1px rgba(255,255,255,.5)}
.wsCodes{display:flex;flex-direction:column;gap:6px;margin:0 0 8px}
.wsCode{display:flex;align-items:center;gap:8px;text-align:start;border:1px solid var(--line,#e4e4e7);border-radius:10px;padding:8px 10px;background:var(--card,#fff);color:var(--ink,#18181b);font:inherit;cursor:pointer}
.wsCode span{font-size:12px;color:var(--muted,#71717a);min-width:96px}.wsCode b{flex:1;font-size:15px;word-break:break-all}.wsCode em{font-style:normal;font-weight:700;color:#B45309}.wsCode.serial{border-color:#16A34A}.wsCode:disabled{opacity:.6;cursor:default}
.wsScanNext{margin-inline-end:auto}.wsScanTop{display:inline-flex;align-items:center;gap:6px}.wsScanBig{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;font-size:16px;margin:8px 0 4px}
.wsDup{display:block;color:#B91C1C;font-size:11px;margin-top:2px}.wsSmallT{font-size:12px;color:var(--muted,#71717a);white-space:nowrap}
.wsQ{border:1px solid var(--line,#e4e4e7);border-radius:12px;padding:10px 12px;margin:0 0 10px}.wsQ b{display:block;margin:0 0 8px}.wsQ select{margin-top:8px;width:100%}
.wsSeg{display:flex;gap:4px;flex-wrap:wrap}.wsSeg button{border:1px solid var(--line,#e4e4e7);background:var(--card,#fff);color:var(--ink,#18181b);border-radius:8px;padding:6px 10px;font:inherit;font-size:13px;cursor:pointer}
.wsSeg button.on{background:#18181B;color:#fff;border-color:#18181B}.wsSeg button.on.ok{background:#16A34A;border-color:#16A34A}.wsSeg button.on.broken{background:#DC2626;border-color:#DC2626}.wsSeg button.on.missing{background:#52525B;border-color:#52525B}
.wsParts{display:flex;flex-direction:column;gap:6px;margin:0 0 10px}.wsPart{display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap;padding:6px 0;border-bottom:1px solid var(--line,#e4e4e7)}
.wsPReq{flex-basis:100%;display:flex;justify-content:flex-end;font-size:13px}.wsPReq[hidden]{display:none}.wsPReq label{display:inline-flex;align-items:center;gap:6px;font-weight:600;color:#B45309;cursor:pointer;padding:4px 0}.wsPReq input{width:18px;height:18px}
.wsPReqD{color:#15803D;font-weight:600}[data-theme="dark"] .wsPReq label{color:#fbbf24}[data-theme="dark"] .wsPReqD{color:#4ade80}.wsPart span{flex:1;font-size:14px}
.wsDlg .wsCkL{display:flex;flex-direction:column;align-items:stretch;text-align:start;gap:4px;font-size:12px;font-weight:600;margin:0 0 10px}.wsCkL select,.wsCkL input{font:inherit;font-weight:400;width:100%;box-sizing:border-box}
.wsLink{border:0;background:none;color:#B45309;font:inherit;font-weight:600;cursor:pointer;padding:0;text-decoration:underline}
.wsBenchTop{display:flex;justify-content:space-between;align-items:center;margin:0 0 10px}
.wsBenchG{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.wsBench{display:flex;flex-direction:column;gap:3px;text-align:left;border:1px solid var(--line,#e4e4e7);background:var(--card,#fff);color:var(--ink,#18181b);border-radius:12px;padding:10px;font:inherit;cursor:pointer;min-height:78px}
.wsBench b{font-size:16px}.wsBench span{font-size:12px;color:#15803D}.wsBench small{font-size:11px;color:var(--muted,#71717a);margin-top:auto}
.wsBench.m{border-color:#F59E0B}.wsBench.m span{color:#B45309}.wsBench.d{border-color:#DC2626}.wsBench.d span{color:#B91C1C}.wsBench.w{border-color:#F97316}.wsBench.w span{color:#C2410C}
.wsBenchIss{display:flex;flex-direction:column;gap:4px;margin:0 0 10px}.wsBenchIss div{font-size:13px;padding:6px 10px;border-radius:8px;background:#FEF3C7;color:#92400E}.wsBenchIss div.d{background:#FEE2E2;color:#991B1B}.wsBenchIss div.w{background:#FFEDD5;color:#9A3412}
[data-theme="dark"] .wsBenchIss div{background:#3a3320;color:#ffd77a}[data-theme="dark"] .wsBenchIss div.d{background:#4c1414;color:#fca5a5}[data-theme="dark"] .wsBenchIss div.w{background:#43260f;color:#fdba74}
[data-theme="dark"] .wsSeg button.on{background:#fafafa;color:#18181b}[data-theme="dark"] .wsSeg button.on.ok{background:#16A34A;border-color:#16A34A;color:#fff}[data-theme="dark"] .wsSeg button.on.broken{background:#DC2626;border-color:#DC2626;color:#fff}[data-theme="dark"] .wsSeg button.on.missing{background:#71717A;border-color:#71717A;color:#fff}
.wsBox{display:block}.wsTop{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.wsTop h2{margin:0;font-size:20px}.wsTopR{display:flex;gap:6px;margin-inline-start:auto;flex-wrap:wrap}
.wsChips{display:flex;gap:6px;flex-wrap:wrap}.wsChip{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:6px 12px;font:600 13.5px inherit;cursor:pointer}
.wsChip.on{background:var(--ink);color:var(--card);border-color:var(--ink)}.wsChip i{font-style:normal;background:#F59E0B;color:#fff;border-radius:99px;padding:0 6px;font-size:11px;margin-inline-start:4px}.wsChip.arch{opacity:.55}
.wsBtn{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:7px 12px;font:600 13px inherit;cursor:pointer;white-space:nowrap}
.wsBtn.p{background:var(--ink);color:var(--card);border-color:var(--ink)}.wsBtn.sm{padding:4px 9px;font-size:12px}.wsBtn:disabled{opacity:.5}
.wsSub{font-size:13px;color:var(--muted);margin:6px 0}.wsEmpty{color:var(--muted);padding:18px 4px;font-size:14px}.wsErr{color:#b91c1c;background:#FEF2F2;border-radius:8px;padding:8px 10px;font-size:13.5px;margin:6px 0}
.wsKpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin:10px 0}.wsKpis>div,.wsKpis>button{background:var(--bg);border:0;border-radius:12px;padding:10px 12px}.wsKpis>button:hover{outline:2px solid var(--line)}.wsKpis b{display:block;font-size:22px}.wsKpis span{font-size:12.5px;color:var(--muted)}
.wsKpis .w b{color:#B45309}.wsKpis .m b{color:#1D4ED8}.wsKpis .d b{color:#B91C1C}.wsKpis .t b{color:#15803D}
.wsTabs{display:flex;gap:4px;border-bottom:1px solid var(--line);margin:6px 0 10px;overflow-x:auto}.wsTabs button{border:0;background:none;padding:9px 12px;font:600 14px inherit;color:var(--muted);border-bottom:2px solid transparent;cursor:pointer;white-space:nowrap}
.wsTabs button.on{color:var(--ink);border-bottom-color:var(--ink)}
.wsBar{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0;align-items:center}.wsBox .wsBar input[type=search]{flex:1 1 220px;min-width:160px;width:auto}.wsBox .wsBar select,.wsBox .wsBar input{width:auto;max-width:100%;height:auto;margin:0;font-size:13.5px;padding:7px 8px;border-radius:9px;border:1px solid var(--line);background:var(--card);color:var(--ink)}.wsBox .wsBar select{flex:0 1 auto}
.wsBar2{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0}.wsGrow{flex:1}
.wsMenu{position:relative}.wsMenuL{position:absolute;inset-inline-end:0;top:calc(100% + 4px);z-index:50;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:4px;min-width:200px;box-shadow:0 10px 28px rgba(0,0,0,.15)}
.wsMenuL button{display:block;width:100%;text-align:start;border:0;background:none;padding:9px 10px;border-radius:7px;font:500 14px inherit;color:var(--ink);cursor:pointer}.wsMenuL button:hover{background:var(--bg)}
.wsTw{overflow:auto;border:1px solid var(--line);border-radius:12px}.wsT{width:100%;border-collapse:collapse;font-size:13.5px}.wsT th{position:sticky;top:0;background:var(--bg);font-size:12px;color:var(--muted);text-align:start;padding:8px;font-weight:600;white-space:nowrap}
.wsT td{padding:8px;border-top:1px solid var(--line);vertical-align:middle}.wsT td small{display:block;color:var(--muted);font-size:11.5px}.wsT tr[data-wsitem]{cursor:pointer}.wsT tr[data-wsitem]:hover td{background:var(--bg)}
.wsT .n{text-align:center;white-space:nowrap}.wsT .mono,.mono{font-family:ui-monospace,Menlo,monospace;font-size:12px;white-space:nowrap}.wsBox .wsT th.ck,.wsBox .wsT td.ck{width:34px;min-width:34px;max-width:34px;padding:8px 6px}.wsBox .wsT{min-width:0}.wsBox .wsItemsT{table-layout:fixed}.wsItemsT col.c-ck{width:38px}.wsItemsT col.c-id{width:104px}.wsItemsT col.c-opt{width:110px}.wsItemsT col.c-n{width:92px}.wsItemsT col.c-st{width:160px}.wsItemsT col.c-act{width:100px}.wsItemsT td{overflow:hidden;text-overflow:ellipsis}.wsItemsT td.act{overflow:visible}.wsT .act{white-space:nowrap;text-align:end}.wsT .wrap{white-space:normal;min-width:220px}
.wsT tr.wsG td{background:var(--bg);font-weight:700;font-size:12.5px}.wsT tr.wsG small{display:inline;margin-inline-start:6px}
.wsSt{display:inline-block;font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:99px;white-space:nowrap}.wsSt.ok{background:#DCFCE7;color:#166534}.wsSt.low{background:#FEF3C7;color:#92400E}
.wsSt.maintenance{background:#DBEAFE;color:#1E40AF}.wsSt.missing{background:#FEE2E2;color:#991B1B}.wsSt.damaged{background:#E7E5E4;color:#44403C}
.wsMini{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:8px;min-width:30px;height:30px;font:700 15px inherit;cursor:pointer;margin-inline-start:4px}
.wsFoot{font-size:12px;color:var(--muted);margin:6px 2px}.wsH3{font-size:15px;margin:18px 0 6px}
.wsTake{border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:10px}.wsTakeH{display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;align-items:flex-start}.wsTakeH small{display:block;color:var(--muted);font-size:12.5px}
.wsProg{height:8px;background:var(--bg);border-radius:4px;overflow:hidden;margin-top:8px}.wsProg i{display:block;height:100%;background:#22C55E}
.wsCount{display:flex;flex-direction:column}.wsCRow{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;padding:9px 4px;border-top:1px solid var(--line)}
.wsCRow .nm{flex:1 1 220px;min-width:0}.wsCRow .nm b{font-size:14px}.wsCRow .nm small{display:block;color:var(--muted);font-size:12px}.wsCRow .in{display:flex;gap:5px;flex-wrap:wrap;align-items:center}
.wsBox .wsCRow input,.wsBox .wsCRow select{margin:0;height:auto;font-size:14px;padding:7px 8px;border:1px solid var(--line);border-radius:9px;background:var(--card);color:var(--ink);width:96px}.wsBox .wsCRow input.sm{width:72px}.wsBox .wsCRow input.nt{width:150px}
.wsCRow.done{background:linear-gradient(90deg,rgba(34,197,94,.08),transparent)}.wsCRow.diff .nm b{color:#B91C1C}.wsCRow.saving{opacity:.7}.wsCRow .wsWho{flex-basis:100%;color:var(--muted);font-size:11px}
.wsChk{display:inline-flex;gap:6px;align-items:center;font-size:13.5px}.wsLbl{display:inline-flex;gap:4px;align-items:center;font-size:12.5px;color:var(--muted)}
.wsOvl{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:120;display:flex;align-items:center;justify-content:center;padding:14px}
.wsDlg{background:var(--card);color:var(--ink);border-radius:16px;width:min(520px,100%);max-height:calc(100vh - 28px);overflow:auto;padding:16px 18px;box-shadow:0 20px 50px rgba(0,0,0,.25)}.wsDlg.wide{width:min(760px,100%)}
.wsUnitsTw{max-height:min(58vh,520px)}.wsUnitsT td{padding:4px 5px}.wsUnitsT input,.wsUnitsT select{width:100%;min-width:84px;box-sizing:border-box;min-height:36px;font:inherit;font-size:14px;border:1px solid var(--line);border-radius:8px;padding:4px 7px;background:var(--card);color:var(--ink)}
.wsUnitsT input[data-uf="serial"]{min-width:200px;font-family:ui-monospace,Menlo,monospace;font-size:13px}.wsUnitsT tr.wsFlag td{background:rgba(217,119,6,.08)}.wsForm label small{display:block;font-size:12px;color:var(--muted);font-weight:400;margin-top:3px}
.wsDlg h3{margin:0 0 10px;font-size:17px}.wsDlg h3 small{color:var(--muted);font-weight:500}
.wsForm{display:grid;grid-template-columns:1fr 1fr;gap:10px}.wsForm label{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--muted)}.wsForm .span2{grid-column:1/-1}
.wsForm input,.wsForm select,.wsForm textarea{font:14px inherit;padding:8px 9px;border:1px solid var(--line);border-radius:9px;background:var(--card);color:var(--ink)}
.wsLbl2{font-size:12.5px;color:var(--muted);margin-bottom:4px}.wsPeople{display:flex;flex-wrap:wrap;gap:6px 14px}.wsCom{display:flex;gap:6px;margin-bottom:6px}.wsCom input{flex:1;font:14px inherit;padding:7px 8px;border:1px solid var(--line);border-radius:9px;background:var(--card);color:var(--ink)}
.wsBtns{display:flex;gap:8px;margin-top:14px;align-items:center}.wsHist{margin-top:10px}.wsHist summary{cursor:pointer;font-weight:600;font-size:13.5px}
.wsFile{display:flex;flex-direction:column;gap:6px;font-size:13.5px;padding:14px;border:1.5px dashed var(--line);border-radius:12px;margin-bottom:10px}
.wsTickBar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:#EFF6FF;border:1px solid #BFDBFE;border-radius:12px;padding:8px 10px;margin:6px 0}.wsTickBar b{font-size:13.5px;margin-inline-end:4px}
.wsHint{font-size:12.5px;color:var(--muted);margin:2px 2px 8px}.wsHow{display:flex;flex-direction:column;gap:8px;margin:6px 0 12px}.wsBox .wsReqQ{width:80px;margin:0;height:auto;padding:5px 6px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink)}
.wsBox .wsFreeze{max-height:calc(100vh - 150px);overflow:auto}.wsBox .wsFreeze thead th{position:sticky;top:0;z-index:2;background:var(--bg);box-shadow:0 1px 0 var(--line)}
.wsT th.srt{cursor:pointer;user-select:none}.wsT th.srt i{font-style:normal;margin-inline-start:4px;opacity:.35;font-size:10px}.wsT th.srt.on{color:var(--ink)}.wsT th.srt.on i{opacity:1}.wsT th.srt:hover{color:var(--ink)}
.wsKpis>button{font:inherit;color:inherit;text-align:start;cursor:pointer}.wsMini.wr{font-size:13px}.wsWork{align-self:end;padding:8px 2px;font-size:14px}.wsWork b{font-size:18px}.wsItemsT td .wsSt{margin:1px 0}
.wsPh{padding:12px!important}.wsPTop{display:flex;align-items:center;gap:6px;margin-bottom:6px}.wsPName{font:inherit;font-size:19px;font-weight:700;background:none;border:0;padding:0;color:var(--ink)}
.wsPTabs{display:flex;gap:16px;overflow-x:auto;border-bottom:1px solid var(--line);margin:0 -2px 8px;scrollbar-width:none}.wsPTabs::-webkit-scrollbar{display:none}
.wsPTabs button{font:inherit;font-size:14px;background:none;border:0;padding:6px 2px 8px;color:var(--muted);white-space:nowrap;border-bottom:2px solid transparent}.wsPTabs button.on{color:var(--ink);border-bottom-color:var(--ink);font-weight:600}
.wsPChips{display:flex;gap:6px;overflow-x:auto;margin-bottom:8px;scrollbar-width:none}.wsPChip{font:inherit;font-size:12.5px;white-space:nowrap;border:1px solid transparent;border-radius:999px;padding:4px 10px;background:var(--bg);color:var(--ink)}
.wsPChip.w{background:#FEF3C7;color:#78350F}.wsPChip.m{background:#DBEAFE;color:#1E3A8A}.wsPChip.d{background:#FEE2E2;color:#7F1D1D}.wsPChip.on{border-color:currentColor}
.wsPSearch{display:flex;gap:6px;margin-bottom:6px}.wsBox .wsPSearch input{flex:1;margin:0}.wsPMeta{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--muted);margin:2px 2px 8px}
.wsLink{font:inherit;font-size:13px;background:none;border:0;color:#2563EB;padding:2px 0}.wsPAll{margin:0 2px 8px}
.wsCards{display:flex;flex-direction:column;gap:8px}.wsCard{display:flex;gap:8px;border:1px solid var(--line);border-radius:12px;padding:10px;background:var(--card);cursor:pointer}
.wsCard.wsFlag{border-inline-start:3px solid #F59E0B}.wsCard.tk{background:#EFF6FF;border-color:#BFDBFE}.wsCk{width:20px;height:20px;margin:2px 0 0;flex:none}
.wsCB{flex:1;min-width:0}.wsCT{display:flex;justify-content:space-between;align-items:center;gap:8px}.wsCT b{font-weight:600;font-size:14.5px;overflow-wrap:anywhere}
.wsCT .wsQ{font-weight:700;font-size:17px;white-space:nowrap}.wsCT .wsQ small{font-weight:400;font-size:11px;color:var(--muted);margin-inline-start:3px}
.wsCS{font-size:11.5px;color:var(--muted);margin:2px 0 6px;overflow-wrap:anywhere}.wsCT small{display:inline;margin-inline-start:6px;color:var(--muted);font-size:11.5px}
.wsCA{display:flex;gap:6px}.wsCA .wsMini{width:36px;height:32px;font-size:16px}.wsCBtns{justify-content:flex-start;flex-wrap:wrap;margin-top:6px}.wsPAsk{font-size:12.5px;margin-top:4px}.wsPAsk input{width:70px!important;display:inline-block}
.wsPG{font-size:12.5px;font-weight:600;color:var(--muted);margin:6px 2px 0}.wsPG span{font-weight:400}
.wsPBar{position:sticky;bottom:86px;z-index:5;display:flex;flex-wrap:wrap;gap:6px;align-items:center;background:#EFF6FF;border:1px solid #BFDBFE;border-radius:14px;padding:8px;margin-top:10px;box-shadow:0 6px 20px rgba(0,0,0,.12)}
.wsPBar b{width:100%;font-size:13px}
.wsOvl.sh{align-items:flex-end!important;padding:0!important}.wsOvl.sh .wsDlg{width:100%!important;max-width:none!important;border-radius:18px 18px 0 0!important;max-height:86vh;overflow:auto;margin:0!important;padding-bottom:calc(16px + env(safe-area-inset-bottom))}
.wsGrab{width:40px;height:4px;border-radius:2px;background:var(--line);margin:-4px auto 10px}.wsDlg .fx{display:flex;justify-content:space-between;align-items:center}
.wsSH{font-size:12px;color:var(--muted);margin:10px 0 5px}.wsSChips{display:flex;flex-wrap:wrap;gap:6px}.wsFC{font:inherit;font-size:13px;border:1px solid var(--line);border-radius:999px;padding:5px 11px;background:var(--card);color:var(--ink)}
.wsFC.on{background:var(--ink);color:var(--card);border-color:var(--ink)}.wsSGo{width:100%;margin-top:14px;padding:11px!important}
.wsSRow{display:block;width:100%;text-align:start;font:inherit;font-size:15px;background:none;border:0;border-bottom:1px solid var(--line);padding:11px 2px;color:var(--ink)}.wsSRow.on{font-weight:600}
.wsPlace{border:1px solid var(--line);border-radius:12px;margin-bottom:8px;overflow:hidden}.wsPlaceH{display:flex;justify-content:space-between;width:100%;font:inherit;font-size:14px;background:var(--bg);border:0;padding:10px 12px;color:var(--ink)}
.wsPlace.done .wsPlaceH span:last-child{color:#15803D;font-weight:600}
.wsBox .wsPR{display:block;padding:8px 10px;border-top:1px solid var(--line);margin:0;border-radius:0}.wsPR .nm b{font-size:14px;font-weight:600;overflow-wrap:anywhere}.wsPR .wsTopL{display:flex;align-items:center;gap:6px;margin-top:4px}.wsPR .wsRec{flex:1;min-width:0;font-size:12px;color:var(--muted)}.wsPR .wsRec b{color:var(--ink)}
.wsPh .wsTake{padding:0;border:0;background:none}
.wsBox .wsPR .wsTopL input{width:58px;margin:0;text-align:center;padding:6px 4px}.wsPR .wsMini{width:34px;height:32px}.wsPR .xtra{display:none;gap:8px;flex-wrap:wrap;margin-top:6px}.wsPR.open .xtra{display:flex}
.wsPR .xtra label{font-size:11.5px;color:var(--muted);display:flex;flex-direction:column;gap:2px}.wsBox .wsPR .xtra input{width:90px;margin:0}.wsPR .xtra .nt{flex:1 1 100%}.wsBox .wsPR .xtra .nt input{width:100%}
.wsMiss{font-size:12px;color:#B91C1C;margin-top:3px}.wsMiss:empty{display:none}.wsPR.done{background:#F0FDF4}
.wsNote{background:#FEF3C7;color:#78350F;border-radius:9px;padding:8px 10px;font-size:13px;margin:8px 0}
#wsToast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:130;background:#18181B;color:#fff;border-radius:12px;padding:10px 14px;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.25)}#wsToast.bad{background:#B91C1C}
@media (max-width:700px){.wsItemsT col.c-opt{width:0}.wsItemsT col.c-st{width:96px}.wsItemsT col.c-id{width:78px}.wsItemsT col.c-act{width:86px}.wsT .opt{display:none}.wsForm{grid-template-columns:1fr}.wsBox .wsCRow input{width:84px}.wsBox .wsCRow input.nt{width:100%}.wsBox .wsBar select{flex:1 1 45%}}
.wsT input[type=checkbox],.wsChk input{width:auto;height:auto;margin:0}
`;
    document.head.appendChild(s);
  }
  window.WS = { mount: mount, reload: () => S && loadList() };
})();
