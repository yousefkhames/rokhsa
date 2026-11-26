/* Rokhsa UI. Vanilla JS, hash routing, everything stays in this browser (localStorage). */
(function () {
  'use strict';
  var Core = window.RokhsaCore, Q = window.RokhsaQuestions, S = window.RokhsaSigns;
  var BANK = Core.buildBank(Q.questions, S.signs);
  var CTX = { signs: S.signs };
  var SIGN = {}; S.signs.forEach(function (s) { SIGN[s.id] = s; });
  var TOPIC = {}; Q.topics.forEach(function (t) { TOPIC[t.id] = t; });
  var CAT = {}; S.categories.forEach(function (c) { CAT[c.id] = c; });
  var EXAM = { count: 10, minutes: 10 };

  var state = Core.load(window.localStorage);
  var lang = state.settings.lang || ((navigator.language || '').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en');
  var session = null, timerId = null;
  var learnUI = { seg: 'signs', cat: 'all', q: '' };
  var pracUI = { count: 10 };

  // ---------------- text ----------------
  var T = {
    ar: {
      tab_home: 'الرئيسية', tab_learn: 'تعلّم', tab_practice: 'تدرّب', tab_stats: 'تقدّمي', tab_more: 'المزيد',
      hero_h: 'جهّز نفسك للاختبار النظري', hero_p: 'علامات المرور وقواعد الطريق بأسئلة قصيرة، وكل خطأ يرجع لك في الوقت المناسب حتى تحفظه.',
      smart: 'تدريب ذكي', smart_d: '١٠ أسئلة تبدأ بأخطائك ثم المستحق للمراجعة ثم الجديد', exam: 'محاكاة اختبار', exam_d: '١٠ أسئلة، عشر دقائق، بدون إجابات فورية',
      ready: 'الجاهزية', ready_h: 'مقياس الجاهزية', ready_d: 'نسبة الأسئلة التي ثبّتَّها في ذاكرتك',
      today: 'اليوم', goal: 'الهدف', streak: 'أيام متتالية', answered: 'سؤال', day: 'يوم',
      topics: 'المواضيع', mastered: 'متقنة', of: 'من',
      disc_t: 'للتدريب فقط', disc: 'رخصة أداة تدريب مستقلة وليست الامتحان الرسمي ولا تتبع وزارة الداخلية. الأسئلة كتبناها من نص اللائحة التنفيذية لقانون المرور، وصيغة الامتحان الفعلي قد تختلف.',
      learn_h: 'تعلّم', seg_signs: 'العلامات', seg_rules: 'القواعد', search: 'ابحث عن علامة', all: 'الكل', none_found: 'لا توجد نتائج',
      sign_cat: 'النوع', close: 'إغلاق', sign_note: 'الرسوم مرسومة بيدنا على نمط العلامات الدولية التي تشير إليها اللائحة (مادة ١٢١). قد تختلف علامات الشارع في التفاصيل.',
      r_speed: 'السرعات القصوى (مادة ٤٩)', r_city: 'داخل المدن (باقي المركبات)', r_res: 'التجمعات السكنية والصناعية والسياحية', r_hw_car: 'طرق المحافظات الرئيسية: الملاكي والدراجات', r_hw_bus: 'طرق المحافظات الرئيسية: نقل الركاب', r_hw_goods: 'طرق المحافظات الرئيسية: النقل',
      r_speed_note: 'المركبات القاطرة للمقطورات وأنصافها لها حدود أقل. بعض الطرق لها حدود خاصة بلافتات، والعلامة على الطريق هي المرجع.',
      r_lights: 'ألوان الإشارة (مادة ١٢٣)', l_red: 'أحمر ثابت: قف خلف خط الوقوف', l_amber: 'برتقالي بعد الأخضر: توقف إلا إذا لم تستطع بأمان', l_green: 'أخضر ثابت: استمر بحذر', l_ambf: 'برتقالي وامض: استمر بحرص شديد', l_redf: 'أحمر وامض: قف (مزلقان أو إفساح لمركبات الطوارئ)',
      r_key: 'قواعد مهمة', r_dist: 'أرقام تحفظها',
      k_belt: 'حزام الأمان للسائق ومن بجواره، وممنوع التليفون أثناء القيادة.', k_child: 'الأطفال حتى سبع سنوات لا يجلسون في المقعد الأمامي.', k_right: 'عند التقاطع المتساوي بلا تنظيم: الأولوية لمن يأتي من اليمين.',
      k_over: 'التخطي من اليسار دائمًا وبرؤية كاملة، وبعده ارجع لليمين تدريجيًا.', k_junc: 'لا تدخل تقاطعًا مزدحمًا حتى لو كانت الإشارة خضراء.', k_rail: 'قبل المزلقان بلا علامة: قف وتأكد قبل العبور.', k_emerg: 'أفسح الطريق لمركبات الطوارئ (أنوار حمراء أو زرقاء).',
      d_park: '٥ أمتار: أقل مسافة للتوقف من التقاطعات والمشاة ومحطات النقل والمزلقان', d_tri: '١٠ أمتار: أقل مسافة لوضع المثلث العاكس خلف المركبة المعطلة', d_tyre: '٢ مم: أقل عمق لنقشة الإطار', d_age: '٧ سنوات: لا جلوس أمامي للأطفال حتى هذا السن',
      src_note: 'المصدر: اللائحة التنفيذية لقانون المرور (قرار ١٦١٣ لسنة ٢٠٠٨ وتعديلاتها). راجع صفحة المزيد.',
      prac_h: 'تدرّب', prac_mode: 'اختر طريقة التدريب', count: 'عدد الأسئلة', start: 'ابدأ', by_topic: 'حسب الموضوع', mistakes_m: 'مراجعة الأخطاء', mistakes_d: 'الأسئلة التي أخطأت فيها آخر مرة', marked_m: 'الأسئلة المميّزة', marked_d: 'ما وضعت عليه نجمة',
      signs_m: 'تدريب العلامات', signs_d: 'تعرّف على العلامة أو اختر العلامة', none_mist: 'لا توجد أخطاء للمراجعة. أحسنت!', none_marked: 'لم تميّز أي سؤال بعد.', qs: 'سؤال',
      exam_start: 'ابدأ المحاكاة', exam_note: 'صيغة رخصة التدريبية: ١٠ أسئلة بتوزيع على المواضيع ومدة ١٠ دقائق، والنجاح من ٨٠٪. صيغة الامتحان الرسمي قد تختلف.',
      q_of: 'سؤال', next: 'التالي', finish: 'إنهاء', check: 'تأكيد', right: 'إجابة صحيحة', wrong: 'إجابة خاطئة', correct_is: 'الصحيح:', art: 'مادة', mark: 'تمييز السؤال', quit: 'خروج', quit_q: 'تخرج من الجلسة؟ لن تُحفظ نتيجتها.',
      time_up: 'انتهى الوقت', min: 'د',
      res_h: 'النتيجة', pass_practice: 'ناجح في هذا التدريب', fail_practice: 'لم تصل إلى ٨٠٪ بعد', pass_note: 'هذه نتيجة تدريب وليست نتيجة الامتحان الرسمي.', retry: 'جلسة جديدة', retry_m: 'راجع أخطاء هذه الجلسة', home: 'الرئيسية', review: 'مراجعة الإجابات', your: 'إجابتك', skipped: 'لم تجب',
      st_h: 'تقدّمي', st_ready: 'الجاهزية', st_topics: 'حسب الموضوع', st_days: 'آخر ١٤ يومًا', st_hist: 'آخر الجلسات', st_none: 'ابدأ أول جلسة وسيظهر تقدمك هنا.', acc: 'دقة', seen: 'شاهدت', total_ans: 'إجمالي الإجابات', mode_smart: 'ذكي', mode_exam: 'محاكاة', mode_topic: 'موضوع', mode_mistakes: 'أخطاء', mode_marked: 'مميّزة', mode_signs: 'علامات',
      more_h: 'المزيد', set: 'الإعدادات', s_lang: 'اللغة', s_theme: 'المظهر', s_size: 'حجم الخط', s_goal: 'الهدف اليومي (أسئلة)', th_auto: 'تلقائي', th_light: 'فاتح', th_dark: 'داكن', sz_s: 'صغير', sz_m: 'متوسط', sz_l: 'كبير',
      data: 'بياناتك', data_d: 'كل شيء محفوظ في هذا المتصفح فقط. لا حسابات ولا خادم. إن مسحت بيانات المتصفح أو غيّرت الجهاز يضيع التقدم إلا إذا صدّرته.', exp: 'تصدير التقدم', imp: 'استيراد', reset: 'مسح كل البيانات', reset_q: 'سيتم مسح تقدمك وإعداداتك نهائيًا. متأكد؟', imp_ok: 'تم استيراد التقدم', imp_bad: 'الملف غير صالح',
      about: 'عن رخصة', about_p: 'رخصة مشروع مفتوح المصدر (MIT) لتدريب الراغبين في الحصول على رخصة قيادة في مصر على الجزء النظري. لا تجمع أي بيانات ولا تتصل بأي خادم.',
      lim_h: 'حدود صريحة', lim1: 'ليست الامتحان الرسمي ولا أسئلته، ولا تضمن النجاح فيه.', lim2: 'أسئلتنا مكتوبة من نص اللائحة التنفيذية المنشور على موقع مكتبة قوانين، لا من وزارة الداخلية مباشرة. قد تتغير اللوائح، فتأكد من إدارة المرور.', lim3: 'سرعات بعض الطرق الخاصة وغرامات المخالفات وإجراءات الترخيص والرسوم غير مشمولة.', lim4: 'رسوم العلامات رسمناها بأنفسنا على النمط الدولي، وقد تختلف قليلًا عما تراه في الشارع.',
      src_h: 'المصادر', src1: 'اللائحة التنفيذية لقانون المرور رقم ٦٦ لسنة ١٩٧٣ (قرار وزير الداخلية ١٦١٣ لسنة ٢٠٠٨)', src_link: 'النص كما نُشر على موقع مكتبة القوانين',
      ver: 'الإصدار', bank: 'بنك الأسئلة', signs_n: 'علامة'
    },
    en: {
      tab_home: 'Home', tab_learn: 'Learn', tab_practice: 'Practice', tab_stats: 'Progress', tab_more: 'More',
      hero_h: 'Get ready for the theory test', hero_p: 'Road signs and rules in short quizzes. Every mistake comes back at the right time until it sticks.',
      smart: 'Smart practice', smart_d: '10 questions: your mistakes first, then what is due, then new ones', exam: 'Exam simulation', exam_d: '10 questions, ten minutes, answers only at the end',
      ready: 'Readiness', ready_h: 'Readiness meter', ready_d: 'Share of questions you have locked into memory',
      today: 'Today', goal: 'Goal', streak: 'Day streak', answered: 'answered', day: 'day',
      topics: 'Topics', mastered: 'mastered', of: 'of',
      disc_t: 'Practice only', disc: 'Rokhsa is an independent practice tool. It is not the official exam and is not run by the Ministry of Interior. We wrote the questions from the text of the Executive Regulations of the Traffic Law. The real exam format may differ.',
      learn_h: 'Learn', seg_signs: 'Signs', seg_rules: 'Rules', search: 'Search signs', all: 'All', none_found: 'Nothing found',
      sign_cat: 'Type', close: 'Close', sign_note: 'Signs are our own drawings in the international style that the regulation points to (Article 121). Signs on the street can differ in detail.',
      r_speed: 'Maximum speeds (Article 49)', r_city: 'Inside cities (other vehicles)', r_res: 'Residential, industrial, tourist areas', r_hw_car: 'Main inter-governorate roads: cars, motorcycles', r_hw_bus: 'Main inter-governorate roads: passenger transport', r_hw_goods: 'Main inter-governorate roads: goods vehicles',
      r_speed_note: 'Vehicles towing trailers and semi-trailers have lower limits. Some roads have their own posted limits, and the sign on the road always wins.',
      r_lights: 'Signal colours (Article 123)', l_red: 'Steady red: stop behind the stop line', l_amber: 'Amber after green: stop unless you cannot do so safely', l_green: 'Steady green: continue with care', l_ambf: 'Flashing amber: continue with great care', l_redf: 'Flashing red: stop (level crossing, or making way for emergency vehicles)',
      r_key: 'Key rules', r_dist: 'Numbers to remember',
      k_belt: 'Seat belt for the driver and the person beside them. No phone while driving.', k_child: 'Children up to seven years old do not sit in the front seat.', k_right: 'Equal junction with no control: vehicles from the right have priority.',
      k_over: 'Always overtake on the left, with full visibility, then return to the right gradually.', k_junc: 'Do not enter a blocked junction even on a green light.', k_rail: 'Level crossing with no sign: stop and check before crossing.', k_emerg: 'Make way for emergency vehicles (red or blue lights).',
      d_park: '5 m: minimum distance to stop from junctions, crossings, public transport stops and level crossings', d_tri: '10 m: minimum distance for the warning triangle behind a stopped vehicle', d_tyre: '2 mm: minimum tyre tread depth', d_age: '7 years: children stay out of the front seats up to this age',
      src_note: 'Source: Executive Regulations of the Traffic Law (decree 1613/2008 and amendments). See the More page.',
      prac_h: 'Practice', prac_mode: 'Choose how to practise', count: 'Number of questions', start: 'Start', by_topic: 'By topic', mistakes_m: 'Review mistakes', mistakes_d: 'Questions you got wrong last time', marked_m: 'Starred questions', marked_d: 'The ones you starred',
      signs_m: 'Sign drill', signs_d: 'Name the sign or pick the sign', none_mist: 'No mistakes to review. Nice work!', none_marked: 'You have not starred any question yet.', qs: 'questions',
      exam_start: 'Start simulation', exam_note: 'Rokhsa practice format: 10 questions spread across topics, 10 minutes, pass at 80%. The official exam format may differ.',
      q_of: 'Question', next: 'Next', finish: 'Finish', check: 'Confirm', right: 'Correct', wrong: 'Wrong', correct_is: 'Correct answer:', art: 'Art.', mark: 'Star this question', quit: 'Quit', quit_q: 'Leave this session? Its result will not be saved.',
      time_up: 'Time is up', min: 'min',
      res_h: 'Result', pass_practice: 'Pass in this practice', fail_practice: 'Not at 80% yet', pass_note: 'This is a practice result, not an official exam result.', retry: 'New session', retry_m: 'Review this session\'s mistakes', home: 'Home', review: 'Review answers', your: 'Your answer', skipped: 'Not answered',
      st_h: 'Progress', st_ready: 'Readiness', st_topics: 'By topic', st_days: 'Last 14 days', st_hist: 'Recent sessions', st_none: 'Finish your first session and your progress shows up here.', acc: 'accuracy', seen: 'seen', total_ans: 'Total answers', mode_smart: 'Smart', mode_exam: 'Simulation', mode_topic: 'Topic', mode_mistakes: 'Mistakes', mode_marked: 'Starred', mode_signs: 'Signs',
      more_h: 'More', set: 'Settings', s_lang: 'Language', s_theme: 'Theme', s_size: 'Text size', s_goal: 'Daily goal (questions)', th_auto: 'Auto', th_light: 'Light', th_dark: 'Dark', sz_s: 'Small', sz_m: 'Medium', sz_l: 'Large',
      data: 'Your data', data_d: 'Everything lives in this browser only. No accounts, no server. If you clear browser data or switch devices the progress is gone unless you export it.', exp: 'Export progress', imp: 'Import', reset: 'Erase all data', reset_q: 'This permanently erases your progress and settings. Sure?', imp_ok: 'Progress imported', imp_bad: 'That file is not valid',
      about: 'About Rokhsa', about_p: 'Rokhsa is an open-source (MIT) project that helps people in Egypt practise the theory part of getting a driving licence. It collects no data and talks to no server.',
      lim_h: 'Honest limits', lim1: 'It is not the official exam or its questions, and it cannot promise a pass.', lim2: 'Our questions come from the regulation text as published by a law library website, not from the Ministry of Interior directly. Rules change, so confirm with the Traffic Department.', lim3: 'Special road speeds, fines, licensing steps and fees are not covered.', lim4: 'Sign artwork is our own drawing in the international style and may differ slightly from what you see on the street.',
      src_h: 'Sources', src1: 'Executive Regulations of Traffic Law no. 66/1973 (Interior Minister decree 1613/2008)', src_link: 'Text as published by a law library site',
      ver: 'Version', bank: 'Question bank', signs_n: 'signs'
    }
  };
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function L(o) { return o[lang] || o.en; }
  function nf(n) { return lang === 'ar' ? String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : String(n); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // ---------------- icons ----------------
  var IC = {
    home: '<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>',
    learn: '<path d="M4 4h7a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4zM20 4h-6" /><path d="M20 4v14h-6"/>',
    practice: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
    stats: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
    more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
    sign: '<path d="M12 3 21 20H3z"/><path d="M12 10v4M12 17v.5"/>',
    light: '<rect x="8" y="2" width="8" height="20" rx="3"/><circle cx="12" cy="7" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="17" r="1.4"/>',
    speed: '<path d="M3 17a9 9 0 1 1 18 0"/><path d="m12 17 4-6"/>',
    junction: '<path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
    overtake: '<path d="M3 17h10M3 7h18M17 3l4 4-4 4M13 17l4-4 4 4"/>',
    lane: '<path d="M7 3 4 21M17 3l3 18M12 4v3M12 11v3M12 18v3"/>',
    park: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 17V8h3a2.5 2.5 0 0 1 0 5h-3"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.500-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    car: '<path d="M4 16v-4l2-5h12l2 5v4zM4 16v2M20 16v2"/><circle cx="8" cy="13" r=".8"/><circle cx="16" cy="13" r=".8"/>',
    star: '<path d="m12 3 2.800 5.800 6.200.9-4.500 4.400 1.100 6.200L12 17.300 6.400 20.300l1.100-6.200L3 9.700l6.200-.9z"/>',
    check: '<path d="m5 12 5 5 9-10"/>'
  };
  function icon(n, fill) { return '<svg viewBox="0 0 24 24" fill="' + (fill ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>'; }
  function art(signId, label) { var s = SIGN[signId]; return '<div class="art" role="img" aria-label="' + esc(label || L(s)) + '">' + s.art + '</div>'; }

  // ---------------- helpers ----------------
  function persist() { Core.save(window.localStorage, state); }
  function now() { return Date.now(); }
  function toast(msg) {
    var el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = msg; document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }
  function applyPrefs() {
    var h = document.documentElement;
    h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
    h.setAttribute('data-theme', state.settings.theme); h.setAttribute('data-size', state.settings.size);
    document.getElementById('lang-btn').textContent = lang === 'ar' ? 'English' : 'العربية';
    document.getElementById('brand-name').textContent = lang === 'ar' ? 'رخصة' : 'Rokhsa';
    document.getElementById('brand-sub').textContent = lang === 'ar' ? 'Rokhsa' : 'رخصة';
    document.title = lang === 'ar' ? 'رخصة | تدريب على الاختبار النظري لرخصة القيادة' : 'Rokhsa | Egyptian driving theory practice';
  }
  function route() {
    var h = (location.hash || '#/home').replace(/^#\/?/, '');
    return h.split('?')[0] || 'home';
  }
  function go(r) { if (location.hash === '#/' + r) render(); else location.hash = '#/' + r; }

  // ---------------- views ----------------
  function tabs() {
    var r = route(), cur = ({ quiz: 'practice', results: 'practice' })[r] || r;
    var items = [['home', 'tab_home'], ['learn', 'tab_learn'], ['practice', 'tab_practice'], ['stats', 'tab_stats'], ['more', 'tab_more']];
    document.getElementById('tabbar').innerHTML = items.map(function (i) {
      return '<a class="tab" href="#/' + i[0] + '"' + (cur === i[0] ? ' aria-current="page"' : '') + '>' + icon(i[0]) + '<span>' + t(i[1]) + '</span></a>';
    }).join('');
  }

  function gauge(pct) {
    var ang = -90 + pct * 1.8, rad = (ang - 90) * Math.PI / 180; // needle from centre (110,110)
    var x = 110 + 74 * Math.cos(rad), y = 110 + 74 * Math.sin(rad);
    return '<svg class="gauge" viewBox="0 0 220 140" role="img" aria-label="' + esc(t('ready') + ' ' + nf(pct) + '%') + '">' +
      '<path d="M20 110 A90 90 0 0 1 77 27" fill="none" stroke="#d33a2c" stroke-width="16"/>' +
      '<path d="M77 27 A90 90 0 0 1 143 27" fill="none" stroke="#f2b705" stroke-width="16"/>' +
      '<path d="M143 27 A90 90 0 0 1 200 110" fill="none" stroke="#1f9d55" stroke-width="16"/>' +
      '<line x1="110" y1="110" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="110" cy="110" r="9" fill="#f2b705" stroke="#1c2027" stroke-width="3"/>' +
      '<text x="110" y="136" text-anchor="middle" font-size="22" direction="ltr">' + nf(pct) + '%</text></svg>';
  }
  function road(pct, car) {
    pct = Math.max(0, Math.min(100, pct));
    return '<div class="road" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(pct) + '"><i style="inline-size:' + pct + '%"></i>' + (car ? '<em style="inset-inline-start:' + Math.max(4, Math.min(96, pct)) + '%"><svg viewBox="0 0 46 24" width="26" height="14" aria-hidden="true"><path d="M1 18 L1 11 Q1 8 4 8 L8 8 L13 2 Q14 1 16 1 L29 1 Q31 1 33 3 L37 8 L42 8 Q45 8 45 11 L45 18 Z" fill="#f2b705" stroke="#1c2027" stroke-width="1.5"/><circle cx="12" cy="19" r="4.5" fill="#1c2027" stroke="#fff" stroke-width="1.2"/><circle cx="35" cy="19" r="4.5" fill="#1c2027" stroke="#fff" stroke-width="1.2"/></svg></em>' : '') + '</div>';
  }

  function vHome() {
    var rd = Core.readiness(state, BANK), td = Core.todayCount(state, now()), goal = state.settings.goal, st = Core.streak(state, now());
    var ts = Core.topicStats(state, BANK);
    var tp = Q.topics.map(function (tp0) {
      var s = ts[tp0.id] || { total: 0, mastered: 0 };
      return '<button class="topic" data-act="topic" data-topic="' + tp0.id + '"><span class="ic">' + icon(tp0.icon) + '</span><span class="t"><b>' + L(tp0) + '</b><span class="muted" style="font-size:.82rem">' + nf(s.mastered) + ' ' + t('of') + ' ' + nf(s.total) + ' ' + t('mastered') + '</span><div class="mini"><i style="inline-size:' + (s.total ? s.mastered / s.total * 100 : 0) + '%"></i></div></span></button>';
    }).join('');
    return '<div class="stack">' +
      '<section class="card hero"><div><h1>' + t('hero_h') + '</h1><p>' + t('hero_p') + '</p><div class="btns"><button class="btn" data-act="smart">' + icon('practice') + t('smart') + '</button><button class="btn alt" data-act="exam">' + icon('shield') + t('exam') + '</button></div></div><div aria-label="' + t('ready_h') + '">' + gauge(rd) + '<p style="text-align:center;font-size:.8rem;margin:0;color:#cfd5df">' + t('ready_d') + '</p></div></section>' +
      '<section class="card"><div class="stats"><div class="stat"><b>' + nf(st) + '</b><span>' + t('streak') + '</span></div><div class="stat"><b>' + nf(td) + '/' + nf(goal) + '</b><span>' + t('today') + '</span></div><div class="stat"><b>' + nf(BANK.length) + '</b><span>' + t('bank') + '</span></div></div><div style="margin-block-start:.8rem">' + road(Math.min(100, td / goal * 100), true) + '</div></section>' +
      '<section><h2>' + t('topics') + '</h2><div class="grid g2">' + tp + '</div></section>' +
      '<div class="notice"><span aria-hidden="true">⚠️</span><span><b>' + t('disc_t') + ':</b> ' + t('disc') + '</span></div></div>';
  }

  function vLearn() {
    var seg = '<div class="seg" role="group"><button data-act="seg" data-v="signs" aria-pressed="' + (learnUI.seg === 'signs') + '">' + t('seg_signs') + '</button><button data-act="seg" data-v="rules" aria-pressed="' + (learnUI.seg === 'rules') + '">' + t('seg_rules') + '</button></div>';
    var body = '';
    if (learnUI.seg === 'signs') {
      var q = learnUI.q.trim().toLowerCase();
      var list = S.signs.filter(function (s) {
        return (learnUI.cat === 'all' || s.cat === learnUI.cat) && (!q || (s.ar + ' ' + s.en + ' ' + s.m_ar + ' ' + s.m_en).toLowerCase().indexOf(q) >= 0);
      });
      var chips = '<button class="chip" data-act="cat" data-v="all" aria-pressed="' + (learnUI.cat === 'all') + '">' + t('all') + '</button>' + S.categories.map(function (c) { return '<button class="chip" data-act="cat" data-v="' + c.id + '" aria-pressed="' + (learnUI.cat === c.id) + '">' + L(c) + '</button>'; }).join('');
      body = '<input class="search" id="sign-search" type="search" placeholder="' + esc(t('search')) + '" value="' + esc(learnUI.q) + '" aria-label="' + esc(t('search')) + '"><div class="chips">' + chips + '</div>' +
        (list.length ? '<div class="grid g3">' + list.map(function (s) { return '<button class="signcard" data-act="sign" data-id="' + s.id + '">' + art(s.id) + '<b>' + esc(L(s)) + '</b></button>'; }).join('') + '</div>' : '<p class="empty">' + t('none_found') + '</p>') +
        '<p class="muted" style="font-size:.82rem;margin-block-start:1rem">' + t('sign_note') + '</p>';
    } else {
      body = '<div class="stack">' +
        '<section class="card"><h2>' + t('r_speed') + '</h2>' +
        [['r_city', 60], ['r_res', 40], ['r_hw_car', 90], ['r_hw_bus', 80], ['r_hw_goods', 70]].map(function (r) { return '<div class="speedrow"><span>' + t(r[0]) + '</span><b>' + nf(r[1]) + ' ' + (lang === 'ar' ? 'كم/س' : 'km/h') + '</b></div>'; }).join('') +
        '<p class="muted" style="font-size:.85rem;margin-block-start:.6rem">' + t('r_speed_note') + '</p></section>' +
        '<section class="card"><h2>' + t('r_lights') + '</h2>' +
        [['r', '', 'l_red'], ['a', '', 'l_amber'], ['g', '', 'l_green'], ['a', ' blink', 'l_ambf'], ['r', ' blink', 'l_redf']].map(function (r) { return '<div class="lightrow"><span class="lamp ' + r[0] + r[1] + '"></span><span>' + t(r[2]) + '</span></div>'; }).join('') + '</section>' +
        '<section class="card"><h2>' + t('r_key') + '</h2>' +
        [['k_belt', 4], ['k_child', 5], ['k_right', 56], ['k_over', 38], ['k_junc', 58], ['k_rail', 11], ['k_emerg', 7]].map(function (r) { return '<div class="rule"><span class="n">' + t('art') + ' ' + nf(r[1]) + '</span><span>' + t(r[0]) + '</span></div>'; }).join('') + '</section>' +
        '<section class="card"><h2>' + t('r_dist') + '</h2>' +
        [['d_park', 64], ['d_tri', 63], ['d_tyre', 133], ['d_age', 5]].map(function (r) { return '<div class="rule"><span class="n">' + t('art') + ' ' + nf(r[1]) + '</span><span>' + t(r[0]) + '</span></div>'; }).join('') + '</section>' +
        '<p class="muted" style="font-size:.82rem">' + t('src_note') + '</p></div>';
    }
    return '<div class="stack"><h1>' + t('learn_h') + '</h1>' + seg + body + '</div>';
  }

  function vPractice() {
    var mi = Core.mistakes(state, BANK).length, mk = BANK.filter(function (q) { return state.marks[q.id]; }).length;
    var counts = [10, 20, 30].map(function (n) { return '<button class="chip" data-act="count" data-v="' + n + '" aria-pressed="' + (pracUI.count === n) + '">' + nf(n) + '</button>'; }).join('');
    function mode(act, ic, title, desc, extra) {
      return '<button class="topic" data-act="' + act + '"><span class="ic">' + icon(ic) + '</span><span class="t"><b>' + title + '</b><span class="muted" style="font-size:.85rem">' + desc + '</span></span>' + (extra || '') + '</button>';
    }
    var topics = Q.topics.map(function (tp) { return '<button class="chip" data-act="topic" data-topic="' + tp.id + '">' + L(tp) + '</button>'; }).join('');
    return '<div class="stack"><h1>' + t('prac_h') + '</h1>' +
      '<div class="card"><label class="f">' + t('count') + '</label><div class="chips" style="padding:0">' + counts + '</div></div>' +
      '<h2>' + t('prac_mode') + '</h2><div class="grid g2">' +
      mode('smart', 'practice', t('smart'), t('smart_d')) +
      mode('exam', 'shield', t('exam'), t('exam_d')) +
      mode('signs', 'sign', t('signs_m'), t('signs_d')) +
      mode('mistakes', 'star', t('mistakes_m'), t('mistakes_d'), '<span class="pill ' + (mi ? 'stop' : '') + '">' + nf(mi) + '</span>') +
      mode('marked', 'star', t('marked_m'), t('marked_d'), '<span class="pill paint">' + nf(mk) + '</span>') + '</div>' +
      '<h2>' + t('by_topic') + '</h2><div class="chips" style="flex-wrap:wrap">' + topics + '</div>' +
      '<p class="muted" style="font-size:.85rem">' + t('exam_note') + '</p></div>';
  }

  function vQuiz() {
    if (!session) return '<div class="empty">…</div>';
    var s = session, q = s.items[s.i], total = s.items.length, ans = s.answers[s.i];
    var isImg = q.kind === 'sign-pick';
    var done = ans !== undefined && ans !== null;
    var showFb = s.mode !== 'exam' && done;
    var keys = ['A', 'B', 'C', 'D'];
    var opts = q.opts.map(function (o, i) {
      var cls = 'opt' + (isImg ? ' imgbtn' : '');
      if (showFb) { if (i === q.answer) cls += ' ok'; else if (i === ans) cls += ' bad'; }
      else if (s.mode === 'exam' && ans === i) cls += ' sel';
      var inner = isImg ? art(o.signId, (lang === 'ar' ? 'علامة ' : 'Sign ') + keys[i]) : '<span>' + esc(L(o)) + '</span>';
      return '<button class="' + cls + '" data-act="opt" data-i="' + i + '"' + (showFb ? ' disabled' : '') + ' aria-pressed="' + (ans === i) + '"><span class="k">' + keys[i] + '</span>' + inner + '</button>';
    }).join('');
    var fb = '';
    if (showFb) {
      var ok = ans === q.answer;
      fb = '<div class="fb ' + (ok ? 'ok' : 'bad') + '" role="status" aria-live="polite"><b class="t">' + (ok ? '✓ ' + t('right') : '✗ ' + t('wrong')) + '</b>' +
        (ok ? '' : '<div>' + t('correct_is') + ' <b>' + esc(L(q.opts[q.answer])) + '</b></div>') + '<div>' + esc(L(q.why)) + '</div>' +
        (q.art ? '<div class="src">' + t('art') + ' ' + nf(q.art) + ' · ' + esc(L(Q.SOURCES[q.src])) + '</div>' : '') + '</div>';
    }
    var last = s.i === total - 1;
    var nextTxt = last ? t('finish') : t('next');
    var marked = !!state.marks[q.id];
    var timer = s.mode === 'exam' ? '<span class="timer" id="timer" aria-live="off">' + fmtTime(s.endAt - now()) + '</span>' : '';
    return '<div class="stack"><div class="qhead"><button class="btn alt" style="min-block-size:40px;padding:.2rem .8rem" data-act="quit">' + t('quit') + '</button>' + road((s.i + (done ? 1 : 0)) / total * 100, true) + '<span class="count">' + nf(s.i + 1) + '/' + nf(total) + '</span>' + timer + '</div>' +
      '<section class="card qcard"><div class="row" style="justify-content:space-between;margin-block-end:.5rem"><span class="pill">' + L(TOPIC[q.topic]) + '</span><button class="star" data-act="mark" aria-pressed="' + marked + '" aria-label="' + esc(t('mark')) + '">' + icon('star', marked) + '</button></div>' +
      (q.kind === 'sign-id' ? '<div class="qsign">' + art(q.sign, lang === 'ar' ? 'علامة مرور' : 'A road sign') + '</div>' : '') +
      '<div class="qtext" id="qtext">' + esc(L(q.q)) + '</div><div class="opts' + (isImg ? ' imgs' : '') + '" role="group" aria-labelledby="qtext">' + opts + '</div>' + fb +
      '<div class="qfoot"><button class="btn dark" data-act="next"' + (done ? '' : ' disabled') + '>' + nextTxt + '</button></div></section></div>';
  }
  function fmtTime(ms) { var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60); return nf(m) + ':' + nf(String(s % 60).padStart(2, '0')); }

  function vResults() {
    var r = state.lastResult;
    if (!r) return '<div class="empty">' + t('st_none') + '</div>';
    var pct = Math.round(r.ok / r.n * 100), g = Core.grade(r.ok, r.n), C = 2 * Math.PI * 54;
    var wrong = r.detail.filter(function (d) { return !d.ok; });
    var ring = '<svg class="scorering" viewBox="0 0 140 140" role="img" aria-label="' + pct + '%"><circle cx="70" cy="70" r="54" fill="none" stroke="#8884" stroke-width="14"/><circle cx="70" cy="70" r="54" fill="none" stroke="' + (g.pass ? '#1a8f4d' : '#c9362a') + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + (C * pct / 100).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 70 70)"/><text x="70" y="78" text-anchor="middle" font-size="28">' + nf(r.ok) + '/' + nf(r.n) + '</text></svg>';
    var rev = r.detail.map(function (d) {
      var q = BANK.find(function (x) { return x.id === d.id; }); if (!q) return '';
      var pq = Core.prepare(q, CTX, Core.mulberry(1));
      var correctTxt = q.kind === 'sign-pick' ? L(SIGN[q.sign]) : q.kind === 'sign-id' ? L(SIGN[q.sign]) : L(q.opts[q.a]);
      var yourTxt = d.pick === null ? t('skipped') : d.pickText;
      return '<div class="rev">' + (q.kind !== 'text' ? art(q.sign) : '') + '<b>' + esc(L(q.q)) + '</b><div class="a ' + (d.ok ? 'ok' : 'bad') + '">' + (d.ok ? '✓ ' : '✗ ') + t('your') + ': ' + esc(yourTxt) + '</div>' + (d.ok ? '' : '<div class="a">' + t('correct_is') + ' <b>' + esc(correctTxt) + '</b></div>') + '<div class="muted" style="font-size:.88rem">' + esc(L(q.why)) + '</div></div>';
    }).join('');
    return '<div class="stack"><h1>' + t('res_h') + '</h1><section class="card" style="text-align:center">' + ring +
      '<h2 style="margin-block-start:.6rem"><span class="pill ' + (g.pass ? 'go' : 'stop') + '">' + (g.pass ? t('pass_practice') : t('fail_practice')) + '</span></h2><p class="muted" style="font-size:.85rem">' + t('pass_note') + '</p>' +
      (r.timeUp ? '<p><b>' + t('time_up') + '</b></p>' : '') +
      '<div class="row" style="justify-content:center"><button class="btn" data-act="again">' + t('retry') + '</button>' + (wrong.length ? '<button class="btn alt" data-act="retry-wrong">' + t('retry_m') + '</button>' : '') + '<a class="btn alt" href="#/home">' + t('home') + '</a></div></section>' +
      '<section class="card"><h2>' + t('review') + '</h2>' + rev + '</section></div>';
  }

  function vStats() {
    var rd = Core.readiness(state, BANK), ts = Core.topicStats(state, BANK), n = 0, right = 0;
    Object.keys(state.cards).forEach(function (k) { n += state.cards[k].right + state.cards[k].wrong; right += state.cards[k].right; });
    if (!n) return '<div class="stack"><h1>' + t('st_h') + '</h1><div class="card empty">' + t('st_none') + '</div><button class="btn" data-act="smart">' + t('smart') + '</button></div>';
    var rows = Q.topics.map(function (tp) {
      var s = ts[tp.id] || { total: 0, seen: 0, mastered: 0, right: 0, wrong: 0 }, a = s.right + s.wrong;
      return '<div class="trow"><b>' + L(tp) + '</b><span class="muted">' + nf(s.mastered) + '/' + nf(s.total) + (a ? ' · ' + nf(Math.round(s.right / a * 100)) + '%' : '') + '</span>' + road(s.total ? s.mastered / s.total * 100 : 0) + '</div>';
    }).join('');
    var days = [], mx = 1, i;
    for (i = 13; i >= 0; i--) { var k = Core.dayKey(now() - i * Core.DAY), d = state.days[k] || { n: 0, ok: 0 }; days.push({ k: k, d: d }); mx = Math.max(mx, d.n); }
    var bars = '<div class="bars" role="img" aria-label="' + t('st_days') + '">' + days.map(function (x) { return '<div style="block-size:' + Math.max(4, x.d.n / mx * 100) + '%"><i style="block-size:' + (x.d.n ? x.d.ok / x.d.n * 100 : 0) + '%"></i></div>'; }).join('') + '</div><div class="bars-l">' + days.map(function (x) { return '<span>' + nf(+x.k.slice(8)) + '</span>'; }).join('') + '</div>';
    var modeName = { smart: 'mode_smart', exam: 'mode_exam', topic: 'mode_topic', mistakes: 'mode_mistakes', marked: 'mode_marked', signs: 'mode_signs' };
    var hist = state.history.slice(0, 8).map(function (h) {
      var d = new Date(h.at);
      return '<div class="hrow"><span>' + t(modeName[h.mode] || 'mode_smart') + ' · ' + d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short' }) + '</span><b>' + nf(h.ok) + '/' + nf(h.n) + '</b></div>';
    }).join('') || '<p class="muted">—</p>';
    return '<div class="stack"><h1>' + t('st_h') + '</h1><section class="card stats"><div class="stat"><b>' + nf(rd) + '%</b><span>' + t('st_ready') + '</span></div><div class="stat"><b>' + nf(n) + '</b><span>' + t('total_ans') + '</span></div><div class="stat"><b>' + nf(Math.round(right / n * 100)) + '%</b><span>' + t('acc') + '</span></div></section>' +
      '<section class="card"><h2>' + t('st_topics') + '</h2>' + rows + '</section><section class="card"><h2>' + t('st_days') + '</h2>' + bars + '</section><section class="card"><h2>' + t('st_hist') + '</h2>' + hist + '</section></div>';
  }

  function vMore() {
    var st = state.settings;
    function seg(name, val, items) { return '<div class="seg" role="group">' + items.map(function (i) { return '<button data-act="set" data-k="' + name + '" data-v="' + i[0] + '" aria-pressed="' + (val === i[0]) + '">' + i[1] + '</button>'; }).join('') + '</div>'; }
    return '<div class="stack"><h1>' + t('more_h') + '</h1>' +
      '<section class="card stack"><h2>' + t('set') + '</h2>' +
      '<div><label class="f">' + t('s_lang') + '</label>' + seg('lang', lang, [['ar', 'العربية'], ['en', 'English']]) + '</div>' +
      '<div><label class="f">' + t('s_theme') + '</label>' + seg('theme', st.theme, [['auto', t('th_auto')], ['light', t('th_light')], ['dark', t('th_dark')]]) + '</div>' +
      '<div><label class="f">' + t('s_size') + '</label>' + seg('size', st.size, [['s', t('sz_s')], ['m', t('sz_m')], ['l', t('sz_l')]]) + '</div>' +
      '<div><label class="f" for="goal">' + t('s_goal') + '</label><input id="goal" type="number" min="1" max="100" value="' + st.goal + '"></div></section>' +
      '<section class="card stack"><h2>' + t('data') + '</h2><p>' + t('data_d') + '</p><div class="row"><button class="btn alt" data-act="export">' + t('exp') + '</button><label class="btn alt" for="imp" style="cursor:pointer">' + t('imp') + '</label><input id="imp" class="sr" type="file" accept="application/json,.json"><button class="btn danger" data-act="reset">' + t('reset') + '</button></div></section>' +
      '<section class="card"><h2>' + t('lim_h') + '</h2><ul style="margin:0;padding-inline-start:1.2rem"><li>' + t('lim1') + '</li><li>' + t('lim2') + '</li><li>' + t('lim3') + '</li><li>' + t('lim4') + '</li></ul></section>' +
      '<section class="card"><h2>' + t('src_h') + '</h2><p>' + t('src1') + '<br><a href="https://alhasswalawfirm.com/law-library/decree-1613-2008" target="_blank" rel="noopener">' + t('src_link') + '</a></p></section>' +
      '<section class="card"><h2>' + t('about') + '</h2><p>' + t('about_p') + '</p><p class="muted" style="font-size:.85rem">' + t('bank') + ': ' + nf(BANK.length) + ' · ' + nf(S.signs.length) + ' ' + t('signs_n') + ' · ' + t('ver') + ' 1.0</p></section>' +
      '<footer class="foot">MIT · <a href="https://github.com/yousefkhames/rokhsa" target="_blank" rel="noopener">github.com/yousefkhames/rokhsa</a></footer></div>';
  }

  // ---------------- session ----------------
  function startSession(opts) {
    var items = Core.pick(state, BANK, opts, now()).map(function (q) { return Core.prepare(q, CTX); });
    if (!items.length) { toast(opts.mode === 'marked' ? t('none_marked') : t('none_mist')); return; }
    session = { mode: opts.mode, topic: opts.topic || null, items: items, i: 0, answers: [], startedAt: now(), endAt: opts.mode === 'exam' ? now() + EXAM.minutes * 60000 : 0 };
    go('quiz'); startTimer();
  }
  function startTimer() {
    clearInterval(timerId); timerId = null;
    if (!session || session.mode !== 'exam') return;
    timerId = setInterval(function () {
      if (!session) { clearInterval(timerId); return; }
      var el = document.getElementById('timer'), left = session.endAt - now();
      if (el) { el.textContent = fmtTime(left); el.classList.toggle('low', left < 60000); }
      if (left <= 0) finish(true);
    }, 500);
  }
  function answer(i) {
    var s = session; if (!s || s.answers[s.i] === i) return;
    if (s.mode !== 'exam' && s.answers[s.i] != null) return;
    s.answers[s.i] = i;
    if (s.mode !== 'exam') { var q = s.items[s.i]; Core.record(state, q.id, i === q.answer, now()); persist(); }
    render(true);
  }
  function finish(timeUp) {
    if (!session) return;
    var s = session, ok = 0, detail = [];
    s.items.forEach(function (q, i) {
      var a = s.answers[i], good = a === q.answer;
      if (s.mode === 'exam') { if (a != null) Core.record(state, q.id, good, now()); else Core.record(state, q.id, false, now()); }
      if (good) ok++;
      detail.push({ id: q.id, ok: good, pick: a == null ? null : a, pickText: a == null ? '' : L(q.opts[a]) });
    });
    var res = { mode: s.mode, n: s.items.length, ok: ok, at: now(), detail: detail, timeUp: !!timeUp };
    state.lastResult = res;
    Core.addSession(state, { mode: s.mode, n: res.n, ok: ok, at: res.at });
    persist(); clearInterval(timerId); timerId = null; session = null;
    go('results');
  }
  function next() {
    var s = session; if (!s || s.answers[s.i] == null) return;
    if (s.i >= s.items.length - 1) finish(false); else { s.i++; render(); window.scrollTo(0, 0); }
  }

  // ---------------- render + events ----------------
  function render(keepScroll) {
    var r = route(), view = { home: vHome, learn: vLearn, practice: vPractice, quiz: vQuiz, results: vResults, stats: vStats, more: vMore }[r];
    if (!view) { r = 'home'; view = vHome; }
    if (r === 'quiz' && !session) { location.replace('#/practice'); return; }
    var y = window.scrollY;
    document.getElementById('app').innerHTML = view();
    tabs();
    if (keepScroll) window.scrollTo(0, y); else if (r !== 'quiz') window.scrollTo(0, 0);
  }
  function showSign(id) {
    var s = SIGN[id], bg = document.createElement('div');
    bg.className = 'modal-bg'; bg.setAttribute('role', 'dialog'); bg.setAttribute('aria-modal', 'true'); bg.setAttribute('aria-label', L(s));
    bg.innerHTML = '<div class="modal">' + art(id) + '<h2>' + esc(L(s)) + '</h2><p><span class="pill">' + L(CAT[s.cat]) + '</span></p><p>' + esc(lang === 'ar' ? s.m_ar : s.m_en) + '</p><button class="btn dark block" data-act="closem">' + t('close') + '</button></div>';
    bg.addEventListener('click', function (e) { if (e.target === bg || (e.target.closest && e.target.closest('[data-act="closem"]'))) { bg.remove(); } });
    document.body.appendChild(bg); bg.querySelector('button').focus();
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el || el.closest('.modal-bg')) return;
    var a = el.getAttribute('data-act');
    if (a === 'smart') startSession({ mode: 'smart', count: route() === 'practice' ? pracUI.count : 10 });
    else if (a === 'exam') startSession({ mode: 'exam', count: EXAM.count });
    else if (a === 'signs') startSession({ mode: 'topic', topic: 'signs', count: pracUI.count });
    else if (a === 'mistakes') startSession({ mode: 'mistakes', count: pracUI.count });
    else if (a === 'marked') startSession({ mode: 'marked', count: pracUI.count });
    else if (a === 'topic') startSession({ mode: 'topic', topic: el.getAttribute('data-topic'), count: route() === 'practice' ? pracUI.count : 10 });
    else if (a === 'count') { pracUI.count = +el.getAttribute('data-v'); render(true); }
    else if (a === 'seg') { learnUI.seg = el.getAttribute('data-v'); render(); }
    else if (a === 'cat') { learnUI.cat = el.getAttribute('data-v'); render(true); }
    else if (a === 'sign') showSign(el.getAttribute('data-id'));
    else if (a === 'opt') answer(+el.getAttribute('data-i'));
    else if (a === 'next') next();
    else if (a === 'mark') { var q = session.items[session.i]; if (state.marks[q.id]) delete state.marks[q.id]; else state.marks[q.id] = 1; persist(); render(true); }
    else if (a === 'quit') { if (confirm(t('quit_q'))) { clearInterval(timerId); session = null; go('practice'); } }
    else if (a === 'again') go('practice');
    else if (a === 'retry-wrong') {
      var ids = state.lastResult.detail.filter(function (d) { return !d.ok; }).map(function (d) { return d.id; });
      var items = BANK.filter(function (b) { return ids.indexOf(b.id) >= 0; });
      session = { mode: 'mistakes', items: Core.shuffle(items).map(function (b) { return Core.prepare(b, CTX); }), i: 0, answers: [], startedAt: now(), endAt: 0 };
      go('quiz');
    }
    else if (a === 'set') {
      var k = el.getAttribute('data-k'), v = el.getAttribute('data-v');
      if (k === 'lang') { lang = v; state.settings.lang = v; } else state.settings[k] = v;
      persist(); applyPrefs(); render(true);
    }
    else if (a === 'export') {
      var blob = new Blob([Core.exportJSON(state)], { type: 'application/json' }), u = URL.createObjectURL(blob), l = document.createElement('a');
      l.href = u; l.download = 'rokhsa-progress.json'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
    }
    else if (a === 'reset') { if (confirm(t('reset_q'))) { state = Core.freshState(); lang = (navigator.language || '').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en'; window.localStorage.removeItem(Core.STORE_KEY); applyPrefs(); render(); } }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'sign-search') { learnUI.q = e.target.value; var pos = e.target.selectionStart; render(true); var n = document.getElementById('sign-search'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) { /* ignore */ } }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'goal') { var v = Math.max(1, Math.min(100, Math.floor(+e.target.value) || 10)); state.settings.goal = v; persist(); e.target.value = v; }
    if (e.target.id === 'imp' && e.target.files[0]) {
      var fr = new FileReader();
      fr.onload = function () { try { state = Core.importJSON(String(fr.result)); persist(); if (state.settings.lang) lang = state.settings.lang; applyPrefs(); render(true); toast(t('imp_ok')); } catch (err) { toast(t('imp_bad')); } };
      fr.readAsText(e.target.files[0]);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var m = document.querySelector('.modal-bg'); if (m) m.remove(); return; }
    if (route() !== 'quiz' || !session || (e.target.matches && e.target.matches('input,select,textarea'))) return;
    var idx = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
    if (idx !== undefined && idx < session.items[session.i].opts.length) { answer(idx); e.preventDefault(); }
    else if ((e.key === 'Enter' || e.key === ' ') && session.answers[session.i] != null && !(e.target.matches && e.target.matches('button'))) { next(); e.preventDefault(); }
  });
  document.getElementById('lang-btn').addEventListener('click', function () { lang = lang === 'ar' ? 'en' : 'ar'; state.settings.lang = lang; persist(); applyPrefs(); render(true); });
  window.addEventListener('hashchange', function () { render(); document.getElementById('app').focus({ preventScroll: true }); });

  applyPrefs(); render();
  if ('serviceWorker' in navigator && /^https:|^http:\/\/localhost/.test(location.protocol + '//' + location.host) ) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  window.__rokhsa = { state: function () { return state; }, bank: BANK };
})();
