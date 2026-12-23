// Translations: the page is written in French; English and Arabic are applied on load.
// Keys are the French text with whitespace collapsed. Each entry: [French, English, Arabic].

const ROWS = [
  // ── head
  ['MOBIS ENERGY — Expertise technique stations-service au Maroc', 'MOBIS ENERGY — Technical expertise for service stations in Morocco', 'موبيس إنرجي — خبرة تقنية لمحطات الوقود بالمغرب'],
  ['MOBIS ENERGY : maintenance, électricité, tuyauterie, équipements et systèmes de gestion carburant pour stations-service et sites industriels. Ateliers mobiles sur tout le Maroc.',
    'MOBIS ENERGY: maintenance, electrical work, piping, equipment and fuel management systems for service stations and industrial sites. Mobile workshops across Morocco.',
    'موبيس إنرجي: الصيانة والأشغال الكهربائية والأنابيب والتجهيزات وأنظمة تدبير الوقود لمحطات الوقود والمواقع الصناعية. ورشات متنقلة عبر المغرب.'],

  // ── nav & menu
  ['Aller au contenu', 'Skip to content', 'انتقل إلى المحتوى'],
  ['MOBIS ENERGY — accueil', 'MOBIS ENERGY — home', 'موبيس إنرجي — الرئيسية'],
  ['Navigation principale', 'Main navigation', 'التنقل الرئيسي'],
  ['À propos', 'About', 'من نحن'],
  ['Expertises', 'Expertise', 'خبراتنا'],
  ['Solutions B2B', 'B2B solutions', 'حلول للشركات'],
  ['Présence', 'Coverage', 'تواجدنا'],
  ['Contact', 'Contact', 'اتصل بنا'],
  ['Nous contacter', 'Contact us', 'تواصل معنا'],
  ['Ouvrir le menu', 'Open menu', 'فتح القائمة'],
  ['Fermer le menu', 'Close menu', 'إغلاق القائمة'],
  ['Menu', 'Menu', 'القائمة'],
  ['Fermer', 'Close', 'إغلاق'],
  ['Menu mobile', 'Mobile menu', 'قائمة الهاتف'],
  ['L’entreprise', 'The company', 'الشركة'],
  ['5 métiers', '5 services', '5 مجالات'],
  ['Clé en main', 'Turnkey', 'جاهزة للتشغيل'],
  ['9 / 12 régions', '9 / 12 regions', '9 / 12 جهة'],
  ['Devis & appel', 'Quote & call', 'عرض سعر واتصال'],
  ['Demander une intervention', 'Request a service call', 'اطلب تدخلاً'],
  ['Appeler MOBIS ENERGY', 'Call MOBIS ENERGY', 'اتصل بموبيس إنرجي'],
  ['Écrire à MOBIS ENERGY', 'Email MOBIS ENERGY', 'راسل موبيس إنرجي'],
  ['Casablanca, Maroc', 'Casablanca, Morocco', 'الدار البيضاء، المغرب'],
  ['Ateliers mobiles dans 9 régions sur 12', 'Mobile workshops in 9 of 12 regions', 'ورشات متنقلة في 9 جهات من أصل 12'],
  ['Langue', 'Language', 'اللغة'],

  // ── hero
  ['Service Station Solutions', 'Service Station Solutions', 'حلول محطات الوقود'],
  ['Votre support technique de', 'Your technical support for', 'دعمكم التقني'],
  ['station-service.', 'service stations.', 'لمحطات الوقود.'],
  ['Maintenance, électricité, tuyauterie, équipements et gestion carburant : nous accompagnons les exploitants de stations-service et les sites industriels, à travers le Maroc.',
    'Maintenance, electrical work, piping, equipment and fuel management: we support service station operators and industrial sites across Morocco.',
    'الصيانة والكهرباء والأنابيب والتجهيزات وتدبير الوقود: نرافق مسيّري محطات الوقود والمواقع الصناعية عبر ربوع المغرب.'],
  ['Nos expertises', 'Our expertise', 'خبراتنا'],
  ['Nos engagements', 'Our commitments', 'التزاماتنا'],
  ['Partenaire technique', 'Technical partner', 'شريك تقني'],
  ['Stations-service, toutes marques d’équipements.', 'Service stations, all equipment brands.', 'محطات الوقود، بجميع علامات التجهيزات.'],
  ['Réactivité', 'Responsiveness', 'سرعة الاستجابة'],
  ['Ateliers mobiles et interventions rapides sur site.', 'Mobile workshops and fast on-site response.', 'ورشات متنقلة وتدخلات سريعة في الموقع.'],
  ['Solutions complètes', 'Complete solutions', 'حلول متكاملة'],
  ['De la cuve au système de gestion carburant.', 'From the tank to the fuel management system.', 'من الخزان إلى نظام تدبير الوقود.'],

  // ── references
  ['Nos références', 'Our clients', 'مراجعنا'],
  ['Les grands noms de l’énergie nous confient', 'Leading names in energy trust us with', 'كبرى شركات الطاقة تأتمننا على'],
  ['leurs installations.', 'their installations.', 'منشآتها.'],

  // ── about
  ['Qui nous sommes', 'Who we are', 'من نحن'],
  ['Le partenaire technique des', 'The technical partner of', 'الشريك التقني'],
  ['stations-service', 'service stations', 'لمحطات الوقود'],
  ['marocaines.', 'in Morocco.', 'بالمغرب.'],
  ['est spécialisée dans les solutions techniques pour stations-service. Forte d’une solide expérience terrain, l’entreprise intervient dans la maintenance des équipements, les travaux électriques et de tuyauterie, les travaux de rénovation et de modernisation des stations-service, ainsi que dans la fourniture d’équipements et de solutions de gestion du carburant.',
    'specialises in technical solutions for service stations. Backed by solid field experience, the company handles equipment maintenance, electrical and piping work, the renovation and modernisation of service stations, and the supply of equipment and fuel management solutions.',
    'متخصصة في الحلول التقنية لمحطات الوقود. وبفضل خبرة ميدانية متينة، تتدخل الشركة في صيانة التجهيزات، والأشغال الكهربائية وأشغال الأنابيب، وأشغال تجديد وتحديث محطات الوقود، إضافة إلى توريد التجهيزات وحلول تدبير الوقود.'],
  ['Grâce à une approche orientée performance et fiabilité, nous accompagnons les exploitants de stations-service et les clients industriels dans l’optimisation de leurs installations.',
    'With an approach built on performance and reliability, we help service station operators and industrial clients get the most from their installations.',
    'بفضل مقاربة ترتكز على الأداء والموثوقية، نرافق مسيّري محطات الوقود والزبناء الصناعيين في تحسين منشآتهم.'],
  ['Notre organisation s’appuie sur des ateliers mobiles couvrant 9 des 12 régions du Royaume, y compris les zones éloignées, pour des interventions rapides et efficaces. Bientôt, les provinces du Sud.',
    'Our organisation relies on mobile workshops covering 9 of the Kingdom’s 12 regions, including remote areas, for fast and effective response. The Southern Provinces are next.',
    'يرتكز تنظيمنا على ورشات متنقلة تغطي 9 جهات من أصل 12 بالمملكة، بما فيها المناطق النائية، لتدخلات سريعة وفعالة. وقريباً، الأقاليم الجنوبية.'],
  ['Lire la suite', 'Read more', 'اقرأ المزيد'],
  ['Réduire', 'Show less', 'عرض أقل'],
  ['Station privée avec cuve et distributeur sur un site industriel', 'Private station with tank and dispenser on an industrial site', 'محطة خاصة بخزان وموزع في موقع صناعي'],
  ['Technicien MOBIS ENERGY intervenant sur un volucompteur en station-service', 'MOBIS ENERGY technician working on a fuel dispenser at a service station', 'تقني من موبيس إنرجي يشتغل على موزع وقود في محطة'],
  ['Technicien MOBIS ENERGY inspectant une cuve carburant', 'MOBIS ENERGY technician inspecting a fuel tank', 'تقني من موبيس إنرجي يفحص خزان وقود'],
  ['Sur le terrain', 'In the field', 'في الميدان'],
  ['Nos équipes en intervention : volucompteurs, cuves et stations privées.', 'Our teams at work: dispensers, tanks and private stations.', 'فرقنا أثناء التدخل: موزعات وخزانات ومحطات خاصة.'],
  ['pôles d’expertise, de la maintenance à la gestion carburant', 'areas of expertise, from maintenance to fuel management', 'مجالات خبرة، من الصيانة إلى تدبير الوقود'],
  ['régions du Royaume couvertes par nos ateliers mobiles', 'regions of the Kingdom covered by our mobile workshops', 'جهات بالمملكة تغطيها ورشاتنا المتنقلة'],
  ['références de premier plan dans la distribution et l’industrie', 'leading clients in fuel distribution and industry', 'مراجع رائدة في التوزيع والصناعة'],
  ['Multimarques', 'Multi-brand', 'متعدد العلامات'],
  ['volucompteurs, pièces et équipements de toutes marques', 'dispensers, parts and equipment of every brand', 'موزعات وقطع وتجهيزات من جميع العلامات'],

  // ── expertise panels
  ['Cinq métiers,', 'Five services,', 'خمسة مجالات،'],
  ['un seul interlocuteur.', 'one single partner.', 'ومخاطَب واحد.'],
  ['Survolez un métier pour l’explorer', 'Hover over a service to explore it', 'مرّر على مجال لاكتشافه'],
  ['Maintenance & services', 'Maintenance & services', 'الصيانة والخدمات'],
  ['Explorer', 'Explore', 'اكتشف'],
  ['Maintenance', 'Maintenance', 'الصيانة'],
  ['Maintenance & services techniques', 'Maintenance & technical services', 'الصيانة والخدمات التقنية'],
  ['Vos équipements disponibles, vos pistes ouvertes : préventif, correctif et dépannage sur site.', 'Your equipment available, your forecourt open: preventive, corrective and on-site repair.', 'تجهيزاتكم جاهزة ومحطتكم مفتوحة: صيانة وقائية وتصحيحية وإصلاح في الموقع.'],
  ['Maintenance préventive et corrective de l’ensemble des équipements', 'Preventive and corrective maintenance of all equipment', 'الصيانة الوقائية والتصحيحية لجميع التجهيزات'],
  ['Entretien et réparation de tous types de volucompteurs', 'Servicing and repair of all types of fuel dispensers', 'صيانة وإصلاح جميع أنواع موزعات الوقود'],
  ['Compresseurs, vidangeurs, bornes d’air et machines à laver', 'Compressors, oil changers, air towers and car wash machines', 'الضواغط وآلات تغيير الزيت ومحطات الهواء وآلات الغسيل'],
  ['Installations électriques : câblage, coffrets, mise en service, dépannage', 'Electrical installations: wiring, panels, commissioning, repair', 'التركيبات الكهربائية: التوصيل والخزانات والتشغيل والإصلاح'],
  ['Tuyauterie, totems, signalétique et systèmes d’éclairage', 'Piping, totems, signage and lighting systems', 'الأنابيب واللوحات الإشهارية والتشوير وأنظمة الإنارة'],
  ['Interventions techniques rapides sur site', 'Fast on-site technical response', 'تدخلات تقنية سريعة في الموقع'],
  ['Travaux & électricité', 'Works & electrical', 'الأشغال والكهرباء'],
  ['Électricité', 'Electrical', 'الكهرباء'],
  ['Travaux techniques & électricité', 'Technical works & electrical', 'الأشغال التقنية والكهرباء'],
  ['De l’étude à la mise en service, des installations électriques pensées pour la station-service.', 'From design to commissioning, electrical installations built for service stations.', 'من الدراسة إلى التشغيل، تركيبات كهربائية مصممة لمحطات الوقود.'],
  ['Conception et réalisation d’installations électriques pour stations-service', 'Design and build of electrical installations for service stations', 'تصميم وإنجاز التركيبات الكهربائية لمحطات الوقود'],
  ['Installation et câblage des équipements', 'Equipment installation and wiring', 'تركيب التجهيزات وتوصيلها'],
  ['Fourniture et installation de coffrets électriques', 'Supply and installation of electrical panels', 'توريد وتركيب الخزانات الكهربائية'],
  ['Mise en service des installations électriques', 'Commissioning of electrical installations', 'تشغيل التركيبات الكهربائية'],
  ['Diagnostic et dépannage des systèmes électriques', 'Diagnosis and repair of electrical systems', 'تشخيص وإصلاح الأنظمة الكهربائية'],
  ['Mise à niveau et mise en conformité de l’existant', 'Upgrading existing installations to standard', 'تأهيل المنشآت القائمة وملاءمتها للمعايير'],
  ['Tuyauterie', 'Piping', 'الأنابيب'],
  ['Réseaux carburant', 'Fuel networks', 'شبكات الوقود'],
  ['Des réseaux carburant étanches, conformes et durables, de la fourniture aux essais.', 'Leak-tight, compliant and durable fuel networks, from supply to testing.', 'شبكات وقود محكمة ومطابقة ومتينة، من التوريد إلى الاختبارات.'],
  ['Fourniture de tuyauterie en PEHD', 'Supply of HDPE piping', 'توريد أنابيب البولي إيثيلين عالي الكثافة'],
  ['Conception et réalisation des réseaux de tuyauterie carburant', 'Design and build of fuel piping networks', 'تصميم وإنجاز شبكات أنابيب الوقود'],
  ['Accessoires : vannes, filtres, clapets, raccords…', 'Fittings: valves, filters, check valves, connectors…', 'الملحقات: صمامات ومصافٍ وصمامات عدم الرجوع ووصلات…'],
  ['Tests d’étanchéité et mise en service des réseaux', 'Leak testing and network commissioning', 'اختبارات الإحكام وتشغيل الشبكات'],
  ['Maintenance et réparation des installations existantes', 'Maintenance and repair of existing installations', 'صيانة وإصلاح المنشآت القائمة'],
  ['Mise en conformité selon les exigences techniques', 'Compliance with technical requirements', 'الملاءمة وفق المتطلبات التقنية'],
  ['Produits & équipements', 'Products & equipment', 'المنتجات والتجهيزات'],
  ['Fourniture', 'Supply', 'التوريد'],
  ['Une gamme complète pour équiper, entretenir et piloter votre station.', 'A complete range to equip, maintain and run your station.', 'تشكيلة متكاملة لتجهيز محطتكم وصيانتها وتسييرها.'],
  ['Volucompteurs et pièces associées', 'Fuel dispensers and related parts', 'موزعات الوقود وقطعها'],
  ['Pièces de rechange toutes marques', 'Spare parts for every brand', 'قطع غيار لجميع العلامات'],
  ['Consommables : pistolets, flexibles, raccords, filtres, clapets', 'Consumables: nozzles, hoses, connectors, filters, valves', 'المستهلكات: مسدسات وخراطيم ووصلات ومصافٍ وصمامات'],
  ['Servicing : compresseurs, vidangeurs, bornes d’air, machines à laver', 'Servicing: compressors, oil changers, air towers, car wash machines', 'معدات الخدمات: ضواغط وآلات تغيير الزيت ومحطات الهواء وآلات الغسيل'],
  ['Équipements pour stations privées et solutions B2B', 'Equipment for private stations and B2B solutions', 'تجهيزات للمحطات الخاصة وحلول للشركات'],
  ['Systèmes de gestion carburant (SGC) et gestion de flotte', 'Fuel management systems (FMS) and fleet management', 'أنظمة تدبير الوقود وتدبير الأساطيل'],
  ['Rénovation & remise en état', 'Renovation & refurbishment', 'التجديد وإعادة التأهيل'],
  ['Rénovation', 'Renovation', 'التجديد'],
  ['Rénovation, entretien et remise en état des infrastructures et équipements de vos stations-service.', 'Renovation, upkeep and refurbishment of your service station infrastructure and equipment.', 'تجديد وصيانة وإعادة تأهيل بنيات وتجهيزات محطات الوقود الخاصة بكم.'],
  ['Peinture des îlots, auvents, façades, locaux techniques et surfaces', 'Painting of pump islands, canopies, façades, plant rooms and surfaces', 'صباغة الجزر والمظلات والواجهات والمحلات التقنية والأسطح'],
  ['Décapage, anticorrosion et peinture de protection des surfaces métalliques', 'Stripping, anti-corrosion and protective coating of metal surfaces', 'الكشط ومعالجة التآكل والطلاء الواقي للأسطح المعدنية'],
  ['Entretien, réparation et remise en état des structures et ouvrages métalliques', 'Upkeep, repair and refurbishment of metal structures', 'صيانة وإصلاح وإعادة تأهيل الهياكل والمنشآت المعدنية'],
  ['Rénovation des tuyauteries apparentes et des éléments de serrurerie', 'Renovation of exposed piping and metalwork', 'تجديد الأنابيب الظاهرة وعناصر الحدادة'],
  ['Réparation et réfection des supports, protections et habillages métalliques', 'Repair and rebuild of metal supports, guards and cladding', 'إصلاح وتجديد الدعامات والحمايات والكسوات المعدنية'],
  ['Finitions et remise en état générale : esthétique, durabilité, bon fonctionnement', 'Finishing and general refurbishment: appearance, durability, proper operation', 'التشطيبات وإعادة التأهيل العامة: المظهر والمتانة وحسن الاشتغال'],
  ['Métier précédent', 'Previous service', 'المجال السابق'],
  ['Métier suivant', 'Next service', 'المجال التالي'],

  // ── field photos
  ['Des chantiers réels,', 'Real job sites,', 'أوراش حقيقية،'],
  ['des équipes à nous.', 'our own teams.', 'وفرق من صلبنا.'],
  ['Chaque intervention est réalisée par nos techniciens, avec notre matériel.', 'Every job is carried out by our technicians, with our own equipment.', 'كل تدخل ينجزه تقنيونا بمعداتنا الخاصة.'],
  ['Armoire électrique de station-service', 'Service station electrical cabinet', 'خزانة كهربائية لمحطة وقود'],
  ['Travaux électricité', 'Electrical works', 'أشغال الكهرباء'],
  ['Technicien en maintenance sur un distributeur', 'Technician servicing a dispenser', 'تقني يقوم بصيانة موزع'],
  ['Fourgon atelier mobile MOBIS ENERGY sur une station-service', 'MOBIS ENERGY mobile workshop van at a service station', 'شاحنة الورشة المتنقلة لموبيس إنرجي في محطة وقود'],
  ['Atelier mobile', 'Mobile workshop', 'ورشة متنقلة'],
  ['Travaux de tuyauterie carburant sur une piste de distribution', 'Fuel piping works on a forecourt', 'أشغال أنابيب الوقود في ساحة التوزيع'],
  ['Travaux tuyauterie', 'Piping works', 'أشغال الأنابيب'],
  ['Contrôle d’une cuve de stockage carburant', 'Inspection of a fuel storage tank', 'فحص خزان لتخزين الوقود'],
  ['Équipement station-service', 'Service station equipment', 'تجهيزات محطات الوقود'],
  ['Photo précédente', 'Previous photo', 'الصورة السابقة'],
  ['Photo suivante', 'Next photo', 'الصورة التالية'],

  // ── B2B
  ['Solutions B2B & gestion carburant', 'B2B solutions & fuel management', 'حلول للشركات وتدبير الوقود'],
  ['Votre station privée,', 'Your private station,', 'محطتكم الخاصة،'],
  ['clé en main.', 'turnkey.', 'جاهزة للتشغيل.'],
  ['Pour les flottes et les sites industriels, nous mettons en place des stations carburant privées adaptées à vos besoins : une solution complète qui inclut les équipements et toutes les installations techniques associées.',
    'For fleets and industrial sites, we set up private fuel stations tailored to your needs: a complete solution including the equipment and every related technical installation.',
    'لفائدة الأساطيل والمواقع الصناعية، ننجز محطات وقود خاصة ملائمة لاحتياجاتكم: حل متكامل يشمل التجهيزات وجميع المنشآت التقنية المرتبطة بها.'],
  ['Étapes d’une station privée clé en main', 'Steps of a turnkey private station', 'مراحل إنجاز محطة خاصة جاهزة للتشغيل'],
  ['Cuves carburant', 'Fuel tanks', 'خزانات الوقود'],
  ['Fourniture et installation des cuves.', 'Supply and installation of tanks.', 'توريد الخزانات وتركيبها.'],
  ['Volucompteurs', 'Dispensers', 'الموزعات'],
  ['Installation des distributeurs.', 'Installation of dispensers.', 'تركيب موزعات الوقود.'],
  ['Réalisation des réseaux carburant.', 'Building the fuel networks.', 'إنجاز شبكات الوقود.'],
  ['Mise en place des installations nécessaires.', 'Setting up the required installations.', 'إنجاز التركيبات اللازمة.'],
  ['Pilotage', 'Monitoring', 'التسيير'],
  ['Système de gestion et suivi des consommations.', 'Management system and consumption tracking.', 'نظام تدبير وتتبع الاستهلاك.'],
  ['Systèmes de gestion', 'Management systems', 'أنظمة التدبير'],
  ['Savoir qui consomme quoi, où et quand — depuis le siège.', 'Know who uses what, where and when — from head office.', 'اعرفوا من يستهلك ماذا، وأين ومتى — من المقر.'],
  ['SGC', 'FMS', 'SGC'],
  ['Système de Gestion de Carburant', 'Fuel Management System', 'نظام تدبير الوقود'],
  ['Pilotage centralisé de vos stocks et distributions.', 'Centralised control of your stock and dispensing.', 'تسيير مركزي لمخزونكم وعمليات التوزيع.'],
  ['Solutions RFID pour flottes', 'RFID solutions for fleets', 'حلول RFID للأساطيل'],
  ['Identification automatique des véhicules de votre flotte.', 'Automatic identification of your fleet vehicles.', 'تعرّف تلقائي على مركبات أسطولكم.'],
  ['Data', 'Data', 'بيانات'],
  ['Suivi des consommations', 'Consumption tracking', 'تتبع الاستهلاك'],
  ['Contrôle et traçabilité de chaque litre distribué.', 'Control and traceability of every litre dispensed.', 'مراقبة وتتبع كل لتر يتم توزيعه.'],
  ['Connexion site – siège', 'Site-to-head-office link', 'ربط الموقع بالمقر'],
  ['Remontée des données en ADSL, 4G ou 5G.', 'Data sent over ADSL, 4G or 5G.', 'نقل البيانات عبر ADSL أو 4G أو 5G.'],

  // ── coverage
  ['Présence nationale & ateliers mobiles', 'Nationwide coverage & mobile workshops', 'تواجد وطني وورشات متنقلة'],
  ['Du détroit à l’Atlas,', 'From the Strait to the Atlas,', 'من المضيق إلى الأطلس،'],
  ['bientôt au Sahara.', 'soon the Sahara.', 'وقريباً الصحراء.'],
  ['Nos ateliers mobiles couvrent aujourd’hui 9 des 12 régions du Royaume, y compris les zones éloignées. Les provinces du Sud arrivent très prochainement.',
    'Our mobile workshops now cover 9 of the Kingdom’s 12 regions, including remote areas. The Southern Provinces are coming very soon.',
    'تغطي ورشاتنا المتنقلة اليوم 9 جهات من أصل 12 بالمملكة، بما فيها المناطق النائية. والأقاليم الجنوبية قريباً جداً.'],
  ['Véhicules équipés', 'Equipped vehicles', 'مركبات مجهزة'],
  ['Des ateliers mobiles outillés pour les interventions techniques.', 'Mobile workshops fitted out for technical work.', 'ورشات متنقلة مجهزة للتدخلات التقنية.'],
  ['Disponibilité rapide', 'Quick availability', 'جاهزية سريعة'],
  ['Des équipes mobilisables au plus près de vos sites.', 'Teams ready to move, close to your sites.', 'فرق قابلة للتعبئة بالقرب من مواقعكم.'],
  ['Autonomie totale', 'Fully self-sufficient', 'استقلالية تامة'],
  ['Tout le nécessaire à bord pour intervenir, même en zone isolée.', 'Everything on board to work, even in remote areas.', 'كل ما يلزم على متنها للتدخل، حتى في المناطق المعزولة.'],
  ['Moins de temps d’arrêt', 'Less downtime', 'توقف أقل'],
  ['Une remise en service accélérée de vos installations.', 'Faster return to service for your installations.', 'إعادة تشغيل أسرع لمنشآتكم.'],
  ['Siège — Casablanca', 'Head office — Casablanca', 'المقر — الدار البيضاء'],
  ['Zones d’intervention (illustratif)', 'Service areas (illustrative)', 'مناطق التدخل (توضيحي)'],
  ['Provinces du Sud — bientôt', 'Southern Provinces — soon', 'الأقاليم الجنوبية — قريباً'],
  ['Bientôt', 'Soon', 'قريباً'],
  ['Carte du Maroc : siège à Casablanca, ateliers mobiles dans 9 des 12 régions, provinces du Sud bientôt couvertes',
    'Map of Morocco: head office in Casablanca, mobile workshops in 9 of 12 regions, Southern Provinces covered soon',
    'خريطة المغرب: المقر بالدار البيضاء، ورشات متنقلة في 9 جهات من أصل 12، والأقاليم الجنوبية قريباً'],
  ['Tanger', 'Tangier', 'طنجة'], ['Oujda', 'Oujda', 'وجدة'], ['Fès', 'Fez', 'فاس'], ['Rabat', 'Rabat', 'الرباط'],
  ['Casablanca', 'Casablanca', 'الدار البيضاء'], ['Marrakech', 'Marrakesh', 'مراكش'], ['Errachidia', 'Errachidia', 'الرشيدية'],
  ['Agadir', 'Agadir', 'أكادير'], ['Guelmim', 'Guelmim', 'كلميم'], ['Laâyoune', 'Laayoune', 'العيون'], ['Dakhla', 'Dakhla', 'الداخلة'],

  // ── values
  ['Expertise technique', 'Technical expertise', 'خبرة تقنية'],
  ['Expérience terrain', 'Field experience', 'خبرة ميدانية'],
  ['Ateliers mobiles', 'Mobile workshops', 'ورشات متنقلة'],
  ['Expertise & valeur ajoutée', 'Expertise & added value', 'الخبرة والقيمة المضافة'],
  ['Ce qui fait', 'What makes', 'ما يصنع'],
  ['la différence.', 'the difference.', 'الفرق.'],
  ['Support technique', 'Technical support', 'دعم تقني'],
  ['Un métier, un seul : la station-service, dans toutes ses composantes techniques.', 'One trade, and one only: the service station, in every technical aspect.', 'مهنة واحدة لا غير: محطة الوقود، بجميع مكوناتها التقنية.'],
  ['Expérience', 'Experience', 'خبرة'],
  ['terrain', 'in the field', 'ميدانية'],
  ['Des équipes rompues aux interventions sur site, en ville comme en zone éloignée.', 'Teams seasoned in on-site work, in cities and remote areas alike.', 'فرق متمرسة على التدخل في الموقع، في المدن كما في المناطق النائية.'],
  ['Intervention', 'Service', 'تدخل'],
  ['multimarques', 'for every brand', 'متعدد العلامات'],
  ['Volucompteurs, pièces et équipements : nous intervenons sur toutes les marques.', 'Dispensers, parts and equipment: we work on every brand.', 'موزعات وقطع وتجهيزات: نتدخل على جميع العلامات.'],

  // ── contact
  ['Une panne, un projet ?', 'A breakdown, a project?', 'عطل أو مشروع؟'],
  ['Parlons-en.', 'Let’s talk.', 'لنتحدث.'],
  ['Dépannage, contrat de maintenance, travaux ou station privée : décrivez votre besoin, nos équipes reviennent vers vous rapidement.',
    'Repairs, maintenance contract, works or a private station: tell us what you need and our team will get back to you quickly.',
    'إصلاح، عقد صيانة، أشغال أو محطة خاصة: صِفوا حاجتكم وسيعود إليكم فريقنا بسرعة.'],
  ['Mobile', 'Mobile', 'الهاتف المحمول'],
  ['Fixe', 'Landline', 'الهاتف الثابت'],
  ['E-mail', 'Email', 'البريد الإلكتروني'],
  ['Adresse', 'Address', 'العنوان'],
  ['Casablanca — Maroc', 'Casablanca — Morocco', 'الدار البيضاء — المغرب'],
  ['Atelier', 'Workshop', 'الورشة'],
  ['Mohammedia — Maroc', 'Mohammedia — Morocco', 'المحمدية — المغرب'],
  ['Atelier : 59 boulevard Moukhtar Soussi', 'Workshop: 59 boulevard Moukhtar Soussi', 'الورشة: 59 شارع مختار السوسي'],
  ['59 boulevard Moukhtar Soussi', '59 boulevard Moukhtar Soussi', '59 شارع مختار السوسي'],
  ['Demande d’intervention ou de devis', 'Service or quote request', 'طلب تدخل أو عرض سعر'],
  ['Nom complet *', 'Full name *', 'الاسم الكامل *'],
  ['Société', 'Company', 'الشركة'],
  ['Téléphone *', 'Phone *', 'الهاتف *'],
  ['Votre besoin', 'What you need', 'حاجتكم'],
  ['Produits', 'Products', 'المنتجات'],
  ['Station privée / SGC', 'Private station / FMS', 'محطة خاصة / تدبير الوقود'],
  ['Votre message *', 'Your message *', 'رسالتكم *'],
  ['Envoyer la demande', 'Send request', 'إرسال الطلب'],
  ['Envoi en cours…', 'Sending…', 'جارٍ الإرسال…'],
  ['Votre demande est transmise directement à notre équipe commerciale.', 'Your request goes straight to our sales team.', 'يُرسل طلبكم مباشرة إلى فريقنا التجاري.'],
  ['Merci', 'Thank you', 'شكراً'],
  ['Votre demande est bien envoyée.', 'Your request has been sent.', 'تم إرسال طلبكم بنجاح.'],
  ['Notre équipe commerciale revient vers vous très rapidement. Une urgence ?', 'Our sales team will get back to you very soon. Urgent?', 'سيعود إليكم فريقنا التجاري في أقرب وقت. حالة مستعجلة؟'],
  ['Nouvelle demande', 'New request', 'طلب جديد'],
  ['Votre messagerie s’ouvrira avec la demande pré-remplie.', 'Your email app will open with the request filled in.', 'سيُفتح تطبيق البريد لديكم والطلب معبأ مسبقاً.'],
  ['Merci de renseigner les champs marqués d’un astérisque (et un e-mail valide).', 'Please fill in the fields marked with an asterisk (and a valid email).', 'المرجو ملء الخانات المشار إليها بنجمة (وبريد إلكتروني صحيح).'],
  ['Votre messagerie s’ouvre : il ne reste qu’à envoyer. Sinon, appelez-nous au +212 6 61 99 95 41.', 'Your email app is opening: just press send. Or call us on +212 6 61 99 95 41.', 'يُفتح تطبيق البريد لديكم: لم يتبقَّ سوى الإرسال. أو اتصلوا بنا على ‎+212 6 61 99 95 41‎.'],
  ['L’envoi n’a pas abouti. Réessayez, ou écrivez-nous à', 'The request could not be sent. Try again, or email us at', 'تعذّر الإرسال. أعيدوا المحاولة أو راسلونا على'],

  // ── footer
  ['Solutions techniques pour stations-service et sites industriels, à travers le Maroc.', 'Technical solutions for service stations and industrial sites across Morocco.', 'حلول تقنية لمحطات الوقود والمواقع الصناعية عبر ربوع المغرب.'],
  ['Pied de page', 'Footer', 'تذييل الصفحة'],
  ['Navigation', 'Navigation', 'التنقل'],
  ['Présence nationale', 'Nationwide coverage', 'التواجد الوطني'],
  ['Gestion carburant (SGC)', 'Fuel management (FMS)', 'تدبير الوقود'],
  ['MOBIS ENERGY — Tous droits réservés', 'MOBIS ENERGY — All rights reserved', 'موبيس إنرجي — جميع الحقوق محفوظة'],
  ['Haut de page', 'Back to top', 'العودة للأعلى'],
];

export const LANGS = ['fr', 'en', 'ar'];
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const params = new URLSearchParams(location.search);
const asked = params.get('lang');
let stored = null;
try { stored = localStorage.getItem('lang'); } catch {}
export const lang = LANGS.includes(asked) ? asked : LANGS.includes(stored) ? stored : 'fr';
try { localStorage.setItem('lang', lang); } catch {}

const col = { en: 1, ar: 2 }[lang];
const dict = new Map(col ? ROWS.map((r) => [norm(r[0]), r[col]]) : []);

/** Translate a French string into the current language (falls back to French). */
export const t = (fr) => dict.get(norm(fr)) ?? fr;

const swap = (raw) => {
  const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
  const tr = dict.get(norm(m[2]));
  return tr === undefined ? raw : m[1] + tr + m[3];
};

/** Translate the page in place: text, accessible names and alt texts. Runs before any word splitting. */
export function translatePage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  if (col) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest('script, style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (/[A-Za-zÀ-ÿ]/.test(n.nodeValue)) n.nodeValue = swap(n.nodeValue);
    }
    document.querySelectorAll('[alt], [aria-label], [title]').forEach((el) => {
      ['alt', 'aria-label', 'title'].forEach((a) => el.hasAttribute(a) && el.setAttribute(a, swap(el.getAttribute(a))));
    });
    document.title = swap(document.title);
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = swap(desc.content);
  }
  document.querySelectorAll('[data-lang]').forEach((a) => {
    const on = a.dataset.lang === lang;
    a.classList.toggle('is-on', on);
    if (on) a.setAttribute('aria-current', 'true');
  });
  document.documentElement.classList.remove('i18n-wait');
}
