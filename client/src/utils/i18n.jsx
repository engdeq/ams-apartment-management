import React, { createContext, useContext, useEffect, useState } from 'react';

// Languages. The English text itself is the translation key: t('Buildings').
export const LANGS = [
  { code: 'en', native: 'English', name: 'English', dir: 'ltr', locale: 'en-US' },
  { code: 'so', native: 'Soomaali', name: 'Somali', dir: 'ltr', locale: 'so-SO' },
  { code: 'am', native: 'አማርኛ', name: 'Amharic', dir: 'ltr', locale: 'am-ET' },
  { code: 'ar', native: 'العربية', name: 'Arabic', dir: 'rtl', locale: 'ar-u-nu-latn' },
  { code: 'fr', native: 'Français', name: 'French', dir: 'ltr', locale: 'fr-FR' },
  { code: 'ti', native: 'ትግርኛ', name: 'Tigrinya', dir: 'ltr', locale: 'ti-ER' },
];
const ORDER = ['so', 'am', 'ar', 'fr', 'ti'];

// [English, Somali, Amharic, Arabic, French, Tigrinya]
const ROWS = [
  // ----- menu groups & pages -----
  ['Home', 'Hoyga', 'መነሻ', 'الرئيسية', 'Accueil', 'መበገሲ'],
  ['Dashboard', 'Dashboord', 'ዳሽቦርድ', 'لوحة التحكم', 'Tableau de bord', 'ዳሽቦርድ'],
  ['Property', 'Hanti', 'ንብረት', 'العقارات', 'Propriété', 'ንብረት'],
  ['Tenant', 'Kiraysta', 'ተከራይ', 'المستأجر', 'Locataire', 'ተኻራዪ'],
  ['Finance', 'Maaliyad', 'ፋይናንስ', 'المالية', 'Finances', 'ፋይናንስ'],
  ['Operations', 'Hawlgallo', 'ኦፕሬሽን', 'العمليات', 'Opérations', 'ስራሕቲ'],
  ['Reports', 'Warbixinno', 'ሪፖርቶች', 'التقارير', 'Rapports', 'ጸብጻባት'],
  ['HRM', 'Shaqaalaha', 'የሰው ሀብት', 'الموارد البشرية', 'RH', 'ሰብኣዊ ሃብቲ'],
  ['Admin', 'Maamul', 'አስተዳደር', 'الإدارة', 'Administration', 'ምምሕዳር'],
  ['Buildings', 'Dhismayaal', 'ሕንፃዎች', 'المباني', 'Immeubles', 'ህንጻታት'],
  ['Apartments', 'Guryo', 'አፓርታማዎች', 'الشقق', 'Appartements', 'ኣፓርታማታት'],
  ['Tenants', 'Kiraystayaal', 'ተከራዮች', 'المستأجرون', 'Locataires', 'ተኻረይቲ'],
  ['Leases', 'Heshiisyada kirada', 'የኪራይ ውሎች', 'عقود الإيجار', 'Baux', 'ውዕላት ክራይ'],
  ['Archived Leases', 'Heshiisyo kaydsan', 'የተቀመጡ ውሎች', 'العقود المؤرشفة', 'Baux archivés', 'ዝተዓቀቡ ውዕላት'],
  ['Bookings', 'Ballamo', 'ቦታ ማስያዣዎች', 'الحجوزات', 'Réservations', 'ምሕዛእ'],
  ['Booking reasons', 'Sababaha ballanka', 'የማስያዣ ምክንያቶች', 'أسباب الحجز', 'Motifs de réservation', 'ምኽንያታት ምሕዛእ'],
  ['Payments', 'Lacag bixinno', 'ክፍያዎች', 'المدفوعات', 'Paiements', 'ክፍሊታት'],
  ['Payment Methods', 'Hababka lacag bixinta', 'የክፍያ ዘዴዎች', 'طرق الدفع', 'Moyens de paiement', 'ኣገባባት ክፍሊት'],
  ['Invoices', 'Qaansheegyo', 'ደረሰኞች', 'الفواتير', 'Factures', 'ፋክቱራታት'],
  ['Expenses', 'Kharashyo', 'ወጪዎች', 'المصروفات', 'Dépenses', 'ወጻኢታት'],
  ['Expense Categories', 'Noocyada kharashka', 'የወጪ ምድቦች', 'فئات المصروفات', 'Catégories de dépenses', 'ዓይነታት ወጻኢ'],
  ['Accounts', 'Akoonno', 'ሂሳቦች', 'الحسابات', 'Comptes', 'ሕሳባት'],
  ['Bank Deposits', 'Dhigaal bangi', 'የባንክ ገቢዎች', 'الإيداعات البنكية', 'Dépôts bancaires', 'ምእታው ባንክ'],
  ['Maintenance', 'Dayactir', 'ጥገና', 'الصيانة', 'Maintenance', 'ጽገና'],
  ['Maintenance categories', 'Noocyada dayactirka', 'የጥገና ምድቦች', 'فئات الصيانة', 'Catégories de maintenance', 'ዓይነታት ጽገና'],
  ['Technicians', 'Farsamayaqaanno', 'ቴክኒሻኖች', 'الفنيون', 'Techniciens', 'ቴክኒሻናት'],
  ['Visitors', 'Martida', 'ጎብኚዎች', 'الزوار', 'Visiteurs', 'በጻሕቲ'],
  ['All Reports', 'Dhammaan warbixinnada', 'ሁሉም ሪፖርቶች', 'جميع التقارير', 'Tous les rapports', 'ኩሎም ጸብጻባት'],
  ['Expenses Report', 'Warbixinta kharashka', 'የወጪ ሪፖርት', 'تقرير المصروفات', 'Rapport des dépenses', 'ጸብጻብ ወጻኢ'],
  ['Rent Collection', 'Ururinta kirada', 'የኪራይ ስብሰባ', 'تحصيل الإيجار', 'Encaissement des loyers', 'ምእካብ ክራይ'],
  ['Occupancy & Vacancy', 'La deggan & bannaan', 'የተያዙ እና ክፍት', 'الإشغال والشغور', 'Occupation et vacance', 'ዝተታሕዘን ባዶን'],
  ['Maintenance Cost Analysis', 'Falanqaynta kharashka dayactirka', 'የጥገና ወጪ ትንተና', 'تحليل تكلفة الصيانة', 'Analyse des coûts de maintenance', 'ትንተና ወጻኢ ጽገና'],
  ['Tenant History', 'Taariikhda kiraystaha', 'የተከራይ ታሪክ', 'سجل المستأجر', 'Historique du locataire', 'ታሪኽ ተኻራዪ'],
  ['Tenant Statement', 'Bayaanka kiraystaha', 'የተከራይ መግለጫ', 'كشف حساب المستأجر', 'Relevé du locataire', 'መግለጺ ተኻራዪ'],
  ['Account Statement', 'Bayaanka akoonka', 'የሂሳብ መግለጫ', 'كشف الحساب', 'Relevé de compte', 'መግለጺ ሕሳብ'],
  ['Profit and Loss', "Faa'iido iyo khasaare", 'ትርፍ እና ኪሳራ', 'الأرباح والخسائر', 'Pertes et profits', 'ረብሓን ክሳራን'],
  ['Designations', 'Jagooyin', 'የሥራ መደቦች', 'المسميات الوظيفية', 'Postes', 'መዓርግ ስራሕ'],
  ['Salary Structures', 'Qaababka mushaharka', 'የደመወዝ መዋቅሮች', 'هياكل الرواتب', 'Grilles salariales', 'ቅርጺ ደሞዝ'],
  ['Allowances', 'Gunnooyin', 'አበሎች', 'البدلات', 'Indemnités', 'ኣበላት'],
  ['Deductions', 'Ka-jarid', 'ተቀናሾች', 'الاستقطاعات', 'Retenues', 'ቅንሳት'],
  ['Advances', 'Lacag horudhac ah', 'ቅድመ ክፍያዎች', 'السلف', 'Avances', 'ቅድመ ክፍሊት'],
  ['Payrolls', 'Liiska mushaharka', 'የደመወዝ መዝገቦች', 'كشوف الرواتب', 'Paies', 'መዝገብ ደሞዝ'],
  ['Payslips', 'Waraaqaha mushaharka', 'የደመወዝ ወረቀቶች', 'قسائم الرواتب', 'Bulletins de paie', 'ወረቐት ደሞዝ'],
  ['Staff Management', 'Maamulka shaqaalaha', 'የሰራተኞች አስተዳደር', 'إدارة الموظفين', 'Gestion du personnel', 'ምምሕዳር ሰራሕተኛታት'],
  ['Roles & Permissions', 'Doorar & ogolaansho', 'ሚናዎች እና ፈቃዶች', 'الأدوار والصلاحيات', 'Rôles et permissions', 'ተራታትን ፍቓዳትን'],
  ['Audit Logs', 'Diiwaanka hubinta', 'የኦዲት መዝገቦች', 'سجلات التدقيق', "Journaux d'audit", 'መዝገብ ኦዲት'],
  ['Currencies', 'Lacagaha', 'ምንዛሬዎች', 'العملات', 'Devises', 'ባጤራታት'],
  ['Backup Management', 'Maamulka kaydka', 'የመጠባበቂያ አስተዳደር', 'إدارة النسخ الاحتياطي', 'Gestion des sauvegardes', 'ምምሕዳር ሓለዋ'],
  ['System Update', 'Cusboonaysiinta nidaamka', 'የሲስተም ማሻሻያ', 'تحديث النظام', 'Mise à jour du système', 'ምሕዳስ ስርዓት'],
  ['SMS', 'SMS', 'ኤስኤምኤስ', 'الرسائل', 'SMS', 'ኤስኤምኤስ'],
  ['Settings', 'Dejinta', 'ቅንብሮች', 'الإعدادات', 'Paramètres', 'ቅጥዒታት'],

  // ----- singular names -----
  ['Building', 'Dhisme', 'ሕንፃ', 'مبنى', 'Immeuble', 'ህንጻ'],
  ['Apartment', 'Guri', 'አፓርታማ', 'شقة', 'Appartement', 'ኣፓርታማ'],
  ['Lease', 'Heshiis kiro', 'የኪራይ ውል', 'عقد إيجار', 'Bail', 'ውዕል ክራይ'],
  ['Archived lease', 'Heshiis kaydsan', 'የተቀመጠ ውል', 'عقد مؤرشف', 'Bail archivé', 'ዝተዓቀበ ውዕል'],
  ['Booking', 'Ballan', 'ማስያዣ', 'حجز', 'Réservation', 'ምሕዛእ'],
  ['Booking reason', 'Sababta ballanka', 'የማስያዣ ምክንያት', 'سبب الحجز', 'Motif de réservation', 'ምኽንያት ምሕዛእ'],
  ['Payment', 'Lacag bixin', 'ክፍያ', 'دفعة', 'Paiement', 'ክፍሊት'],
  ['Payment method', 'Habka lacag bixinta', 'የክፍያ ዘዴ', 'طريقة الدفع', 'Moyen de paiement', 'ኣገባብ ክፍሊት'],
  ['Invoice', 'Qaansheeg', 'ደረሰኝ', 'فاتورة', 'Facture', 'ፋክቱራ'],
  ['Expense', 'Kharash', 'ወጪ', 'مصروف', 'Dépense', 'ወጻኢ'],
  ['Expense category', 'Nooca kharashka', 'የወጪ ምድብ', 'فئة المصروف', 'Catégorie de dépense', 'ዓይነት ወጻኢ'],
  ['Account', 'Akoon', 'ሂሳብ', 'حساب', 'Compte', 'ሕሳብ'],
  ['Bank deposit', 'Dhigaal bangi', 'የባንክ ገቢ', 'إيداع بنكي', 'Dépôt bancaire', 'ምእታው ባንክ'],
  ['Maintenance request', 'Codsi dayactir', 'የጥገና ጥያቄ', 'طلب صيانة', 'Demande de maintenance', 'ሕቶ ጽገና'],
  ['Maintenance category', 'Nooca dayactirka', 'የጥገና ምድብ', 'فئة الصيانة', 'Catégorie de maintenance', 'ዓይነት ጽገና'],
  ['Technician', 'Farsamayaqaan', 'ቴክኒሻን', 'فني', 'Technicien', 'ቴክኒሻን'],
  ['Visitor', 'Marti', 'ጎብኚ', 'زائر', 'Visiteur', 'በጻሒ'],
  ['Designation', 'Jago', 'የሥራ መደብ', 'المسمى الوظيفي', 'Poste', 'መዓርግ'],
  ['Salary structure', 'Qaabka mushaharka', 'የደመወዝ መዋቅር', 'هيكل الراتب', 'Grille salariale', 'ቅርጺ ደሞዝ'],
  ['Allowance', 'Gunno', 'አበል', 'بدل', 'Indemnité', 'ኣበል'],
  ['Deduction', 'Ka-jar', 'ተቀናሽ', 'استقطاع', 'Retenue', 'ቅንሲ'],
  ['Advance', 'Horudhac', 'ቅድመ ክፍያ', 'سلفة', 'Avance', 'ቅድመ ክፍሊት'],
  ['Payroll', 'Mushahar', 'የደመወዝ መዝገብ', 'كشف الرواتب', 'Paie', 'መዝገብ ደሞዝ'],
  ['Payslip', 'Waraaqda mushaharka', 'የደመወዝ ወረቀት', 'قسيمة الراتب', 'Bulletin de paie', 'ወረቐት ደሞዝ'],
  ['Staff member', 'Shaqaale', 'ሰራተኛ', 'موظف', 'Membre du personnel', 'ሰራሕተኛ'],
  ['Role', 'Door', 'ሚና', 'دور', 'Rôle', 'ተራ'],
  ['Currency', 'Lacag', 'ምንዛሬ', 'عملة', 'Devise', 'ባጤራ'],

  // ----- field labels -----
  ['Building name', 'Magaca dhismaha', 'የሕንፃ ስም', 'اسم المبنى', "Nom de l'immeuble", 'ስም ህንጻ'],
  ['Address', 'Cinwaan', 'አድራሻ', 'العنوان', 'Adresse', 'ኣድራሻ'],
  ['City', 'Magaalo', 'ከተማ', 'المدينة', 'Ville', 'ከተማ'],
  ['Floors', 'Dabaqyo', 'ፎቆች', 'الطوابق', 'Étages', 'ደርብታት'],
  ['Units', 'Unugyo', 'ክፍሎች', 'الوحدات', 'Unités', 'ክፍልታት'],
  ['Status', 'Xaalad', 'ሁኔታ', 'الحالة', 'Statut', 'ኩነታት'],
  ['Apartment no.', 'Lambarka guriga', 'የአፓርታማ ቁ.', 'رقم الشقة', 'N° appartement', 'ቁ. ኣፓርታማ'],
  ['Type', 'Nooc', 'ዓይነት', 'النوع', 'Type', 'ዓይነት'],
  ['Floor', 'Dabaq', 'ፎቅ', 'الطابق', 'Étage', 'ደርቢ'],
  ['Monthly rent', 'Kirada bishii', 'ወርሃዊ ኪራይ', 'الإيجار الشهري', 'Loyer mensuel', 'ወርሓዊ ክራይ'],
  ['Full name', 'Magaca oo dhan', 'ሙሉ ስም', 'الاسم الكامل', 'Nom complet', 'ምሉእ ስም'],
  ['Phone', 'Taleefan', 'ስልክ', 'الهاتف', 'Téléphone', 'ተሌፎን'],
  ['Email', 'Iimayl', 'ኢሜይል', 'البريد الإلكتروني', 'E-mail', 'ኢመይል'],
  ['Move-in date', 'Taariikhda soo galitaanka', 'የመግቢያ ቀን', 'تاريخ الانتقال', "Date d'entrée", 'ዕለት ምእታው'],
  ['Start date', 'Taariikhda bilowga', 'የመጀመሪያ ቀን', 'تاريخ البدء', 'Date de début', 'ዕለት ምጅማር'],
  ['End date', 'Taariikhda dhammaadka', 'የማብቂያ ቀን', 'تاريخ الانتهاء', 'Date de fin', 'ዕለት መወዳእታ'],
  ['Deposit', 'Dhigaal', 'ማስያዣ ገንዘብ', 'التأمين', 'Caution', 'ዋሕስ'],
  ['Reason', 'Sabab', 'ምክንያት', 'السبب', 'Motif', 'ምኽንያት'],
  ['Client name', 'Magaca macmiilka', 'የደንበኛ ስም', 'اسم العميل', 'Nom du client', 'ስም ዓማዊል'],
  ['Booking date', 'Taariikhda ballanka', 'የማስያዣ ቀን', 'تاريخ الحجز', 'Date de réservation', 'ዕለት ምሕዛእ'],
  ['Amount', 'Qaddar', 'መጠን', 'المبلغ', 'Montant', 'መጠን'],
  ['Method', 'Hab', 'ዘዴ', 'الطريقة', 'Méthode', 'ኣገባብ'],
  ['Date', 'Taariikh', 'ቀን', 'التاريخ', 'Date', 'ዕለት'],
  ['Reference', 'Tixraac', 'ማጣቀሻ', 'المرجع', 'Référence', 'መወከሲ'],
  ['Invoice no.', 'Lambarka qaansheegga', 'የደረሰኝ ቁ.', 'رقم الفاتورة', 'N° facture', 'ቁ. ፋክቱራ'],
  ['Due date', 'Taariikhda bixinta', 'የመክፈያ ቀን', 'تاريخ الاستحقاق', 'Échéance', 'ዕለት ክፍሊት'],
  ['Title', 'Cinwaan', 'ርዕስ', 'العنوان', 'Titre', 'ኣርእስቲ'],
  ['Category', 'Qayb', 'ምድብ', 'الفئة', 'Catégorie', 'ዓይነት'],
  ['Account name', 'Magaca akoonka', 'የሂሳብ ስም', 'اسم الحساب', 'Nom du compte', 'ስም ሕሳብ'],
  ['Bank', 'Bangi', 'ባንክ', 'البنك', 'Banque', 'ባንክ'],
  ['Account no.', 'Lambarka akoonka', 'የሂሳብ ቁ.', 'رقم الحساب', 'N° de compte', 'ቁ. ሕሳብ'],
  ['Balance', 'Haraaga', 'ቀሪ ሂሳብ', 'الرصيد', 'Solde', 'ተረፍ'],
  ['Issue', 'Cillad', 'ችግር', 'المشكلة', 'Problème', 'ጸገም'],
  ['Priority', 'Mudnaan', 'ቅድሚያ', 'الأولوية', 'Priorité', 'ቀዳምነት'],
  ['Cost', 'Kharash', 'ወጪ', 'التكلفة', 'Coût', 'ዋጋ'],
  ['Specialty', 'Takhasus', 'ሙያ', 'التخصص', 'Spécialité', 'ሞያ'],
  ['Visitor name', 'Magaca martida', 'የጎብኚ ስም', 'اسم الزائر', 'Nom du visiteur', 'ስም በጻሒ'],
  ['Visiting tenant', 'Kiraystaha la booqanayo', 'የሚጎበኘው ተከራይ', 'المستأجر المُزار', 'Locataire visité', 'ዝብጻሕ ተኻራዪ'],
  ['Purpose', 'Ujeeddo', 'ዓላማ', 'الغرض', 'Objet', 'ዕላማ'],
  ['Name', 'Magac', 'ስም', 'الاسم', 'Nom', 'ስም'],
  ['Description', 'Faahfaahin', 'መግለጫ', 'الوصف', 'Description', 'መግለጺ'],
  ['Base salary', 'Mushaharka aasaasiga', 'መሰረታዊ ደመወዝ', 'الراتب الأساسي', 'Salaire de base', 'መሰረታዊ ደሞዝ'],
  ['Staff', 'Shaqaale', 'ሰራተኛ', 'الموظف', 'Personnel', 'ሰራሕተኛ'],
  ['Month', 'Bil', 'ወር', 'الشهر', 'Mois', 'ወርሒ'],
  ['Total', 'Wadar', 'ጠቅላላ', 'الإجمالي', 'Total', 'ድምር'],
  ['Gross', 'Guud', 'ጠቅላላ ደመወዝ', 'الإجمالي', 'Brut', 'ጠቕላላ'],
  ['Net', 'Saafi', 'የተጣራ', 'الصافي', 'Net', 'ጽሩይ'],
  ['Salary', 'Mushahar', 'ደመወዝ', 'الراتب', 'Salaire', 'ደሞዝ'],
  ['Permissions', 'Ogolaanshaha', 'ፈቃዶች', 'الصلاحيات', 'Permissions', 'ፍቓዳት'],
  ['Code', 'Koodh', 'ኮድ', 'الرمز', 'Code', 'ኮድ'],
  ['Rate to ETB', 'Sicirka ETB', 'ተመን በብር', 'السعر مقابل البير', 'Taux en ETB', 'ዋጋ ብብር'],

  // ----- statuses -----
  ['Active', 'Firfircoon', 'ንቁ', 'نشط', 'Actif', 'ንጡፍ'],
  ['Inactive', 'Aan firfircoonayn', 'ንቁ ያልሆነ', 'غير نشط', 'Inactif', 'ዘይንጡፍ'],
  ['Under construction', 'Dhismo socda', 'በግንባታ ላይ', 'قيد الإنشاء', 'En construction', 'ኣብ ምህናጽ'],
  ['Vacant', 'Bannaan', 'ክፍት', 'شاغرة', 'Vacant', 'ባዶ'],
  ['Occupied', 'La deggan yahay', 'የተያዘ', 'مشغولة', 'Occupé', 'ዝተታሕዘ'],
  ['Reserved', 'La qabsaday', 'የተያዘ ቦታ', 'محجوزة', 'Réservé', 'ዝተሓዝአ'],
  ['Pending', 'Sugaya', 'በመጠባበቅ ላይ', 'قيد الانتظار', 'En attente', 'ኣብ ምጽባይ'],
  ['Moved out', 'Ka guuray', 'የለቀቀ', 'غادر', 'Parti', 'ዝለቐቐ'],
  ['Expired', 'Dhacay', 'ጊዜው ያለፈ', 'منتهي', 'Expiré', 'ዝኣኸለ'],
  ['Archived', 'La kaydiyay', 'የተቀመጠ', 'مؤرشف', 'Archivé', 'ዝተዓቀበ'],
  ['Approved', 'La ansixiyay', 'የጸደቀ', 'موافق عليه', 'Approuvé', 'ዝጸደቐ'],
  ['Cancelled', 'La joojiyay', 'የተሰረዘ', 'ملغى', 'Annulé', 'ዝተሰረዘ'],
  ['Paid', 'La bixiyay', 'የተከፈለ', 'مدفوع', 'Payé', 'ዝተኸፍለ'],
  ['Overdue', 'Dib u dhacay', 'ያለፈበት', 'متأخر', 'En retard', 'ዝደንጎየ'],
  ['In progress', 'Socda', 'በሂደት ላይ', 'قيد التنفيذ', 'En cours', 'ኣብ መስርሕ'],
  ['Completed', 'Dhammaaday', 'የተጠናቀቀ', 'مكتمل', 'Terminé', 'ዝተዛዘመ'],
  ['Low', 'Hoose', 'ዝቅተኛ', 'منخفضة', 'Basse', 'ትሑት'],
  ['Medium', 'Dhexdhexaad', 'መካከለኛ', 'متوسطة', 'Moyenne', 'ማእከላይ'],
  ['High', 'Sare', 'ከፍተኛ', 'عالية', 'Haute', 'ልዑል'],
  ['Urgent', 'Degdeg', 'አስቸኳይ', 'عاجل', 'Urgent', 'ህጹጽ'],
  ['Draft', 'Qabyo', 'ረቂቅ', 'مسودة', 'Brouillon', 'ንድፊ'],

  // ----- general UI -----
  ['Search anything…', 'Wax kasta raadi…', 'ማንኛውንም ይፈልጉ…', 'ابحث عن أي شيء…', 'Rechercher…', 'ዝኾነ ድለ…'],
  ['Demo mode', 'Habka tijaabada', 'የሙከራ ሁኔታ', 'وضع تجريبي', 'Mode démo', 'ናይ ፈተነ ኩነታት'],
  ['Notifications', 'Ogeysiisyo', 'ማሳወቂያዎች', 'الإشعارات', 'Notifications', 'መፍለጢታት'],
  ['{n} new', '{n} cusub', '{n} አዲስ', '{n} جديدة', '{n} nouvelles', '{n} ሓድሽ'],
  ['My profile', 'Xogtayda', 'የእኔ መገለጫ', 'ملفي الشخصي', 'Mon profil', 'ናተይ ፕሮፋይል'],
  ['Sign out', 'Ka bax', 'ውጣ', 'تسجيل الخروج', 'Se déconnecter', 'ውጻእ'],
  ['Administrator', 'Maamule', 'አስተዳዳሪ', 'مسؤول', 'Administrateur', 'ኣመሓዳሪ'],
  ['Language', 'Luqad', 'ቋንቋ', 'اللغة', 'Langue', 'ቋንቋ'],
  ['Language changed', 'Luqadda waa la beddelay', 'ቋንቋ ተቀይሯል', 'تم تغيير اللغة', 'Langue modifiée', 'ቋንቋ ተቐይሩ'],
  ['Sounds on', 'Codku waa shidan yahay', 'ድምፅ በርቷል', 'الصوت مفعّل', 'Son activé', 'ድምጺ ተወሊዑ'],
  ['Sounds off', 'Codku waa dansan yahay', 'ድምፅ ጠፍቷል', 'الصوت متوقف', 'Son désactivé', 'ድምጺ ጠፊኡ'],
  ['Preparing your data', 'Xogtaada ayaa la diyaarinayaa', 'መረጃዎን በማዘጋጀት ላይ', 'جارٍ تجهيز بياناتك', 'Préparation de vos données', 'ሓበሬታኹም ይዳሎ ኣሎ'],
  ['Select…', 'Dooro…', 'ይምረጡ…', 'اختر…', 'Choisir…', 'ምረጽ…'],
  ['Search…', 'Raadi…', 'ይፈልጉ…', 'بحث…', 'Rechercher…', 'ድለ…'],
  ['Search {x}…', 'Raadi {x}…', '{x} ይፈልጉ…', 'ابحث في {x}…', 'Rechercher : {x}…', '{x} ድለ…'],
  ['No results', 'Natiijo lama helin', 'ምንም ውጤት የለም', 'لا توجد نتائج', 'Aucun résultat', 'ውጽኢት የለን'],
  ['Export', 'Dhoofi', 'ላክ', 'تصدير', 'Exporter', 'ስደድ'],
  ['All statuses', 'Dhammaan xaaladaha', 'ሁሉም ሁኔታዎች', 'كل الحالات', 'Tous les statuts', 'ኩሎም ኩነታት'],
  ['{n} / page', '{n} / bog', '{n} / ገጽ', '{n} / صفحة', '{n} / page', '{n} / ገጽ'],
  ['Showing', 'Muujinaya', 'በማሳየት ላይ', 'عرض', 'Affichage', 'ይርአ ኣሎ'],
  ['of', 'ka mid ah', 'ከ', 'من', 'sur', 'ካብ'],
  ['Actions', 'Ficillo', 'ተግባራት', 'الإجراءات', 'Actions', 'ተግባራት'],
  ['No records found', 'Wax xog ah lama helin', 'ምንም መዝገብ አልተገኘም', 'لم يتم العثور على سجلات', 'Aucun enregistrement', 'ዝተረኽበ መዝገብ የለን'],
  ['Try another search or add a new record.', 'Isku day raadin kale ama ku dar xog cusub.', 'ሌላ ፍለጋ ይሞክሩ ወይም አዲስ መዝገብ ያክሉ።', 'جرّب بحثًا آخر أو أضف سجلًا جديدًا.', 'Essayez une autre recherche ou ajoutez un enregistrement.', 'ካልእ ድለ ፈትኑ ወይ ሓድሽ መዝገብ ወስኹ።'],
  ['Double-click to edit', 'Laba jeer guji si aad wax uga beddesho', 'ለማስተካከል ሁለት ጊዜ ይጫኑ', 'انقر مرتين للتعديل', 'Double-cliquez pour modifier', 'ንምእራም ክልተ ግዜ ጠውቑ'],
  ['Edit', 'Wax ka beddel', 'አስተካክል', 'تعديل', 'Modifier', 'ኣርም'],
  ['Delete', 'Tirtir', 'ሰርዝ', 'حذف', 'Supprimer', 'ሰርዝ'],
  ['Add {x}', 'Ku dar {x}', '{x} ጨምር', 'إضافة {x}', 'Ajouter : {x}', '{x} ወስኽ'],
  ['New {x}', '{x} cusub', 'አዲስ {x}', '{x} جديد', 'Nouveau : {x}', 'ሓድሽ {x}'],
  ['Edit {x}', 'Wax ka beddel: {x}', '{x} አስተካክል', 'تعديل {x}', 'Modifier : {x}', '{x} ኣርም'],
  ['Cancel', 'Jooji', 'ተው', 'إلغاء', 'Annuler', 'ሕደግ'],
  ['Create', 'Samee', 'ፍጠር', 'إنشاء', 'Créer', 'ፍጠር'],
  ['Save changes', 'Kaydi isbeddellada', 'ለውጦችን አስቀምጥ', 'حفظ التغييرات', 'Enregistrer', 'ለውጢ ዓቅብ'],
  ['Fields marked * are required.', 'Meelaha * leh waa qasab.', '* ያላቸው መስኮች ግዴታ ናቸው።', 'الحقول المعلّمة بـ * إلزامية.', 'Les champs marqués * sont obligatoires.', '* ዘለዎም ቦታታት ግዴታ እዮም።'],
  ['Manage all {x} in one place.', 'Ka maamul dhammaan {x} hal meel.', 'ሁሉንም {x} በአንድ ቦታ ያስተዳድሩ።', 'أدر جميع {x} في مكان واحد.', 'Gérez tous les éléments « {x} » au même endroit.', 'ኩሎም {x} ኣብ ሓደ ቦታ ኣመሓድሩ።'],
  ['Total {x}', 'Wadarta {x}', 'ጠቅላላ {x}', 'إجمالي {x}', 'Total {x}', 'ድምር {x}'],
  ['{x} added!', '{x} waa lagu daray!', '{x} ተጨምሯል!', 'تمت إضافة {x}!', '{x} ajouté !', '{x} ተወሲኹ!'],
  ['{x} updated!', '{x} waa la cusboonaysiiyay!', '{x} ተስተካክሏል!', 'تم تحديث {x}!', '{x} mis à jour !', '{x} ተሓዲሱ!'],
  ['Your changes were saved successfully.', 'Isbeddelladaada si guul leh ayaa loo kaydiyay.', 'ለውጦችዎ በተሳካ ሁኔታ ተቀምጠዋል።', 'تم حفظ تغييراتك بنجاح.', 'Vos modifications ont été enregistrées.', 'ለውጥኹም ብዓወት ተዓቂቡ።'],
  ['Please check the form', 'Fadlan hubi foomka', 'እባክዎ ቅጹን ያረጋግጡ', 'يرجى التحقق من النموذج', 'Veuillez vérifier le formulaire', 'በጃኹም ቅጥዒ ርኣዩ'],
  ['{n} field(s) need your attention.', '{n} meel ayaa u baahan dareenkaaga.', '{n} መስክ ትኩረት ይፈልጋል።', '{n} حقل يحتاج إلى انتباهك.', '{n} champ(s) à corriger.', '{n} ቦታ ኣቓልቦ የድልዮ።'],
  ['{x} is required', '{x} waa qasab', '{x} ያስፈልጋል', '{x} مطلوب', '{x} est obligatoire', '{x} የድሊ'],
  ['Enter a valid email', 'Geli iimayl sax ah', 'ትክክለኛ ኢሜይል ያስገቡ', 'أدخل بريدًا إلكترونيًا صالحًا', 'Saisissez un e-mail valide', 'ቅኑዕ ኢመይል ኣእትዉ'],
  ['Must be a number', 'Waa inuu noqdaa tiro', 'ቁጥር መሆን አለበት', 'يجب أن يكون رقمًا', 'Doit être un nombre', 'ቁጽሪ ክኸውን ኣለዎ'],
  ['Delete this record?', 'Ma tirtirtaa xogtan?', 'ይህን መዝገብ ልሰርዝ?', 'حذف هذا السجل؟', 'Supprimer cet enregistrement ?', 'እዚ መዝገብ ይሰረዝ?'],
  ['"{x}" will be removed permanently. This cannot be undone.', '"{x}" si joogto ah ayaa loo tirtiri doonaa. Dib looma celin karo.', '"{x}" እስከመጨረሻው ይሰረዛል። መመለስ አይቻልም።', 'سيتم حذف "{x}" نهائيًا. لا يمكن التراجع.', '« {x} » sera supprimé définitivement. Action irréversible.', '"{x}" ንሓዋሩ ክስረዝ እዩ። ክምለስ ኣይክእልን።'],
  ['Yes, delete', 'Haa, tirtir', 'አዎ፣ ሰርዝ', 'نعم، احذف', 'Oui, supprimer', 'እወ፣ ሰርዝ'],
  ['Deleted', 'Waa la tirtiray', 'ተሰርዟል', 'تم الحذف', 'Supprimé', 'ተሰሪዙ'],
  ['"{x}" was deleted', '"{x}" waa la tirtiray', '"{x}" ተሰርዟል', 'تم حذف "{x}"', '« {x} » a été supprimé', '"{x}" ተሰሪዙ'],
  ['Cell updated', 'Unugga waa la cusboonaysiiyay', 'ሕዋሱ ተስተካክሏል', 'تم تحديث الخلية', 'Cellule mise à jour', 'እታ ክፍሊ ተሓዲሳ'],
  ['Saved', 'Waa la kaydiyay', 'ተቀምጧል', 'تم الحفظ', 'Enregistré', 'ተዓቂቡ'],
  ['Try again', 'Isku day mar kale', 'እንደገና ይሞክሩ', 'حاول مرة أخرى', 'Réessayer', 'ደጊምኩም ፈትኑ'],
  ['Great, continue', 'Fiican, sii wad', 'ጥሩ፣ ቀጥል', 'رائع، تابع', 'Parfait, continuer', 'ጽቡቕ፣ ቀጽል'],
  ['Confirm', 'Xaqiiji', 'አረጋግጥ', 'تأكيد', 'Confirmer', 'ኣረጋግጽ'],
  ['Success', 'Guul', 'ተሳክቷል', 'نجاح', 'Succès', 'ዓወት'],
  ['Error', 'Khalad', 'ስህተት', 'خطأ', 'Erreur', 'ጌጋ'],
  ['Info', 'Xog', 'መረጃ', 'معلومة', 'Info', 'ሓበሬታ'],
  ['Sign out?', 'Ma ka baxaysaa?', 'ልውጣ?', 'تسجيل الخروج؟', 'Se déconnecter ?', 'ክትወጽእ ዲኻ?'],
  ['You will need to sign in again to continue.', 'Waxaad u baahan doontaa inaad mar kale gasho.', 'ለመቀጠል እንደገና መግባት ያስፈልግዎታል።', 'ستحتاج إلى تسجيل الدخول مرة أخرى للمتابعة.', 'Vous devrez vous reconnecter pour continuer.', 'ንምቕጻል ደጊምኩም ክትኣትዉ ኣለኩም።'],
  ['Goodbye', 'Nabadgelyo', 'ደህና ሁኑ', 'وداعًا', 'Au revoir', 'ደሓን ኩኑ'],
  ['You have been signed out', 'Waad ka baxday', 'ወጥተዋል', 'تم تسجيل خروجك', 'Vous êtes déconnecté', 'ወጺእኩም ኣለኹም'],
  ['Could not load data', 'Xogta lama soo rari karin', 'መረጃ መጫን አልተቻለም', 'تعذّر تحميل البيانات', 'Impossible de charger les données', 'ሓበሬታ ክጽዓን ኣይተኻእለን'],
  ['Save failed', 'Kaydintu way fashilantay', 'ማስቀመጥ አልተሳካም', 'فشل الحفظ', "Échec de l'enregistrement", 'ምዕቃብ ኣይሰለጠን'],
  ['Delete failed', 'Tirtiriddu way fashilantay', 'መሰረዝ አልተሳካም', 'فشل الحذف', 'Échec de la suppression', 'ምስራዝ ኣይሰለጠን'],
  ['Update failed', 'Cusboonaysiintu way fashilantay', 'ማስተካከል አልተሳካም', 'فشل التحديث', 'Échec de la mise à jour', 'ምሕዳስ ኣይሰለጠን'],

  // ----- login -----
  ['Apartment Management System', 'Nidaamka Maamulka Guryaha', 'የአፓርታማ አስተዳደር ሲስተም', 'نظام إدارة الشقق', "Système de gestion d'appartements", 'ስርዓት ምምሕዳር ኣፓርታማ'],
  ['Apartment Management', 'Maamulka Guryaha', 'የአፓርታማ አስተዳደር', 'إدارة الشقق', "Gestion d'appartements", 'ምምሕዳር ኣፓርታማ'],
  ['Sign in to your account to continue', 'Gal akoonkaaga si aad u sii wadato', 'ለመቀጠል ወደ መለያዎ ይግቡ', 'سجّل الدخول إلى حسابك للمتابعة', 'Connectez-vous pour continuer', 'ንምቕጻል ናብ ሕሳብኩም እተዉ'],
  ['Email or Username', 'Iimayl ama magaca isticmaalaha', 'ኢሜይል ወይም የተጠቃሚ ስም', 'البريد أو اسم المستخدم', 'E-mail ou identifiant', 'ኢመይል ወይ ስም ተጠቃሚ'],
  ['Password', 'Furaha sirta', 'የይለፍ ቃል', 'كلمة المرور', 'Mot de passe', 'መሕለፊ ቃል'],
  ['Remember me for 30 days', 'I xasuuso 30 maalmood', 'ለ30 ቀናት አስታውሰኝ', 'تذكّرني لمدة 30 يومًا', 'Se souvenir de moi 30 jours', 'ን30 መዓልቲ ዘክረኒ'],
  ['Sign In', 'Gal', 'ግባ', 'تسجيل الدخول', 'Se connecter', 'እቶ'],
  ['Welcome!', 'Soo dhawoow!', 'እንኳን ደህና መጡ!', 'مرحبًا!', 'Bienvenue !', 'እንቋዕ ብደሓን መጻእኩም!'],
  ['Email is required', 'Iimaylku waa qasab', 'ኢሜይል ያስፈልጋል', 'البريد الإلكتروني مطلوب', "L'e-mail est obligatoire", 'ኢመይል የድሊ'],
  ['Password is required', 'Furaha sirta waa qasab', 'የይለፍ ቃል ያስፈልጋል', 'كلمة المرور مطلوبة', 'Le mot de passe est obligatoire', 'መሕለፊ ቃል የድሊ'],
  ['Sign in failed', 'Galitaanku wuu fashilmay', 'መግባት አልተሳካም', 'فشل تسجيل الدخول', 'Échec de connexion', 'ምእታው ኣይሰለጠን'],
  ['Email or password is incorrect. Demo: admin@ams.com / admin123', 'Iimaylka ama furaha sirta waa khalad. Demo: admin@ams.com / admin123', 'ኢሜይል ወይም የይለፍ ቃል ትክክል አይደለም። ሙከራ፦ admin@ams.com / admin123', 'البريد أو كلمة المرور غير صحيحة. تجريبي: admin@ams.com / admin123', 'E-mail ou mot de passe incorrect. Démo : admin@ams.com / admin123', 'ኢመይል ወይ መሕለፊ ቃል ጌጋ እዩ። ፈተነ፦ admin@ams.com / admin123'],

  // ----- dashboard -----
  ['Good day', 'Maalin wanaagsan', 'መልካም ቀን', 'يوم سعيد', 'Bonne journée', 'ጽቡቕ መዓልቲ'],
  ['Welcome back, Admin', 'Ku soo dhawoow, Admin', 'እንኳን በደህና ተመለሱ፣ Admin', 'مرحبًا بعودتك، Admin', 'Bon retour, Admin', 'እንቋዕ ብደሓን ተመለስኩም፣ Admin'],
  ['Here is what is happening across your buildings today.', 'Waa kan waxa ka dhacaya dhismayaashaada maanta.', 'ዛሬ በሕንፃዎችዎ ውስጥ እየሆነ ያለው ይኸውና።', 'إليك ما يحدث في مبانيك اليوم.', "Voici ce qui se passe dans vos immeubles aujourd'hui.", 'ሎሚ ኣብ ህንጻታትኩም ዘሎ ኩነታት እዚ እዩ።'],
  ['Add tenant', 'Ku dar kiraysta', 'ተከራይ ጨምር', 'إضافة مستأجر', 'Ajouter un locataire', 'ተኻራዪ ወስኽ'],
  ['Record payment', 'Diiwaangeli lacag', 'ክፍያ መዝግብ', 'تسجيل دفعة', 'Enregistrer un paiement', 'ክፍሊት መዝግብ'],
  ['Rent collected (Dec)', 'Kirada la ururiyay (Dis)', 'የተሰበሰበ ኪራይ (ዲሴ)', 'الإيجار المحصّل (ديسمبر)', 'Loyers encaissés (déc.)', 'ዝተኣከበ ክራይ (ዲሴ)'],
  ['Active tenants', 'Kiraystayaasha firfircoon', 'ንቁ ተከራዮች', 'المستأجرون النشطون', 'Locataires actifs', 'ንጡፋት ተኻረይቲ'],
  ['Open maintenance', 'Dayactir furan', 'ክፍት ጥገናዎች', 'صيانة مفتوحة', 'Maintenance en cours', 'ክፉት ጽገና'],
  ['{n} vacant', '{n} bannaan', '{n} ክፍት', '{n} شاغرة', '{n} vacants', '{n} ባዶ'],
  ['{n} urgent', '{n} degdeg', '{n} አስቸኳይ', '{n} عاجل', '{n} urgent', '{n} ህጹጽ'],
  ['Revenue vs expenses', 'Dakhli iyo kharash', 'ገቢ እና ወጪ', 'الإيرادات مقابل المصروفات', 'Revenus et dépenses', 'እቶትን ወጻኢን'],
  ['Last 12 months', '12-kii bilood ee u dambeeyay', 'ያለፉት 12 ወራት', 'آخر 12 شهرًا', '12 derniers mois', 'ዝሓለፉ 12 ኣዋርሕ'],
  ['Revenue', 'Dakhli', 'ገቢ', 'الإيرادات', 'Revenus', 'እቶት'],
  ['Occupancy', 'Deganaansho', 'የተያዙ', 'الإشغال', 'Occupation', 'ምትሓዝ'],
  ['All buildings', 'Dhammaan dhismayaasha', 'ሁሉም ሕንፃዎች', 'كل المباني', 'Tous les immeubles', 'ኩሎም ህንጻታት'],
  ['Recent payments', 'Lacag bixinnadii u dambeeyay', 'የቅርብ ጊዜ ክፍያዎች', 'أحدث المدفوعات', 'Paiements récents', 'ናይ ቀረባ ክፍሊታት'],
  ['Latest transactions', 'Dhaqdhaqaaqyadii u dambeeyay', 'የቅርብ ግብይቶች', 'أحدث المعاملات', 'Dernières transactions', 'ናይ ቀረባ ምንቅስቓሳት'],
  ['View all', 'Eeg dhammaan', 'ሁሉንም ይመልከቱ', 'عرض الكل', 'Tout voir', 'ኩሉ ርአ'],
  ['Quick actions', 'Ficillo degdeg ah', 'ፈጣን ተግባራት', 'إجراءات سريعة', 'Actions rapides', 'ቅልጡፍ ተግባራት'],
  ['Shortcuts', 'Waddooyin gaaban', 'አቋራጮች', 'اختصارات', 'Raccourcis', 'ሓጸርቲ መንገድታት'],
  ['Add building', 'Ku dar dhisme', 'ሕንፃ ጨምር', 'إضافة مبنى', 'Ajouter un immeuble', 'ህንጻ ወስኽ'],
  ['New lease', 'Heshiis cusub', 'አዲስ ውል', 'عقد جديد', 'Nouveau bail', 'ሓድሽ ውዕል'],
  ['Send SMS', 'Dir SMS', 'ኤስኤምኤስ ላክ', 'إرسال رسالة', 'Envoyer un SMS', 'ኤስኤምኤስ ስደድ'],
  ['Payment received', 'Lacag ayaa la helay', 'ክፍያ ተቀብሏል', 'تم استلام دفعة', 'Paiement reçu', 'ክፍሊት ተቐቢሉ'],
  ['New maintenance', 'Dayactir cusub', 'አዲስ ጥገና', 'صيانة جديدة', 'Nouvelle maintenance', 'ሓድሽ ጽገና'],
  ['Booking request', 'Codsi ballan', 'የማስያዣ ጥያቄ', 'طلب حجز', 'Demande de réservation', 'ሕቶ ምሕዛእ'],
  ['Smart rent reminders via SMS', 'Xasuusin kiro oo SMS ah', 'በኤስኤምኤስ የኪራይ ማስታወሻ', 'تذكيرات إيجار ذكية عبر الرسائل', 'Rappels de loyer par SMS', 'ብኤስኤምኤስ መዘኻኸሪ ክራይ'],
  ['ETB 18,000 received', 'ETB 18,000 ayaa la helay', 'ETB 18,000 ተቀብሏል', 'تم استلام 18,000 بير', '18 000 ETB reçus', 'ETB 18,000 ተቐቢሉ'],
  ['Lease signed', 'Heshiiska waa la saxiixay', 'ውል ተፈርሟል', 'تم توقيع العقد', 'Bail signé', 'ውዕል ተፈሪሙ'],

  // ----- coming soon -----
  ['{x} is next on the roadmap', '{x} ayaa xiga qorshaha', '{x} በዕቅዱ ቀጣይ ነው', '{x} هو التالي في الخطة', '{x} arrive bientôt', '{x} ቀጺሉ ኣብ መደብ ኣሎ'],
  ['The layout, loader and components are ready. Connect this page to its API route.', 'Qaab-dhismeedka, loader-ka iyo components-ka waa diyaar. Boggan ku xir API-giisa.', 'ዲዛይኑ፣ ሎደሩ እና ክፍሎቹ ዝግጁ ናቸው። ይህን ገጽ ከAPI ጋር ያገናኙ።', 'التصميم والمكونات جاهزة. اربط هذه الصفحة بمسار الـ API الخاص بها.', "La mise en page et les composants sont prêts. Reliez cette page à sa route d'API.", 'ዲዛይንን ክፍልታትን ድሉዋት እዮም። ነዚ ገጽ ምስ API ኣራኽቡዎ።'],
  ['Back to dashboard', 'Ku noqo dashboordka', 'ወደ ዳሽቦርድ ተመለስ', 'العودة إلى لوحة التحكم', 'Retour au tableau de bord', 'ናብ ዳሽቦርድ ተመለስ'],
  ['Notify me', 'I ogeysii', 'አሳውቀኝ', 'أعلمني', 'Me prévenir', 'ሓብሩኒ'],
  ["We'll let you know when {x} is ready", 'Waan ku ogeysiin doonaa marka {x} diyaar noqdo', '{x} ሲዘጋጅ እናሳውቅዎታለን', 'سنخبرك عندما يصبح {x} جاهزًا', 'Nous vous préviendrons quand {x} sera prêt', '{x} ምስ ተዳለወ ክንሕብረኩም ኢና'],
  ['Noted', 'Waa la qoray', 'ተመዝግቧል', 'تم', 'Noté', 'ተመዝጊቡ'],
  ['{x} module', 'Qaybta {x}', '{x} ክፍል', 'وحدة {x}', 'Module {x}', 'ክፍሊ {x}'],
];

const DICT = { en: {} };
ORDER.forEach((code, i) => {
  DICT[code] = {};
  ROWS.forEach((r) => { DICT[code][r[0]] = r[i + 1]; });
});

function format(str, vars) {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : '{' + k + '}'));
}

function readLang() {
  try { return localStorage.getItem('ams_lang') || 'en'; } catch (e) { return 'en'; }
}

const I18nCtx = createContext({ lang: 'en', t: (k, v) => format(k, v), setLang: () => {}, info: LANGS[0] });
export const useI18n = () => useContext(I18nCtx);
export const useT = () => useContext(I18nCtx).t;

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(readLang);
  const info = LANGS.find((l) => l.code === lang) || LANGS[0];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = info.dir;
  }, [lang]);

  function setLang(code) {
    try { localStorage.setItem('ams_lang', code); } catch (e) {}
    setLangState(code);
  }

  const t = (key, vars) => {
    if (key === undefined || key === null) return '';
    const d = DICT[lang] || {};
    return format(d[key] !== undefined ? d[key] : String(key), vars);
  };

  return <I18nCtx.Provider value={{ lang, setLang, t, info }}>{children}</I18nCtx.Provider>;
}
