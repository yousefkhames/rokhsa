/* Rokhsa: road sign set. All artwork is drawn from scratch as SVG.
   Shapes and colours follow the international (Vienna convention) families
   that the Egyptian Traffic Law regulation points to in article 121. */
(function (root) {
  'use strict';
  var RED = '#cf2027', BLUE = '#0d5eaf', YEL = '#f6c400', INK = '#16181d';

  function svg(inner) {
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" focusable="false">' + inner + '</svg>';
  }
  function tri(inner) {
    return svg('<polygon points="50,7 95,87 5,87" fill="#fff" stroke="' + RED + '" stroke-width="9" stroke-linejoin="round"/>' + inner);
  }
  function ring(inner) {
    return svg('<circle cx="50" cy="50" r="43" fill="#fff" stroke="' + RED + '" stroke-width="10"/>' + inner);
  }
  function mand(inner) {
    return svg('<circle cx="50" cy="50" r="45" fill="' + BLUE + '" stroke="#fff" stroke-width="3"/>' + inner);
  }
  function info(inner) {
    return svg('<rect x="6" y="6" width="88" height="88" rx="10" fill="' + BLUE + '"/><rect x="10" y="10" width="80" height="80" rx="7" fill="none" stroke="#fff" stroke-width="2.5"/>' + inner);
  }
  function walker(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" fill="none"><circle cx="0" cy="-22" r="6" fill="' + INK + '" stroke="none"/><path d="M0 -13 L-2 6 M-2 6 L-10 24 M-2 6 L7 24 M0 -9 L-11 2 M0 -9 L10 -1"/></g>';
  }
  function car(x, y, color, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M0 14 L0 8 Q0 4 4 4 L8 4 L12 -3 Q13 -5 16 -5 L28 -5 Q31 -5 33 -3 L37 4 L42 4 Q46 4 46 8 L46 14 Z" fill="' + color + '"/><circle cx="11" cy="15" r="5" fill="' + INK + '"/><circle cx="35" cy="15" r="5" fill="' + INK + '"/></g>';
  }
  function slash() {
    return '<line x1="21" y1="79" x2="79" y2="21" stroke="' + RED + '" stroke-width="9" stroke-linecap="round"/>';
  }
  function arrowUp(x, y, rot, color, s) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + (s || 1) + ')"><path d="M-7 22 L-7 -4 L-17 -4 L0 -24 L17 -4 L7 -4 L7 22 Z" fill="' + color + '"/></g>';
  }
  function bang() {
    return '<rect x="46" y="34" width="8" height="26" rx="3" fill="' + INK + '"/><circle cx="50" cy="70" r="5" fill="' + INK + '"/>';
  }
  function num(n, fs) {
    return '<text x="50" y="' + (fs > 30 ? 63 : 61) + '" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="' + fs + '" fill="' + INK + '">' + n + '</text>';
  }

  var signs = [
    // ---------- priority ----------
    { id: 'stop', cat: 'priority', ar: 'قف', en: 'Stop',
      m_ar: 'قف تمامًا عند خط الوقوف، ولا تتحرك إلا بعد التأكد من أن الطريق آمن.',
      m_en: 'Come to a full stop at the stop line and move only when it is safe.',
      art: svg('<polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30" fill="' + RED + '" stroke="#fff" stroke-width="4"/><polygon points="31,11 69,11 89,31 89,69 69,89 31,89 11,69 11,31" fill="none" stroke="#fff" stroke-width="2"/><text x="50" y="52" text-anchor="middle" font-family="Tahoma, Arial, sans-serif" font-weight="800" font-size="26" fill="#fff">قف</text><text x="50" y="72" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="16" fill="#fff">STOP</text>') },
    { id: 'yield', cat: 'priority', ar: 'أعطِ الأولوية', en: 'Give way',
      m_ar: 'أبطئ وأعطِ الأولوية للمرور القادم من الطريق الرئيسي، وقف إذا لزم.',
      m_en: 'Slow down and give way to traffic on the road you are joining. Stop if needed.',
      art: svg('<polygon points="4,12 96,12 50,92" fill="#fff" stroke="' + RED + '" stroke-width="9" stroke-linejoin="round"/>') },
    { id: 'priority_road', cat: 'priority', ar: 'طريق ذو أولوية', en: 'Priority road',
      m_ar: 'أنت على طريق له الأولوية عند التقاطعات القادمة.',
      m_en: 'You are on a road that has priority at the junctions ahead.',
      art: svg('<polygon points="50,3 97,50 50,97 3,50" fill="#fff" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><polygon points="50,15 85,50 50,85 15,50" fill="' + YEL + '"/>') },
    { id: 'end_priority', cat: 'priority', ar: 'نهاية الطريق ذي الأولوية', en: 'End of priority road',
      m_ar: 'انتهت الأولوية التي كانت لك على هذا الطريق.',
      m_en: 'The priority you had on this road ends here.',
      art: svg('<polygon points="50,3 97,50 50,97 3,50" fill="#fff" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><polygon points="50,15 85,50 50,85 15,50" fill="' + YEL + '"/><line x1="22" y1="78" x2="78" y2="22" stroke="' + INK + '" stroke-width="7"/>') },

    // ---------- prohibition ----------
    { id: 'no_entry', cat: 'prohibition', ar: 'ممنوع الدخول', en: 'No entry',
      m_ar: 'ممنوع دخول المركبات من هذا الاتجاه.',
      m_en: 'Vehicles may not enter from this direction.',
      art: svg('<circle cx="50" cy="50" r="45" fill="' + RED + '" stroke="#fff" stroke-width="3"/><rect x="20" y="42" width="60" height="16" rx="3" fill="#fff"/>') },
    { id: 'speed_40', cat: 'prohibition', ar: 'الحد الأقصى للسرعة 40', en: 'Maximum speed 40',
      m_ar: 'لا تتجاوز 40 كم/س.', m_en: 'Do not exceed 40 km/h.',
      art: ring(num('40', 38)) },
    { id: 'speed_80', cat: 'prohibition', ar: 'الحد الأقصى للسرعة 80', en: 'Maximum speed 80',
      m_ar: 'لا تتجاوز 80 كم/س.', m_en: 'Do not exceed 80 km/h.',
      art: ring(num('80', 38)) },
    { id: 'no_overtaking', cat: 'prohibition', ar: 'ممنوع التجاوز', en: 'No overtaking',
      m_ar: 'ممنوع تخطي المركبات الأخرى في هذا الجزء من الطريق.',
      m_en: 'Overtaking other vehicles is not allowed on this stretch.',
      art: ring(car(11, 42, RED, 0.9) + car(48, 42, INK, 0.9)) },
    { id: 'no_uturn', cat: 'prohibition', ar: 'ممنوع الدوران للخلف', en: 'No U-turn',
      m_ar: 'ممنوع الدوران للرجوع في الاتجاه المعاكس.',
      m_en: 'Turning around to go back the other way is not allowed.',
      art: ring('<path d="M38 74 L38 40 Q38 26 50 26 Q62 26 62 40 L62 50" fill="none" stroke="' + INK + '" stroke-width="8"/><path d="M52 48 L62 62 L72 48 Z" fill="' + INK + '"/>') + '' },
    { id: 'no_left', cat: 'prohibition', ar: 'ممنوع الانعطاف يسارًا', en: 'No left turn',
      m_ar: 'ممنوع الانعطاف إلى اليسار عند التقاطع.',
      m_en: 'Turning left at the junction ahead is not allowed.',
      art: ring('<path d="M58 76 L58 48 Q58 40 50 40 L36 40" fill="none" stroke="' + INK + '" stroke-width="8"/><path d="M40 28 L24 40 L40 52 Z" fill="' + INK + '"/>') },
    { id: 'no_parking', cat: 'prohibition', ar: 'ممنوع الانتظار', en: 'No parking',
      m_ar: 'ممنوع ترك المركبة منتظرة (يسمح بالتوقف القصير للركوب أو النزول).',
      m_en: 'Parking is not allowed (a short stop to load or drop off is not parking).',
      art: svg('<circle cx="50" cy="50" r="45" fill="' + BLUE + '"/><circle cx="50" cy="50" r="38" fill="' + BLUE + '" stroke="' + RED + '" stroke-width="9"/><line x1="24" y1="76" x2="76" y2="24" stroke="' + RED + '" stroke-width="9"/>') },
    { id: 'no_stopping', cat: 'prohibition', ar: 'ممنوع الوقوف', en: 'No stopping',
      m_ar: 'ممنوع الوقوف بالمركبة حتى للحظات في هذا المكان.',
      m_en: 'You may not stop here at all, not even briefly.',
      art: svg('<circle cx="50" cy="50" r="45" fill="' + BLUE + '"/><circle cx="50" cy="50" r="38" fill="' + BLUE + '" stroke="' + RED + '" stroke-width="9"/><line x1="26" y1="74" x2="74" y2="26" stroke="' + RED + '" stroke-width="9"/><line x1="26" y1="26" x2="74" y2="74" stroke="' + RED + '" stroke-width="9"/>') },
    { id: 'no_pedestrians', cat: 'prohibition', ar: 'ممنوع مرور المشاة', en: 'No pedestrians',
      m_ar: 'ممنوع سير المشاة في هذا الطريق.', m_en: 'Pedestrians may not use this road.',
      art: ring(walker(50, 52, 0.8)) },

    // ---------- mandatory ----------
    { id: 'keep_right', cat: 'mandatory', ar: 'الزم اليمين', en: 'Keep right',
      m_ar: 'يجب المرور من الجهة اليمنى للعائق أو الجزيرة.',
      m_en: 'Pass the obstacle or island on its right side.',
      art: mand(arrowUp(50, 50, 135, '#fff', 1.25)) },
    { id: 'roundabout', cat: 'mandatory', ar: 'دوار إلزامي', en: 'Roundabout',
      m_ar: 'ادخل الدوار والزم اتجاه الدوران المحدد.',
      m_en: 'Enter the roundabout and follow the direction of circulation.',
      art: mand('<g fill="#fff"><path d="M50 24 A26 26 0 0 1 74 40 L82 36 L76 56 L62 44 L68 42 A18 18 0 0 0 50 32 Z"/><path d="M76 66 A26 26 0 0 1 50 76 L50 84 L36 72 L50 62 L50 68 A18 18 0 0 0 68 60 Z" transform="rotate(0)"/><path d="M26 62 A26 26 0 0 1 28 34 L20 30 L40 28 L38 44 L34 38 A18 18 0 0 0 32 58 Z"/></g>') },
    { id: 'min_speed_30', cat: 'mandatory', ar: 'الحد الأدنى للسرعة 30', en: 'Minimum speed 30',
      m_ar: 'يجب ألا تقل سرعتك عن 30 كم/س إن كانت الظروف تسمح.',
      m_en: 'Do not drive slower than 30 km/h where conditions allow.',
      art: mand('<text x="50" y="62" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="38" fill="#fff">30</text>') },
    { id: 'straight_only', cat: 'mandatory', ar: 'الزم الاتجاه للأمام', en: 'Straight ahead only',
      m_ar: 'يجب السير للأمام فقط.', m_en: 'You must go straight ahead only.',
      art: mand(arrowUp(50, 52, 0, '#fff', 1.35)) },

    // ---------- warning ----------
    { id: 'pedestrian_crossing_w', cat: 'warning', ar: 'تحذير: مكان عبور مشاة', en: 'Pedestrian crossing ahead',
      m_ar: 'انتبه: مكان عبور للمشاة أمامك، خفف السرعة.',
      m_en: 'Caution: a pedestrian crossing is ahead. Slow down.',
      art: tri(walker(52, 62, 0.6) + '<path d="M28 80 L72 80" stroke="' + INK + '" stroke-width="3"/>') },
    { id: 'children', cat: 'warning', ar: 'تحذير: أطفال / مدرسة', en: 'Children / school ahead',
      m_ar: 'انتبه: قد يعبر أطفال الطريق، خفف السرعة.',
      m_en: 'Caution: children may cross. Slow down.',
      art: tri(walker(42, 64, 0.56) + walker(62, 68, 0.38)) },
    { id: 'level_crossing', cat: 'warning', ar: 'تحذير: مزلقان سكة حديد', en: 'Level crossing ahead',
      m_ar: 'انتبه: تقاطع مع سكة حديد على نفس المستوى، استعد للتوقف.',
      m_en: 'Caution: a railway crosses the road at the same level. Be ready to stop.',
      art: tri('<rect x="26" y="52" width="48" height="6" fill="' + INK + '"/><rect x="26" y="64" width="48" height="6" fill="' + INK + '"/><line x1="34" y1="49" x2="34" y2="73" stroke="' + INK + '" stroke-width="3"/><line x1="50" y1="49" x2="50" y2="73" stroke="' + INK + '" stroke-width="3"/><line x1="66" y1="49" x2="66" y2="73" stroke="' + INK + '" stroke-width="3"/>') },
    { id: 'st_andrew', cat: 'priority', ar: 'صليب سانت أندروز (عند المزلقان)', en: "St Andrew's cross (at a level crossing)",
      m_ar: 'علامة عند المزلقان نفسه: للقطار الأولوية، فتأكد من خلو الخط قبل العبور.',
      m_en: 'Placed at the crossing itself: trains have priority. Check the line is clear before crossing.',
      art: svg('<g transform="rotate(45 50 50)"><rect x="4" y="34" width="92" height="32" rx="4" fill="#fff" stroke="' + RED + '" stroke-width="6"/></g><g transform="rotate(-45 50 50)"><rect x="4" y="34" width="92" height="32" rx="4" fill="#fff" stroke="' + RED + '" stroke-width="6"/></g><g transform="rotate(45 50 50)"><rect x="8" y="38" width="84" height="24" rx="2" fill="#fff"/></g>') },
    { id: 'curve_right', cat: 'warning', ar: 'تحذير: منعطف حاد لليمين', en: 'Sharp bend to the right',
      m_ar: 'منعطف خطر لليمين، خفف السرعة قبل المنعطف.',
      m_en: 'A dangerous bend to the right. Slow down before it.',
      art: tri('<path d="M42 80 L42 58 Q42 48 50 48 L58 48" fill="none" stroke="' + INK + '" stroke-width="8"/><path d="M54 36 L72 48 L54 60 Z" fill="' + INK + '"/>') },
    { id: 'curve_left', cat: 'warning', ar: 'تحذير: منعطف حاد لليسار', en: 'Sharp bend to the left',
      m_ar: 'منعطف خطر لليسار، خفف السرعة قبل المنعطف.',
      m_en: 'A dangerous bend to the left. Slow down before it.',
      art: tri('<path d="M58 80 L58 58 Q58 48 50 48 L42 48" fill="none" stroke="' + INK + '" stroke-width="8"/><path d="M46 36 L28 48 L46 60 Z" fill="' + INK + '"/>') },
    { id: 'narrows', cat: 'warning', ar: 'تحذير: الطريق يضيق', en: 'Road narrows',
      m_ar: 'عرض الطريق يقل أمامك، انتبه للمرور المقابل.',
      m_en: 'The road gets narrower ahead. Watch for oncoming traffic.',
      art: tri('<path d="M34 78 L42 56 L42 40 L34 22 M66 78 L58 56 L58 40 L66 22" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 4) scale(1 0.9)"/>') },
    { id: 'slippery', cat: 'warning', ar: 'تحذير: طريق زلق', en: 'Slippery road',
      m_ar: 'الطريق قد يكون زلقًا، خفف السرعة ولا تفرمل فجأة.',
      m_en: 'The road may be slippery. Slow down and avoid sudden braking.',
      art: tri(car(27, 56, INK, 0.95) + '<path d="M26 78 q8 -6 14 0 t14 0 t14 0" fill="none" stroke="' + INK + '" stroke-width="3"/>') },
    { id: 'animals', cat: 'warning', ar: 'تحذير: حيوانات على الطريق', en: 'Animals on the road',
      m_ar: 'قد تعبر حيوانات الطريق، خفف السرعة.',
      m_en: 'Animals may cross the road. Slow down.',
      art: tri('<g fill="' + INK + '"><ellipse cx="50" cy="60" rx="15" ry="8"/><rect x="36" y="62" width="4" height="14"/><rect x="60" y="62" width="4" height="14"/><circle cx="68" cy="50" r="6"/><path d="M64 44 L66 36 M70 44 L74 37" stroke="' + INK + '" stroke-width="3"/><rect x="62" y="52" width="9" height="4"/></g>') },
    { id: 'two_way', cat: 'warning', ar: 'تحذير: مرور في اتجاهين', en: 'Two-way traffic ahead',
      m_ar: 'الطريق أمامك يصبح باتجاهين، التزم جانبك.',
      m_en: 'Traffic will flow in both directions ahead. Keep to your side.',
      art: tri(arrowUp(41, 62, 0, INK, 0.9) + arrowUp(60, 56, 180, INK, 0.9)) },
    { id: 'signals_ahead', cat: 'warning', ar: 'تحذير: إشارة مرور أمامك', en: 'Traffic lights ahead',
      m_ar: 'توجد إشارة ضوئية أمامك، استعد للتوقف.',
      m_en: 'Traffic lights are ahead. Be ready to stop.',
      art: tri('<rect x="42" y="34" width="16" height="42" rx="5" fill="' + INK + '"/><circle cx="50" cy="43" r="4.2" fill="#e03131"/><circle cx="50" cy="55" r="4.2" fill="#f6c400"/><circle cx="50" cy="67" r="4.2" fill="#2f9e44"/>') },
    { id: 'roadworks', cat: 'warning', ar: 'تحذير: أعمال طريق', en: 'Roadworks',
      m_ar: 'توجد أعمال على الطريق، خفف السرعة واتبع التحويلات.',
      m_en: 'Roadworks ahead. Slow down and follow the diversions.',
      art: tri('<path d="M28 78 Q50 44 72 78 Z" fill="' + INK + '"/><circle cx="52" cy="46" r="5" fill="' + INK + '"/><path d="M52 50 L44 62 M52 52 L62 58 M62 58 L72 44" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" fill="none"/>') },
    { id: 'bump', cat: 'warning', ar: 'تحذير: مطب', en: 'Speed bump ahead',
      m_ar: 'يوجد مطب أمامك، خفف السرعة.', m_en: 'A speed bump is ahead. Slow down.',
      art: tri('<path d="M24 78 Q50 40 76 78 Z" fill="' + INK + '"/>') },
    { id: 'danger', cat: 'warning', ar: 'تحذير: خطر آخر', en: 'Other danger',
      m_ar: 'خطر غير مذكور بعلامة خاصة، انتبه وخفف السرعة.',
      m_en: 'A danger not covered by a specific sign. Be careful and slow down.',
      art: tri(bang()) },

    // ---------- information ----------
    { id: 'parking_info', cat: 'info', ar: 'مكان انتظار', en: 'Parking area',
      m_ar: 'مكان مخصص لانتظار المركبات.', m_en: 'A place where vehicles may park.',
      art: info('<text x="50" y="70" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="58" fill="#fff">P</text>') },
    { id: 'hospital', cat: 'info', ar: 'مستشفى', en: 'Hospital',
      m_ar: 'يوجد مستشفى قريب، ويمنع استعمال المنبه بالقرب منه.',
      m_en: 'A hospital is near. Horn use is banned near hospitals.',
      art: info('<text x="50" y="70" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="58" fill="#fff">H</text>') },
    { id: 'one_way', cat: 'info', ar: 'طريق اتجاه واحد', en: 'One-way road',
      m_ar: 'المرور في هذا الطريق في اتجاه واحد فقط (عكس الاتجاه ممنوع).',
      m_en: 'Traffic flows in one direction only. Driving against it is prohibited.',
      art: info(arrowUp(50, 52, 0, '#fff', 1.35)) },
    { id: 'pedestrian_crossing_i', cat: 'info', ar: 'مكان عبور مشاة', en: 'Pedestrian crossing',
      m_ar: 'هنا مكان مخصص لعبور المشاة، وللمشاة الأولوية عند عدم وجود إشارة أو رجل مرور.',
      m_en: 'A marked place for pedestrians to cross. Pedestrians have priority when no light or officer controls it.',
      art: info('<polygon points="50,18 80,76 20,76" fill="#fff"/>' + walker(50, 56, 0.5) + '<path d="M26 72 L74 72" stroke="' + INK + '" stroke-width="2.5"/>') },
    // ---------- added: more prohibition signs ----------
    { id: 'no_right', cat: 'prohibition', ar: 'ممنوع الانعطاف يمينًا', en: 'No right turn',
      m_ar: 'ممنوع الانعطاف إلى اليمين عند التقاطع.',
      m_en: 'Turning right at the junction ahead is not allowed.',
      art: ring('<path d="M42 76 L42 48 Q42 40 50 40 L64 40" fill="none" stroke="' + INK + '" stroke-width="8"/><path d="M60 28 L76 40 L60 52 Z" fill="' + INK + '"/>') },
    { id: 'no_horn', cat: 'prohibition', ar: 'ممنوع استعمال آلة التنبيه', en: 'No horn',
      m_ar: 'ممنوع استعمال آلة التنبيه (الكلاكس) في هذه المنطقة.',
      m_en: 'Do not sound the horn in this area.',
      art: ring('<path d="M26 44 L38 44 L54 32 L54 68 L38 56 L26 56 Z" fill="' + INK + '"/><path d="M62 42 Q70 50 62 58 M68 35 Q82 50 68 65" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + slash()) },
    { id: 'no_trucks', cat: 'prohibition', ar: 'ممنوع مرور الشاحنات', en: 'No trucks',
      m_ar: 'ممنوع دخول سيارات النقل (الشاحنات) من هذا الاتجاه.',
      m_en: 'Trucks may not enter this road.',
      art: ring('<g fill="' + INK + '"><rect x="22" y="38" width="34" height="20" rx="2"/><path d="M58 44 L70 44 L76 52 L76 58 L58 58 Z"/><circle cx="32" cy="62" r="5"/><circle cx="48" cy="62" r="5"/><circle cx="68" cy="62" r="5"/></g>') },
    { id: 'no_vehicles', cat: 'prohibition', ar: 'ممنوع مرور جميع المركبات', en: 'No vehicles',
      m_ar: 'الطريق مغلق أمام جميع المركبات في الاتجاهين.',
      m_en: 'The road is closed to all vehicles in both directions.',
      art: svg('<circle cx="50" cy="50" r="43" fill="#fff" stroke="' + RED + '" stroke-width="10"/>') },
    { id: 'speed_60', cat: 'prohibition', ar: 'الحد الأقصى للسرعة 60', en: 'Maximum speed 60',
      m_ar: 'لا تتجاوز 60 كم/س.', m_en: 'Do not exceed 60 km/h.',
      art: ring(num('60', 38)) },
    { id: 'speed_100', cat: 'prohibition', ar: 'الحد الأقصى للسرعة 100', en: 'Maximum speed 100',
      m_ar: 'لا تتجاوز 100 كم/س.', m_en: 'Do not exceed 100 km/h.',
      art: ring(num('100', 30)) },
    // ---------- added: more mandatory signs ----------
    { id: 'keep_left', cat: 'mandatory', ar: 'الزم اليسار', en: 'Keep left',
      m_ar: 'يجب المرور من الجهة اليسرى للعائق أو الجزيرة.',
      m_en: 'Pass the obstacle or island on its left side.',
      art: mand(arrowUp(50, 50, -135, '#fff', 1.25)) },
    { id: 'turn_right', cat: 'mandatory', ar: 'الزم الانعطاف يمينًا', en: 'Turn right ahead',
      m_ar: 'يجب الانعطاف إلى اليمين فقط.', m_en: 'You must turn right.',
      art: mand(arrowUp(50, 50, 90, '#fff', 1.3)) },
    { id: 'turn_left', cat: 'mandatory', ar: 'الزم الانعطاف يسارًا', en: 'Turn left ahead',
      m_ar: 'يجب الانعطاف إلى اليسار فقط.', m_en: 'You must turn left.',
      art: mand(arrowUp(50, 50, -90, '#fff', 1.3)) },
    // ---------- added: more warning signs ----------
    { id: 'crossroads', cat: 'warning', ar: 'تحذير: تقاطع طرق', en: 'Crossroads ahead',
      m_ar: 'تقاطع طرق أمامك. خفف السرعة وانتبه للأولوية.',
      m_en: 'A crossroads is ahead. Slow down and check who has priority.',
      art: tri('<path d="M50 34 L50 78 M28 58 L72 58" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>') },
    { id: 'roundabout_ahead', cat: 'warning', ar: 'تحذير: دوار أمامك', en: 'Roundabout ahead',
      m_ar: 'دوار أمامك. خفف السرعة وأعطِ الأولوية لمن داخل الدوار.',
      m_en: 'A roundabout is ahead. Slow down and give way to traffic already in it.',
      art: tri('<circle cx="50" cy="58" r="13" fill="none" stroke="' + INK + '" stroke-width="5"/><path d="M60 42 L68 52 L54 52 Z" fill="' + INK + '"/>') },
    { id: 'double_bend', cat: 'warning', ar: 'تحذير: منعطفان متتاليان', en: 'Double bend',
      m_ar: 'منعطفان متتاليان أمامك. خفف السرعة والزم حارتك.',
      m_en: 'Two bends in a row ahead. Slow down and stay in your lane.',
      art: tri('<path d="M42 80 L42 64 L58 54 L58 38" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/><path d="M50 36 L58 24 L66 36 Z" fill="' + INK + '"/>') },
    { id: 'steep_descent', cat: 'warning', ar: 'تحذير: منحدر هابط', en: 'Steep descent',
      m_ar: 'منحدر شديد أمامك. استخدم تعشيقة منخفضة ولا تعتمد على الفرامل وحدها.',
      m_en: 'A steep downhill is ahead. Use a lower gear and do not rely on the brakes alone.',
      art: tri('<path d="M26 54 L74 74 L26 74 Z" fill="' + INK + '"/>') },
    { id: 'steep_ascent', cat: 'warning', ar: 'تحذير: منحدر صاعد', en: 'Steep ascent',
      m_ar: 'طلوع شديد أمامك. استخدم تعشيقة مناسبة وحافظ على المسافة.',
      m_en: 'A steep uphill is ahead. Pick a suitable gear and keep your distance.',
      art: tri('<path d="M74 54 L26 74 L74 74 Z" fill="' + INK + '"/>') },
    { id: 'uneven', cat: 'warning', ar: 'تحذير: طريق غير مستو', en: 'Uneven road',
      m_ar: 'سطح الطريق غير مستو أمامك. خفف السرعة.',
      m_en: 'The road surface is uneven ahead. Slow down.',
      art: tri('<path d="M24 70 Q34 52 44 70 Q54 52 64 70 Q70 60 76 70" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>') },
    // ---------- added: information ----------
    { id: 'fuel', cat: 'info', ar: 'محطة وقود', en: 'Fuel station',
      m_ar: 'توجد محطة وقود قريبة.', m_en: 'There is a fuel station nearby.',
      art: info('<rect x="34" y="28" width="26" height="46" rx="3" fill="#fff"/><rect x="39" y="33" width="16" height="12" fill="' + BLUE + '"/><path d="M60 40 L68 46 L68 66" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="30" y="74" width="34" height="5" fill="#fff"/>') },
  ];

  var categories = [
    { id: 'priority', ar: 'الأولوية', en: 'Priority' },
    { id: 'prohibition', ar: 'المنع', en: 'Prohibition' },
    { id: 'mandatory', ar: 'الإلزام', en: 'Mandatory' },
    { id: 'warning', ar: 'التحذير', en: 'Warning' },
    { id: 'info', ar: 'الإرشاد', en: 'Information' }
  ];

  var api = { signs: signs, categories: categories };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.RokhsaSigns = api;
})(typeof window !== 'undefined' ? window : globalThis);
