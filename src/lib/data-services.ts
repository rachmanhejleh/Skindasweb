export const SERVICE_CATEGORIES = [
  { id: "cat_1", name: "Haut & Gesicht", slug: "haut-und-gesicht" },
  { id: "cat_2", name: "Apparative & Ästhetische Behandlungen", slug: "apparative-aesthetische-behandlungen" },
  { id: "cat_3", name: "Permanent Make-Up & Details", slug: "permanent-make-up-details" },
  { id: "cat_4", name: "Haar & Styling", slug: "haar-styling" },
  { id: "cat_5", name: "Nägel, Wimpern & Augenbrauen", slug: "naegel-wimpern-augenbrauen" },
  { id: "cat_6", name: "Wellness & Entspannung", slug: "wellness-entspannung" },
  { id: "cat_7", name: "Zahnkosmetik", slug: "zahnkosmetik" },
  { id: "cat_8", name: "Mobiler Service", slug: "mobiler-service" },
];

export const SERVICES = [
  // 1 Haut & Gesicht
  { id: "srv_1_1", categoryId: "cat_1", name: "Klassische & intensive Gesichtsbehandlungen", slug: "klassische-intensive-gesichtsbehandlungen", duration: 60, price: 89 },
  { id: "srv_1_2", categoryId: "cat_1", name: "Tiefenreinigung", slug: "tiefenreinigung", duration: 45, price: 69 },
  { id: "srv_1_3", categoryId: "cat_1", name: "Akne Behandlung (kosmetisch)", slug: "akne-behandlung", duration: 60, price: 79 },
  { id: "srv_1_4", categoryId: "cat_1", name: "Pflege für sensible & reife Haut", slug: "pflege-sensible-reife-haut", duration: 60, price: 89 },
  { id: "srv_1_5", categoryId: "cat_1", name: "Anti-Aging Pflege", slug: "anti-aging-pflege", duration: 75, price: 119 },
  { id: "srv_1_6", categoryId: "cat_1", name: "Green Peel – Kräuterschälkur", slug: "green-peel", duration: 60, price: 109 },
  { id: "srv_1_7", categoryId: "cat_1", name: "BB Glow", slug: "bb-glow", duration: 60, price: 99 },
  { id: "srv_1_8", categoryId: "cat_1", name: "Couperose / Rosacea Pflege", slug: "couperose-rosacea-pflege", duration: 60, price: 89 },

  // 2 Apparative & Ästhetische Behandlungen
  { id: "srv_2_1", categoryId: "cat_2", name: "Laser Haarentfernung (SHR / IPL)", slug: "laser-haarentfernung", duration: 45, price: 79 },
  { id: "srv_2_2", categoryId: "cat_2", name: "Microneedling (klassisch & RF)", slug: "microneedling", duration: 60, price: 129 },
  { id: "srv_2_3", categoryId: "cat_2", name: "Radiofrequenz (Skin Tightening)", slug: "radiofrequenz", duration: 60, price: 119 },
  { id: "srv_2_4", categoryId: "cat_2", name: "Ultraschall Lifting (HIFU)", slug: "ultraschall-lifting", duration: 90, price: 199 },
  { id: "srv_2_5", categoryId: "cat_2", name: "Carbon Peeling", slug: "carbon-peeling", duration: 45, price: 89 },
  { id: "srv_2_6", categoryId: "cat_2", name: "Hydra / Aqua Facial", slug: "hydra-aqua-facial", duration: 60, price: 129 },
  { id: "srv_2_7", categoryId: "cat_2", name: "LED Lichttherapie", slug: "led-lichttherapie", duration: 30, price: 49 },
  { id: "srv_2_8", categoryId: "cat_2", name: "Plasma Pen", slug: "plasma-pen", duration: 60, price: 149 },
  { id: "srv_2_9", categoryId: "cat_2", name: "Hautverjüngung", slug: "hautverjuengung", duration: 60, price: 119 },

  // 3 Permanent Make-Up & Details
  { id: "srv_3_1", categoryId: "cat_3", name: "PMU Augenbrauen", slug: "pmu-augenbrauen", duration: 120, price: 299 },
  { id: "srv_3_2", categoryId: "cat_3", name: "PMU Lippen", slug: "pmu-lippen", duration: 120, price: 299 },
  { id: "srv_3_3", categoryId: "cat_3", name: "PMU Eyeliner", slug: "pmu-eyeliner", duration: 90, price: 249 },
  { id: "srv_3_4", categoryId: "cat_3", name: "Microblading", slug: "microblading", duration: 120, price: 289 },
  { id: "srv_3_5", categoryId: "cat_3", name: "Ombre Brows", slug: "ombre-brows", duration: 120, price: 299 },
  { id: "srv_3_6", categoryId: "cat_3", name: "Lippenkontur", slug: "lippenkontur", duration: 90, price: 229 },
  { id: "srv_3_7", categoryId: "cat_3", name: "Lash Liner", slug: "lash-liner", duration: 60, price: 189 },

  // 4 Haar & Styling
  { id: "srv_4_1", categoryId: "cat_4", name: "Haarschnitt", slug: "haarschnitt", duration: 45, price: 49 },
  { id: "srv_4_2", categoryId: "cat_4", name: "Färben", slug: "faerben", duration: 90, price: 89 },
  { id: "srv_4_3", categoryId: "cat_4", name: "Pflegebehandlungen", slug: "haar-pflegebehandlungen", duration: 45, price: 39 },
  { id: "srv_4_4", categoryId: "cat_4", name: "Styling", slug: "styling", duration: 45, price: 45 },
  { id: "srv_4_5", categoryId: "cat_4", name: "Braut- & Eventstyling", slug: "braut-eventstyling", duration: 120, price: 149 },

  // 5 Nägel, Wimpern & Augenbrauen
  { id: "srv_5_1", categoryId: "cat_5", name: "Maniküre", slug: "manikuere", duration: 45, price: 35 },
  { id: "srv_5_2", categoryId: "cat_5", name: "Pediküre", slug: "pedikuere", duration: 45, price: 45 },
  { id: "srv_5_3", categoryId: "cat_5", name: "Gellack", slug: "gellack", duration: 60, price: 49 },
  { id: "srv_5_4", categoryId: "cat_5", name: "Nagelmodellage", slug: "nagelmodellage", duration: 90, price: 65 },
  { id: "srv_5_5", categoryId: "cat_5", name: "Wimpernlifting", slug: "wimpernlifting", duration: 45, price: 55 },
  { id: "srv_5_6", categoryId: "cat_5", name: "Lash Extensions", slug: "lash-extensions", duration: 90, price: 95 },
  { id: "srv_5_7", categoryId: "cat_5", name: "Augenbrauen formen & färben", slug: "augenbrauen-formen-faerben", duration: 30, price: 25 },

  // 6 Wellness & Entspannung
  { id: "srv_6_1", categoryId: "cat_6", name: "Head Spa", slug: "head-spa", duration: 45, price: 59 },
  { id: "srv_6_2", categoryId: "cat_6", name: "Relax Massage", slug: "relax-massage", duration: 60, price: 79 },
  { id: "srv_6_3", categoryId: "cat_6", name: "Aroma Massage", slug: "aroma-massage", duration: 60, price: 85 },
  { id: "srv_6_4", categoryId: "cat_6", name: "Schröpftherapie", slug: "schroepftherapie", duration: 45, price: 55 },
  { id: "srv_6_5", categoryId: "cat_6", name: "Fußreflexzonenmassage", slug: "fussreflexzonenmassage", duration: 45, price: 49 },

  // 7 Zahnkosmetik
  { id: "srv_7_1", categoryId: "cat_7", name: "Zahnbleaching (kosmetisch)", slug: "zahnbleaching", duration: 60, price: 99 },

  // 8 Mobiler Service
  { id: "srv_8_1", categoryId: "cat_8", name: "Mobiler Beauty-Service Zuhause", slug: "mobiler-service-zuhause", duration: 60, price: 20 },
  { id: "srv_8_2", categoryId: "cat_8", name: "Pflegeheime", slug: "pflegeheime", duration: 60, price: 20 },
  { id: "srv_8_3", categoryId: "cat_8", name: "Begleitservice (Abholung & Rückfahrt)", slug: "begleitservice", duration: 30, price: 30 },
  { id: "srv_8_4", categoryId: "cat_8", name: "Regelmäßige Pflegebesuche", slug: "regelmaessige-pflegebesuche", duration: 60, price: 20 },
];

export const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", 
  "12:00", "13:30", "14:00", "14:30", "15:00", "15:30", 
  "16:00", "16:30", "17:00", "17:30", "18:00", "18:30"
];
