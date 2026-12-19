/* Damar Tours (Port Ghalib / Marsa Alam) - demo content.
   Videos: Damar Tours' own Instagram (@damar_tours1). Photos: Google Maps. Transfer photo: Unsplash (stock). Reviews: Google (translated). */
const C = {
 key: 'dm',
 name: { ar: 'دمار تورز', en: 'Damar Tours' }, sub: { ar: 'رحلات وتوصيلات مرسى علم', en: 'Marsa Alam trips & transfers' },
 title: { ar: 'دمار تورز | رحلات وتوصيل المطار في مرسى علم', en: 'Damar Tours | Marsa Alam trips & airport transfers' },
 phone: '01033979290', phoneShow: '010 3397 9290', wa: '201033979290',
 soc: [['Instagram', 'https://www.instagram.com/damar_tours1/'], ['Facebook', 'https://www.facebook.com/share/19j5f5wJss/']],
 rating: '5.0', ratingTxt: { ar: '25 تقييمًا على جوجل', en: '25 Google reviews' },
 stats: [{ v: '5.0', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '24/7', ar: 'توصيل المطار', en: 'Airport transfers' }, { v: 'DE·NL·IT·PL', ar: 'نخدم ضيوفنا بلغتهم', en: 'Guests we serve' }, { v: '100%', ar: 'رحلات خاصة', en: 'Private trips' }],
 marquee: { ar: ['تعال ضيفًا وارجع صديقًا', 'بيت الدلافين', 'شاطئ السلاحف', 'عروس البحر', 'شرم اللولي', 'مرسى مبارك', 'الأقصر', 'توصيل المطار'], en: ['Come as a guest, leave as a friend', 'Dolphin House', 'Turtle Beach', 'Dugong', 'Sharm El Luli', 'Marsa Mubarak', 'Luxor', 'Airport transfers'] },
 hero: { mode: 'cine', wide: 'beach-w', v: ['turtle', 'dolphin', 'dugong'] },
 cats: [{ id: 'sea', ar: 'رحلات البحر', en: 'Sea trips' }, { id: 'land', ar: 'البر والأقصر', en: 'Land & Luxor' }, { id: 'go', ar: 'التوصيل', en: 'Transport' }],
 services: [
  { id: 'dolphin', cat: 'sea', v: 'house', src: 'https://www.instagram.com/reel/DfXIXQOu93F/', ar: 'بيت الدلافين (ستايا)', en: 'Dolphin House (Sataya)',
   dAr: 'يوم بالمركب إلى شعاب ستايا حيث تسبح الدلافين حولك في مياه زرقاء صافية.', dEn: 'A boat day to the Sataya reef, where dolphins swim around you in clear blue water.',
   meta: [{ ar: 'يوم كامل', en: 'Full day' }], incAr: ['توصيل من الفندق', 'مركب ومرشد', 'غداء', 'معدات سنوركل'], incEn: ['Hotel pickup', 'Boat and guide', 'Lunch', 'Snorkel gear'] },
  { id: 'turtle', cat: 'sea', v: 'turtle', src: 'https://www.instagram.com/reel/DgSZQk5u5mt/', ar: 'رحلة خاصة لشاطئ السلاحف', en: 'Private Turtle Beach trip',
   dAr: 'رحلة خاصة لك ولعائلتك لسنوركل مع السلاحف البحرية، ومرشدنا معكم في الماء ويصوّركم.', dEn: 'A private trip for you and your family to snorkel with sea turtles, with our guide in the water filming you.',
   meta: [{ ar: 'خاصة', en: 'Private' }, { ar: 'مناسبة للأطفال', en: 'Kid friendly' }], incAr: ['سيارة خاصة', 'مرشد في الماء', 'فيديو للذكرى', 'معدات'], incEn: ['Private car', 'Guide in the water', 'Video to keep', 'Gear'] },
  { id: 'dugong', cat: 'sea', v: 'dugong', src: 'https://www.instagram.com/reel/DhIYtZdNx4u/', ar: 'البحث عن عروس البحر', en: 'Dugong search',
   dAr: 'من أندر كائنات البحر الأحمر. نأخذك إلى أماكنه مع مرشد يعرف البحر جيدًا.', dEn: 'One of the rarest creatures of the Red Sea. We take you to its feeding spots with a guide who knows the sea.',
   meta: [{ ar: 'نصف يوم', en: 'Half day' }], incAr: ['توصيل من الفندق', 'مرشد خبير', 'معدات', 'صور وفيديو'], incEn: ['Hotel pickup', 'Expert guide', 'Gear', 'Photos and video'] },
  { id: 'luli', cat: 'sea', v: 'dolphin2', src: 'https://www.instagram.com/reel/Df_jSiFOmeK/', ar: 'شرم اللولي ومرسى مبارك', en: 'Sharm El Luli & Marsa Mubarak',
   dAr: 'أجمل شواطئ مرسى علم: رمل أبيض ومياه فيروزية، والطريق مليء بالحكايات من مرشدنا.', dEn: 'The most beautiful beaches of Marsa Alam: white sand and turquoise water, with stories from our guide on the way.',
   meta: [{ ar: 'يوم كامل', en: 'Full day' }], incAr: ['توصيل', 'وقت حر للسباحة', 'سنوركل', 'مرشد'], incEn: ['Transport', 'Free time to swim', 'Snorkelling', 'Guide'] },
  { id: 'luxor', cat: 'land', v: 'luxor', src: 'https://www.instagram.com/reel/DfmkCR8uvHV/', ar: 'رحلة الأقصر', en: 'Luxor trip',
   dAr: 'الأقصر متحف مفتوح: معابد ومقابر الملوك في يوم واحد، بسيارة مريحة ومرشد.', dEn: 'Luxor is an open-air museum: temples and royal tombs in one day, in a comfortable car with a guide.',
   meta: [{ ar: 'يوم كامل', en: 'Full day' }], incAr: ['سيارة مكيفة', 'مرشد', 'الكرنك ووادي الملوك', 'غداء'], incEn: ['Air-conditioned car', 'Guide', 'Karnak and the Valley of the Kings', 'Lunch'] },
  { id: 'safari', cat: 'land', img: 'media/g4.jpg', ar: 'سفاري وكوادات وخيل', en: 'Safari, quads & horses',
   dAr: 'كوادات في الصحراء أو ركوب الخيل عند الغروب، ثم شاي بدوي.', dEn: 'Quads across the desert or a sunset horse ride, then Bedouin tea.',
   meta: [{ ar: 'بعد الظهر', en: 'Afternoon' }], incAr: ['كواد أو حصان', 'خوذة ومعدات', 'غروب', 'شاي بدوي'], incEn: ['Quad or horse', 'Helmet and gear', 'Sunset', 'Bedouin tea'] },
  { id: 'transfer', cat: 'go', img: 'media/transfer.jpg', ar: 'توصيل المطار', en: 'Airport transfer',
   dAr: 'من مطار مرسى علم إلى فندقك وبالعكس. نتابع رحلتك، وإذا تأخرت الطائرة ننتظرك بدون أي قلق.', dEn: 'From Marsa Alam airport to your hotel and back. We track your flight, and if it is late we simply wait for you.',
   meta: [{ ar: '24 ساعة', en: '24 hours' }, { ar: 'نتابع الطيران', en: 'Flight tracking' }], incAr: ['استقبال باسمك', 'سيارة نظيفة ومكيفة', 'مساعدة في الشنط', 'انتظار عند التأخير'], incEn: ['Name sign greeting', 'Clean air-conditioned car', 'Help with bags', 'We wait if you are delayed'] },
  { id: 'taxi', cat: 'go', img: 'media/transfer.jpg', ar: 'تاكسي خاص يومي', en: 'Daily private taxi',
   dAr: 'سيارة وسائق تحت طلبك: مشوار للمارينا، شاطئ آخر، أو أي مكان في مرسى علم.', dEn: 'A car and driver when you need them: a ride to the marina, another beach, or anywhere in Marsa Alam.',
   meta: [{ ar: 'حسب الطلب', en: 'On demand' }], incAr: ['سعر واضح قبل المشوار', 'سائق موثوق', 'متاح يوميًا'], incEn: ['Clear price before the ride', 'Trusted driver', 'Available daily'] }
 ],
 works: [
  { v: 'house', src: 'https://www.instagram.com/reel/DfXIXQOu93F/', ar: 'بيت الدلافين', en: 'Dolphin House', sAr: 'يوم من رحلاتنا', sEn: 'A day on our trip' },
  { v: 'dugong', src: 'https://www.instagram.com/reel/DhIYtZdNx4u/', ar: 'انظر من قابلنا اليوم!', en: 'Look who we met today!', sAr: 'عروس البحر', sEn: 'The dugong' },
  { v: 'dolphin', src: 'https://www.instagram.com/reel/DhAhkSotHum/', ar: 'يوم سحري آخر', en: 'Another magical day', sAr: 'مع الدلافين', sEn: 'With the dolphins' },
  { v: 'turtle', src: 'https://www.instagram.com/reel/DgSZQk5u5mt/', ar: 'يوم مع السلاحف', en: 'A day with turtles', sAr: 'وضيوفنا الرائعين', sEn: 'And our amazing guests' },
  { v: 'luxor', src: 'https://www.instagram.com/reel/DfmkCR8uvHV/', ar: 'رحلتنا إلى الأقصر', en: 'Our trip to Luxor', sAr: 'مدينة الحضارة', sEn: 'City of civilisation' },
  { v: 'sleep', src: 'https://www.instagram.com/reel/DffZCUNOyao/', ar: 'سلحفاة نائمة', en: 'A sleeping turtle', sAr: 'هدوء البحر', sEn: 'Calm sea' },
  { v: 'dolphin2', src: 'https://www.instagram.com/reel/Df_jSiFOmeK/', ar: 'مغامرة الدلافين', en: 'Dolphin adventure', sAr: 'مرسى علم', sEn: 'Marsa Alam' }
 ],
 wall: [{ img: 'media/g2.jpg', ar: 'الدلافين', en: 'Dolphins' }, { img: 'media/g3.jpg', ar: 'ركوب الخيل', en: 'Horse riding' }, { img: 'media/g6.jpg' }, { img: 'media/g4.jpg', ar: 'الكوادات', en: 'Quads' }, { img: 'media/g7.jpg' }, { img: 'media/g1.jpg' }, { img: 'media/g8.jpg' }, { img: 'media/g5.jpg', ar: 'السوق', en: 'The bazaar' }, { img: 'media/g0.jpg' }],
 why: [
  { ar: 'رحلات خاصة', en: 'Private trips', dAr: 'سيارة ومرشد لك ولمن معك فقط، بدون انتظار الآخرين.', dEn: 'A car and guide for you and your group only, no waiting for others.' },
  { ar: 'ننتظرك دائمًا', en: 'We always wait', dAr: 'إذا تأخرت طائرتك ننتظرك بهدوء. هكذا يصفنا ضيوفنا.', dEn: 'If your flight is late, we wait calmly. That is how our guests describe us.' },
  { ar: 'أسعار عادلة', en: 'Fair prices', dAr: 'السعر واضح من البداية، والضيوف يذكرون القيمة مقابل المال.', dEn: 'The price is clear from the start, and guests mention the value for money.' },
  { ar: 'فيديوهات لك', en: 'Videos for you', dAr: 'مرشدنا يصوّرك تحت الماء ويرسل لك الفيديو بعد الرحلة.', dEn: 'Our guide films you underwater and sends you the video after the trip.' }
 ],
 reviews: [
  { n: 'Cristina T.', ar: 'تجربة رائعة مع دمار تورز! ذهبنا إلى شرم اللولي، والمرشد كان في الموعد تمامًا ورافقنا حتى الشاطئ، وحكى لنا قصصًا كثيرة عن بلده. شاركنا أيضًا فيديوهات رائعة صوّرها بنفسه. قيمة ممتازة وخدمة متميزة.', en: 'A wonderful experience with Damar Tours! We went to Sharm El Luli; our guide was right on time and came with us all the way to the beach, sharing lots of stories about his country. He also shared amazing videos he had taken himself. Excellent value and outstanding service.' },
  { n: 'Diana F.', ar: 'نوصي بخدمة التاكسي من دمار تورز. سائق لطيف وموثوق، دائمًا في الموعد، وحتى لو تأخرت الطائرة ينتظرك بصبر. الأسعار عادلة والسيارة نظيفة ومريحة.', en: 'We can honestly recommend the taxi service from Damar Tours. A kind and reliable driver, always on time; even if your flight is delayed he waits patiently. Fair prices and a clean, comfortable car.' },
  { n: 'Valentina M.', ar: 'ذهبنا في عدة رحلات وكنا راضين جدًا. التنظيم ممتاز والمرشدون ودودون ومتحمسون. أحببنا رحلة الدلافين وستايا ومرسى مبارك. يوفرون أيضًا التوصيل من المطار وإليه وتاكسي يومي.', en: 'We went on several excursions and were truly satisfied. Impeccable organisation, friendly and passionate guides. We loved the dolphin trip, Sataya and Marsa Mubarak. They also do airport transfers and a daily taxi.' },
  { n: 'Stephanie J.', ar: 'قمنا بعدة رحلات رائعة مع دمار تورز، منها خليج السلاحف. شكرًا خاصًا لأنكم منحتم طفلينا يومًا رائعًا.', en: 'We had a few great excursions with Damar Tours, including the turtle bay tour. Special thanks for giving our two kids a wonderful day!' },
  { n: 'Patricia E.', ar: 'عمّار متاح دائمًا ومهتم بكل التفاصيل. أنصح به لرحلاتكم وأنشطتكم.', en: 'Ammar is always available and attentive. I recommend him for your outings and activities.' }
 ],
 visit: { addr: { ar: 'بجوار بنك CIB، بورت غالب، مرسى علم', en: 'Next to CIB bank, Port Ghalib, Marsa Alam' }, hours: { ar: 'مفتوح 24 ساعة', en: 'Open 24 hours' }, note: { ar: 'نستقبلك من أي فندق في مرسى علم ومن المطار.', en: 'We pick you up from any hotel in Marsa Alam and from the airport.' }, map: 'https://www.google.com/maps/search/?api=1&query=Damar+Tours+Marsa+Alam', q: '25.5344036,34.6380233' },
 form: {
  svcLabel: { ar: 'ماذا تريد أن تحجز؟', en: 'What would you like to book?' },
  fields: [
   { k: 'date', type: 'date', ar: 'التاريخ', en: 'Date' },
   { k: 'pax', type: 'number', min: 1, def: 2, ar: 'عدد الأشخاص', en: 'People' },
   { k: 'hotel', type: 'text', req: true, ar: 'الفندق', en: 'Hotel' },
   { k: 'lang', type: 'select', ar: 'اللغة', en: 'Language', opts: [{ v: 'en', ar: 'الإنجليزية', en: 'English' }, { v: 'de', ar: 'الألمانية', en: 'German' }, { v: 'it', ar: 'الإيطالية', en: 'Italian' }, { v: 'nl', ar: 'الهولندية', en: 'Dutch' }, { v: 'pl', ar: 'البولندية', en: 'Polish' }, { v: 'ar', ar: 'العربية', en: 'Arabic' }] }
  ],
  prep: r => { r.kind = (r.services || []).some(s => s === 'transfer' || s === 'taxi') ? 'transfer' : 'trip'; }
 },
 T: {
  ar: {
   slogan: 'تعال ضيفًا، وارجع صديقًا', navFeat: 'توصيل المطار', navBook: 'احجز الآن',
   heroKick: 'رحلات خاصة وتوصيلات · مرسى علم', heroTitle: 'تعال ضيفًا، <em>وارجع صديقًا.</em>', heroSub: 'دلافين ستايا، شاطئ السلاحف، عروس البحر والأقصر، وتوصيل من المطار ينتظرك حتى لو تأخرت طائرتك. كل رحلاتنا خاصة لك ولعائلتك.',
   heroCta: 'احجز رحلتك', heroCta2: 'كل الرحلات',
   svKick: 'رحلاتنا', svTitle: 'البحر والصحراء والأقصر، <em>بسيارتك الخاصة.</em>', svSub: 'كل رحلة معها فيديو حقيقي من حسابنا.',
   wkKick: 'من حسابنا', wkTitle: 'لقطات من <em>رحلات هذا الموسم.</em>',
   glKick: 'الصور', glTitle: 'من صور <em>ضيوفنا.</em>',
   whyKick: 'لماذا دمار', whyTitle: 'خدمة يتكلم عنها <em>كل ضيف.</em>',
   rvKick: 'آراء الضيوف', rvTitle: '5 نجوم، <em>25 مرة.</em>',
   bkKick: 'احجز', bkTitle: 'رحلة أو توصيل؟ <em>نرد عليك الآن.</em>', bkSub: 'اختر ما تريد واكتب الفندق. نؤكد معك على واتساب، والدفع عند الرحلة.',
   st1: 'اختر الرحلة أو التوصيل', st2: 'نؤكد الميعاد على واتساب', st3: 'نستقبلك من فندقك',
   fNotesPh: 'عدد الأطفال، رقم الرحلة الجوية...',
   viKick: 'مكتبنا', viTitle: 'بجوار بنك CIB، <em>بورت غالب.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الفيديوهات من حساب دمار تورز على إنستجرام، والصور من خرائط جوجل، وصورة سيارة التوصيل من Unsplash للعرض فقط. التقييمات مترجمة من جوجل.'
  },
  en: {
   slogan: 'Come as a guest, leave as a friend', navFeat: 'Airport transfer', navBook: 'Book now',
   heroKick: 'Private trips & transfers · Marsa Alam', heroTitle: 'Come as a guest, <em>leave as a friend.</em>', heroSub: 'Sataya dolphins, Turtle Beach, the dugong and Luxor, plus airport transfers that wait for you even if your flight is late. Every trip is private, just you and your family.',
   heroCta: 'Book your trip', heroCta2: 'All trips',
   svKick: 'Our trips', svTitle: 'Sea, desert and Luxor, <em>in your own car.</em>', svSub: 'Every trip comes with a real video from our account.',
   wkKick: 'From our account', wkTitle: 'Moments from <em>this season.</em>',
   glKick: 'Photos', glTitle: 'From our <em>guests\' photos.</em>',
   whyKick: 'Why Damar', whyTitle: 'Service that <em>every guest mentions.</em>',
   rvKick: 'Reviews', rvTitle: 'Five stars, <em>25 times.</em>',
   bkKick: 'Book', bkTitle: 'A trip or a transfer? <em>We reply now.</em>', bkSub: 'Pick what you want and add your hotel. We confirm on WhatsApp, and you pay on the day.',
   st1: 'Pick a trip or a transfer', st2: 'We confirm on WhatsApp', st3: 'We pick you up at your hotel',
   fNotesPh: 'Number of kids, flight number...',
   viKick: 'Our office', viTitle: 'Next to CIB bank, <em>Port Ghalib.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Videos are from Damar Tours\' Instagram, photos from Google Maps; the transfer car photo is an Unsplash stock image for display only. Reviews are translated from Google.'
  }
 },
 crm: {
  prefix: 'DT', start: 5100, cur: { ar: '€', en: '€' },
  item: { ar: 'حجز', en: 'booking' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'New' }, { id: 'confirmed', ar: 'مؤكد', en: 'Confirmed' }, { id: 'assigned', ar: 'السائق جاهز', en: 'Driver set' }, { id: 'done', ar: 'تم', en: 'Done' }],
  doneId: 'done', lostId: 'cancel', lost: { ar: 'ملغي', en: 'Cancelled' },
  kpi: ['new', 'confirmed', 'assigned'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'توصيلات اليوم' : 'Transfers today', I.filter(j => j.date === DB.off(0) && j.kind === 'transfer' && j.status !== 'cancel').length]],
  sources: ['whatsapp', 'website', 'instagram', 'facebook', 'google', 'hotel', 'referral', 'repeat'],
  fields: [
   { k: 'kind', type: 'select', ar: 'النوع', en: 'Type', card: true, opts: [{ v: 'trip', ar: 'رحلة', en: 'Trip' }, { v: 'transfer', ar: 'توصيل', en: 'Transfer' }] },
   { k: 'pax', type: 'number', ar: 'عدد الأشخاص', en: 'People', card: true, icon: '👥 ' },
   { k: 'hotel', ar: 'الفندق', en: 'Hotel', card: true, icon: '🏨 ' },
   { k: 'flight', ar: 'رقم الرحلة الجوية', en: 'Flight no.', card: true, icon: '✈ ' },
   { k: 'dir', type: 'select', ar: 'الاتجاه', en: 'Direction', opts: [{ v: '', ar: '—', en: '—' }, { v: 'in', ar: 'من المطار للفندق', en: 'Airport → hotel' }, { v: 'out', ar: 'من الفندق للمطار', en: 'Hotel → airport' }] },
   { k: 'driver', type: 'select', ar: 'السائق / المرشد', en: 'Driver / guide', opts: [{ v: '', ar: '—', en: '—' }, { v: 'ammar', ar: 'عمّار', en: 'Ammar' }, { v: 'd2', ar: 'سائق 2', en: 'Driver 2' }, { v: 'd3', ar: 'سائق 3', en: 'Driver 3' }] },
   { k: 'lang', type: 'select', ar: 'اللغة', en: 'Language', opts: [{ v: 'en', ar: 'إنجليزي', en: 'English' }, { v: 'de', ar: 'ألماني', en: 'German' }, { v: 'it', ar: 'إيطالي', en: 'Italian' }, { v: 'nl', ar: 'هولندي', en: 'Dutch' }, { v: 'pl', ar: 'بولندي', en: 'Polish' }, { v: 'ar', ar: 'عربي', en: 'Arabic' }] },
   { k: 'country', grp: 'cust', ar: 'الدولة', en: 'Country' }
  ],
  blank: { kind: 'trip' },
  custCol: 'country',
  line: (j, h) => (j.kind === 'transfer' ? (h.fv(j, 'dir') || h.svN(j)) + (j.flight ? ' · ✈ ' + j.flight : '') : h.svN(j)) + (j.pax ? ' · ' + j.pax + (h.lang === 'ar' ? ' أشخاص' : ' ppl') : ''),
  agendaLine: (j, h) => [j.kind === 'transfer' ? '✈ ' + (j.flight || '') + ' ' + (h.fv(j, 'dir') || '') : h.svN(j), j.hotel, h.fv(j, 'driver')].filter(Boolean).join(' · '),
  msgs: (j, h) => j.kind === 'transfer' ? [
   { ar: 'تأكيد التوصيل', en: 'Confirm transfer', text: `Hello ${j.name}, your transfer is confirmed for ${j.date} at ${j.time || ''}${j.flight ? ', flight ' + j.flight : ''}. Our driver will wait for you with a sign with your name. If your flight is late, don't worry, we wait. Damar Tours` },
   { ar: 'بيانات السائق', en: 'Driver details', text: `Hello ${j.name}, your driver today is ${h.fv(j, 'driver') || 'our driver'}. Phone / WhatsApp: +20 1033979290. See you soon! Damar Tours` }
  ] : [
   { ar: 'تأكيد الرحلة', en: 'Confirm trip', text: `Hello ${j.name}, your trip "${h.svN(j)}" is confirmed for ${j.date}. Pickup ${j.time || ''} at ${j.hotel || 'your hotel'} reception. Damar Tours` },
   { ar: 'إرسال الفيديو', en: 'Send video', text: `Hello ${j.name}, thank you for joining Damar Tours! Here is the video from your trip: ` }
  ],
  follow: { days: 1, ar: 'اطلب تقييم جوجل', en: 'Ask for a Google review', msg: j => `Hello ${j.name}, thank you for choosing Damar Tours! Come as a guest, leave as a friend. A short Google review would mean a lot to us: https://www.google.com/maps/search/?api=1&query=Damar+Tours+Marsa+Alam` },
  print: { ar: 'قسيمة الحجز', en: 'Booking voucher' },
  T: {
   ar: { newItem: '+ حجز جديد', v_agenda: 'جدول اليوم', s_agenda: 'التوصيلات والرحلات بالساعة والسائق', bySvc: 'الأكثر طلبًا', total: 'السعر (يورو)', d_info: 'الحجز' },
   en: { v_agenda: 'Day plan', s_agenda: 'Transfers and trips by time and driver', total: 'Price (EUR)', d_info: 'Booking' }
  },
  seed: [
   { name: 'Klaus Weber', phone: '491511234567', country: 'Deutschland', kind: 'transfer', dir: 'in', services: ['transfer'], d: 0, time: '14:35', flight: 'DE 1416', status: 'assigned', pax: 2, hotel: 'Port Ghalib Resort', driver: 'ammar', lang: 'de', source: 'whatsapp', total: 30, paid: 0 },
   { name: 'Sanne de Vries', phone: '31612345678', country: 'Nederland', kind: 'trip', services: ['dolphin'], d: 0, time: '06:45', status: 'assigned', pax: 4, hotel: 'Jaz Grand Marsa', driver: 'd2', lang: 'nl', source: 'repeat', total: 180, paid: 180 },
   { name: 'Giulia Ferrari', phone: '393331234567', country: 'Italia', kind: 'trip', services: ['turtle'], d: 1, time: '08:30', status: 'confirmed', pax: 3, hotel: 'Albatros Palace', lang: 'it', source: 'instagram', total: 105, paid: 0, notes: 'Two kids, 6 and 9' },
   { name: 'Thomas Müller', phone: '491761234567', country: 'Deutschland', kind: 'transfer', dir: 'out', services: ['transfer'], d: 1, time: '05:00', flight: 'XQ 157', status: 'confirmed', pax: 3, hotel: 'Marina Lodge', lang: 'de', source: 'website', total: 30, paid: 0 },
   { name: 'Kasia Nowicka', phone: '48600111222', country: 'Polska', kind: 'trip', services: ['dugong'], d: 2, time: '08:00', status: 'new', pax: 2, hotel: 'Pickalbatros Sands', lang: 'pl', source: 'website' },
   { name: 'Pieter Jansen', phone: '31623456789', country: 'Nederland', kind: 'transfer', dir: 'in', services: ['transfer'], d: 2, time: '22:10', flight: 'HV 6893', status: 'new', pax: 2, hotel: 'Port Ghalib Resort', lang: 'nl', source: 'whatsapp' },
   { name: 'Marco Bianchi', phone: '393281234567', country: 'Italia', kind: 'trip', services: ['luxor'], d: 3, time: '04:30', status: 'confirmed', pax: 2, hotel: 'Albatros Sands', driver: 'ammar', lang: 'it', source: 'facebook', total: 190, paid: 50 },
   { name: 'Anja Schmidt', phone: '491621234567', country: 'Deutschland', kind: 'trip', services: ['luli'], d: 4, time: '08:30', status: 'new', pax: 2, hotel: 'Jaz Grand Marsa', lang: 'de', source: 'google' },
   { name: 'Ahmed Samir', phone: '01001234567', country: 'Egypt', kind: 'trip', services: ['safari'], d: 1, time: '15:00', status: 'confirmed', pax: 5, hotel: 'Marina Lodge', lang: 'ar', source: 'referral', total: 120, paid: 0 },
   { name: 'Cristina T.', phone: '40721234567', country: 'Romania', kind: 'trip', services: ['luli'], d: -2, time: '08:30', status: 'done', pax: 2, hotel: 'Port Ghalib Resort', driver: 'ammar', lang: 'en', source: 'instagram', total: 90, paid: 90 },
   { name: 'Diana F.', phone: '491701112223', country: 'Deutschland', kind: 'transfer', dir: 'in', services: ['transfer'], d: -1, time: '23:50', flight: 'DE 2290', status: 'done', pax: 2, hotel: 'Albatros Palace', driver: 'ammar', lang: 'de', source: 'website', total: 30, paid: 30, notes: 'Flight 2h late, driver waited' },
   { name: 'Stephanie J.', phone: '31634567890', country: 'Nederland', kind: 'trip', services: ['turtle'], d: -5, time: '08:30', status: 'done', pax: 4, hotel: 'Jaz Grand Marsa', driver: 'd2', lang: 'nl', source: 'hotel', total: 140, paid: 140, fu: 1 },
   { name: 'Luca Romano', phone: '393201234567', country: 'Italia', kind: 'trip', services: ['dolphin'], d: 2, time: '06:45', status: 'cancel', pax: 2, hotel: 'Marina Lodge', lang: 'it', source: 'website', notes: 'Sea too windy, moved to next week' }
  ]
 }
};
