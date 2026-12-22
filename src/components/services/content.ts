export type Locale = 'en' | 'ar';

export type Service = {
  slug: string;
  image: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  overview: Record<Locale, string>;
  sections: Array<{
    title: Record<Locale, string>;
    items: Record<Locale, string[]>;
  }>;
  process?: Record<Locale, string[]>;
  faqs: Array<{
    question: Record<Locale, string>;
    answer: Record<Locale, string>;
  }>;
  note?: Record<Locale, string>;
  audience?: { title: Record<Locale, string>; text: Record<Locale, string> };
  meta?: Record<Locale, { title: string; description: string }>;
};

export const services: Service[] = [
  {
    slug: 'ddp-door-to-door',
    image: 'services/ddp-door-to-door.webp',
    title: {
      en: 'DDP Door-to-Door: Delivered, Cleared, Duty Paid',
      ar: 'الشحن DDP من الباب إلى الباب: تسليم وتخليص وسداد للرسوم',
    },
    subtitle: {
      en: "The simplest way to import and export. One price covers everything, from your supplier's door to yours.",
      ar: 'الطريقة الأبسط للاستيراد والتصدير. سعر واحد يشمل كل شيء، من باب المورّد إلى بابك.',
    },
    overview: {
      en: 'With our DDP solution, you no longer manage carriers, brokers, duty payments or delivery schedules. We handle the entire chain, from origin pickup and export formalities to international freight, import clearance, payment of duties and taxes, and final delivery. You receive one quotation, one invoice and one point of contact.',
      ar: 'مع حلّ DDP من شركتنا، لن تحتاج بعد اليوم إلى إدارة شركات النقل أو الوسطاء أو سداد الرسوم أو جداول التسليم. فنحن نتولى السلسلة بأكملها: من الاستلام في بلد المنشأ وإجراءات التصدير، إلى الشحن الدولي، والتخليص عند الاستيراد، وسداد الرسوم والضرائب، وصولًا إلى التسليم النهائي. تحصل على عرض سعر واحد، وفاتورة واحدة، وجهة اتصال واحدة.',
    },
    sections: [
      {
        title: { en: "What's included", ar: 'ما تشمله الخدمة' },
        items: {
          en: [
            'Pickup from the supplier or factory',
            'Export documentation and clearance at origin',
            'International freight by air, sea or road',
            'Advance Cargo Information (ACI) registration and import clearance in Egypt',
            'Payment of duties, taxes and port charges',
            'Final delivery to your warehouse, site or customer',
          ],
          ar: [
            'الاستلام من المورّد أو المصنع',
            'إعداد مستندات التصدير والتخليص في بلد المنشأ',
            'الشحن الدولي جوًا أو بحرًا أو برًا',
            'التسجيل المسبق للشحنة (ACI) والتخليص الجمركي عند الاستيراد في مصر',
            'سداد الرسوم الجمركية والضرائب ومصاريف الموانئ',
            'التسليم النهائي إلى مستودعك أو موقعك أو عميلك',
          ],
        },
      },
      {
        title: { en: 'Benefits', ar: 'المزايا' },
        items: {
          en: [
            'Total landed-cost certainty, with no hidden charges',
            'Faster, smoother clearance managed by specialists',
            'Reduced administrative workload and risk',
            'Ideal for importers, e-commerce sellers and businesses entering new markets',
          ],
          ar: [
            'وضوح كامل في التكلفة النهائية دون أي رسوم خفية',
            'تخليص أسرع وأكثر سلاسة يديره متخصصون',
            'تقليل الأعباء الإدارية والمخاطر',
            'الخيار الأمثل للمستوردين، وتجار التجارة الإلكترونية، والشركات التي تدخل أسواقًا جديدة',
          ],
        },
      },
    ],
    faqs: [
      {
        question: {
          en: 'Is the DDP price really final?',
          ar: 'هل سعر DDP نهائي فعلًا؟',
        },
        answer: {
          en: 'Yes. Once your cargo details are confirmed, the quotation includes freight, clearance, duties, taxes and delivery. Any change in cargo specifications will be reviewed and agreed with you before shipment.',
          ar: 'نعم. بمجرد تأكيد بيانات شحنتك، يشمل عرض السعر النقل والتخليص والرسوم والضرائب والتسليم. وأي تغيير في مواصفات البضاعة تتم مراجعته والاتفاق عليه معك قبل الشحن.',
        },
      },
      {
        question: {
          en: 'Which countries can you ship from under DDP?',
          ar: 'من أي الدول يمكنكم الشحن بنظام DDP؟',
        },
        answer: {
          en: 'We ship from major manufacturing and trading hubs worldwide, including China, Turkey, Europe, the Gulf and the United States.',
          ar: 'نشحن من أهم مراكز التصنيع والتجارة حول العالم، ومنها الصين وتركيا وأوروبا ودول الخليج والولايات المتحدة.',
        },
      },
    ],
  },
  {
    slug: 'air-freight',
    image: 'services/air-transport.webp',
    meta: {
      en: {
        title: 'Air Freight Services Egypt | DDP Egypt',
        description:
          'Fast, secure air cargo worldwide, including perishables, pharma and dangerous goods, with door-to-door delivery.',
      },
      ar: {
        title: 'خدمات الشحن الجوي في مصر | DDP Egypt',
        description:
          'شحن جوي سريع وآمن لجميع أنحاء العالم، يشمل البضائع سريعة التلف والأدوية والبضائع الخطرة، مع التسليم حتى الباب.',
      },
    },
    title: { en: 'Air Freight', ar: 'الشحن الجوي' },
    subtitle: {
      en: 'Speed, security and global reach for your most time-critical and high-value cargo.',
      ar: 'السرعة والأمان والامتداد العالمي لشحناتك الأكثر إلحاحًا والأعلى قيمة.',
    },
    overview: {
      en: 'When time defines value, air freight delivers. Through strong relationships with leading airlines, we secure reliable capacity and competitive rates on key routes worldwide, with door-to-door, airport-to-door and consolidated options to match your schedule and budget.',
      ar: 'حين يكون الوقت هو القيمة، يكون الشحن الجوي هو الحل. وبفضل علاقاتنا القوية مع كبرى شركات الطيران، نضمن لك سعات موثوقة وأسعارًا تنافسية على أهم المسارات العالمية، مع خيارات من الباب إلى الباب، ومن المطار إلى الباب، والشحن المجمّع، بما يتوافق مع جدولك وميزانيتك.',
    },
    sections: [
      {
        title: { en: 'Capabilities', ar: 'الإمكانات' },
        items: {
          en: [
            'Express and standard air cargo',
            'Consolidated (shared) and direct shipments',
            'Perishables and temperature-sensitive goods',
            'Pharmaceuticals and medical supplies',
            'Dangerous goods, handled in line with IATA regulations',
            'Air charter for urgent or oversized cargo',
          ],
          ar: [
            'شحن جوي سريع وعادي',
            'شحنات مجمّعة ومباشرة',
            'البضائع سريعة التلف والحساسة لدرجات الحرارة',
            'الأدوية والمستلزمات الطبية',
            'البضائع الخطرة وفق لوائح الاتحاد الدولي للنقل الجوي (IATA)',
            'تأجير الطائرات للشحنات العاجلة أو الضخمة',
          ],
        },
      },
    ],
    process: {
      en: [
        'Book & Confirm: share cargo details, route and deadlines.',
        'Prepare & Comply: we handle packing guidance, labeling, ACI registration and documentation.',
        'Fly & Monitor: your cargo flies on the best-fit routing with milestone updates.',
        'Clear & Deliver: we clear customs and deliver to your door.',
      ],
      ar: [
        'الحجز والتأكيد: شاركنا بيانات الشحنة والمسار والمواعيد.',
        'التجهيز والامتثال: نتولى إرشادات التغليف، والملصقات، وتسجيل ACI، والمستندات.',
        'الشحن والمتابعة: تنطلق شحنتك على المسار الأنسب مع تحديثات في كل مرحلة.',
        'التخليص والتسليم: ننهي الإجراءات الجمركية ونسلّم الشحنة إلى بابك.',
      ],
    },
    faqs: [
      {
        question: {
          en: 'What documents are required for air freight?',
          ar: 'ما المستندات المطلوبة للشحن الجوي؟',
        },
        answer: {
          en: 'Typically an Air Waybill, commercial invoice, packing list and certificate of origin, plus any permits or dangerous goods declarations your cargo requires. For imports into Egypt, an ACID number is also required. We prepare and verify everything for you.',
          ar: 'عادةً: بوليصة الشحن الجوي، والفاتورة التجارية، وقائمة التعبئة، وشهادة المنشأ، إضافةً إلى أي تصاريح أو إقرارات بضائع خطرة تتطلبها شحنتك. وللاستيراد إلى مصر يلزم أيضًا رقم ACID. ونحن نجهّز جميع المستندات ونراجعها نيابةً عنك.',
        },
      },
      {
        question: {
          en: 'Why does air freight cost more, and when is it worth it?',
          ar: 'لماذا تكون تكلفة الشحن الجوي أعلى، ومتى تستحق ذلك؟',
        },
        answer: {
          en: 'Air freight reflects the premium of speed, limited capacity and fuel. It pays for itself when delays are costly: urgent spare parts, perishable goods, high-value products and time-sensitive launches.',
          ar: 'تعكس تكلفة الشحن الجوي قيمة السرعة ومحدودية السعات وتكاليف الوقود. وتصبح استثمارًا مجديًا حين يكون التأخير مكلفًا: قطع الغيار العاجلة، والبضائع سريعة التلف، والمنتجات عالية القيمة، والإطلاقات المرتبطة بمواعيد محددة.',
        },
      },
      {
        question: {
          en: 'Do you offer door-to-door air freight?',
          ar: 'هل تقدّمون الشحن الجوي من الباب إلى الباب؟',
        },
        answer: {
          en: 'Yes, including pickup at origin, export and import clearance, and final delivery.',
          ar: 'نعم، ويشمل ذلك الاستلام من بلد المنشأ، والتخليص عند التصدير والاستيراد، والتسليم النهائي.',
        },
      },
    ],
  },
  {
    slug: 'sea-freight',
    meta: {
      en: {
        title: 'Sea Freight FCL & LCL Egypt | DDP Egypt',
        description:
          'Cost-efficient ocean freight: FCL, LCL, RoRo, reefer and breakbulk, with clearance and inland delivery.',
      },
      ar: {
        title: 'الشحن البحري حاويات كاملة وجزئية | DDP Egypt',
        description:
          'شحن بحري اقتصادي: حاويات كاملة وجزئية ورورو ومبرّدة وبضائع عامة، مع التخليص والتوصيل الداخلي.',
      },
    },
    image: 'services/maritime-transport.webp',
    title: { en: 'Sea Freight', ar: 'الشحن البحري' },
    subtitle: {
      en: "Cost-efficient, high-capacity ocean solutions on the world's major trade lanes.",
      ar: 'حلول بحرية اقتصادية وعالية السعة عبر أهم الخطوط التجارية في العالم.',
    },
    overview: {
      en: 'Ocean freight carries the vast majority of world trade, and for good reason: unmatched capacity at the lowest cost per unit. We partner with leading shipping lines to secure space, competitive rates and dependable schedules, then manage every step from container loading to final delivery.',
      ar: 'يحمل الشحن البحري الجزء الأكبر من التجارة العالمية، ولسبب وجيه: سعة لا مثيل لها بأقل تكلفة للوحدة. نتعاون مع كبرى الخطوط الملاحية لنضمن لك المساحة والأسعار التنافسية والجداول الموثوقة، ثم ندير كل خطوة بدءًا من تحميل الحاوية وحتى التسليم النهائي.',
    },
    sections: [
      {
        title: { en: 'Capabilities', ar: 'الإمكانات' },
        items: {
          en: [
            'Full Container Load (FCL)',
            'Less than Container Load (LCL) consolidation',
            'Special equipment: open-top, flat-rack and reefer containers',
            'Roll-on/Roll-off (RoRo) for vehicles and machinery',
            'Breakbulk and charter solutions',
            'Multimodal sea-road and sea-air connections',
          ],
          ar: [
            'شحن الحاويات الكاملة (FCL)',
            'شحن الحاويات الجزئية المجمّعة (LCL)',
            'المعدات الخاصة: الحاويات مفتوحة السقف، والمسطحة، والمبرّدة',
            'سفن الدحرجة (RoRo) للمركبات والمعدات',
            'البضائع العامة (Breakbulk) وتأجير السفن',
            'حلول متعددة الوسائط تربط البحر بالبر والجو',
          ],
        },
      },
    ],
    process: {
      en: [
        'Request & Book: share your cargo details and we advise the best solution.',
        'Pickup & Load: we collect and secure your goods in the right container.',
        'Ocean Transit: your cargo sails with reliable carriers while we monitor progress.',
        'Clear & Deliver: we manage port formalities, clearance and inland delivery.',
      ],
      ar: [
        'الطلب والحجز: شاركنا بيانات الشحنة وسنرشّح لك الحل الأنسب.',
        'الاستلام والتحميل: نستلم بضائعك ونؤمّنها داخل الحاوية المناسبة.',
        'الرحلة البحرية: تُبحر شحنتك مع خطوط ملاحية موثوقة بينما نتابع تقدّمها.',
        'التخليص والتسليم: نتولى إجراءات الميناء والتخليص والتوصيل الداخلي.',
      ],
    },
    faqs: [
      {
        question: {
          en: 'Should I ship FCL or LCL?',
          ar: 'هل أشحن بحاوية كاملة أم جزئية؟',
        },
        answer: {
          en: 'If your cargo fills most of a container, FCL usually offers better cost and security. For smaller volumes, LCL lets you share container space and pay only for what you use.',
          ar: 'إذا كانت بضائعك تملأ معظم الحاوية، فالحاوية الكاملة تمنحك عادةً تكلفة أفضل وأمانًا أعلى. أما للكميات الأصغر، فتتيح لك الحاوية الجزئية مشاركة المساحة ودفع تكلفة ما تستخدمه فقط.',
        },
      },
      {
        question: {
          en: 'What is the difference between demurrage and detention?',
          ar: 'ما الفرق بين رسوم الأرضيات (Demurrage) ورسوم التأخير (Detention)؟',
        },
        answer: {
          en: 'Demurrage is charged when a container stays at the port beyond the free period; detention is charged when it is kept outside the port beyond the agreed time. Our planning is designed to minimize both.',
          ar: 'تُفرض رسوم الأرضيات عند بقاء الحاوية في الميناء بعد انتهاء المدة المجانية، بينما تُفرض رسوم التأخير عند الاحتفاظ بالحاوية خارج الميناء بعد المدة المتفق عليها. ونخطط شحناتك بما يقلّل كليهما إلى الحد الأدنى.',
        },
      },
      {
        question: {
          en: 'Will I know where my shipment is?',
          ar: 'هل سأعرف أين توجد شحنتي؟',
        },
        answer: {
          en: 'Yes. We share status updates at every key milestone and notify you proactively of any schedule changes.',
          ar: 'نعم. نوافيك بتحديثات عند كل مرحلة رئيسية، ونبلغك بشكل استباقي بأي تغيير في المواعيد.',
        },
      },
    ],
  },
  {
    slug: 'road-transport',
    image: 'services/road-transport.webp',
    title: { en: 'Road Transport', ar: 'النقل البري' },
    subtitle: {
      en: 'Flexible, dependable trucking across Egypt and beyond its borders.',
      ar: 'نقل بري مرن وموثوق داخل مصر وعبر حدودها.',
    },
    overview: {
      en: 'Road freight connects every link in your supply chain: from ports and airports to factories, warehouses and customers. We match each load with the right vehicle, plan the most efficient route and keep you informed from collection to delivery.',
      ar: 'يربط النقل البري جميع حلقات سلسلة الإمداد لديك: من الموانئ والمطارات إلى المصانع والمستودعات والعملاء. نختار لكل حمولة المركبة المناسبة، ونخطط المسار الأكثر كفاءة، ونطلعك على المستجدات من الاستلام حتى التسليم.',
    },
    sections: [
      {
        title: { en: 'Capabilities', ar: 'الإمكانات' },
        items: {
          en: [
            'Domestic distribution from all Egyptian seaports and airports',
            'Cross-border transport to neighboring countries',
            'Full truckload (FTL) and part load (LTL)',
            'Vehicles from light vans to 40-foot trailers',
            'Low-bed and specialized trailers for heavy and oversized cargo',
          ],
          ar: [
            'التوزيع المحلي من جميع الموانئ البحرية والمطارات المصرية',
            'النقل العابر للحدود إلى الدول المجاورة',
            'الشحن بحمولة كاملة أو جزئية',
            'مركبات تبدأ من سيارات النقل الخفيف وحتى المقطورات 40 قدمًا',
            'مقطورات منخفضة ومتخصصة للبضائع الثقيلة والضخمة',
          ],
        },
      },
    ],
    faqs: [
      {
        question: {
          en: 'Can I choose the truck size?',
          ar: 'هل يمكنني اختيار حجم الشاحنة؟',
        },
        answer: {
          en: 'Yes. We recommend the most cost-efficient vehicle for your cargo, and you always have the final say.',
          ar: 'نعم. نرشّح لك المركبة الأكثر كفاءة من حيث التكلفة لحمولتك، ويبقى القرار النهائي لك.',
        },
      },
      {
        question: {
          en: 'How do you handle cross-border customs?',
          ar: 'كيف تتعاملون مع الجمارك في النقل العابر للحدود؟',
        },
        answer: {
          en: 'Our team prepares all documentation and coordinates with customs authorities on both sides of the border for a fast, smooth crossing.',
          ar: 'يجهّز فريقنا جميع المستندات وينسّق مع السلطات الجمركية على جانبي الحدود لضمان عبور سريع وسلس.',
        },
      },
      {
        question: {
          en: 'What happens if there is a delay on the road?',
          ar: 'ماذا يحدث إذا حدث تأخير على الطريق؟',
        },
        answer: {
          en: 'We monitor shipments in transit, inform you immediately of any disruption and put alternative solutions in place wherever possible.',
          ar: 'نتابع الشحنات أثناء النقل، ونبلغك فورًا بأي طارئ، ونضع حلولًا بديلة كلما أمكن ذلك.',
        },
      },
    ],
  },
  {
    slug: 'customs-brokerage',
    meta: {
      en: {
        title: 'Customs Clearance & ACI Egypt | DDP Egypt',
        description:
          'Expert customs brokerage in Egypt: ACI and Nafeza, HS classification and all declaration types.',
      },
      ar: {
        title: 'التخليص الجمركي ونظام ACI في مصر | DDP Egypt',
        description:
          'تخليص جمركي احترافي في مصر: نظام ACI ومنصة نافذة، وتصنيف البنود الجمركية، وجميع أنواع الإقرارات.',
      },
    },
    image: 'services/customs-brokerage.webp',
    title: { en: 'Customs Brokerage', ar: 'التخليص الجمركي' },
    subtitle: {
      en: 'Fast, compliant clearance that keeps your goods moving and your business protected.',
      ar: 'تخليص سريع ومتوافق مع اللوائح، يحافظ على حركة بضائعك ويحمي أعمالك.',
    },
    overview: {
      en: 'Customs is where shipments are most often delayed, and where mistakes become costly. Our brokerage specialists manage classification, valuation, documentation and declarations with precision, so your cargo clears quickly and you avoid penalties, storage charges and lost sales.',
      ar: 'الجمارك هي المرحلة التي تتأخر فيها الشحنات غالبًا، وحيث تصبح الأخطاء مكلفة. يتولى متخصصو التخليص لدينا التصنيف والتقييم والمستندات والإقرارات بدقة، لتُفرج عن بضائعك سريعًا وتتجنب الغرامات ورسوم التخزين وخسارة المبيعات.',
    },
    sections: [
      {
        title: { en: 'Capabilities', ar: 'الإمكانات' },
        items: {
          en: [
            'Import and export clearance for air, sea (FCL/LCL), RoRo and breakbulk',
            'Advance Cargo Information (ACI) registration and ACID coordination via Nafeza',
            'HS code classification and duty optimization',
            'All declaration types: commercial, investment, temporary import and re-export, inward processing, samples, non-commercial and bonded',
            'Permits, certificates and regulatory approvals',
            'Clear status reporting and complete documentation records',
          ],
          ar: [
            'التخليص عند الاستيراد والتصدير للشحن الجوي والبحري (كامل وجزئي) والرورو والبضائع العامة',
            'التسجيل المسبق للشحنات (ACI) وتنسيق رقم ACID عبر منصة نافذة',
            'تصنيف البنود الجمركية (HS) وتحسين الأعباء الجمركية',
            'جميع أنواع الإقرارات: التجارية، والاستثمارية، والإفراج المؤقت وإعادة التصدير، والتصنيع، والعينات، وغير التجارية، والمخازن الجمركية',
            'التصاريح والشهادات والموافقات الرقابية',
            'تقارير واضحة عن حالة الشحنة وسجلات كاملة للمستندات',
          ],
        },
      },
    ],
    faqs: [
      {
        question: {
          en: 'What is ACI, and does it apply to my shipment?',
          ar: 'ما هو نظام ACI، وهل ينطبق على شحنتي؟',
        },
        answer: {
          en: "Advance Cargo Information is Egypt's mandatory pre-registration system for imports, required for sea freight since 2021 and for air freight since January 2026. Shipment data must be registered before loading, and we guide you and your supplier through every step.",
          ar: 'نظام المعلومات المسبقة عن الشحنات (ACI) هو نظام التسجيل المسبق الإلزامي للواردات إلى مصر، وهو مطبّق على الشحن البحري منذ عام 2021، وعلى الشحن الجوي منذ يناير 2026. ويجب تسجيل بيانات الشحنة قبل تحميلها، ونحن نرشدك أنت ومورّدك في كل خطوة.',
        },
      },
      {
        question: {
          en: 'Can you speed up clearance?',
          ar: 'هل يمكنكم تسريع إجراءات التخليص؟',
        },
        answer: {
          en: 'Yes. Accurate, pre-verified documentation is the single biggest factor in fast clearance, and it is exactly what our specialists deliver.',
          ar: 'نعم. فدقة المستندات ومراجعتها المسبقة هي العامل الأهم في سرعة التخليص، وهذا تحديدًا ما يقدّمه خبراؤنا.',
        },
      },
      {
        question: {
          en: 'Can I use your brokerage service only?',
          ar: 'هل يمكنني الاستعانة بخدمة التخليص الجمركي فقط؟',
        },
        answer: {
          en: 'Absolutely. You can use our customs brokerage as a standalone service, whoever carries your freight.',
          ar: 'بالتأكيد. يمكنك الاستفادة من خدمة التخليص الجمركي لدينا بشكل مستقل، أيًا كانت الجهة التي تتولى نقل شحنتك.',
        },
      },
    ],
  },
  {
    slug: 'project-oversize-cargo',
    image: 'services/project-oversize-cargo.webp',
    title: {
      en: 'Project & Oversize Cargo',
      ar: 'شحن المشروعات والبضائع الضخمة',
    },
    subtitle: {
      en: 'Engineered logistics for cargo that is too big, too heavy or too critical for standard solutions.',
      ar: 'حلول لوجستية هندسية للبضائع الأكبر حجمًا، والأثقل وزنًا، والأكثر حساسية من أن تناسبها الحلول التقليدية.',
    },
    overview: {
      en: 'Turbines, transformers, production lines and heavy machinery demand meticulous planning. We design every move around the cargo, from route surveys and permits to lifting plans, specialized equipment and escorts, so your project stays on schedule and within budget.',
      ar: 'تتطلب التوربينات والمحوّلات وخطوط الإنتاج والمعدات الثقيلة تخطيطًا بالغ الدقة. لذلك نصمّم كل عملية نقل حول طبيعة الشحنة، بدءًا من مسح المسارات واستخراج التصاريح، وصولًا إلى خطط الرفع والمعدات المتخصصة والمرافقة، ليبقى مشروعك ملتزمًا بجدوله الزمني وميزانيته.',
    },
    sections: [
      {
        title: { en: 'Capabilities', ar: 'الإمكانات' },
        items: {
          en: [
            'Out-of-gauge (OOG) and heavy-lift cargo',
            'Breakbulk and vessel chartering',
            'Route surveys and feasibility studies',
            'Permits, escorts and authority approvals',
            'Specialized trailers, cranes and lifting equipment',
            'Single-point coordination from origin to site',
          ],
          ar: [
            'البضائع غير القياسية الأبعاد والثقيلة',
            'البضائع العامة وتأجير السفن',
            'مسح المسارات ودراسات الجدوى',
            'التصاريح والمرافقة وموافقات الجهات المختصة',
            'مقطورات ورافعات ومعدات رفع متخصصة',
            'تنسيق موحّد من بلد المنشأ حتى موقع المشروع',
          ],
        },
      },
    ],
    faqs: [
      {
        question: {
          en: 'Do you provide cost estimates before shipping?',
          ar: 'هل تقدّمون تقديرًا للتكلفة قبل الشحن؟',
        },
        answer: {
          en: 'Yes. You receive a detailed quotation tailored to your cargo dimensions, weight, route and timeline.',
          ar: 'نعم. تحصل على عرض سعر مفصّل وفقًا لأبعاد شحنتك ووزنها ومسارها وجدولها الزمني.',
        },
      },
      {
        question: {
          en: 'How do you manage safety and compliance?',
          ar: 'كيف تضمنون السلامة والامتثال؟',
        },
        answer: {
          en: 'Through engineering-led planning, authority approvals, qualified operators and close supervision at every stage.',
          ar: 'من خلال تخطيط هندسي دقيق، والحصول على موافقات الجهات المختصة، والاستعانة بمشغّلين مؤهلين، والإشراف المباشر في كل مرحلة.',
        },
      },
    ],
  },
  {
    slug: 'warehousing-distribution',
    image: 'services/warehousing-solutions.webp',
    title: { en: 'Warehousing & Distribution', ar: 'التخزين والتوزيع' },
    subtitle: {
      en: 'Secure, flexible storage that scales with your business.',
      ar: 'تخزين آمن ومرن ينمو مع نمو أعمالك.',
    },
    overview: {
      en: 'Our warehousing solutions give you the space and control you need, without the fixed costs of running your own facility. Store short or long term, add value-added services as you need them, and distribute with confidence.',
      ar: 'تمنحك حلول التخزين لدينا المساحة والتحكم اللذين تحتاجهما، دون التكاليف الثابتة لإدارة منشأتك الخاصة. خزّن لفترة قصيرة أو طويلة، وأضف خدمات القيمة المضافة حسب حاجتك، ووزّع بثقة.',
    },
    sections: [
      {
        title: { en: 'Capabilities', ar: 'الإمكانات' },
        items: {
          en: [
            'Palletized storage on racks or floor, and shelving',
            'Short-term and long-term contracts',
            'Labeling, sorting, kitting and consolidation',
            'Container and trailer loading and unloading',
            'Inventory control with regular stock reporting',
            'Distribution to your customers and retail points',
            'Monitored facilities with controlled access',
          ],
          ar: [
            'تخزين على منصات (رفوف أو أرضي) وأرفف',
            'عقود تخزين قصيرة وطويلة الأجل',
            'وضع الملصقات، والفرز، والتجميع، والتعبئة',
            'تحميل وتفريغ الحاويات والمقطورات',
            'إدارة المخزون مع تقارير دورية',
            'التوزيع إلى عملائك ونقاط البيع',
            'منشآت مراقبة بنظام دخول مُحكم',
          ],
        },
      },
    ],
    faqs: [
      {
        question: {
          en: 'Can I scale space up or down?',
          ar: 'هل يمكنني زيادة المساحة أو تقليلها؟',
        },
        answer: {
          en: 'Yes. Space and volume are flexible, so you pay for what your business needs as it grows or changes with the season.',
          ar: 'نعم. المساحة والسعة مرنتان، فتدفع مقابل ما تحتاجه أعمالك فعليًا مع نموها أو تغيّرها الموسمي.',
        },
      },
      {
        question: {
          en: 'Will I receive stock reports?',
          ar: 'هل سأحصل على تقارير بالمخزون؟',
        },
        answer: {
          en: 'Yes. We provide regular inventory reports so you always know what you have and where.',
          ar: 'نعم. نوفّر تقارير دورية بالمخزون لتعرف دائمًا ما لديك ومكانه.',
        },
      },
    ],
  },
  {
    slug: 'cargo-insurance',
    image: 'services/cargo-insurance.webp',
    title: { en: 'Cargo Insurance', ar: 'التأمين على البضائع' },
    subtitle: {
      en: 'Protect the value of your goods, from origin to destination.',
      ar: 'احمِ قيمة بضائعك، من بلد المنشأ حتى الوجهة النهائية.',
    },
    overview: {
      en: "Even the best-planned shipment faces risks beyond anyone's control. Working with reputable insurers, we arrange cover tailored to your cargo, route and mode of transport, at competitive premiums, and support you through any claim.",
      ar: 'حتى أفضل الشحنات تخطيطًا قد تواجه مخاطر خارجة عن إرادة الجميع. وبالتعاون مع شركات تأمين ذات سمعة راسخة، نرتّب لك تغطية مصمّمة وفق طبيعة بضائعك ومسارها ووسيلة نقلها، بأقساط تنافسية، ونساندك في أي مطالبة.',
    },
    sections: [
      {
        title: { en: 'Risks covered', ar: 'المخاطر المشمولة' },
        items: {
          en: [
            'Accidental damage during handling and transit',
            'Theft and hijacking',
            'Fire and explosion',
            'Natural disasters such as storms, floods and earthquakes',
            'Loss overboard',
            'General average contributions',
          ],
          ar: [
            'الأضرار العرضية أثناء المناولة والنقل',
            'السرقة والاستيلاء',
            'الحريق والانفجار',
            'الكوارث الطبيعية كالعواصف والفيضانات والزلازل',
            'فقدان البضائع في البحر',
            'مساهمات العوارية العامة',
          ],
        },
      },
    ],
    note: {
      en: 'Coverage scope, exclusions and conditions are defined by each policy.',
      ar: 'يحدد كل وثيقة تأمين نطاق التغطية والاستثناءات والشروط.',
    },
    faqs: [
      {
        question: { en: 'How do I make a claim?', ar: 'كيف أتقدّم بمطالبة؟' },
        answer: {
          en: 'Contact our team. We help you prepare the documentation and follow up with the insurer until settlement.',
          ar: 'تواصل مع فريقنا، وسنساعدك في إعداد المستندات ومتابعة المطالبة مع شركة التأمين حتى التسوية.',
        },
      },
      {
        question: {
          en: 'Can I insure fragile or high-value goods?',
          ar: 'هل يمكنني التأمين على البضائع القابلة للكسر أو عالية القيمة؟',
        },
        answer: {
          en: 'Yes. Policies are tailored to the nature and value of your cargo.',
          ar: 'نعم. تُصمَّم الوثائق وفق طبيعة بضائعك وقيمتها.',
        },
      },
    ],
  },
  {
    slug: 'defense-government-logistics',
    image: 'services/military-shipping.webp',
    title: {
      en: 'Defense & Government Logistics',
      ar: 'الخدمات اللوجستية الدفاعية والحكومية',
    },
    subtitle: {
      en: 'Discreet, secure and fully compliant logistics for defense and government cargo.',
      ar: 'خدمات لوجستية تتسم بالسرية والأمان والامتثال الكامل للشحنات الدفاعية والحكومية.',
    },
    overview: {
      en: 'Defense logistics leaves no room for error. Our dedicated team plans and executes the movement of equipment, vehicles and sensitive cargo under strict security protocols, in full coordination with the relevant authorities and in compliance with all applicable regulations and permits.',
      ar: 'لا تحتمل الخدمات اللوجستية الدفاعية أي هامش للخطأ. يتولى فريقنا المتخصص تخطيط وتنفيذ نقل المعدات والمركبات والشحنات الحساسة وفق بروتوكولات أمنية صارمة، وبالتنسيق الكامل مع الجهات المختصة، وفي امتثال تام لجميع اللوائح والتصاريح المعمول بها.',
    },
    sections: [
      {
        title: { en: 'Capabilities', ar: 'الإمكانات' },
        items: {
          en: [
            'Equipment, spare parts and vehicle transport',
            'Specialized carriers for heavy and armored vehicles',
            'Sealed containers and escorted movements where required',
            'Coordination of permits with competent authorities',
            'Confidential handling and continuous monitoring',
          ],
          ar: [
            'نقل المعدات وقطع الغيار والمركبات',
            'ناقلات متخصصة للمركبات الثقيلة والمدرّعة',
            'حاويات مُحكمة الإغلاق ومرافقة أمنية عند الحاجة',
            'تنسيق التصاريح مع الجهات المختصة',
            'تعامل سرّي ومتابعة مستمرة',
          ],
        },
      },
    ],
    audience: {
      title: { en: 'Who we serve', ar: 'من نخدم' },
      text: {
        en: 'Government entities, defense contractors and authorized organizations.',
        ar: 'الجهات الحكومية، ومقاولو القطاع الدفاعي، والمؤسسات المعتمدة.',
      },
    },
    faqs: [],
  },
];

export const overviewCopy = {
  en: {
    title: 'Logistics Services, Fully Integrated',
    subtitle:
      'Every mode, every formality, every mile, managed by one expert team. Select a service to learn how we can move your business forward.',
    sectionTitle:
      'Complete Logistics Solutions, Engineered Around Your Business',
    intro:
      'From a single urgent parcel to a full-scale industrial project, we deliver the right mode, the right route and the right price.',
    cardDescriptions: [
      'Fully landed delivery with freight, customs, duties and taxes handled in one transparent price.',
      'Fast, secure air cargo for time-critical and high-value shipments worldwide.',
      "FCL, LCL, RoRo and breakbulk solutions on the world's major trade lanes.",
      'Domestic and cross-border trucking with the right vehicle for every load.',
      'Expert clearance for every shipment type, regime and declaration.',
      'Engineered logistics for heavy, out-of-gauge and project cargo.',
      'Secure, scalable storage with value-added services and inventory control.',
      'Comprehensive cover that protects the value of your goods in transit.',
      'Secure, fully compliant transport of defense equipment and sensitive cargo.',
    ],
    label: 'Services',
    quote: 'Request a Quote',
    more: 'Explore service',
  },
  ar: {
    title: 'خدمات لوجستية متكاملة بالكامل',
    subtitle:
      'كل وسيلة نقل، وكل إجراء، وكل مرحلة من الرحلة، يديرها فريق خبراء واحد. اختر الخدمة لتعرف كيف ندفع أعمالك إلى الأمام.',
    sectionTitle: 'حلول لوجستية متكاملة، مصمّمة حول احتياجات أعمالك',
    intro:
      'من شحنة عاجلة واحدة إلى مشروع صناعي متكامل، نوفّر لك الوسيلة الأنسب، والمسار الأمثل، والسعر الأفضل.',
    cardDescriptions: [
      'تسليم متكامل حتى باب منشأتك، يشمل النقل والتخليص والرسوم والضرائب بسعر واحد واضح.',
      'شحن جوي سريع وآمن للبضائع العاجلة وعالية القيمة إلى جميع أنحاء العالم.',
      'حلول الحاويات الكاملة والجزئية والرورو والبضائع العامة عبر أهم الخطوط التجارية العالمية.',
      'نقل بري محلي وعابر للحدود، بالمركبة المناسبة لكل حمولة.',
      'تخليص احترافي لجميع أنواع الشحنات والأنظمة والإقرارات الجمركية.',
      'حلول لوجستية هندسية للبضائع الثقيلة وغير القياسية وشحنات المشروعات.',
      'تخزين آمن وقابل للتوسّع، مع خدمات القيمة المضافة وإدارة المخزون.',
      'تغطية تأمينية شاملة تحمي قيمة بضائعك طوال رحلة الشحن.',
      'نقل آمن ومتوافق بالكامل مع اللوائح للمعدات الدفاعية والشحنات الحساسة.',
    ],
    label: 'خدماتنا',
    quote: 'اطلب عرض سعر',
    more: 'استكشف الخدمة',
  },
} as const;
