// Teacher KPIs: one month, every teacher, 100 points. Shared by the admin page (seniors) and the board page.
// Server: Kpi.gs. The seniors give extra activities and behaviour; the board signs changes to the automatic
// numbers and types EVA competencies, each change with the member's own PIN.
(function () {
  const KPIS = [
    { id: 'stAtt', pts: 12, who: 'auto', en: 'Student attendance', ar: 'حضور الطلاب',
      ruleEn: "Weekly attendance % in the teacher's own classes, averaged over the month, × 12. Classes he covers (and the other half of a merged class) are not counted; a moved class counts at its new time.",
      ruleAr: 'نسبة حضور الطلاب أسبوعيًا في حصص المعلم نفسه، ومتوسطها خلال الشهر × ١٢. لا تُحسب الحصص التي يغطيها لغيره، وتُحسب الحصة المنقولة في موعدها الجديد.' },
    { id: 'tAtt', pts: 7, who: 'auto', en: 'Teacher attendance', ar: 'حضور المعلم',
      ruleEn: '(School days − absent days) ÷ school days × 7. A day with some classes missed counts by share (1 of 4 missed = 0.25). Days off for the whole team are not school days; a factory day, approved sick leave, an official mission, training or other duty are not absences.',
      ruleAr: '(أيام الدراسة − أيام الغياب) ÷ أيام الدراسة × ٧. اليوم الذي غاب فيه عن بعض الحصص يُحسب بنسبته (١ من ٤ = ٠٫٢٥). أيام الإجازة للفريق كله لا تُحسب، ويوم المصنع والإجازة المرضية المعتمدة والمأمورية والتدريب والمهام الأخرى ليست غيابًا.' },
    { id: 'rep', pts: 7, who: 'auto', en: 'Reporting & system', ar: 'التقارير والالتزام بالنظام',
      ruleEn: 'Average of: class grading sent ÷ sessions taught, factory evaluations ÷ factory days, assigned tasks done ÷ tasks assigned, × 7. A part with nothing assigned is left out.',
      ruleAr: 'متوسط: رصد درجات الحصص ÷ الحصص، وتقييمات المصنع ÷ أيام المصنع، والمهام المنجزة ÷ المهام المكلّف بها، × ٧. الجزء الذي لا يوجد فيه تكليف لا يُحسب.' },
    { id: 'extra', pts: 7, who: 'seniors', en: 'Extra activities', ar: 'الأنشطة الإضافية',
      ruleEn: 'The teacher sends activities from Team hub; a senior reviews them and gives 0–7 (idea and done = 7, idea only = 5 as a guide). A senior can also type the mark directly.',
      ruleAr: 'يرسل المعلم أنشطته من مركز الفريق، ويراجعها السينيور ويعطي من ٠ إلى ٧ (فكرة وتنفيذ = ٧، فكرة فقط = ٥ كدليل). ويمكن للسينيور كتابة الدرجة مباشرة.' },
    { id: 'beh', pts: 7, who: 'seniors', en: 'Behaviour, attitude & communication', ar: 'السلوك والاتجاهات والتواصل',
      ruleEn: 'A senior gives 0–7 with a comment, so the board sees why.', ruleAr: 'يعطي السينيور من ٠ إلى ٧ مع تعليق يوضح السبب.' },
    { id: 'comp', pts: 20, who: 'board', en: 'EVA competencies & values', ar: 'جدارات وقيم إيفا',
      ruleEn: 'The board types the number (signed with the member\'s PIN).', ruleAr: 'يكتب مجلس الإدارة الدرجة (بتوقيع العضو برقمه السري).' },
    { id: 'assess', pts: 40, who: 'auto', en: 'Assessments', ar: 'التقييمات',
      ruleEn: "For each class of the teacher's timetable in the period (capstone, field training, chemistry, extra classes and merged sessions don't count; a senior can edit the classes): the students who passed the competency assessment he taught on the first attempt; with no assessment, that class's most recent quiz of the period (students with 70% or more); with neither, none passed (shown in red so a senior can remind him). Absent students count as not passed. The classes of each year group are added up (passed ÷ students), the year groups are averaged, and the average gives 40 (89% or more), 30 (79%), 20 (69%), 10 (50%) or 0.",
      ruleAr: 'لكل فصل في جدول المعلم خلال الفترة (الكابستون والتدريب الميدانى والكيمياء والحصص الإضافية والمدمجة لا تُحسب؛ ويمكن للسينيور تعديل الفصول): الطلاب الناجحون من المحاولة الأولى في تقييم الجدارة التي درّسها؛ وإن لم يوجد تقييم: آخر اختبار قصير للفصل في الفترة (الحاصلون على ٧٠٪ فأكثر)؛ وإن لم يوجد أيهما: لا ناجحين (يظهر بالأحمر ليذكّره السينيور). الغائب يُحسب غير ناجح. تُجمع فصول كل صف (الناجحون ÷ الطلاب)، ثم متوسط الصفوف، ويعطي المتوسط ٤٠ (٨٩٪ فأكثر) أو ٣٠ (٧٩٪) أو ٢٠ (٦٩٪) أو ١٠ (٥٠٪) أو صفر.' },
  ];
  const TEACHER_AR = { 'george ayad': 'جورج عياد', 'ramy nabih': 'رامي نبيه', 'maria morcos': 'ماريا مرقس', 'dalia mahmoud': 'داليا محمود', 'sufian abdalla': 'سفيان عبدالله', 'jan ossama': 'جان اسامة', 'mohamed sherief': 'محمد شريف' };
  const BOARD_AR = { 'mariam fayez': 'مريم فايز', 'mohamed mahdy': 'محمد مهدي', 'robert raouf': 'روبرت رؤوف' };
  const T = {
    en: { title: 'Teacher KPIs', month: 'Month', teacher: 'Teacher', total: 'Total', rules: 'How each KPI is scored',
      open: 'Open for changes until {d}, then locked', locked: 'Locked since {d}', auto: 'auto', board: 'board', seniors: 'seniors',
      loading: 'Calculating…', fill: 'to fill', complete: 'complete', missing: 'missing parts', none: 'No teachers found.',
      legendEd: 'Yellow = changed by hand (who signed is shown). Click a teacher for how each number is made.',
      detail: 'How the numbers are made', close: 'Close', save: 'Save', cancel: 'Cancel',
      weeks: 'Week of {w}: {s} sessions · {p}% present', avg: 'Average {p}% × 12', noData: 'No class grading yet in his own sessions.',
      days: '{d} school days', absentOn: 'Absent: {list}', noAbsent: 'No absent days',
      attAll: '{d}: absent all day{r}', attPart: '{d}: missed {m} of {o} classes ({p} of a day){r}', attEx: ' · not counted', absDays: 'Absent days counted: {n}',
      dutyL: 'Assessment duty: {n} sessions in this period (working time, not an absence).', dutyTag: '+{n} assessment', covers: 'Covered {n} sessions for colleagues in this period.', coversHi: 'Covered {n} sessions for colleagues in this period: worth a higher mark when you review.', coverTag: '+{n} covers',
      part_grading: 'Class grading sent', part_factory: 'Factory evaluations', part_tasks: 'Assigned tasks done', noParts: 'Nothing was assigned yet this month.',
      asDone: '{code} · {cls} · {date} · assessed by {by}: {n} of {of} passed on the first attempt ({p}%)',
      quizDone: 'No assessment this month · last quiz "{t}" ({cls}, {date}): {n} of {of} got 90% or more ({p}%)', noAssess: 'No assessment and no quiz yet.',
      waitSeniors: 'Not given yet: a senior (George or Ramy) fills this in.', waitBoard: 'Not given yet: a board member fills this in.',
      clsAs: '{cls}: assessment {code} ({date}) · {n} of {of} passed on the first attempt{ab} = {p}%', clsQz: '{cls}: no assessment · last quiz "{t}" ({date}) · {n} of {of} got 70% or more{ab} = {p}%',
      clsNone: '{cls}: no assessment and no quiz this period = 0 of {of} · remind the teacher to submit quiz grades', asSum: '({list}) ÷ {n} = {avg}% → {v}',
      abs: ' ({a} absent counted as not passed)', grp: '{g}: {cls} · {n} of {of} = {p}%', grpN: { J: 'Juniors', W: 'Wheelers', S: 'Seniors' }, band: '40 from 89% · 30 from 79% · 20 from 69% · 10 from 50% · else 0',
      wkCls: 'week of {w}: {list} · average {p}%', stSum: 'Period average {p}% × 12 = {v}', taSum: '({d} − {a}) ÷ {d} × 7 = {v}', repSum: 'Average {p}% × 7 = {v}', clsMiss: '{list}: nothing',
      edBtn: 'Edit classes', edT: 'Classes that count · {n}', edNote: 'Tick the classes this teacher taught in this period. Capstone, field training, chemistry, extra classes and merged sessions are already left out automatically.', edAuto: 'Back to automatic', edAutoWas: 'Automatic: {list}', edBy: 'Classes set by hand by {by} · {at} (automatic: {list})', edByT: 'Classes set by hand by a senior', edNone: 'No classes counted.', edPick: 'Tick at least one class, or use Back to automatic.',
      givenBy: 'Given by {by} · {at}', changedBy: 'Changed by {by} · {at}', why: 'Why: {r}', autoWas: 'Automatic number: {v}',
      historyT: 'Changes', backAuto: 'back to automatic',
      signT: 'Change a number · signed', newVal: 'New number (0–{max})', signedBy: 'Signed by', yourPin: 'Your own PIN (6 digits)',
      reasonReq: 'Why (required)', reasonOpt: 'Note (optional)', signSave: 'Sign and save', toAuto: 'Undo: back to automatic',
      firstPin: 'First time: choose your own 6-digit PIN', pin2: 'Type it again', pinMatch: 'The two PINs are not the same.',
      pinMade: 'Your PIN is saved. Keep it to yourself.', chooseName: 'Choose your name.',
      markT: 'Senior mark', markVal: 'Mark (0–7)', commentReq: 'Comment (required)', commentOpt: 'Note (optional)', clear: 'Remove the mark',
      onlyBoard: 'Only the board changes this number (on the board page).', onlySeniors: 'The seniors (George or Ramy) give this mark.',
      actsT: 'Extra activities sent this month', actsNone: 'No activities sent yet this month.', review: 'Give the mark', idea: 'idea only', done: 'idea and done',
      reviewed: 'reviewed', waiting: 'waiting', typeDirect: 'Sent some other way (e.g. WhatsApp)? Click the teacher\'s Extra activities cell and type the mark.',
      pinsT: 'Board members\' PINs', pinSet: 'set', pinNot: 'not set yet', pinReset: 'Reset', pinResetQ: 'Reset {n}\'s PIN? They choose a new one the next time they sign.',
      saved: 'Saved.', lockedMsg: 'This month is locked.', err: 'Could not load the KPIs: ',
      missingL: 'Missing: {list}', more: '+{n} more', remindActs: 'Remind to send activities', remindGrades: 'Remind about what is missing',
      period: 'Period', adjust: 'Adjust the period', periodT: 'KPI period', pFrom: 'First day', pTo: 'Last day', pLock: 'Changes allowed until',
      pNote: 'Normally the 11th to the 10th of the next month. Every number is recalculated for the new dates; the next and previous periods move with it.',
      pReset: 'Back to the 11th – 10th', pCustom: 'dates set by hand', exportX: 'Export Excel', printP: 'Print teacher pages', printOne: 'Print this teacher',
      printLang: 'Language', undoMine: 'Undo this mark (only {by} can, with their PIN)', how: 'How it was calculated', score: 'Score',
      sigSenior: 'Senior', sigBoard: 'Board member', sigTeacher: 'Teacher', name: 'Name', signature: 'Signature', date: 'Date', comments: 'Comments and reasons',
      remindAllActs: 'Remind everyone who sent no activities ({n})', remindAllGrades: 'Remind everyone with missing grading or tasks ({n})', told: 'Reminder sent to: {list}', toldNone: 'Nobody needed a reminder.' },
    ar: { title: 'مؤشرات أداء المعلمين', month: 'الشهر', teacher: 'المعلم', total: 'الإجمالي', rules: 'طريقة احتساب كل مؤشر',
      open: 'مفتوح للتعديل حتى {d} ثم يُغلق', locked: 'مغلق منذ {d}', auto: 'تلقائي', board: 'مجلس الإدارة', seniors: 'السينيورز',
      loading: 'جارٍ الحساب…', fill: 'للإدخال', complete: 'مكتمل', missing: 'ناقص', none: 'لا يوجد معلمون.',
      legendEd: 'الأصفر = تعديل يدوي (يظهر اسم الموقّع). اضغط على المعلم لترى كيف حُسبت كل درجة.',
      detail: 'كيف حُسبت الدرجات', close: 'إغلاق', save: 'حفظ', cancel: 'إلغاء',
      weeks: 'أسبوع {w}: {s} حصص · حضور {p}٪', avg: 'المتوسط {p}٪ × ١٢', noData: 'لا يوجد رصد حصص بعد في حصصه.',
      days: '{d} يوم دراسة', absentOn: 'الغياب: {list}', noAbsent: 'لا يوجد غياب',
      attAll: '{d}: غائب اليوم كله{r}', attPart: '{d}: غاب عن {m} من {o} حصص ({p} من اليوم){r}', attEx: ' · لا يُحتسب', absDays: 'أيام الغياب المحتسبة: {n}',
      dutyL: 'مهام تقييم: {n} حصص في هذه الفترة (وقت عمل وليس غيابًا).', dutyTag: '+{n} تقييم', covers: 'غطّى {n} حصص لزملائه في هذه الفترة.', coversHi: 'غطّى {n} حصص لزملائه في هذه الفترة: يستحق درجة أعلى عند المراجعة.', coverTag: '+{n} تغطية',
      part_grading: 'رصد درجات الحصص', part_factory: 'تقييمات المصنع', part_tasks: 'المهام المنجزة', noParts: 'لا توجد تكليفات بعد هذا الشهر.',
      asDone: '{code} · {cls} · {date} · المقيّم {by}: نجح {n} من {of} من المحاولة الأولى ({p}٪)',
      waitSeniors: 'لم تُعطَ بعد: يملؤها السينيور (جورج أو رامي).', waitBoard: 'لم تُعطَ بعد: يملؤها عضو مجلس الإدارة.',
      clsAs: '{cls}: تقييم {code} ({date}) · نجح {n} من {of} من المحاولة الأولى = {p}٪', clsQz: '{cls}: لا يوجد تقييم · آخر اختبار "{t}" ({date}) · {n} من {of} حصلوا على ٧٠٪ فأكثر = {p}٪',
      clsNone: '{cls}: لا يوجد تقييم ولا اختبار في هذه الفترة = صفر من {of} · ذكّر المعلم بإدخال درجات الاختبار', asSum: '({list}) ÷ {n} = {avg}٪ ← {v}',
      abs: ' ({a} غائب يُحسبون غير ناجحين)', grp: '{g}: {cls} · {n} من {of} = {p}٪', grpN: { J: 'الصف الأول', W: 'الصف الثاني', S: 'الصف الثالث' }, band: '٤٠ من ٨٩٪ · ٣٠ من ٧٩٪ · ٢٠ من ٦٩٪ · ١٠ من ٥٠٪ · غير ذلك صفر',
      wkCls: 'أسبوع {w}: {list} · المتوسط {p}٪', stSum: 'متوسط الفترة {p}٪ × ١٢ = {v}', taSum: '({d} − {a}) ÷ {d} × ٧ = {v}', repSum: 'المتوسط {p}٪ × ٧ = {v}', clsMiss: '{list}: لا شيء',
      edBtn: 'تعديل الفصول', edT: 'الفصول المحسوبة · {n}', edNote: 'اختر الفصول التي درّسها هذا المعلم في هذه الفترة. الكابستون والتدريب الميدانى والكيمياء والحصص الإضافية والحصص المدمجة مستبعدة تلقائيًا.', edAuto: 'رجوع للتلقائي', edAutoWas: 'التلقائي: {list}', edBy: 'الفصول حددها يدويًا {by} · {at} (التلقائي: {list})', edByT: 'الفصول حددها أحد السينيور يدويًا', edNone: 'لا توجد فصول محسوبة.', edPick: 'اختر فصلًا واحدًا على الأقل، أو استخدم رجوع للتلقائي.',
      quizDone: 'لا يوجد تقييم هذا الشهر · آخر اختبار "{t}" ({cls}، {date}): {n} من {of} حصلوا على ٩٠٪ فأكثر ({p}٪)', noAssess: 'لا يوجد تقييم ولا اختبار بعد.',
      givenBy: 'أعطاها {by} · {at}', changedBy: 'عدّلها {by} · {at}', why: 'السبب: {r}', autoWas: 'الدرجة التلقائية: {v}',
      historyT: 'التعديلات', backAuto: 'رجوع للتلقائي',
      signT: 'تعديل درجة · بتوقيع', newVal: 'الدرجة الجديدة (٠–{max})', signedBy: 'التوقيع باسم', yourPin: 'رقمك السري (٦ أرقام)',
      reasonReq: 'السبب (مطلوب)', reasonOpt: 'ملاحظة (اختياري)', signSave: 'وقّع واحفظ', toAuto: 'تراجع: رجوع للدرجة التلقائية',
      firstPin: 'أول مرة: اختر رقمًا سريًا من ٦ أرقام', pin2: 'اكتبه مرة أخرى', pinMatch: 'الرقمان غير متطابقين.',
      pinMade: 'تم حفظ رقمك السري. احتفظ به لنفسك.', chooseName: 'اختر اسمك.',
      markT: 'درجة السينيور', markVal: 'الدرجة (٠–٧)', commentReq: 'تعليق (مطلوب)', commentOpt: 'ملاحظة (اختياري)', clear: 'حذف الدرجة',
      onlyBoard: 'مجلس الإدارة فقط يعدّل هذه الدرجة (من صفحة المجلس).', onlySeniors: 'السينيورز (جورج أو رامي) يعطون هذه الدرجة.',
      actsT: 'الأنشطة الإضافية المرسلة هذا الشهر', actsNone: 'لم تُرسل أنشطة بعد هذا الشهر.', review: 'إعطاء الدرجة', idea: 'فكرة فقط', done: 'فكرة وتنفيذ',
      reviewed: 'تمت المراجعة', waiting: 'في الانتظار', typeDirect: 'أُرسل بطريقة أخرى (مثل واتساب)؟ اضغط خانة الأنشطة الإضافية للمعلم واكتب الدرجة.',
      pinsT: 'الأرقام السرية لأعضاء المجلس', pinSet: 'محدد', pinNot: 'غير محدد بعد', pinReset: 'إعادة تعيين', pinResetQ: 'إعادة تعيين الرقم السري لـ {n}؟ سيختار رقمًا جديدًا عند التوقيع القادم.',
      saved: 'تم الحفظ.', lockedMsg: 'هذا الشهر مغلق.', err: 'تعذّر تحميل المؤشرات: ',
      missingL: 'ناقص: {list}', more: '+{n} أخرى', remindActs: 'تذكير بإرسال الأنشطة', remindGrades: 'تذكير بالناقص',
      period: 'الفترة', adjust: 'تعديل الفترة', periodT: 'فترة المؤشرات', pFrom: 'أول يوم', pTo: 'آخر يوم', pLock: 'التعديل مسموح حتى',
      pNote: 'عادةً من يوم ١١ حتى يوم ١٠ من الشهر التالي. تُعاد حساب كل الدرجات حسب التواريخ الجديدة، وتتحرك الفترتان السابقة والتالية معها.',
      pReset: 'رجوع إلى ١١ – ١٠', pCustom: 'تواريخ معدلة يدويًا', exportX: 'تصدير Excel', printP: 'طباعة صفحات المعلمين', printOne: 'طباعة هذا المعلم',
      printLang: 'اللغة', undoMine: 'إلغاء هذه الدرجة (فقط {by} برقمه السري)', how: 'طريقة الحساب', score: 'الدرجة',
      sigSenior: 'السينيور', sigBoard: 'عضو مجلس الإدارة', sigTeacher: 'المعلم', name: 'الاسم', signature: 'التوقيع', date: 'التاريخ', comments: 'التعليقات والأسباب',
      remindAllActs: 'تذكير كل من لم يرسل أنشطة ({n})', remindAllGrades: 'تذكير كل من لديه رصد أو مهام ناقصة ({n})', told: 'تم إرسال التذكير إلى: {list}', toldNone: 'لا أحد يحتاج تذكيرًا.' }
  };
  const MONTHS = { en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] };
  const esc = s => String(s === undefined || s === null ? '' : s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const fill = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => o[k] !== undefined ? o[k] : '');

  const CSS = `
.kpiWrap{position:relative}
.kpiHead{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;margin-bottom:6px}
.kpiHead h2{margin:0;font-size:20px}.kpiHead select{min-width:170px}
.kpiStatus{font-size:13px;color:var(--muted,#6b6b6b);margin:2px 0 12px}.kpiStatus b{color:var(--ink,#1d1d1d)}
.kpiScroll{overflow-x:auto;border:1px solid var(--line,var(--border,#e8e2cf));border-radius:12px}
.kpiT{width:100%;border-collapse:collapse;font-size:13px;min-width:900px}
.kpiT th{background:var(--brand-soft,#FFF3C4);font-weight:600;text-align:center;padding:8px 6px;vertical-align:bottom;border-bottom:1px solid var(--line,var(--border,#e8e2cf))}
.kpiT th .pts{display:block;font-size:12px;color:var(--muted,#6b6b6b);font-weight:500;margin-top:2px}
.kpiT th .who,.kpiRule .who{display:inline-block;margin-top:5px;font-size:10.5px;font-weight:600;padding:2px 7px;border-radius:999px}
.who.auto{background:#e6f4ea;color:#17652a}.who.board{background:#fdebd9;color:#8a3a0c}.who.seniors{background:#e3edfb;color:#0c447c}
.kpiT th.tName,.kpiT td.tName{text-align:start;padding-inline-start:12px;min-width:150px}
.kpiT td{text-align:center;padding:6px;border-bottom:1px solid var(--line,var(--border,#e8e2cf))}
.kpiT td.tName button{font:inherit;font-weight:600;color:var(--ink,#1d1d1d);background:none;border:0;padding:6px 0;cursor:pointer;text-align:start;text-decoration:underline;text-decoration-color:var(--line,#ddd)}
.kpiT td.tName small{display:block;font-weight:400;color:var(--muted,#6b6b6b);font-size:12px}
.kpiFace{display:inline-flex;vertical-align:middle;margin-inline-end:8px;flex:none}.kpiFace svg{display:block}.kpiT td.tName .kpiFace{float:inline-start;margin-top:4px}
.kpiC{font:inherit;min-width:58px;min-height:40px;padding:5px 8px;border-radius:9px;border:1px solid transparent;background:transparent;color:var(--ink,#1d1d1d);cursor:pointer;font-variant-numeric:tabular-nums;font-size:14px}
.kpiC:hover{border-color:var(--line,#ddd)}.kpiC.empty{border:1px dashed var(--line,#cfcfcf);color:var(--muted,#6b6b6b);font-size:12px}
.kpiC.ed{background:#FEF9C3;border-color:#FACC15;font-weight:600}.kpiC.ed small{display:block;font-size:10.5px;font-weight:500;color:#713F12}
.kpiC small.kpiCov{display:block;font-size:10.5px;font-weight:600;color:#15803D}
.kpiC small.kpiCov.duty{color:#6D28D9}
.kpiT .sum{background:rgba(247,201,72,.12);font-weight:700;font-size:15px}.kpiT .sum small{display:block;font-size:11px;font-weight:500}
.kpiT tr.sel td{background:rgba(247,201,72,.08)}
.kpiTools{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.kpiPrintBox{display:inline-flex;gap:8px;flex-wrap:wrap}
.kpiNote{font-size:13px;color:var(--muted,#6b6b6b);margin:10px 2px}
.kpiDet{border:1px solid var(--line,#e8e2cf);border-radius:12px;padding:14px 16px;margin-top:14px}
.kpiDet h3{margin:0 0 8px;font-size:17px}.kpiDetG{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.kpiBox{border:1px solid var(--line,#e8e2cf);border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.55}
.kpiBox.as{grid-column:span 2}@media(max-width:700px){.kpiBox.as{grid-column:auto}}
.kpiBox .m.bad{color:#B91C1C;font-weight:600}.kpiBox .m.calc{color:var(--ink,#222);font-weight:600;border-top:1px dashed var(--line,#e8e2cf);margin-top:4px;padding-top:3px}
.kpiC small.kpiMissCls{display:block;font-size:10.5px;font-weight:700;color:#B91C1C}.kpiC.miss{box-shadow:inset 0 0 0 1.5px #FCA5A5}
.kpiBox b.v{float:inline-end;font-size:17px}.kpiBox .h{font-weight:700;margin-bottom:4px}.kpiBox .m{color:var(--muted,#6b6b6b);font-size:12.5px}
.kpiActs{margin-top:16px}.kpiActs h3{font-size:16px;margin:0 0 6px}
.kpiAct{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;border-top:1px solid var(--line,#e8e2cf);padding:10px 0}
.kpiAct ul{margin:4px 0 0;padding-inline-start:18px;font-size:13px}.kpiAct small{color:var(--muted,#6b6b6b)}
.kpiAct .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.kpiAct input{font:inherit;padding:7px 8px;border:1px solid var(--line,#d4d4d8);border-radius:8px;background:var(--card,#fff);color:var(--ink,#1d1d1d)}
.kpiBtn{font:inherit;font-weight:600;font-size:13.5px;padding:9px 14px;border-radius:999px;border:0;background:var(--ink,#18181B);color:var(--card,#fff);cursor:pointer;min-height:40px}
.kpiBtn.alt{background:transparent;color:var(--ink,#18181B);border:1px solid var(--line,#d4d4d8)}.kpiBtn.y{background:#F7C948;color:#18181B}
.kpiRules{margin-top:18px}.kpiRules h3{font-size:16px;margin:0 0 4px}
.kpiRule{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;padding:11px 0;border-top:1px solid var(--line,var(--border,#e8e2cf))}
.kpiRule .p{font-weight:700;font-size:18px;min-width:40px;text-align:center}.kpiRule b{font-size:14px}.kpiRule .who{margin-inline-start:8px}
.kpiRule p{margin:3px 0 0;font-size:13px;color:var(--muted,#6b6b6b);line-height:1.5}
.kpiPins{margin-top:16px;font-size:13px}.kpiPins span{display:inline-flex;gap:6px;align-items:center;margin:4px 12px 4px 0}
.kpiOvl{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;padding:16px}
.kpiDlg{background:var(--card,#fff);color:var(--ink,#1d1d1d);border-radius:16px;width:100%;max-width:430px;max-height:90vh;overflow:auto;padding:18px 20px;box-shadow:0 20px 60px rgba(0,0,0,.25);display:flex;flex-direction:column;gap:10px}
.kpiDlg h3{margin:0;font-size:18px}.kpiDlg .sub{font-size:12.5px;color:var(--muted,#6b6b6b)}
.kpiDlg label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600}
.kpiDlg input,.kpiDlg select,.kpiDlg textarea{width:100%;box-sizing:border-box;min-width:0;font:inherit;font-weight:400;padding:9px 10px;border:1px solid var(--line,#d4d4d8);border-radius:10px;background:var(--card,#fff);color:var(--ink,#1d1d1d)}
.kpiDlg textarea{min-height:60px}.kpiDlg .two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
.kpiDlg .autoV{padding:9px 10px;border-radius:10px;background:rgba(0,0,0,.04);font-size:12px}.kpiDlg .autoV b{display:block;font-size:19px}
.kpiDlg .msg{font-size:13px;color:#b91c1c;min-height:1em}.kpiDlg .ok{color:#166534}
.kpiDlg .btns{display:flex;gap:8px;flex-wrap:wrap}.kpiDlg .btns .kpiBtn{flex:1}
.kpiDlg .hist{font-size:12.5px;line-height:1.55;border-top:1px solid var(--line,#e8e2cf);padding-top:8px}
.kpiDlg a{color:inherit}
@media print{.kpiHead select{display:none}.kpiScroll{overflow:visible;border:0}}
`;
  function addCss() { if (document.getElementById('kpiCss2')) return; const s = document.createElement('style'); s.id = 'kpiCss2'; s.textContent = CSS; document.head.appendChild(s); }
  // KPI periods from September: the key is the month a period starts in (11th to the 10th of the next month)
  function monthList(now) {
    const out = [], startY = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
    const cur = now.getDate() >= 11 ? new Date(now.getFullYear(), now.getMonth(), 1) : new Date(now.getFullYear(), now.getMonth() - 1, 1);
    for (let d = new Date(startY, 8, 1); d <= cur; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) out.push(d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'));
    return out.reverse();
  }
  const S = { month: null, data: null, sel: null, box: null, opts: null, pins: null };

  function nameOf(n, lang) { const k = String(n).trim().toLowerCase(); return lang === 'ar' ? (TEACHER_AR[k] || BOARD_AR[k] || n) : n; }
  function monthName(m, lang) { const [y, mo] = m.split('-').map(Number); return MONTHS[lang][mo - 1] + ' ' + y; }
  function periodLabel(m, lang) { const [y, mo] = m.split('-').map(Number), n = mo === 12 ? 0 : mo; return '11 ' + MONTHS[lang][mo - 1].slice(0, lang === 'ar' ? 20 : 3) + ' – 10 ' + MONTHS[lang][n].slice(0, lang === 'ar' ? 20 : 3) + ' ' + (mo === 12 ? y + 1 : y); }
  function rangeTxt(D, lang) { return dayTxt(D.from, lang) + ' – ' + dayTxt(D.to, lang) + ' ' + D.to.slice(0, 4); }
  function dayTxt(d, lang) { if (!d) return ''; const [y, m, dd] = String(d).slice(0, 10).split('-').map(Number); return dd + ' ' + MONTHS[lang][m - 1].slice(0, lang === 'ar' ? 20 : 3); }

  async function render(container, opts) {
    addCss();
    S.box = container; S.opts = opts;
    const lang = opts.lang === 'ar' ? 'ar' : 'en', months = monthList(opts.now || new Date());
    if (!S.month || months.indexOf(S.month) === -1) S.month = months[0];
    container.innerHTML = `<div class="kpiWrap" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><div class="kpiHead"><h2>${T[lang].title}</h2>
      <label>${T[lang].period} <select class="kpiMonth">${months.map(m => `<option value="${m}" ${m === S.month ? 'selected' : ''}>${periodLabel(m, lang)}</option>`).join('')}</select></label></div>
      <div class="kpiBody"><p class="kpiNote">${T[lang].loading}</p></div></div>`;
    container.querySelector('.kpiMonth').onchange = e => { S.month = e.target.value; S.sel = null; render(container, opts); };
    try {
      S.data = await opts.call(opts.role === 'board' ? 'kpiBoardMonth' : 'kpiMonth', { month: S.month });
      if (opts.role !== 'board' || !S.pins) { try { S.pins = (await opts.call('kpiBoardPinStatus', {})).members; } catch (e) { S.pins = null; } }
    } catch (e) { container.querySelector('.kpiBody').innerHTML = `<p class="kpiNote">${esc(T[lang].err + e.message)}</p>`; return; }
    draw();
  }
  function draw() {
    const opts = S.opts, lang = opts.lang === 'ar' ? 'ar' : 'en', t = T[lang], D = S.data, body = S.box.querySelector('.kpiBody');
    const status = fill(D.locked ? t.locked : t.open, { d: dayTxt(D.lockDay, lang) });
    const head = k => `<th><span>${esc(k[lang])}</span><span class="pts">/ ${k.pts}</span><span class="who ${k.who}">${t[k.who]}</span></th>`;
    const cell = (r, k) => {
      const c = r.k[k.id], ed = c.by && (c.role === 'board' || (k.who !== 'auto'));
      const handEd = c.by && (c.role === 'board' && k.who === 'auto');
      if (c.value === null) return `<td><button type="button" class="kpiC empty" data-kc="${esc(r.teacher)}|${k.id}">${t.fill}</button></td>`;
      const cov = (k.id === 'tAtt' && c.detail && c.detail.covers >= 5 ? `<small class="kpiCov">${fill(t.coverTag, { n: c.detail.covers })}</small>` : '')
        + (k.id === 'tAtt' && c.detail && c.detail.duty ? `<small class="kpiCov duty">${fill(t.dutyTag, { n: c.detail.duty })}</small>` : '');
      const miss = k.id === 'assess' && c.detail && c.detail.missing && c.detail.missing.length ? `<small class="kpiMissCls">${esc(fill(t.clsMiss, { list: c.detail.missing.join(', ') }))}</small>` : '';
      return `<td><button type="button" class="kpiC${handEd ? ' ed' : ''}${miss ? ' miss' : ''}" data-kc="${esc(r.teacher)}|${k.id}" title="${esc(c.by ? fill(c.role === 'board' && k.who === 'auto' ? t.changedBy : t.givenBy, { by: c.by, at: c.at }) : '')}">${c.value}${handEd ? `<small>✎ ${esc(nameOf(c.by, lang).split(' ')[0])}</small>` : ''}${cov}${miss}</button></td>`;
    };
    let h = `<div class="kpiStatus"><b>${rangeTxt(D, lang)}</b>${D.custom ? ' (' + t.pCustom + ')' : ''} · ${status}</div>
      <div class="kpiTools"><button type="button" class="kpiBtn alt" data-kper="1">${t.adjust}</button><button type="button" class="kpiBtn alt" data-kxls="1">${t.exportX}</button>
        <span class="kpiPrintBox"><button type="button" class="kpiBtn alt" data-kprint="en">${t.printP} · English</button><button type="button" class="kpiBtn alt" data-kprint="ar">${t.printP} · العربية</button></span></div>
      <div class="kpiScroll"><table class="kpiT"><thead><tr><th class="tName">${t.teacher}</th>${KPIS.map(head).join('')}<th class="sum">${t.total}<span class="pts">/ 100</span></th></tr></thead><tbody>` +
      (D.rows.length ? D.rows.map(r => `<tr class="${S.sel === r.teacher ? 'sel' : ''}"><td class="tName">${faceOf(r.teacher, 30)}<button type="button" data-kt="${esc(r.teacher)}">${esc(nameOf(r.teacher, lang))}</button>${lang === 'en' && TEACHER_AR[r.teacher.toLowerCase()] ? `<small>${TEACHER_AR[r.teacher.toLowerCase()]}</small>` : ''}</td>` +
        KPIS.map(k => cell(r, k)).join('') + `<td class="sum">${r.total}<small style="color:${r.missing.length ? '#B45309' : '#166534'}">${r.missing.length ? t.missing : t.complete}</small></td></tr>`).join('')
        : `<tr><td class="tName" colspan="9">${t.none}</td></tr>`) + `</tbody></table></div><p class="kpiNote">${t.legendEd}</p>`;
    if (S.sel) h += detailHTML(D.rows.find(r => r.teacher === S.sel), lang);
    if (opts.role !== 'board') h += actsHTML(lang);
    if (S.pins && opts.role !== 'board') h += `<div class="kpiPins"><b>${t.pinsT}:</b> ${S.pins.map(p => `<span>${esc(p.name)} · ${p.set ? t.pinSet : t.pinNot}${p.set ? ` <button type="button" class="kpiBtn alt" style="min-height:30px;padding:4px 10px" data-kpinr="${esc(p.name)}">${t.pinReset}</button>` : ''}</span>`).join('')}</div>`;
    h += `<div class="kpiRules"><h3>${t.rules}</h3>${KPIS.map(k => `<div class="kpiRule"><div class="p">${k.pts}</div><div><b>${esc(k[lang])}</b><span class="who ${k.who}">${t[k.who]}</span><p>${esc(lang === 'ar' ? k.ruleAr : k.ruleEn)}</p></div></div>`).join('')}</div>`;
    body.innerHTML = h;
    body.onclick = onClick;
  }
  function lines(r, k, lang) {
    const t = T[lang], c = r.k[k.id], d = c.detail, L = [];
    if (k.id === 'stAtt') { if (d && d.weeks && d.weeks.length) {
        d.weeks.forEach(w => L.push(w.classes && Object.keys(w.classes).length ? fill(t.wkCls, { w: dayTxt(w.week, lang), list: Object.keys(w.classes).sort().map(c => c + ' ' + w.classes[c] + '%').join(' · '), p: w.pct }) : fill(t.weeks, { w: dayTxt(w.week, lang), s: w.sessions, p: w.pct })));
        L.push('=' + fill(t.stSum, { p: d.pct, v: c.auto === null ? '—' : c.auto })); } else L.push(t.noData); }
    if (k.id === 'tAtt' && d) {
      L.push(fill(t.days, { d: d.days }));
      if (d.list) {      // Dec 2026: each day with what was missed (Attendance.gs)
        const RA = { Sick: 'مرض', Personal: 'ظرف شخصي', 'Official mission': 'مأمورية رسمية', Training: 'تدريب', 'Early leave': 'انصراف مبكر', 'Late arrival': 'تأخير', 'Other duty': 'مهمة أخرى', Other: 'أخرى' };
        const rs = x => (x.reason ? ' · ' + (lang === 'ar' ? (RA[x.reason] || x.reason) : x.reason.toLowerCase()) + (x.sickOk ? (lang === 'ar' ? ' (معتمدة)' : ' (approved)') : '') : '') + (x.excused ? t.attEx : '');
        if (!d.list.length) L.push(t.noAbsent);
        d.list.forEach(x => L.push(x.part >= 1 ? fill(t.attAll, { d: dayTxt(x.date, lang), r: rs(x) }) : fill(t.attPart, { d: dayTxt(x.date, lang), m: x.missed, o: x.of, p: x.part, r: rs(x) })));
        if (d.list.length) L.push(fill(t.absDays, { n: d.absentDays }));
      } else L.push(d.absent.length ? fill(t.absentOn, { list: d.absent.map(x => dayTxt(x, lang)).join(', ') }) : t.noAbsent);
      if (d.covers) L.push(fill(d.covers >= 5 ? t.coversHi : t.covers, { n: d.covers }));
      if (d.days && c.auto !== null) L.push('=' + fill(t.taSum, { d: d.days, a: d.absentDays !== undefined ? d.absentDays : (d.absent || []).length, v: c.auto }));
      if (d.duty) L.push(fill(t.dutyL, { n: d.duty }));
    }
    if (k.id === 'rep') { if (d && d.parts.length) d.parts.forEach(p => { L.push(t['part_' + p.part] + ': ' + p.done + ' / ' + p.of);
      if (p.missing && p.missing.length) L.push(fill(t.missingL, { list: p.missing.slice(0, 5).map(x => (x.cls || x.title || '') + ' ' + dayTxt(x.date, lang)).join(', ') + (p.missing.length > 5 ? ' ' + fill(t.more, { n: p.missing.length - 5 }) : '') })); });
      else L.push(t.noParts);
      if (d && d.parts.length && c.auto !== null) L.push('=' + fill(t.repSum, { p: Math.round(d.parts.reduce((s, p) => s + p.done / p.of, 0) / d.parts.length * 1000) / 10, v: c.auto })); }
    if (k.id === 'assess' && d && d.edit) L.push(d.edit.by ? fill(t.edBy, { by: nameOf(d.edit.by, lang), at: d.edit.at, list: (d.autoClasses || []).join(', ') || '—' }) : t.edByT);
    if (k.id === 'assess' && d && d.classes && !d.classes.length) L.push(t.edNone);
    else if (k.id === 'assess' && d && d.classes) {        // Jan 2027: per class
      const ab = x => x.absent ? fill(t.abs, { a: x.absent }) : '';
      d.classes.forEach(x => L.push(x.kind === 'assessment' ? fill(t.clsAs, { cls: x.cls, code: x.code, date: dayTxt(x.date, lang), n: x.pass, of: x.of, ab: ab(x), p: x.pct })
        : x.kind === 'quiz' ? fill(t.clsQz, { cls: x.cls, t: x.title, date: dayTxt(x.date, lang), n: x.pass, of: x.of, ab: ab(x), p: x.pct }) : '!' + fill(t.clsNone, { cls: x.cls, of: x.of || 0 })));
      if (d.groups) {        // 21 Dec 2026: per year group, then bands
        d.groups.forEach(g => L.push(fill(t.grp, { g: t.grpN[g.g] || g.g, cls: g.classes.join(' + '), n: g.pass, of: g.of, p: g.pct })));
        L.push('=' + fill(t.asSum, { list: d.groups.map(g => g.pct + '%').join(' + '), n: d.groups.length, avg: d.pct, v: c.auto === null ? '—' : c.auto }));
        L.push(t.band);
      } else L.push('=' + fill(t.asSum, { list: d.classes.map(x => x.pct + '%').join(' + '), n: d.classes.length, avg: d.pct, v: c.auto === null ? '—' : c.auto }));
    } else if (k.id === 'assess') { if (d) L.push(d.kind === 'assessment' ? fill(t.asDone, { code: d.code, cls: d.cls, date: dayTxt(d.date, lang), by: d.assessor || '—', n: d.pass, of: d.of, p: d.pct }) : fill(t.quizDone, { t: d.title, cls: d.cls, date: dayTxt(d.date, lang), n: d.pass, of: d.of, p: d.pct })); else L.push(t.noAssess); }
    if (c.by) { L.push(fill(k.who === 'auto' ? t.changedBy : t.givenBy, { by: nameOf(c.by, lang), at: c.at })); if (c.comment) L.push(fill(t.why, { r: c.comment })); if (k.who === 'auto') L.push(fill(t.autoWas, { v: c.auto === null ? '—' : c.auto })); }
    if (k.id === 'extra' && r.acts.length) r.acts.forEach(a => L.push('• ' + a.title + ' (' + (a.stage === 'idea' ? t.idea : t.done) + ')'));
    if (!L.length && c.value === null && k.who !== 'auto') L.push(k.who === 'board' ? t.waitBoard : t.waitSeniors);
    return L;
  }
  // line-art faces (faces.js; the admin page loads FACES_MAP), none on pages without them
  const faceOf = (n, size) => window.Faces && window.FACES_MAP ? `<span class="kpiFace">${window.Faces.svg(window.FACES_MAP[n], size, n)}</span>` : '';
  function detailHTML(r, lang) {
    if (!r) return '';
    const t = T[lang];
    return `<div class="kpiDet"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="display:flex;align-items:center;gap:10px">${faceOf(r.teacher, 40)}${esc(nameOf(r.teacher, lang))} · ${r.total} / 100</h3><span style="display:flex;gap:6px;flex-wrap:wrap">${S.opts.role !== 'board' && !S.data.locked ? `${hasMissing(r) ? `<button type="button" class="kpiBtn alt" data-krem="grades|${esc(r.teacher)}">${t.remindGrades}</button>` : ''}<button type="button" class="kpiBtn alt" data-krem="acts|${esc(r.teacher)}">${t.remindActs}</button>` : ''}<button type="button" class="kpiBtn alt" data-kprint="${lang}|${esc(r.teacher)}">${t.printOne}</button>${S.opts.role === 'seniors' && window.FACES_MAP && FACES_MAP[r.teacher] ? `<button type="button" class="kpiBtn alt" data-kface="${esc(r.teacher)}">${lang === 'ar' ? 'إعادة ضبط الوجه' : 'Reset face'}</button>` : ''}<button type="button" class="kpiBtn alt" data-kclose="1">${t.close}</button></span></div>
      <div class="kpiDetG">${KPIS.slice().sort((a, b) => (b.id === 'assess') - (a.id === 'assess')).map(k => `<div class="kpiBox${k.id === 'assess' ? ' as' : ''}"><b class="v">${r.k[k.id].value === null ? '—' : r.k[k.id].value}<small style="font-size:12px;font-weight:500"> / ${k.pts}</small></b><div class="h">${esc(k[lang])}</div>${lines(r, k, lang).map(x => x[0] === '!' ? `<div class="m bad">${esc(x.slice(1))}</div>` : x[0] === '=' ? `<div class="m calc">${esc(x.slice(1))}</div>` : `<div class="m">${esc(x)}</div>`).join('')}${k.id === 'assess' && !S.data.locked ? `<button type="button" class="kpiBtn alt" style="margin-top:6px" data-kcls="${esc(r.teacher)}">${t.edBtn}</button>` : ''}</div>`).join('')}</div></div>`;
  }
  function hasMissing(r) { return ((r.k.rep.detail || {}).parts || []).some(p => p.missing && p.missing.length); }
  function actsHTML(lang) {
    const t = T[lang], rows = S.data.rows.filter(r => r.acts.length);
    const noActs = S.data.rows.filter(r => !r.acts.length).length, miss = S.data.rows.filter(hasMissing).length;
    const rem = S.data.locked ? '' : `<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 4px">${noActs ? `<button type="button" class="kpiBtn alt" data-krem="acts|ALL">${fill(t.remindAllActs, { n: noActs })}</button>` : ''}${miss ? `<button type="button" class="kpiBtn alt" data-krem="grades|ALL">${fill(t.remindAllGrades, { n: miss })}</button>` : ''}</div><div class="kpiRemMsg kpiNote"></div>`;
    return `<div class="kpiActs"><h3>${t.actsT}</h3>${rem}` + (rows.length ? rows.map(r => {
      const pend = r.acts.some(a => a.status === 'new');
      return `<div class="kpiAct"><div><b>${esc(nameOf(r.teacher, lang))}</b> <small>· ${pend ? t.waiting : t.reviewed}${r.k.extra.value !== null ? ' · ' + r.k.extra.value + ' / 7' : ''}</small>
        <ul>${r.acts.map(a => `<li>${esc(a.title)} <small>(${a.stage === 'idea' ? t.idea : t.done} · ${dayTxt(a.sent, lang)})</small>${a.details ? `<br><small>${esc(a.details)}</small>` : ''}</li>`).join('')}</ul></div>
        <button type="button" class="kpiBtn${pend ? ' y' : ' alt'}" data-kc="${esc(r.teacher)}|extra">${t.review}</button></div>`;
    }).join('') : `<p class="kpiNote">${t.actsNone}</p>`) + `<p class="kpiNote">${t.typeDirect}</p></div>`;
  }
  function onClick(e) {
    const tn = e.target.closest('[data-kt]'); if (tn) { S.sel = S.sel === tn.dataset.kt ? null : tn.dataset.kt; draw(); return; }
    if (e.target.closest('[data-kclose]')) { S.sel = null; draw(); return; }
    const kf = e.target.closest('[data-kface]');
    if (kf) { const n = kf.dataset.kface; if (!confirm('Reset ' + n + "'s face? They can make a new one.")) return;
      S.opts.call('faceReset', { teacher: n }).then(() => { delete window.FACES_MAP[n]; draw(); }).catch(err => alert(err.message)); return; }
    if (e.target.closest('[data-kper]')) return periodDialog();
    const kc = e.target.closest('[data-kcls]'); if (kc) return classesDialog(S.data.rows.find(r => r.teacher === kc.dataset.kcls));
    if (e.target.closest('[data-kxls]')) return exportXlsx();
    const kp = e.target.closest('[data-kprint]');
    if (kp) { const [lg, who] = kp.dataset.kprint.split('|'); return printPages(lg, who ? S.data.rows.filter(r => r.teacher === who) : S.data.rows); }
    const rm = e.target.closest('[data-krem]');
    if (rm) {
      const lang = S.opts.lang === 'ar' ? 'ar' : 'en', [kind, teacher] = rm.dataset.krem.split('|'); rm.disabled = true;
      S.opts.call('kpiRemind', { month: S.data.month, kind, teacher }).then(out => {
        const txt = out.told.length ? fill(T[lang].told, { list: out.told.map(n => nameOf(n, lang)).join(', ') }) : T[lang].toldNone;
        const box = S.box.querySelector('.kpiRemMsg'); if (box) box.textContent = txt; else alert(txt);
        if (teacher !== 'ALL') alert(txt);
      }).catch(err => alert(err.message)).finally(() => { rm.disabled = false; });
      return;
    }
    const pr = e.target.closest('[data-kpinr]');
    if (pr) { const lang = S.opts.lang === 'ar' ? 'ar' : 'en'; if (!confirm(fill(T[lang].pinResetQ, { n: pr.dataset.kpinr }))) return;
      S.opts.call('kpiBoardPinReset', { member: pr.dataset.kpinr }).then(() => render(S.box, S.opts)).catch(err => alert(err.message)); return; }
    const c = e.target.closest('[data-kc]'); if (!c) return;
    const [teacher, id] = c.dataset.kc.split('|');
    openDialog(S.data.rows.find(r => r.teacher === teacher), KPIS.find(k => k.id === id));
  }
  function dialog(html) {
    const o = document.createElement('div'); o.className = 'kpiOvl';
    o.innerHTML = `<div class="kpiDlg" role="dialog" aria-modal="true" dir="${S.opts.lang === 'ar' ? 'rtl' : 'ltr'}">${html}</div>`;
    document.body.appendChild(o);
    o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-kx]')) o.remove(); });
    setTimeout(() => { const f = o.querySelector('input,select,textarea'); if (f) f.focus(); }, 0);
    return o;
  }
  function histHTML(c, lang) {
    const t = T[lang];
    return c.history && c.history.length ? `<div class="hist"><b>${t.historyT}</b><br>${c.history.map(h => `${esc(h.at)} · ${esc(nameOf(h.by, lang))} · ${esc(h.from === 'auto' ? t.auto : h.from)} → ${esc(h.to === 'auto' ? t.backAuto : h.to)}${h.reason ? ' · ' + esc(h.reason) : ''}`).join('<br>')}</div>` : '';
  }
  function openDialog(r, k) {
    const lang = S.opts.lang === 'ar' ? 'ar' : 'en', t = T[lang], c = r.k[k.id], role = S.opts.role, D = S.data;
    const head = `<div class="sub">${rangeTxt(D, lang)} · ${esc(nameOf(r.teacher, lang))}</div><h3>${esc(k[lang])} · ${c.value === null ? '—' : c.value} / ${k.pts}</h3>`;
    const info = lines(r, k, lang).map(x => `<div class="sub"${x[0] === '!' ? ' style="color:#B91C1C;font-weight:600"' : ''}>${esc(x.replace(/^[!=]/, ''))}</div>`).join('');
    const canBoard = role === 'board' && k.who !== 'seniors', canSenior = role !== 'board' && k.who === 'seniors';
    if (D.locked || (!canBoard && !canSenior)) {
      dialog(head + info + `<div class="sub" style="color:inherit">${D.locked ? t.lockedMsg : role === 'board' ? t.onlySeniors : t.onlyBoard}</div>` + histHTML(c, lang) + `<div class="btns"><button type="button" class="kpiBtn alt" data-kx="1">${t.close}</button></div>`);
      return;
    }
    if (canSenior) {
      const o = dialog(head + info + `<label>${t.markVal}<input type="number" min="0" max="7" step="0.5" class="kv" value="${c.value === null ? '' : c.value}"></label>
        <label>${k.id === 'beh' ? t.commentReq : t.commentOpt}<textarea class="kr">${esc(c.comment || '')}</textarea></label><div class="msg"></div>
        <div class="btns"><button type="button" class="kpiBtn y" data-go="1">${t.save}</button>${c.value !== null ? `<button type="button" class="kpiBtn alt" data-clr="1">${t.clear}</button>` : ''}<button type="button" class="kpiBtn alt" data-kx="1">${t.cancel}</button></div>` + histHTML(c, lang));
      const msg = o.querySelector('.msg');
      const send = async extra => {
        msg.textContent = '';
        try {
          if (k.id === 'extra' && !extra.clear && r.acts.some(a => a.status === 'new')) await S.opts.call('kpiActReview', { month: D.month, teacher: r.teacher, value: o.querySelector('.kv').value, note: o.querySelector('.kr').value });
          else await S.opts.call('kpiMark', Object.assign({ month: D.month, teacher: r.teacher, kpi: k.id, value: o.querySelector('.kv').value, comment: o.querySelector('.kr').value }, extra));
          o.remove(); render(S.box, S.opts);
        } catch (err) { msg.textContent = err.message; }
      };
      o.querySelector('[data-go]').onclick = () => send({});
      const cl = o.querySelector('[data-clr]'); if (cl) cl.onclick = () => send({ clear: true });
      return;
    }
    // board: signed change
    const pins = S.pins || [];
    const o = dialog(`<div class="sub">${t.signT}</div>` + head + info +
      `<div class="two"><div class="autoV">${k.who === 'auto' ? fill(t.autoWas, { v: '' }) : ''}<b>${k.who === 'auto' ? (c.auto === null ? '—' : c.auto) : (c.value === null ? '—' : c.value)}</b></div>
        <label>${fill(t.newVal, { max: k.pts })}<input type="number" min="0" max="${k.pts}" step="0.1" class="kv" value="${c.value === null ? '' : c.value}"></label></div>
       <label>${t.signedBy}<select class="km"><option value="">—</option>${D.board.map(b => `<option value="${esc(b)}">${esc(nameOf(b, lang))}</option>`).join('')}</select></label>
       <div class="pinBox"></div>
       <label>${k.who === 'auto' ? t.reasonReq : t.reasonOpt}<textarea class="kr"></textarea></label><div class="msg"></div>
       <div class="btns"><button type="button" class="kpiBtn y" data-go="1">${t.signSave}</button><button type="button" class="kpiBtn alt" data-kx="1">${t.cancel}</button></div>
       ${c.by && c.role === 'board' ? `<div class="sub"><a href="#" data-auto="1">${k.who === 'auto' ? t.toAuto : fill(t.undoMine, { by: nameOf(c.by, lang) })}</a>${k.who === 'auto' ? ' · ' + esc(fill(t.undoMine, { by: nameOf(c.by, lang) })) : ''}</div>` : ''}` + histHTML(c, lang));
    const msg = o.querySelector('.msg'), km = o.querySelector('.km'), pinBox = o.querySelector('.pinBox');
    const remembered = localStorage.getItem('kpiMember'); if (remembered && D.board.indexOf(remembered) !== -1) km.value = remembered;
    const pinUi = () => {
      const p = pins.find(x => x.name === km.value);
      pinBox.innerHTML = !km.value ? '' : p && !p.set
        ? `<div class="sub" style="color:inherit;font-weight:600">${t.firstPin}</div><div class="two"><label>${t.yourPin}<input type="password" inputmode="numeric" maxlength="6" class="kp"></label><label>${t.pin2}<input type="password" inputmode="numeric" maxlength="6" class="kp2"></label></div>`
        : `<label>${t.yourPin}<input type="password" inputmode="numeric" maxlength="6" class="kp" autocomplete="off"></label>`;
    };
    km.onchange = pinUi; pinUi();
    const go = async extra => {
      msg.textContent = '';
      if (!km.value) { msg.textContent = t.chooseName; return; }
      const pin = (o.querySelector('.kp') || {}).value || '', p2 = o.querySelector('.kp2');
      try {
        if (p2) { if (pin !== p2.value) { msg.textContent = t.pinMatch; return; } await S.opts.call('kpiBoardPinSet', { member: km.value, pin }); const p = pins.find(x => x.name === km.value); if (p) p.set = true; }
        await S.opts.call('kpiBoardSign', Object.assign({ month: D.month, teacher: r.teacher, kpi: k.id, member: km.value, pin, value: o.querySelector('.kv').value, reason: o.querySelector('.kr').value }, extra));
        localStorage.setItem('kpiMember', km.value);
        o.remove(); render(S.box, S.opts);
      } catch (err) { msg.textContent = err.message === 'PIN_NOT_SET' ? t.firstPin : err.message; }
    };
    o.querySelector('[data-go]').onclick = () => go({});
    const au = o.querySelector('[data-auto]'); if (au) au.onclick = ev => { ev.preventDefault(); if (c.by && km.value !== c.by) { km.value = c.by; pinUi(); } if (!(o.querySelector('.kp') || {}).value) { msg.textContent = T[lang].yourPin; o.querySelector('.kp') && o.querySelector('.kp').focus(); return; } go(k.who === 'auto' ? { toAuto: true } : { clear: true }); };
  }

  // ----- which classes count for a teacher's Assessments (seniors and the board) -----
  function classesDialog(r) {
    if (!r) return;
    const lang = S.opts.lang === 'ar' ? 'ar' : 'en', t = T[lang], D = S.data, d = r.k.assess.detail || {};
    const auto = d.autoClasses || (d.classes || []).map(x => x.cls), now = d.edit ? d.edit.classes : auto;
    const all = new Set(auto.concat(now));
    D.rows.forEach(x => { const dd = x.k.assess.detail || {}; (dd.autoClasses || (dd.classes || []).map(c => c.cls)).forEach(c => all.add(c)); });
    const list = [...all].sort();
    const o = dialog(`<h3>${fill(t.edT, { n: esc(nameOf(r.teacher, lang)) })}</h3><div class="sub">${t.edNote}</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px 16px;margin:10px 0">${list.map(c => `<label style="display:flex;align-items:center;gap:6px;font-weight:600"><input type="checkbox" class="kcb" value="${esc(c)}"${now.includes(c) ? ' checked' : ''}> ${esc(c)}</label>`).join('')}</div>
      <div class="sub">${fill(t.edAutoWas, { list: auto.join(', ') || '—' })}</div><div class="msg"></div>
      <div class="btns"><button type="button" class="kpiBtn y" data-go="1">${t.save}</button>${d.edit ? `<button type="button" class="kpiBtn alt" data-rs="1">${t.edAuto}</button>` : ''}<button type="button" class="kpiBtn alt" data-kx="1">${t.cancel}</button></div>`);
    const act = S.opts.role === 'board' ? 'kpiBoardClassesSave' : 'kpiClassesSave', msg = o.querySelector('.msg');
    const send = async extra => { msg.textContent = ''; try { await S.opts.call(act, Object.assign({ month: D.month, teacher: r.teacher }, extra)); o.remove(); render(S.box, S.opts); } catch (err) { msg.textContent = err.message; } };
    o.querySelector('[data-go]').onclick = () => { const cl = [...o.querySelectorAll('.kcb:checked')].map(x => x.value); if (!cl.length) { msg.textContent = t.edPick; return; } send({ classes: cl }); };
    const rs = o.querySelector('[data-rs]'); if (rs) rs.onclick = () => send({ reset: true });
  }
  // ----- the period's dates (seniors and the board) -----
  function periodDialog() {
    const lang = S.opts.lang === 'ar' ? 'ar' : 'en', t = T[lang], D = S.data;
    const o = dialog(`<h3>${t.periodT} · ${periodLabel(D.month, lang)}</h3><div class="sub">${t.pNote}</div>
      <div class="two"><label>${t.pFrom}<input type="date" class="pf" value="${D.from}"></label><label>${t.pTo}<input type="date" class="pt" value="${D.to}"></label></div>
      <label>${t.pLock}<input type="date" class="pl" value="${D.lockDay}"></label><div class="msg"></div>
      <div class="btns"><button type="button" class="kpiBtn y" data-go="1">${t.save}</button>${D.custom ? `<button type="button" class="kpiBtn alt" data-rs="1">${t.pReset}</button>` : ''}<button type="button" class="kpiBtn alt" data-kx="1">${t.cancel}</button></div>`);
    const act = S.opts.role === 'board' ? 'kpiBoardPeriodSave' : 'kpiPeriodSave', msg = o.querySelector('.msg');
    const send = async extra => { msg.textContent = ''; try { await S.opts.call(act, Object.assign({ month: D.month, from: o.querySelector('.pf').value, to: o.querySelector('.pt').value, lock: o.querySelector('.pl').value }, extra)); o.remove(); render(S.box, S.opts); } catch (err) { msg.textContent = err.message; } };
    o.querySelector('[data-go]').onclick = () => send({});
    const rs = o.querySelector('[data-rs]'); if (rs) rs.onclick = () => send({ reset: true });
  }
  // ----- Excel: every teacher, every KPI, the details, the changes and the activities -----
  function exportXlsx() {
    const D = S.data, lang = S.opts.lang === 'ar' ? 'ar' : 'en', t = T[lang];
    const sum = [['Teacher', 'Arabic name'].concat(KPIS.map(k => k.en + ' (' + k.pts + ')'), ['Total (100)', 'Missing'])];
    D.rows.forEach(r => sum.push([r.teacher, TEACHER_AR[r.teacher.toLowerCase()] || ''].concat(KPIS.map(k => r.k[k.id].value === null ? '' : r.k[k.id].value), [r.total, r.missing.map(id => KPIS.find(k => k.id === id).en).join(', ')])));
    const det = [['Teacher', 'KPI', 'Points', 'Score', 'Automatic number', 'Given / changed by', 'When', 'Comment / reason', 'How it was calculated']];
    D.rows.forEach(r => KPIS.forEach(k => { const c = r.k[k.id]; det.push([r.teacher, k.en, k.pts, c.value === null ? '' : c.value, k.who === 'auto' ? (c.auto === null ? '' : c.auto) : '', c.by || '', c.at || '', c.comment || '', lines(r, k, 'en').map(x => x.replace(/^[!=]/, '')).filter(x => !/^(Given by|Changed by|Why:|Automatic number)/.test(x)).join(' | ')]); }));
    const hist = [['Teacher', 'KPI', 'From', 'To', 'By', 'Reason', 'When']];
    D.rows.forEach(r => KPIS.forEach(k => (r.k[k.id].history || []).forEach(h => hist.push([r.teacher, k.en, h.from, h.to, h.by, h.reason, h.at]))));
    const acts = [['Teacher', 'Activity', 'Details', 'Stage', 'Sent', 'Status']];
    D.rows.forEach(r => r.acts.forEach(a => acts.push([r.teacher, a.title, a.details || '', a.stage === 'idea' ? 'idea only' : 'idea and done', a.sent, a.status])));
    const name = `Teacher KPIs ${D.from} to ${D.to}`;
    S.opts.saveXlsx([{ name: 'KPIs', rows: sum }, { name: 'Details', rows: det }, { name: 'Changes', rows: hist }, { name: 'Activities', rows: acts }], name);
  }
  // ----- one A4 page per teacher, in English or Arabic -----
  function printPages(lang, rows) {
    const t = T[lang], D = S.data, ar = lang === 'ar';
    const css = `@media print{body>*:not(#kpiPrint){display:none!important}#kpiPrint{display:block!important}html,body{background:#fff!important}}
#kpiPrint{display:none;color:#000;font-family:Arial,"Segoe UI",Tahoma,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
@page{size:A4 portrait;margin:12mm}
#kpiPrint .pg{break-after:page;page-break-after:always}#kpiPrint .pg:last-child{break-after:auto;page-break-after:auto}
#kpiPrint .top{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1.5px solid #000;padding-bottom:3mm;margin-bottom:4mm}
#kpiPrint .top b{font-size:13px}#kpiPrint h1{font-size:20px;margin:0}#kpiPrint .sub{font-size:11px;color:#333}
#kpiPrint table{width:100%;border-collapse:collapse;font-size:11px}#kpiPrint th,#kpiPrint td{border:.6px solid #999;padding:4px 5px;vertical-align:top;text-align:start}
#kpiPrint th{background:#f1f1f1}#kpiPrint td.n{text-align:center;white-space:nowrap;font-weight:700}#kpiPrint tr.tot td{background:#FFF3C4;font-weight:700;font-size:13px}
#kpiPrint .how{font-size:10px;color:#222;line-height:1.45}#kpiPrint .sig{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;margin-top:10mm;font-size:11px}
#kpiPrint .sig div{border-top:.6px solid #000;padding-top:2mm;min-height:16mm}#kpiPrint .cm{margin-top:5mm;font-size:10.5px}`;
    let st = document.getElementById('kpiPrCss');
    if (!st) { st = document.createElement('style'); st.id = 'kpiPrCss'; st.dataset.print = '1'; document.head.appendChild(st); }
    st.textContent = css;
    let box = document.getElementById('kpiPrint');
    if (!box) { box = document.createElement('div'); box.id = 'kpiPrint'; document.body.appendChild(box); }
    const nm = n => ar ? (TEACHER_AR[n.toLowerCase()] || n) : n, other = n => ar ? n : (TEACHER_AR[n.toLowerCase()] || '');
    box.setAttribute('dir', ar ? 'rtl' : 'ltr');
    box.innerHTML = rows.map(r => {
      const notes = KPIS.filter(k => r.k[k.id].comment).map(k => `<div>• <b>${esc(k[lang])}:</b> ${esc(r.k[k.id].comment)} (${esc(nameOf(r.k[k.id].by, lang))})</div>`).join('');
      return `<section class="pg"><div class="top"><div><b>OMHG EVA SCHOOL</b><div class="sub">${t.title}</div></div><div class="sub">${t.period}: ${rangeTxt(D, lang)}</div></div>
        <h1>${esc(nm(r.teacher))}</h1><div class="sub" style="margin-bottom:4mm">${esc(other(r.teacher))}</div>
        <table><thead><tr><th>${ar ? 'المؤشر' : 'KPI'}</th><th style="width:16mm">${t.score}</th><th>${t.how}</th></tr></thead><tbody>` +
        KPIS.map(k => `<tr><td><b>${esc(k[lang])}</b><div class="how">${t[k.who]}</div></td><td class="n">${r.k[k.id].value === null ? '—' : r.k[k.id].value} / ${k.pts}</td><td class="how">${lines(r, k, lang).map(x => x[0] === '!' ? `<b style="color:#B91C1C">${esc(x.slice(1))}</b>` : esc(x.replace(/^=/, ''))).join('<br>')}</td></tr>`).join('') +
        `<tr class="tot"><td>${t.total}</td><td class="n">${r.total} / 100</td><td>${r.missing.length ? t.missing : t.complete}</td></tr></tbody></table>` +
        (notes ? `<div class="cm"><b>${t.comments}</b>${notes}</div>` : '') +
        `<div class="sig"><div>${t.sigTeacher}</div><div>${t.sigSenior}</div><div>${t.sigBoard}</div></div></section>`;
    }).join('');
    document.querySelectorAll('style[data-print]').forEach(x => { x.disabled = x.id !== 'kpiPrCss'; });
    const title = document.title; document.title = (rows.length === 1 ? rows[0].teacher + ' · ' : '') + 'KPIs ' + D.from + ' to ' + D.to;
    setTimeout(() => { window.print(); document.title = title; }, 200);
  }

  window.KPI = { render, KPIS };
})();
