/* Rokhsa: hand-written question bank.
   Every question carries a source key (see SOURCES) pointing to the article of the
   Executive Regulations of the Traffic Law (Ministry of Interior decree 1613/2008)
   it was written from. In each question the FIRST option is the correct one;
   the app shuffles options at run time. */
(function (root) {
  'use strict';

  var SOURCES = {
    reg: {
      ar: 'اللائحة التنفيذية لقانون المرور رقم 66 لسنة 1973 (قرار وزير الداخلية 1613 لسنة 2008) وتعديلاتها',
      en: 'Executive Regulations of Traffic Law no. 66/1973 (Interior Minister decree 1613/2008) and amendments'
    }
  };

  var topics = [
    { id: 'signs', ar: 'علامات المرور', en: 'Road signs', icon: 'sign' },
    { id: 'lights', ar: 'الإشارات الضوئية', en: 'Traffic lights', icon: 'light' },
    { id: 'speed', ar: 'السرعات', en: 'Speed', icon: 'speed' },
    { id: 'priority', ar: 'الأولوية والتقاطعات', en: 'Priority and junctions', icon: 'junction' },
    { id: 'overtaking', ar: 'التخطي (التجاوز)', en: 'Overtaking', icon: 'overtake' },
    { id: 'lines', ar: 'الخطوط والمسارات', en: 'Lines and lanes', icon: 'lane' },
    { id: 'parking', ar: 'الوقوف والانتظار', en: 'Stopping and parking', icon: 'park' },
    { id: 'safety', ar: 'السلامة والسلوك', en: 'Safety and conduct', icon: 'shield' },
    { id: 'vehicle', ar: 'المركبة', en: 'The vehicle', icon: 'car' }
  ];

  // Q(topic, article, [qAr, qEn], [[correctAr, correctEn], [wrongAr, wrongEn], ...], [whyAr, whyEn])
  var raw = [];
  function Q(topic, art, q, opts, why) { raw.push({ topic: topic, art: art, q: q, opts: opts, why: why }); }

  // ---------------- safety ----------------
  Q('safety', 4, ['وفقًا للائحة، من يجب أن يستخدم حزام الأمان أثناء السير؟', 'According to the regulation, who must use a seat belt while the car is moving?'],
    [['السائق ومن يجلس بجواره', 'The driver and the person seated next to them'], ['السائق فقط', 'The driver only'], ['كل الركاب في الطرق السريعة فقط', 'All passengers, but only on highways'], ['لا أحد، الحزام اختياري داخل المدن', 'Nobody: it is optional inside cities']],
    ['تنص المادة 4 على التزام قائد المركبة ومن يركب بجواره باستخدام حزام الأمان أثناء السير.', 'Article 4 requires the driver and the person riding beside them to use a seat belt while moving.']);
  Q('safety', 4, ['ما حكم استخدام التليفون أثناء القيادة؟', 'What does the regulation say about using a phone while driving?'],
    [['غير مسموح أثناء القيادة', 'It is not allowed while driving'], ['مسموح داخل المدن فقط', 'Allowed inside cities only'], ['مسموح بسماعة أو بدونها دائمًا', 'Always allowed'], ['مسموح عند الإشارة الحمراء فقط', 'Allowed at red lights only']],
    ['المادة 4 تنص على عدم استخدام التليفون أثناء القيادة.', 'Article 4 states that the phone must not be used while driving.']);
  Q('safety', 4, ['ماذا يجب أن يرتدي قائد الدراجة الآلية أثناء السير؟', 'What must a motorcycle rider wear while riding?'],
    [['غطاء رأس واقيًا (خوذة)', 'A protective helmet'], ['قفازات فقط', 'Gloves only'], ['سترة عاكسة فقط', 'A reflective vest only'], ['لا شيء إلزامي', 'Nothing is required']],
    ['المادة 4 تلزم مستخدم الدراجة الآلية بارتداء غطاء رأس واقٍ أثناء السير.', 'Article 4 requires the motorcycle user to wear a protective head cover while riding.']);
  Q('safety', 4, ['ما أول ما يلتزم به السائق قبل تحريك المركبة؟', 'What must a driver do before setting the vehicle in motion?'],
    [['الكشف على أجهزتها والتأكد من سلامتها وصلاحيتها للسير', 'Check its systems and make sure it is safe and fit to drive'], ['تشغيل الراديو', 'Switch on the radio'], ['رفع الصوت بالمنبه', 'Sound the horn'], ['لا شيء، يكفي الترخيص', 'Nothing: a valid licence is enough']],
    ['المادة 4: يلتزم كل قائد مركبة قبل تحركها بالكشف على جميع أجهزتها والتأكد من سلامتها.', 'Article 4: before moving off, every driver must check all the vehicle systems and make sure they are sound.']);
  Q('safety', 5, ['حتى أي سن لا يجوز أن يجلس الأطفال في المقاعد الأمامية؟', 'Up to which age must children not sit in the front seats?'],
    [['سبع سنوات', 'Seven years'], ['ثلاث سنوات', 'Three years'], ['اثنتا عشرة سنة', 'Twelve years'], ['ثمانية عشر عامًا', 'Eighteen years']],
    ['المادة 5 تلزم السائق بعدم جلوس الأطفال حتى سن سبع سنوات بالمقاعد الأمامية.', 'Article 5 requires the driver not to let children up to the age of seven sit in the front seats.']);
  Q('safety', 5, ['ماذا تقول اللائحة عن أنوار المركبة؟', 'What does the regulation say about the vehicle lights?'],
    [['يجب أن تكون جميع الأنوار صالحة للاستعمال', 'All lights must be in working order'], ['يكفي نور واحد في الأمام', 'One front light is enough'], ['يمكن الاستغناء عنها نهارًا', 'They can be skipped during the day'], ['لا تُذكر في اللائحة', 'They are not mentioned']],
    ['المادة 5 تنص على أن تكون جميع أنوار المركبة صالحة للاستعمال.', 'Article 5 states that all the vehicle lights must be usable.']);
  Q('safety', 12, ['متى يجوز استعمال المنبه؟', 'When may the horn be used?'],
    [['عند الضرورة لتنبيه مستعملي الطريق إلى خطر أو اقتراب المركبة', 'When necessary, to warn road users of danger or of your approach'], ['باستمرار لتسريع المرور', 'Continuously, to speed traffic up'], ['للتحية فقط', 'To greet friends only'], ['عند كل تقاطع بلا استثناء', 'At every junction, without exception']],
    ['المادة 12: لا يجوز استعمال أجهزة التنبيه إلا في حالة الضرورة.', 'Article 12: warning devices may only be used when necessary.']);
  Q('safety', 13, ['أين يحظر استعمال المنبه بصفة خاصة؟', 'Where is horn use specifically banned?'],
    [['بالقرب من المستشفيات أو المدارس', 'Near hospitals or schools'], ['على الطرق الصحراوية', 'On desert roads'], ['عند مخرج الطريق السريع', 'At a motorway exit'], ['في المواقف المفتوحة فقط', 'In open car parks only']],
    ['المادة 13 تحظر المنبه بالقرب من المستشفيات والمدارس، وفي المناطق المأهولة من منتصف الليل حتى السادسة صباحًا، وأثناء وقوف المركبة.', 'Article 13 bans the horn near hospitals and schools, in populated areas from midnight to 6 a.m., and while the vehicle is stationary.']);
  Q('safety', 13, ['في أي وقت يحظر استعمال المنبه في المناطق المأهولة بالسكان؟', 'When is horn use banned in populated areas?'],
    [['من منتصف الليل حتى السادسة صباحًا', 'From midnight until 6 a.m.'], ['من الظهر حتى العصر', 'From noon until the afternoon'], ['طوال اليوم', 'All day'], ['من الثامنة مساءً حتى العاشرة', 'From 8 p.m. to 10 p.m.']],
    ['هذا نص المادة 13.', 'This is the wording of Article 13.']);
  Q('safety', 7, ['ماذا تفعل عند اقتراب سيارة إسعاف تؤدي مهمة عاجلة؟', 'What do you do when an ambulance on an urgent call approaches?'],
    [['تفسح لها الطريق', 'Make way for it'], ['تزيد سرعتك أمامها', 'Speed up in front of it'], ['تتجاهلها إن كان الطريق مزدحمًا', 'Ignore it if the road is busy'], ['تقف في منتصف الطريق', 'Stop in the middle of the road']],
    ['المادة 7 تلزم قائدي المركبات بإفساح الطريق لمركبات الطوارئ المعتمدة أثناء توجهها لخدمة طارئة عاجلة.', 'Article 7 obliges drivers to give way to approved emergency vehicles on an urgent call.']);
  Q('safety', 7, ['ما لون الأنوار الضوئية التي يمكن لمركبات الطوارئ استعمالها وفق اللائحة؟', 'Which light colours may emergency vehicles use under the regulation?'],
    [['أحمر أو أزرق', 'Red or blue'], ['أخضر فقط', 'Green only'], ['أبيض فقط', 'White only'], ['بنفسجي', 'Purple']],
    ['المادة 7: أجهزة ضوئية ذات لون أحمر أو أزرق تشع لمسافة لا تقل عن 150 مترًا.', 'Article 7: red or blue lights visible from at least 150 metres.']);
  Q('safety', 18, ['ماذا تفعل إذا طلب منك رجل المرور التوقف؟', 'What must you do if a traffic officer tells you to stop?'],
    [['تقف فورًا', 'Stop immediately'], ['تبطئ وتواصل السير', 'Slow down and carry on'], ['تقف إن لم تكن مستعجلًا', 'Stop only if you are not in a hurry'], ['تقف عند أول محطة', 'Stop at the next petrol station']],
    ['المادة 18: يجب على قائدي المركبات الوقوف فورًا كلما طلب منهم أي من رجال المرور ذلك.', 'Article 18: drivers must stop immediately whenever a traffic officer asks them to.']);
  Q('safety', 63, ['اضطررت لإيقاف مركبتك على نهر الطريق خارج المدينة. ما الصحيح؟', 'You are forced to stop on the carriageway outside a city. What is right?'],
    [['تشغيل إشارة التحذير ووضع المثلث العاكس خلف المركبة على مسافة لا تقل عن 10 أمتار', 'Turn on the hazard lights and place the reflective triangle at least 10 metres behind the vehicle'], ['إطفاء الأنوار لتوفير البطارية', 'Switch the lights off to save the battery'], ['وضع المثلث أمام المركبة', 'Put the triangle in front of the vehicle'], ['الانتظار دون أي إشارة', 'Wait without any signal']],
    ['المادة 63 تطلب إشارة التحذير الضوئية ووضع المثلث العاكس خلف المركبة بمسافة لا تقل عن عشرة أمتار.', 'Article 63 asks for the hazard warning lights and the reflective triangle at least ten metres behind the vehicle.']);
  Q('safety', 68, ['ماذا تفعل عند وجود مركبة تنقل طلبة تتحرك لصعودهم أو نزولهم؟', 'A vehicle carrying students is manoeuvring so they can board or get off. What do you do?'],
    [['تهدئ السرعة أو تتوقف إذا لزم', 'Slow down or stop if needed'], ['تتخطاها بسرعة', 'Overtake it quickly'], ['تستعمل المنبه باستمرار', 'Keep sounding the horn'], ['تمر دون تغيير', 'Drive past unchanged']],
    ['المادة 68 تلزم بتهدئة السرعة أو التوقف للسماح للمركبات المخصصة لنقل الطلبة بإجراء تحركاتها.', 'Article 68 requires slowing down or stopping to let student transport vehicles complete their movements.']);
  Q('safety', 53, ['متى يجوز استعمال الفرامل بصورة مفاجئة؟', 'When may you brake suddenly?'],
    [['عندما يتطلب أمن المرور ذلك', 'When traffic safety requires it'], ['لإظهار الغضب من سائق آخر', 'To show anger at another driver'], ['عند كل منعطف', 'At every bend'], ['لتخفيف السرعة دون سبب', 'To reduce speed for no reason']],
    ['المادة 53 تمنع الفرملة المفاجئة إذا لم يتطلبها أمن المرور.', 'Article 53 forbids sudden braking unless traffic safety requires it.']);
  Q('safety', 52, ['تريد تخفيض سرعتك بشكل كبير. ماذا يجب أن تفعل أولًا؟', 'You intend to slow down sharply. What must you do first?'],
    [['تتأكد من عدم تعريض المركبات التي خلفك للخطر وتعلن نيتك بوضوح', 'Make sure you will not endanger vehicles behind you, and show your intention clearly'], ['تفرمل فورًا دون نظر', 'Brake at once without looking'], ['تطفئ الأنوار', 'Switch the lights off'], ['تسير في منتصف الطريق', 'Drive in the middle of the road']],
    ['المادة 52 تشترط التأكد من عدم الخطر على التابعين والإعلان بوضوح عن الرغبة في الإبطاء.', 'Article 52 requires checking that following traffic is not endangered and announcing the intention clearly.']);
  Q('safety', 21, ['عند ترك المركبة بدون سائق في الطريق، ما الذي يجب فعله؟', 'When you leave your vehicle unattended on the road, what must you do?'],
    [['إحكام إغلاق الأبواب واتخاذ ما يلزم لمنع الحوادث، وعدم ترك المفتاح فيها', 'Close the doors firmly, take what precautions are needed, and not leave the key in it'], ['ترك المفتاح لسهولة تحريكها', 'Leave the key so it can be moved easily'], ['ترك المحرك يعمل', 'Leave the engine running'], ['ترك الأبواب مفتوحة للتهوية', 'Leave the doors open for ventilation']],
    ['المادة 21 تمنع ترك المركبة والمفتاح فيها، وتلزم بإحكام إغلاق الأبواب.', 'Article 21 forbids leaving the vehicle with the key in it and requires the doors to be firmly closed.']);
  Q('safety', 22, ['قبل فتح باب السيارة أو النزول منها يجب:', 'Before opening a car door or getting out you must:'],
    [['التأكد من أن ذلك لا يعرض غيرك من مستعملي الطريق للخطر', 'Make sure it does not put other road users in danger'], ['فتح الباب بسرعة', 'Open the door quickly'], ['ترك الباب مفتوحًا', 'Leave the door open'], ['استخدام المنبه', 'Use the horn']],
    ['المادة 22 تلزم من يدخل المركبة أو ينزل منها بمراعاة ألا يعرض غيره للخطر.', 'Article 22 obliges anyone getting in or out of a vehicle not to endanger others.']);
  Q('safety', 23, ['ماذا تقول اللائحة عن ترك محرك المركبة يعمل؟', 'What does the regulation say about leaving the engine running?'],
    [['لا يجوز تركه يعمل بغير موجب', 'It must not be left running without reason'], ['مسموح دائمًا', 'Always allowed'], ['مطلوب عند التوقف', 'Required when stopped'], ['مسموح ليلًا فقط', 'Allowed at night only']],
    ['المادة 23: لا يجوز ترك محرك المركبة يعمل بغير موجب.', 'Article 23: the engine must not be left running without a reason.']);
  Q('safety', 11, ['اقتربت من مزلقان لا توجد قبله أي علامة. ماذا تفعل؟', 'You approach a level crossing with no sign before it. What do you do?'],
    [['تتوقف قبل العبور للتأكد من عدم اقتراب أي مركبة على الخطوط', 'Stop before crossing to make sure no rail vehicle is approaching'], ['تعبر بأقصى سرعة', 'Cross at full speed'], ['تعبر دون النظر', 'Cross without looking'], ['تستعمل المنبه وتعبر', 'Sound the horn and cross']],
    ['المادة 11: عند عدم وجود علامة قبل المزلقان يجب التوقف للتأكد قبل العبور.', 'Article 11: with no sign before the crossing you must stop and check before crossing.']);
  Q('safety', 11, ['متى يجب التوقف قبل المزلقان؟', 'When must you stop before a level crossing?'],
    [['إذا لم تسمح حالة المرور بعبوره في يسر وسيولة، أو إذا أعطى عامل المزلقان علامة بذلك', 'If traffic does not let you cross freely, or if the crossing keeper signals you to stop'], ['فقط ليلًا', 'Only at night'], ['فقط إذا رأيت القطار', 'Only if you can see a train'], ['لا يجب أبدًا', 'Never']],
    ['المادة 11 تحدد هذين الحالتين.', 'Article 11 sets out these two cases.']);
  Q('safety', 51, ['متى يجب أن تقلل سرعتك؟', 'When must you reduce your speed?'],
    [['عند المناطق المأهولة والمنعطفات والتقاطعات وأماكن عبور المشاة وملاقاة الحيوانات', 'In populated areas, bends, junctions, near pedestrian crossings and when meeting animals'], ['فقط عند رؤية رجل المرور', 'Only when you see an officer'], ['فقط ليلًا', 'Only at night'], ['لا يجب أبدًا خفض السرعة', 'Never']],
    ['المادة 51 تعدد هذه المواضع.', 'Article 51 lists these places.']);
  Q('safety', 48, ['هل يجوز للسائق التباطؤ بغير ضرورة؟', 'May a driver slow down without need?'],
    [['لا، لأن ذلك يعوق سيولة حركة المرور', 'No, because it obstructs the flow of traffic'], ['نعم دائمًا', 'Yes, always'], ['نعم على الطريق السريع', 'Yes, on a motorway'], ['نعم ليلًا', 'Yes, at night']],
    ['المادة 48: لا يجوز التباطؤ في السرعة بغير ضرورة بما يعوق سيولة حركة المرور.', 'Article 48: do not slow down without need in a way that obstructs traffic flow.']);
  Q('safety', 30, ['متى يجوز الرجوع إلى الخلف بالمركبة؟', 'When may you reverse?'],
    [['عند الضرورة، بعد إعطاء الإشارة والتأكد من خلو الطريق وعدم إعاقة المرور', 'When necessary, after signalling and making sure the road is clear and traffic is not obstructed'], ['في أي وقت وعلى أي طريق', 'Any time, on any road'], ['عند التقاطعات المزدحمة', 'In busy junctions'], ['دون النظر خلفك', 'Without looking behind you']],
    ['المادة 30 تقيد الرجوع إلى الخلف بالضرورة وبالتأكد من سلامة الطريق.', 'Article 30 limits reversing to necessity and a clear, safe road.']);

  // ---------------- speed ----------------
  Q('speed', 49, ['ما الحد الأقصى للسرعة داخل المدن لمعظم أنواع المركبات وفق اللائحة؟', 'What is the maximum speed inside cities for most vehicle types, per the regulation?'],
    [['60 كم/س', '60 km/h'], ['40 كم/س', '40 km/h'], ['80 كم/س', '80 km/h'], ['100 كم/س', '100 km/h']],
    ['المادة 49: داخل المدن 60 كم/س لباقي أنواع المركبات (و40 للمقطورات وأنصافها). تذكر أن العلامة الموجودة على الطريق هي المرجع.', 'Article 49: 60 km/h inside cities for the other vehicle types (40 for trailers and semi-trailers). The sign on the road always has the final word.']);
  Q('speed', 49, ['ما الحد الأقصى للسرعة داخل التجمعات السكنية والصناعية والسياحية؟', 'What is the maximum speed inside residential, industrial and tourist areas?'],
    [['40 كم/س', '40 km/h'], ['60 كم/س', '60 km/h'], ['30 كم/س', '30 km/h'], ['50 كم/س', '50 km/h']],
    ['المادة 49: 40 كم/س لكافة أنواع المركبات داخل هذه التجمعات.', 'Article 49: 40 km/h for all vehicle types inside these areas.']);
  Q('speed', 49, ['ما الحد الأقصى للسيارة الملاكي على الطرق السريعة أو الرئيسية التي تربط المحافظات (بحسب الجدول العام في اللائحة)؟', 'What is the maximum for a private car on the general highways linking governorates (per the regulation general table)?'],
    [['90 كم/س', '90 km/h'], ['60 كم/س', '60 km/h'], ['120 كم/س', '120 km/h'], ['70 كم/س', '70 km/h']],
    ['المادة 49: 90 كم/س لباقي أنواع المركبات على هذه الطرق، وبعض الطرق لها حدود خاصة معلنة بلافتات.', 'Article 49: 90 km/h for the remaining vehicle types on these roads. Some roads have their own posted limits.']);
  Q('speed', 49, ['على الطرق الرئيسية بين المحافظات، أي المركبات لها حد 70 كم/س؟', 'On the main roads between governorates, which vehicles have a 70 km/h limit?'],
    [['مركبات النقل', 'Goods vehicles'], ['السيارات الملاكي', 'Private cars'], ['الدراجات الآلية', 'Motorcycles'], ['كل المركبات', 'All vehicles']],
    ['المادة 49: 70 كم/س لمركبات النقل، و80 لنقل الركاب، و90 لباقي الأنواع.', 'Article 49: 70 km/h for goods vehicles, 80 for passenger transport and 90 for the rest.']);
  Q('speed', 49, ['على الطرق الرئيسية بين المحافظات، ما حد سرعة مركبات نقل الركاب وفق الجدول العام؟', 'On main roads between governorates, what is the limit for passenger transport vehicles in the general table?'],
    [['80 كم/س', '80 km/h'], ['70 كم/س', '70 km/h'], ['90 كم/س', '90 km/h'], ['60 كم/س', '60 km/h']],
    ['المادة 49.', 'Article 49.']);
  Q('speed', 49, ['اللائحة تحدد السرعات القصوى "عند توافر الظروف المناسبة". ماذا يعني ذلك؟', 'The regulation sets maximum speeds "when suitable conditions exist". What does that mean?'],
    [['قد تحتاج لسرعة أقل إذا كانت الرؤية أو الطريق أو الازدحام لا يسمحون', 'You may need to go slower if visibility, road or traffic do not allow'], ['يمكنك دائمًا قيادة السرعة القصوى', 'You can always drive at the maximum'], ['السرعات إلزامية كحد أدنى', 'The speeds are minimums'], ['لا تنطبق ليلًا', 'They do not apply at night']],
    ['السرعة المحددة حد أقصى، ولا تعني أنها آمنة في كل ظرف.', 'A limit is a ceiling. It does not mean that speed is safe in every situation.']);

  // ---------------- priority ----------------
  Q('priority', 56, ['تقاطع طرق متساوية الأهمية بلا إشارات أو علامات أو رجل مرور. من له الأولوية؟', 'Equal roads meet at an uncontrolled junction: no lights, signs or officer. Who has priority?'],
    [['المركبات القادمة من اليمين', 'Vehicles coming from the right'], ['المركبات القادمة من اليسار', 'Vehicles coming from the left'], ['الأسرع', 'The faster vehicle'], ['الأكبر حجمًا', 'The bigger vehicle']],
    ['المادة 56 بند 3: الأولوية للمركبات القادمة من اليمين عند تقاطع طرق متساوية الأهمية.', 'Article 56 item 3: priority goes to vehicles coming from the right at an intersection of equal roads.']);
  Q('priority', 56, ['في تقاطع بلا تنظيم، من له الأولوية أولًا؟', 'At an uncontrolled junction, who comes first?'],
    [['المركبات التي دخلت فعلًا في التقاطع', 'Vehicles that have already entered the junction'], ['الأقرب لحافة الطريق', 'Whoever is nearest the kerb'], ['أول من يستعمل المنبه', 'Whoever honks first'], ['الأحدث موديلًا', 'The newest model']],
    ['المادة 56 بند 1.', 'Article 56 item 1.']);
  Q('priority', 56, ['طريق رئيسي يتقاطع مع طريق فرعي بلا تنظيم. لمن الأولوية؟', 'A main road meets a side road with no control. Who has priority?'],
    [['للمركبات القادمة من الطريق الرئيسي', 'Vehicles coming from the main road'], ['للقادمة من الفرعي', 'Vehicles coming from the side road'], ['للأسبق في الوصول بصرف النظر', 'Whoever arrives first regardless'], ['لا أولوية لأحد', 'Nobody']],
    ['المادة 56 بند 2.', 'Article 56 item 2.']);
  Q('priority', 55, ['أنت قادم من طريق فرعي وتريد دخول طريق رئيسي. ماذا تفعل؟', 'You are coming from a side road and want to enter a main road. What do you do?'],
    [['تقف وتسمح بمرور المركبات القادمة أولًا ولا تدخل إلا بعد التأكد', 'Stop, let the vehicles on it pass, and enter only once it is safe'], ['تدخل بسرعة', 'Enter quickly'], ['تدخل إن كنت أكبر مركبة', 'Enter if you are the larger vehicle'], ['تستعمل المنبه وتدخل', 'Sound the horn and enter']],
    ['المادة 55.', 'Article 55.']);
  Q('priority', 58, ['المرور متوقف أمامك وإشارة التقاطع خضراء. ماذا تفعل؟', 'Traffic is blocked ahead and your light is green. What do you do?'],
    [['لا تدخل التقاطع حتى لو سمحت الإشارة', 'Do not enter the junction even though the light allows it'], ['تدخل وتتوقف في المنتصف', 'Enter and stop in the middle'], ['تدخل مستعملًا المنبه', 'Enter and use the horn'], ['تدخل من الجانب', 'Enter from the side']],
    ['المادة 58: عند توقف المرور أو تباطئه بما يهدد بارتباكه، لا تدخل أي تقاطع حتى لو سمحت الأولوية أو الإشارة.', 'Article 58: when traffic stops or slows to the point of congestion, do not enter a junction even if priority or the light allows it.']);
  Q('priority', 57, ['عندما يجب عليك مراعاة أولوية غيرك، ماذا تفعل؟', 'When you must respect someone else\'s priority, what do you do?'],
    [['تبطئ استعدادًا للتوقف ولا تواصل إلا عند التأكد من عدم تعريضه للخطر', 'Slow down ready to stop, and carry on only when sure you will not endanger them'], ['تسرع للعبور قبله', 'Speed up to cross before them'], ['تغلق الطريق', 'Block the road'], ['تتجاهله', 'Ignore them']],
    ['المادة 57.', 'Article 57.']);
  Q('priority', 59, ['إذا كان لك حق الأولوية لكن حالة المرور تتطلب أن تسمح لغيرك بالمرور، ماذا تفعل؟', 'You have priority, but traffic conditions call for letting another vehicle pass. What do you do?'],
    [['تسمح له بالمرور', 'Let them go'], ['تتمسك بحقك مهما حدث', 'Insist on your right whatever happens'], ['تقطع عليه الطريق', 'Cut across them'], ['تستعمل الأنوار العالية', 'Use full beam']],
    ['المادة 59: على من له الأولوية أن يسمح للغير بالسير إذا اقتضت حالة المرور ذلك.', 'Article 59: a driver with priority must let others go when the traffic situation calls for it.']);
  Q('priority', 60, ['من له الأولوية عند مزلقان عليه صليب سانت أندروز؟', 'Who has priority at a level crossing marked with a St Andrew\'s cross?'],
    [['القطار (المركبات المسيّرة على الخطوط الحديدية)', 'The train (rail vehicles)'], ['السيارات', 'Cars'], ['الأسرع', 'The faster vehicle'], ['الدراجات', 'Bicycles']],
    ['المادة 60: للمركبات المسيرة على الخطوط الحديدية الأولوية في المزلقانات ذات الصليب المائل.', 'Article 60: rail vehicles have priority at crossings marked with the St Andrew\'s cross.']);
  Q('priority', 28, ['تريد الانعطاف يسارًا والمركبات المقابلة قادمة. ماذا تفعل؟', 'You want to turn left and oncoming vehicles are coming. What do you do?'],
    [['تترك المركبات المقابلة تمر أولًا', 'Let the oncoming vehicles pass first'], ['تنعطف أمامهم بسرعة', 'Turn in front of them quickly'], ['تستعمل المنبه فقط', 'Just sound the horn'], ['تتوقف في وسط التقاطع', 'Stop in the middle of the junction']],
    ['المادة 28: على من يريد الانعطاف أن يترك المركبات المقابلة تمر أولًا، مع التحوط للمشاة.', 'Article 28: a driver wanting to turn must let oncoming vehicles pass first, and watch for pedestrians.']);

  // ---------------- overtaking ----------------
  Q('overtaking', 38, ['من أي جهة يكون التخطي (تجاوز المركبة)؟', 'On which side do you overtake?'],
    [['من اليسار دائمًا', 'Always on the left'], ['من اليمين دائمًا', 'Always on the right'], ['من أي جهة', 'Either side'], ['من اليمين على الطرق السريعة', 'On the right on motorways']],
    ['المادة 38: التخطي يكون من اليسار دائمًا.', 'Article 38: overtaking is always on the left.']);
  Q('overtaking', 38, ['متى يجوز التخطي؟', 'When may you overtake?'],
    [['عند توافر رؤية واضحة كاملة وعدم وجود خطر من المرور المضاد حتى إتمام التخطي', 'With full clear visibility and no danger from oncoming traffic until the manoeuvre is done'], ['عند المنحنيات لتوفير الوقت', 'On bends to save time'], ['عند قمم المرتفعات', 'At the crest of hills'], ['كلما أردت', 'Whenever you like']],
    ['المادة 38.', 'Article 38.']);
  Q('overtaking', 39, ['قبل أن تبدأ في التخطي، ما الذي تتأكد منه؟', 'Before you start overtaking, what do you check?'],
    [['أن لا أحد خلفك بدأ في تخطيك، وأن الذي أمامك لم يعطِ إشارة تخطٍّ', 'That nobody behind you has begun to overtake you, and the driver ahead has not signalled to overtake'], ['أن البنزين كاف', 'That you have enough fuel'], ['أن الراديو مغلق', 'That the radio is off'], ['لا شيء', 'Nothing']],
    ['المادة 39 بنود 1 و2.', 'Article 39 items 1 and 2.']);
  Q('overtaking', 39, ['كيف تعلن رغبتك في التخطي؟', 'How do you announce that you want to overtake?'],
    [['بوضوح وفي الوقت المناسب بإشارات التنبيه، وتتأكد من استجابة السائق', 'Clearly and in good time with warning signals, making sure the other driver has responded'], ['بدون أي إشارة', 'With no signal'], ['بالتزام الصمت', 'By staying quiet'], ['بإطفاء الأنوار', 'By turning the lights off']],
    ['المادة 39 بند 4.', 'Article 39 item 4.']);
  Q('overtaking', 40, ['بعد إتمام التخطي، ماذا تفعل؟', 'After you finish overtaking, what do you do?'],
    [['تعود إلى اليمين تدريجيًا وبسرعة دون مضايقة المركبة المتخطاة', 'Return gradually to the right, without troubling the overtaken vehicle'], ['تبقى في المسار الأيسر', 'Stay in the left lane'], ['تنحرف فجأة أمامها', 'Cut sharply in front of it'], ['تفرمل بقوة', 'Brake hard']],
    ['المادة 40.', 'Article 40.']);
  Q('overtaking', 41, ['أنت في مركبة يتخطاها غيرك. ماذا تفعل؟', 'Another vehicle is overtaking you. What do you do?'],
    [['تهدئ السرعة وتلتزم أقصى اليمين ولا تزيد سرعتك', 'Ease off, keep to the right, and do not speed up'], ['تزيد سرعتك لمنعه', 'Speed up to stop them'], ['تتحرك لليسار', 'Move left'], ['تستعمل الأنوار العالية', 'Use full beam']],
    ['المادة 41.', 'Article 41.']);
  Q('overtaking', 54, ['هل يجوز لمركبات النقل العام للركاب ومركبات النقل أن يتخطى بعضها بعضًا داخل المدن؟', 'May public passenger transport and goods vehicles overtake each other inside cities?'],
    [['لا يجوز', 'No'], ['نعم دائمًا', 'Yes, always'], ['نعم ليلًا فقط', 'Yes, at night only'], ['نعم عند الازدحام', 'Yes, in congestion']],
    ['المادة 54.', 'Article 54.']);

  // ---------------- lines ----------------
  Q('lines', 128, ['ماذا يعني الخط الطولي المتصل على سطح الطريق؟', 'What does a continuous longitudinal line on the road mean?'],
    [['يحظر تجاوزه أو تخطيه', 'It must not be crossed or straddled'], ['يمكن تجاوزه عند الضرورة', 'It can be crossed when needed'], ['نهاية الطريق', 'End of the road'], ['مكان للانتظار', 'A parking place']],
    ['المادة 128.', 'Article 128.']);
  Q('lines', 128, ['ماذا يعني الخط المتقطع الذي يفصل مسارات المرور؟', 'What does a broken line between traffic lanes mean?'],
    [['الالتزام بالسير بين الخطوط إلا إذا اقتضت الحاجة تغيير المسار مع مراعاة قواعد تغيير الاتجاه', 'Stay between the lines unless you need to change lane, following the rules for changing direction'], ['ممنوع تغيير المسار نهائيًا', 'Changing lane is forbidden'], ['مكان للوقوف', 'A place to stop'], ['لا معنى له', 'It has no meaning']],
    ['المادة 128.', 'Article 128.']);
  Q('lines', 128, ['إذا وُجد خطان طوليان، متصل ومتقطع، بجوار بعضهما فأي خط تتبع؟', 'A continuous and a broken line lie side by side. Which one do you follow?'],
    [['الخط الأقرب إليك', 'The one nearer to you'], ['الخط المتصل دائمًا', 'The continuous one always'], ['المتقطع دائمًا', 'The broken one always'], ['الأبعد عنك', 'The one farther from you']],
    ['المادة 128.', 'Article 128.']);
  Q('lines', 129, ['ما وظيفة خط الوقوف المرسوم على الطريق؟', 'What is the stop line on the road for?'],
    [['يحدد المكان الذي تقف خلفه استجابةً لعلامة قف أو النور الأحمر', 'It marks where to stop behind in response to a stop sign or a red light'], ['يحدد مكان الانتظار', 'It marks a parking spot'], ['يحدد السرعة', 'It marks the speed'], ['يمنع المشاة', 'It bans pedestrians']],
    ['المادة 129 بند 1.', 'Article 129 item 1.']);
  Q('lines', 129, ['خطوط عرضية بيضاء وسوداء متوازية على الطريق ولا يوجد رجل مرور أو إشارة. من له الأولوية؟', 'Parallel black and white stripes across the road, with no officer or light. Who has priority?'],
    [['المشاة', 'Pedestrians'], ['السيارات', 'Cars'], ['الأسرع', 'The faster'], ['لا أحد', 'Nobody']],
    ['المادة 129: وللمشاة الأولوية في عبور الطريق من خلالها.', 'Article 129: pedestrians have priority when crossing on them.']);
  Q('lines', 25, ['هل يجوز السير في عكس اتجاه حركة المرور؟', 'May you drive against the direction of traffic?'],
    [['يحظر ذلك', 'No, it is prohibited'], ['نعم لمسافة قصيرة', 'Yes for a short distance'], ['نعم ليلًا', 'Yes at night'], ['نعم لو الطريق فارغ', 'Yes if the road is empty']],
    ['المادة 25 بند 4.', 'Article 25 item 4.']);
  Q('lines', 25, ['الطريق باتجاهين ومقسم إلى مسارين تفصلهما خطوط طولية متصلة. ماذا يجب عليك؟', 'A two-way road is split into two lanes by continuous lines. What must you do?'],
    [['عدم السير فوق هذه الخطوط أو اجتيازها', 'Not drive on or cross these lines'], ['السير فوقها إذا كان الطريق خاليًا', 'Drive on them if the road is empty'], ['اجتيازها للتخطي', 'Cross them to overtake'], ['لا قاعدة', 'No rule']],
    ['المادة 25 بند 1.', 'Article 25 item 1.']);
  Q('lines', 26, ['عند تغيير المسار أو الانعطاف، كيف تعلن عن نيتك؟', 'When changing lane or turning, how do you show your intention?'],
    [['بوضوح وقبل التحرك بمدة ومسافة كافيتين بالإشارة اليدوية أو إشارات الاتجاه، وتظل الإشارة قائمة طوال الحركة', 'Clearly, early enough and far enough ahead, by hand or indicator, and keep it on throughout the move'], ['في اللحظة الأخيرة', 'At the last moment'], ['بالمنبه فقط', 'By horn only'], ['لا حاجة للإشارة', 'No signal is needed']],
    ['المادة 26 بند 3.', 'Article 26 item 3.']);
  Q('lines', 33, ['ما المسافة التي يجب أن تتركها بينك وبين المركبة التي أمامك؟', 'What distance must you keep behind the vehicle ahead?'],
    [['مسافة كافية تمكنك من التوقف إذا خفضت سرعتها أو توقفت فجأة', 'Enough to stop if it slows or stops suddenly'], ['متر واحد', 'One metre'], ['لا تهم المسافة', 'It does not matter'], ['مسافة ثابتة 5 أمتار', 'A fixed 5 metres']],
    ['المادة 33 لا تحدد رقمًا ثابتًا، بل تشترط أن تكفي للتوقف بأمان.', 'Article 33 gives no fixed number, only that it must be enough to stop safely.']);
  Q('lines', 24, ['أين تسير مركبات النقل والأتوبيس والميكروباص المخصص للركاب بأجر؟', 'Where must goods vehicles, buses and paid passenger minibuses drive?'],
    [['أقصى يمين الطريق', 'On the far right of the road'], ['المسار الأيسر', 'In the left lane'], ['حيث يشاءون', 'Wherever they like'], ['منتصف الطريق', 'In the middle']],
    ['المادة 24.', 'Article 24.']);
  Q('lines', 24, ['في أي حالة يلتزم كل قائد مركبة أقصى الجانب الأيمن؟', 'In which case must every driver keep to the far right?'],
    [['عندما تكون سرعته أقل كثيرًا من الحد الأقصى للطريق، أو الرؤية غير كافية', 'When driving much slower than the road limit, or when visibility ahead is poor'], ['عندما يكون الطريق فارغًا', 'When the road is empty'], ['ليلًا فقط', 'At night only'], ['لا توجد حالات', 'There are none']],
    ['المادة 24: مثل السرعة المنخفضة وعدم كفاية الرؤية ومقابلة مركبة والسماح بالتخطي والانعطاف لليمين.', 'Article 24: for example low speed, poor visibility, meeting a vehicle, allowing overtaking and turning right.']);

  // ---------------- parking ----------------
  Q('parking', 64, ['على أي مسافة من التقاطعات ومكان عبور المشاة لا يجوز التوقف؟', 'Within what distance of junctions and pedestrian crossings may you not stop?'],
    [['أقل من 5 أمتار', 'Less than 5 metres'], ['أقل من متر', 'Less than 1 metre'], ['أقل من 20 مترًا', 'Less than 20 metres'], ['لا قيد', 'No limit']],
    ['المادة 64: لا يجوز بأية حالة التوقف على بعد يقل عن خمسة أمتار من مفارق الطرق ومداخل الميادين وأماكن عبور المشاة ومحطات النقل العام والمزلقانات.', 'Article 64: you may not stop within five metres of junctions, square entrances, pedestrian crossings, public transport stops or level crossings.']);
  Q('parking', 65, ['كيف يكون انتظار المركبات؟', 'How must vehicles be parked?'],
    [['في الأماكن المسموح بها وفي صف منتظم وفي اتجاه حركة المرور', 'In permitted places, in an orderly row, facing the direction of traffic'], ['في أي مكان خالٍ', 'Wherever there is space'], ['بشكل مائل على الرصيف', 'At an angle on the pavement'], ['في اتجاه معاكس', 'Against the traffic direction']],
    ['المادة 65.', 'Article 65.']);
  Q('parking', 66, ['أي من الأماكن التالية يمنع التوقف أو الانتظار فيها؟', 'In which of these places is stopping or parking banned?'],
    [['الأماكن المخصصة لعبور المشاة وعلى الأرصفة', 'Pedestrian crossings and pavements'], ['شارع جانبي مسموح الانتظار فيه', 'A side street where parking is allowed'], ['موقف مخصص للسيارات', 'A designated car park'], ['أمام منزلك بعد التأكد من الإذن', 'Outside your home where permitted']],
    ['المادة 66 بند 1.', 'Article 66 item 1.']);
  Q('parking', 66, ['هل يجوز التوقف على الكباري أو في الأنفاق أو تحت الجسور؟', 'May you stop on bridges, in tunnels or under overpasses?'],
    [['لا، إلا في أماكن مخصصة للتوقف', 'No, unless there are designated stopping places'], ['نعم دائمًا', 'Yes always'], ['نعم ليلًا', 'Yes at night'], ['نعم لمدة قصيرة', 'Yes for a short time']],
    ['المادة 66 بند 3.', 'Article 66 item 3.']);
  Q('parking', 66, ['أمام أي من هذه الأماكن يمنع التوقف أو الانتظار؟', 'In front of which of these is stopping or parking banned?'],
    [['مداخل المستشفيات والمدارس وأماكن العبادة', 'Entrances of hospitals, schools and places of worship'], ['محل بقالة صغير', 'A small grocery'], ['حديقة خاصة مغلقة', 'A closed private garden'], ['لا مكان', 'Nowhere']],
    ['المادة 66 بند 7 تذكر المستشفيات ومراكز الإسعاف والإطفاء والشرطة والمدارس وأماكن العبادة وغيرها.', 'Article 66 item 7 lists hospitals, ambulance, fire and police stations, schools, places of worship and others.']);
  Q('parking', 66, ['ما حكم الوقوف بجوار مركبة أخرى منتظرة على نهر الطريق (صف ثانٍ)؟', 'What about stopping beside another parked vehicle on the carriageway (double parking)?'],
    [['غير مسموح', 'Not allowed'], ['مسموح لدقائق', 'Allowed for a few minutes'], ['مسموح ليلًا', 'Allowed at night'], ['مسموح إذا أضأت الأنوار', 'Allowed if you use hazard lights']],
    ['المادة 66 بند 9.', 'Article 66 item 9.']);
  Q('parking', 66, ['هل يجوز التوقف على المنحدرات أو المنعطفات عندما تكون الرؤية غير كافية؟', 'May you stop on slopes or bends when visibility is not enough?'],
    [['لا يجوز', 'No'], ['نعم', 'Yes'], ['نعم بإضاءة الأنوار', 'Yes with lights on'], ['نعم نهارًا', 'Yes by day']],
    ['المادة 66 بند 4.', 'Article 66 item 4.']);
  Q('parking', 61, ['متى يجوز التوقف في غير أماكن الانتظار؟', 'When may you stop outside parking places?'],
    [['للدخول في المركبة أو الخروج منها أو لتحميلها أو تفريغها، وفي غير الأماكن الممنوعة صراحة', 'To get in or out, or to load or unload, and where stopping is not expressly banned'], ['دائمًا', 'Always'], ['للمكالمات الهاتفية', 'To make phone calls'], ['للتسوق', 'To shop']],
    ['المادة 61.', 'Article 61.']);
  Q('parking', 62, ['كيف تنفذ عملية التوقف؟', 'How do you carry out a stop?'],
    [['بصورة تدريجية دون مضايقة المرور بعد إعطاء الإشارة، وأقرب ما يمكن للحافة اليمنى', 'Gradually, without troubling traffic, after signalling, as close as possible to the right edge'], ['بفرملة مفاجئة', 'With a sudden brake'], ['في منتصف الطريق', 'In the middle of the road'], ['دون إشارة', 'With no signal']],
    ['المادة 62.', 'Article 62.']);

  // ---------------- lights ----------------
  Q('lights', 123, ['ماذا يعني النور الأحمر الثابت لقائد المركبة؟', 'What does a steady red light mean for a driver?'],
    [['وجوب الوقوف وعدم تجاوز خط الوقوف', 'You must stop and not pass the stop line'], ['استمر بحذر', 'Continue with care'], ['أبطئ فقط', 'Just slow down'], ['اعبر إذا كان الطريق فارغًا', 'Cross if the road is empty']],
    ['المادة 123: النور الأحمر يعني وجوب وقوف المركبات وعدم تجاوزها لحد الوقوف.', 'Article 123: red means vehicles must stop and not pass the stop line.']);
  Q('lights', 123, ['ماذا يعني النور الأخضر الثابت؟', 'What does a steady green light mean?'],
    [['استمرار سير المركبات', 'Vehicles may continue'], ['قف', 'Stop'], ['انتظر', 'Wait'], ['الطريق مغلق', 'The road is closed']],
    ['المادة 123 بند 1 أ. ويظل عليك أن تتأكد أن التقاطع غير مغلق (المادة 58).', 'Article 123 item 1(a). You must still check the junction is not blocked (Article 58).']);
  Q('lights', 123, ['يظهر النور البرتقالي (الأصفر) بعد الأخضر مباشرة. ماذا تفعل؟', 'The amber light appears right after green. What do you do?'],
    [['تتوقف قبل خط الوقوف، وإذا لم تستطع التوقف بأمان فلك أن تستمر', 'Stop before the stop line; if you cannot stop safely you may continue'], ['تسرع دائمًا', 'Always speed up'], ['تتوقف مكانك حتى في المنتصف', 'Stop wherever you are, even mid-junction'], ['تنعطف فورًا', 'Turn immediately']],
    ['المادة 123 بند 1 ج.', 'Article 123 item 1(c).']);
  Q('lights', 123, ['ظهر النور البرتقالي مع النور الأحمر في الوقت نفسه. المعنى؟', 'Amber and red appear together. What does it mean?'],
    [['التوقف وعدم تجاوز خط الوقوف', 'Stop and do not pass the stop line'], ['انطلق', 'Go'], ['الأخضر قادم فتحرك فورًا', 'Green is next: go at once'], ['أسرع', 'Speed up']],
    ['المادة 123 بند 1 ج: يظهر البرتقالي بعد الأخضر أو مع الأحمر ويعني التوقف.', 'Article 123 item 1(c): amber appears after green or together with red and means stop.']);
  Q('lights', 123, ['ماذا يعني النور البرتقالي المتقطع (الوامض)؟', 'What does a flashing amber light mean?'],
    [['الاستمرار في الحركة مع الحرص والحذر الشديدين', 'Continue with extreme care and caution'], ['قف', 'Stop'], ['الطريق مغلق', 'The road is closed'], ['ممنوع الدخول', 'No entry']],
    ['المادة 123 بند 2 ب.', 'Article 123 item 2(b).']);
  Q('lights', 123, ['ما ترتيب الأنوار في الإشارة الرأسية من أعلى إلى أسفل؟', 'What is the order of a vertical traffic light from top to bottom?'],
    [['أحمر ثم برتقالي ثم أخضر', 'Red, amber, green'], ['أخضر ثم برتقالي ثم أحمر', 'Green, amber, red'], ['برتقالي ثم أحمر ثم أخضر', 'Amber, red, green'], ['أحمر ثم أخضر ثم برتقالي', 'Red, green, amber']],
    ['المادة 123.', 'Article 123.']);
  Q('lights', 123, ['في الإشارة الأفقية، أين يكون النور الأخضر؟', 'In a horizontal traffic light, where is the green?'],
    [['على اليمين بالنسبة لاتجاه حركة المرور', 'On the right, relative to the direction of traffic'], ['على اليسار', 'On the left'], ['في المنتصف', 'In the middle'], ['لا يوجد ترتيب', 'There is no set order']],
    ['المادة 123.', 'Article 123.']);
  Q('lights', 123, ['النور الأحمر المتقطع (الوامض) يعني:', 'A flashing red light means:'],
    [['وجوب التوقف عند خط الوقوف (مثلًا قرب مزلقان أو لإفساح الطريق لمركبات الطوارئ)', 'You must stop at the stop line (for example at a level crossing, or to let emergency vehicles through)'], ['استمر بحذر', 'Carry on carefully'], ['أبطئ فقط', 'Only slow down'], ['اعبر', 'Cross']],
    ['المادة 123 بند 2 أ والمادة 125.', 'Article 123 item 2(a) and Article 125.']);
  Q('lights', 125, ['قرب مزلقان تظهر إشارة حمراء متقطعة. ماذا تعني؟', 'A flashing red signal at a level crossing. What does it mean?'],
    [['اقتراب القطار، ولا يجوز المرور على المزلقان المفتوح', 'A train is approaching: do not cross the open crossing'], ['يمكنك العبور بسرعة', 'You can cross fast'], ['الطريق خالٍ', 'The road is clear'], ['استعمل المنبه وأكمل', 'Sound the horn and continue']],
    ['المادة 125.', 'Article 125.']);
  Q('lights', 124, ['ماذا يعني النور الأخضر في إشارة عبور المشاة؟', 'What does green mean on a pedestrian signal?'],
    [['السماح للمشاة بعبور الطريق', 'Pedestrians may cross'], ['ممنوع العبور', 'Crossing is forbidden'], ['على السيارات التوقف دائمًا', 'Cars always stop'], ['انتظر', 'Wait']],
    ['المادة 124 بند 1 أ.', 'Article 124 item 1(a).']);
  Q('lights', 124, ['برتقالي متقطع عند مكان عبور مشاة في غير التقاطعات. لمن الأولوية؟', 'A flashing amber at a pedestrian crossing away from junctions. Who has priority?'],
    [['للمشاة', 'Pedestrians'], ['للسيارات', 'Cars'], ['للأسرع', 'The faster'], ['لأحد', 'Nobody']],
    ['المادة 124 بند 2 ب.', 'Article 124 item 2(b).']);

  // ---------------- vehicle & signs rules ----------------
  Q('vehicle', 133, ['ما أقل عمق مسموح به لنقشة الإطار وفق اللائحة؟', 'What is the minimum tyre tread depth in the regulation?'],
    [['2 ملليمتر', '2 millimetres'], ['5 ملليمتر', '5 millimetres'], ['10 ملليمتر', '10 millimetres'], ['لا حد أدنى', 'There is none']],
    ['المادة 133: ألا يقل عمق نقشة الإطار عن 2 ملليمتر.', 'Article 133: tread depth must not be less than 2 mm.']);
  Q('vehicle', 136, ['ما نظاما الفرامل الواجب توافرهما في كل مركبة؟', 'Which two braking systems must every vehicle have?'],
    [['فرملة الخدمة وفرملة تأمين الإيقاف', 'A service brake and a parking (securing) brake'], ['فرملة واحدة فقط', 'Just one brake'], ['فرملة اليد فقط', 'Handbrake only'], ['لا شروط', 'No requirement']],
    ['المادة 136: وسيلتان مستقلتان على الأقل للفرملة.', 'Article 136: at least two independent braking means.']);
  Q('vehicle', 126, ['هل يجوز إلحاق ضرر بعلامات المرور أو تغيير اتجاهها؟', 'May you damage traffic signs or change their direction?'],
    [['يحظر ذلك', 'No, it is prohibited'], ['يجوز إذا كانت قديمة', 'Yes if they are old'], ['يجوز ليلًا', 'Yes at night'], ['يجوز للإعلان', 'Yes for advertising']],
    ['المادة 126.', 'Article 126.']);
  Q('vehicle', 122, ['هل يجوز تركيب لوحات إعلانية قد تربك مع علامات المرور؟', 'May you put up signs or adverts that could be confused with traffic signs?'],
    [['لا، يمنع ما يسبب ارتباكًا أو يقلل وضوح العلامات', 'No, anything that causes confusion or reduces their visibility is banned'], ['نعم بإذن شفهي', 'Yes with oral permission'], ['نعم', 'Yes'], ['نعم على الطرق الزراعية', 'Yes on farm roads']],
    ['المادة 122.', 'Article 122.']);
  Q('vehicle', 121, ['أي مما يلي هو أحد أنواع علامات المرور الواردة في اللائحة؟', 'Which of these is one of the sign groups listed in the regulation?'],
    [['علامات التحذير من الخطر', 'Danger warning signs'], ['علامات الإعلانات التجارية', 'Commercial advertising signs'], ['علامات الطقس', 'Weather signs'], ['علامات الشرطة السرية', 'Secret police signs']],
    ['المادة 121 تذكر: التحذير، الأولوية، المنع والإلزام، الإرشاد، الوقوف والانتظار.', 'Article 121 lists: warning, priority, prohibition and obligation, information, stopping and parking.']);


  // ---------------- more vehicle (articles 145-152) ----------------
  Q('vehicle', 145, ['إلى أي مسافة على الأقل يضيء النور الأمامي المرتفع (الكشاف) الطريق أمام المركبة؟', 'How far ahead must the main-beam headlight shine, at minimum?'],
    [['150 مترًا', '150 metres'], ['30 مترًا', '30 metres'], ['10 أمتار', '10 metres'], ['500 متر', '500 metres']],
    ['المادة 145: نور أمامي يشع في اتجاه السير لمسافة لا تقل عن 150 مترًا.', 'Article 145: a front light shining in the travel direction for at least 150 metres.']);
  Q('vehicle', 145, ['ما أقل مسافة يضيئها النور المنخفض (القالب) أمام المركبة؟', 'What is the minimum distance the dipped beam must light up ahead?'],
    [['30 مترًا', '30 metres'], ['150 مترًا', '150 metres'], ['5 أمتار', '5 metres'], ['100 متر', '100 metres']],
    ['المادة 145: نور يشع لأسفل ويضئ الطريق لمسافة لا تقل عن ثلاثين مترًا.', 'Article 145: a downward beam lighting the road for at least thirty metres.']);
  Q('vehicle', 145, ['ما لون مصابيح الشبورة التي تجيز اللائحة تركيبها أسفل الأنوار الأمامية؟', 'What colour are the fog lamps the regulation allows below the headlights?'],
    [['أصفر', 'Yellow'], ['أزرق', 'Blue'], ['أخضر', 'Green'], ['أحمر', 'Red']],
    ['المادة 145: مصابيح شبورة تشع ضوءًا أصفر للاستخدام وقت الشبورة داخل المدن وخارجها.', 'Article 145: fog lamps with yellow light, for use in fog both inside and outside cities.']);
  Q('vehicle', 145, ['ما لون أنوار الموضع (الصغيرة) في مؤخرة المركبة؟', 'What colour are the position lights at the rear of a vehicle?'],
    [['أحمر', 'Red'], ['أبيض', 'White'], ['أزرق', 'Blue'], ['أخضر', 'Green']],
    ['المادة 145: نور أحمر في كل من جانبي المؤخرة، ونور أبيض أو أصفر في المقدمة.', 'Article 145: a red light on each side of the rear, and a white or yellow light at the front.']);
  Q('vehicle', 145, ['ما الذي ينبغي أن يضيء عند الضغط على فرملة الخدمة؟', 'What must light up when you press the service brake?'],
    [['نور أحمر في مؤخرة المركبة', 'A red light at the rear of the vehicle'], ['نور أبيض أمامي', 'A white front light'], ['نور أزرق', 'A blue light'], ['لا شيء', 'Nothing']],
    ['المادة 145 بند 3.', 'Article 145 item 3.']);
  Q('vehicle', 146, ['ما عدد وألوان العواكس الخلفية المطلوبة في السيارات؟', 'How many rear reflectors, and what colour, must a car have?'],
    [['عاكسان خلفيان متماثلان أحمران', 'Two identical red rear reflectors'], ['عاكس واحد أبيض', 'One white reflector'], ['أربعة عواكس زرقاء', 'Four blue reflectors'], ['لا عواكس', 'None']],
    ['المادة 146 (وتكتفي الدراجات الآلية بعاكس واحد).', 'Article 146 (motorcycles need only one).']);
  Q('vehicle', 147, ['ماذا تقول اللائحة عن جهاز التنبيه (المنبه) في المركبة؟', 'What does the regulation say about the vehicle horn?'],
    [['يجب أن يكون واضح الصوت، ولا يجوز أن يكون متعدد النغمات أو سرينة', 'It must be clear, and must not be multi-tone or a siren'], ['يمكن أن يكون سرينة', 'It can be a siren'], ['لا يلزم وجود منبه', 'No horn is required'], ['يجوز تركيب نغمات موسيقية', 'Musical tones are allowed']],
    ['المادة 147.', 'Article 147.']);
  Q('vehicle', 148, ['كم مرآة عاكسة يجب أن تزوّد بها كل مركبة وفق اللائحة؟', 'How many mirrors must every vehicle have, per the regulation?'],
    [['مرآة داخلية ومرآتان خارجيتان (يمين ويسار)', 'One interior mirror and two exterior mirrors (left and right)'], ['مرآة داخلية فقط', 'An interior mirror only'], ['مرآة خارجية يمين فقط', 'A right exterior mirror only'], ['لا شروط', 'No requirement']],
    ['المادة 148.', 'Article 148.']);
  Q('vehicle', 149, ['كم مساحة مطر تُزوَّد بها المركبة ذات الزجاج الأمامي؟', 'How many windscreen wipers must a vehicle with a front windscreen have?'],
    [['مساحتان', 'Two'], ['واحدة', 'One'], ['أربع', 'Four'], ['لا يلزم', 'None required']],
    ['المادة 149: تزود كل مركبة ذات زجاج أمامي بمساحتي مطر.', 'Article 149: every vehicle with a front screen must have two wipers.']);
  Q('vehicle', 152, ['ما الذي تشترطه اللائحة بخصوص جهاز الإطفاء في المركبات؟', 'What does the regulation require about a fire extinguisher in vehicles?'],
    [['أن يكون في المركبة جهاز إطفاء صالح للاستعمال في متناول السائق والركاب', 'A working extinguisher within reach of the driver and passengers'], ['لا يلزم لأي مركبة', 'None is required in any vehicle'], ['يُلزم للشاحنات فقط', 'Required only in lorries'], ['يوضع في الشنطة المغلقة بالمفتاح', 'It is kept in the locked boot']],
    ['المادة 152: أجهزة الإطفاء صالحة للاستعمال وفي متناول قائد المركبة والركاب.', 'Article 152: extinguishers must be usable and within reach of the driver and passengers.']);
  Q('vehicle', 146, ['إذا تعطلت مركبتك، ما العاكس الذي يجب أن يكون معك لوضعه على الأرض خلفها؟', 'If your vehicle breaks down, what must you carry to place on the road behind it?'],
    [['مثلث عاكس للضوء يوضع على بعد 10 أمتار على الأقل', 'A reflective triangle, placed at least 10 metres back'], ['حجر', 'A stone'], ['علم أخضر', 'A green flag'], ['لا شيء', 'Nothing']],
    ['المادة 146 تلزم المالك بتزويد المركبة بمثلث عاكس يوضع خلفها بمسافة لا تقل عن عشرة أمتار.', 'Article 146 requires owners to equip the vehicle with a reflective triangle to put at least ten metres behind it.']);
  Q('speed', 49, ['ما الحد الأقصى داخل المدن للمركبات القاطرة للمقطورات وأنصاف المقطورات؟', 'What is the maximum inside cities for vehicles towing trailers or semi-trailers?'],
    [['40 كم/س', '40 km/h'], ['60 كم/س', '60 km/h'], ['80 كم/س', '80 km/h'], ['20 كم/س', '20 km/h']],
    ['المادة 49: 40 كم/س داخل المدن للمركبات القاطرة للمقطورات وأنصافها.', 'Article 49: 40 km/h inside cities for vehicles towing trailers and semi-trailers.']);
  Q('speed', 49, ['ما سرعة سيارة ملاكي على الطرق الرئيسية بين المحافظات مقارنة بنقل الركاب (الجدول العام)؟', 'On main inter-governorate roads, how does a private car\'s limit compare to passenger transport (general table)?'],
    [['أعلى بـ 10 كم/س (90 مقابل 80)', '10 km/h higher (90 vs 80)'], ['أقل بـ 10', '10 km/h lower'], ['نفس السرعة', 'The same'], ['أعلى بـ 30', '30 km/h higher']],
    ['المادة 49: 90 للملاكي و80 لنقل الركاب.', 'Article 49: 90 for private cars and 80 for passenger transport.']);

  var questions = raw.map(function (r, i) {
    return {
      id: 'm' + (i + 1),
      kind: 'text',
      topic: r.topic,
      src: 'reg',
      art: r.art,
      q: { ar: r.q[0], en: r.q[1] },
      opts: r.opts.map(function (o) { return { ar: o[0], en: o[1] }; }),
      a: 0,
      why: { ar: r.why[0], en: r.why[1] }
    };
  });

  var api = { questions: questions, topics: topics, SOURCES: SOURCES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.RokhsaQuestions = api;
})(typeof window !== 'undefined' ? window : globalThis);
