export type ServiceDetail = {
  slug: string;
  heroTitle: string;
  heroDescription: string;
  mainSection: {
    title: string;
    paragraphs: string[];
  };
  suitableFor: {
    title: string;
    items: string[];
    footerText?: string;
  };
  steps: {
    title: string;
    items: { title: string; desc: string }[];
  };
  benefits?: {
    title: string;
    items: string[];
  };
  additionalSection?: {
    title: string;
    paragraphs: string[];
  };
  availability: {
    title: string;
    description: string;
  };
  faq: { q: string; a: string }[];
  cta: {
    title: string;
    description: string;
  };
};

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "klassische-intensive-gesichtsbehandlungen",
    heroTitle: "Klassische Gesichtsbehandlung für ein frisches & gepflegtes Hautbild",
    heroDescription: "Sanfte Reinigung, intensive Pflege und entspannende Regeneration – individuell abgestimmt auf Ihre Haut.",
    mainSection: {
      title: "Ganzheitliche Pflege für Gesicht & Hautbalance",
      paragraphs: [
        "Die klassische Gesichtsbehandlung ist die Basis einer gesunden Hautpflege. Sie kombiniert Reinigung, Pflege und Entspannung in einem ausgewogenen Behandlungskonzept. Ziel ist es, die Haut gründlich zu reinigen, mit Feuchtigkeit zu versorgen und ihre natürliche Schutzfunktion zu unterstützen.",
        "Diese Behandlung eignet sich sowohl zur regelmäßigen Hautpflege als auch als Einstieg in professionelle Gesichtsbehandlungen."
      ]
    },
    suitableFor: {
      title: "Geeignet für viele Hauttypen & Pflegebedürfnisse",
      items: [
        "Normale bis leicht empfindliche Haut",
        "Müde oder gestresste Haut",
        "Unreines Hautbild (leicht)",
        "Zur regelmäßigen Hautpflege & Prävention",
        "Als Einstieg in professionelle Gesichtsbehandlungen"
      ],
      footerText: "Die Behandlung wird individuell an Hauttyp und Hautzustand angepasst."
    },
    steps: {
      title: "So verläuft die Behandlung bei SKINDAS",
      items: [
        { title: "Hautanalyse", desc: "Beurteilung von Hauttyp, Feuchtigkeitsstatus und individuellen Bedürfnissen." },
        { title: "Sanfte Reinigung", desc: "Entfernung von Make-up, Talg und Umweltrückständen." },
        { title: "Peeling (bei Bedarf)", desc: "Befreit die Haut von abgestorbenen Hautzellen und bereitet sie optimal vor." },
        { title: "Tiefenreinigung", desc: "Schonende Ausreinigung für ein klares Hautbild." },
        { title: "Pflege & Maske", desc: "Individuell ausgewählte Wirkstoffe zur Beruhigung & Regeneration." },
        { title: "Abschlusspflege", desc: "Feuchtigkeit & Schutz für ein frisches Hautgefühl." }
      ]
    },
    benefits: {
      title: "Sichtbare & spürbare Effekte",
      items: [
        "Frischere, reinere Haut",
        "Verbessertes Hautgefühl",
        "Ausgeglichener Teint",
        "Unterstützung der Hautregeneration",
        "Entspannung für Haut & Geist"
      ]
    },
    additionalSection: {
      title: "Individuell, professionell & hautschonend",
      paragraphs: [
        "Bei SKINDAS steht Ihre Haut im Mittelpunkt. Wir arbeiten mit hochwertigen Pflegeprodukten, sanften Techniken und individuell abgestimmten Abläufen. Jede Behandlung beginnt mit einer persönlichen Hautanalyse und endet mit einer Pflege, die auf Ihre Hautbedürfnisse zugeschnitten ist.",
        "Unser Ziel ist nicht kurzfristiger Effekt, sondern nachhaltige Hautgesundheit."
      ]
    },
    availability: {
      title: "Wo kann die klassische Gesichtsbehandlung durchgeführt werden?",
      description: "Die klassische Gesichtsbehandlung bieten wir sowohl im Studio als auch im Rahmen unseres mobilen Beauty-Services an. Die Verfügbarkeit richtet sich nach Standort und Terminvereinbarung."
    },
    faq: [
      { q: "Wie lange dauert eine klassische Gesichtsbehandlung?", a: "In der Regel zwischen 60 und 90 Minuten, abhängig vom Hautzustand." },
      { q: "Gibt es Ausfallzeiten nach der Behandlung?", a: "Nein, die Haut ist in der Regel sofort gesellschaftsfähig." },
      { q: "Wie oft sollte die Behandlung durchgeführt werden?", a: "Empfehlenswert ist ein Rhythmus von 4–6 Wochen." },
      { q: "Ist die Behandlung auch für empfindliche Haut geeignet?", a: "Ja, alle Schritte werden individuell angepasst." }
    ],
    cta: {
      title: "Zeit für gepflegte & gesunde Haut",
      description: "Vereinbaren Sie jetzt Ihren Termin für eine klassische Gesichtsbehandlung bei SKINDAS und gönnen Sie Ihrer Haut professionelle Pflege."
    }
  },
  {
    slug: "tiefenreinigung",
    heroTitle: "Tiefenreinigung für porentief reine & frische Haut",
    heroDescription: "Gründliche Gesichtsreinigung zur Entfernung von Unreinheiten, Talg & Hautablagerungen – professionell & hautschonend.",
    mainSection: {
      title: "Intensive Gesichtsreinigung für ein geklärtes Hautbild",
      paragraphs: [
        "Die Tiefenreinigung ist eine intensive kosmetische Gesichtsbehandlung zur gründlichen Reinigung der Poren. Sie entfernt überschüssigen Talg, Hautablagerungen und Unreinheiten, die durch die tägliche Reinigung oft nicht vollständig beseitigt werden.",
        "Ziel ist es, das Hautbild zu klären, die Hautatmung zu verbessern und Entzündungen vorzubeugen."
      ]
    },
    suitableFor: {
      title: "Empfohlen bei folgenden Hautbedürfnissen",
      items: [
        "Unreine Haut & verstopfte Poren",
        "Mitesser & Unterlagerungen",
        "Fettige oder Mischhaut",
        "Großporiges Hautbild",
        "Zur Vorbereitung weiterer Behandlungen"
      ],
      footerText: "Die Behandlung wird individuell an Hauttyp & Hautzustand angepasst."
    },
    steps: {
      title: "Die Behandlung wird individuell an Hauttyp & Hautzustand angepasst.",
      items: [
        { title: "Hautanalyse", desc: "Analyse von Hautzustand, Porenstruktur & Unreinheiten." },
        { title: "Sanfte Reinigung", desc: "Gründliche Entfernung von Make-up, Schmutz & Talg." },
        { title: "Peeling", desc: "Öffnet die Poren und bereitet die Haut auf die Ausreinigung vor." },
        { title: "Porentiefe Ausreinigung", desc: "Schonende manuelle oder apparative Reinigung." },
        { title: "Pflege & Maske", desc: "Reduziert Rötungen & unterstützt die Hautregeneration." },
        { title: "Abschlusspflege", desc: "Feuchtigkeit & Schutz für ein klares Hautgefühl." }
      ]
    },
    benefits: {
      title: "Sichtbare Vorteile der Tiefenreinigung",
      items: [
        "Klareres & gleichmäßigeres Hautbild",
        "Reduzierte Mitesser & Unreinheiten",
        "Verfeinerte Poren",
        "Verbesserte Aufnahme von Pflegeprodukten",
        "Frisches, sauberes Hautgefühl"
      ]
    },
    additionalSection: {
      title: "Professionelle Reinigung mit Hautverständnis",
      paragraphs: [
        "Bei SKINDAS steht eine hautschonende, professionelle Tiefenreinigung im Fokus. Wir arbeiten mit hochwertigen Produkten, modernen Methoden und viel Erfahrung, um optimale Ergebnisse zu erzielen – ohne die Haut unnötig zu reizen.",
        "Jede Behandlung wird individuell angepasst, um nachhaltige Hautgesundheit zu fördern."
      ]
    },
    availability: {
      title: "Wo ist eine Tiefenreinigung möglich?",
      description: "Die Tiefenreinigung bieten wir im Studio sowie im Rahmen unseres mobilen Beauty-Services an – abhängig von Standort und Terminverfügbarkeit."
    },
    faq: [
      { q: "Ist die Tiefenreinigung schmerzhaft?", a: "Die Behandlung ist in der Regel gut verträglich. Empfindliche Haut wird besonders schonend behandelt." },
      { q: "Wie lange dauert eine Tiefenreinigung?", a: "Etwa 60–90 Minuten, abhängig vom Hautzustand." },
      { q: "Gibt es Ausfallzeiten?", a: "Leichte Rötungen können auftreten, klingen jedoch meist schnell ab." },
      { q: "Wie oft sollte eine Tiefenreinigung durchgeführt werden?", a: "Empfehlenswert ist ein Abstand von 4–6 Wochen." }
    ],
    cta: {
      title: "Klare Haut beginnt mit professioneller Reinigung",
      description: "Vereinbaren Sie jetzt Ihren Termin für eine Tiefenreinigung bei SKINDAS und bringen Sie Ihre Haut wieder ins Gleichgewicht."
    }
  },
  {
    slug: "akne-behandlung",
    heroTitle: "Kosmetische Akne Behandlung für ein klares & beruhigtes Hautbild",
    heroDescription: "Individuell abgestimmte Gesichtsbehandlung zur Reduktion von Unreinheiten, Entzündungen & Hautirritationen – ohne medizinische Eingriffe.",
    mainSection: {
      title: "Sanfte & professionelle Pflege bei unreiner Haut",
      paragraphs: [
        "Die kosmetische Akne Behandlung richtet sich an Menschen mit unreiner, fettiger oder entzündlicher Haut. Ziel ist es, das Hautbild zu klären, Entzündungen zu beruhigen und die natürliche Hautbalance wiederherzustellen – ganz ohne Medikamente oder invasive Maßnahmen.",
        "Diese Behandlung ist eine ideale Ergänzung zur täglichen Hautpflege und kann langfristig zur Verbesserung des Hautzustands beitragen."
      ]
    },
    suitableFor: {
      title: "Geeignet bei folgenden Hautzuständen",
      items: [
        "Akne vulgaris (leichte bis mittlere Ausprägung)",
        "Unreine & fettige Haut",
        "Entzündliche Pickel & Mitesser",
        "Verstopfte Poren",
        "Hautunreinheiten bei Jugendlichen & Erwachsenen"
      ],
      footerText: "Die Behandlung ist rein kosmetisch und ersetzt keine dermatologische Therapie."
    },
    steps: {
      title: "So verläuft die Behandlung Schritt für Schritt",
      items: [
        { title: "Hautanalyse", desc: "Bestimmung von Hauttyp, Unreinheiten & Entzündungsgrad." },
        { title: "Sanfte Reinigung", desc: "Gründliche, hautschonende Gesichtsreinigung." },
        { title: "Peeling & Vorbereitung", desc: "Öffnet die Poren & erleichtert die Ausreinigung." },
        { title: "Kosmetische Ausreinigung", desc: "Schonende Entfernung von Mitessern & Unreinheiten." },
        { title: "Beruhigende & antibakterielle Maske", desc: "Reduziert Rötungen & unterstützt die Hautregeneration." },
        { title: "Abschlusspflege", desc: "Nicht-komedogene Pflegeprodukte zur Stabilisierung der Haut." }
      ]
    },
    benefits: {
      title: "Positive Effekte der kosmetischen Akne Behandlung",
      items: [
        "Reduzierte Unreinheiten & Entzündungen",
        "Klareres & ebenmäßigeres Hautbild",
        "Verfeinerte Poren",
        "Verbesserte Hautstruktur",
        "Ausgeglichene Talgproduktion"
      ]
    },
    additionalSection: {
      title: "Hautkompetenz & individuelle Betreuung",
      paragraphs: [
        "Bei SKINDAS legen wir großen Wert auf hautschonende Methoden und individuell angepasste Behandlungspläne. Jede Akne Behandlung wird auf den aktuellen Hautzustand abgestimmt, um die Haut nicht zu überfordern und nachhaltige Ergebnisse zu erzielen.",
        "Unsere Erfahrung in der kosmetischen Hautpflege ermöglicht eine professionelle Begleitung bei unreiner Haut – verantwortungsvoll und ehrlich."
      ]
    },
    availability: {
      title: "Wo bieten wir kosmetische Akne Behandlungen an?",
      description: "Die Akne Behandlung ist sowohl im Studio als auch – je nach Hautzustand – im Rahmen unseres mobilen Beauty-Services möglich."
    },
    faq: [
      { q: "Ist die kosmetische Akne Behandlung schmerzhaft?", a: "Die Ausreinigung kann ein leichtes Druckgefühl verursachen, wird jedoch stets hautschonend durchgeführt." },
      { q: "Wie oft sollte die Behandlung durchgeführt werden?", a: "Je nach Hautzustand empfehlen wir einen Abstand von 3–6 Wochen." },
      { q: "Kann ich Make-up nach der Behandlung tragen?", a: "Es wird empfohlen, die Haut mindestens 24 Stunden atmen zu lassen." },
      { q: "Ist bei starker Akne ein Arztbesuch nötig?", a: "Bei starker oder medizinisch relevanter Akne sollte zusätzlich ein Dermatologe konsultiert werden." }
    ],
    cta: {
      title: "Klare Haut beginnt mit der richtigen Pflege",
      description: "Vereinbaren Sie jetzt Ihren Termin und bringen Sie Ihre Haut ins Gleichgewicht."
    }
  },
  {
    slug: "pflege-sensible-reife-haut",
    heroTitle: "Pflege für sensible & reife Haut – sanft, stärkend & ausgleichend",
    heroDescription: "Individuell abgestimmte Gesichtsbehandlungen zur Beruhigung empfindlicher Haut und zur Unterstützung der natürlichen Hautregeneration bei reifer Haut.",
    mainSection: {
      title: "Wenn die Haut besondere Aufmerksamkeit braucht",
      paragraphs: [
        "Sensible Haut reagiert häufig mit Rötungen, Spannungsgefühlen oder Irritationen. Reife Haut verliert mit der Zeit an Elastizität, Feuchtigkeit und Spannkraft. Beide Hauttypen benötigen eine besonders schonende, gezielte Pflege, die die Hautbarriere stärkt und Überreaktionen vermeidet."
      ]
    },
    suitableFor: {
      title: "Ideal bei folgenden Hautbedürfnissen",
      items: [
        "Empfindliche, schnell reagierende Haut",
        "Reife Haut mit Spannkraftverlust",
        "Trockene & feuchtigkeitsarme Haut",
        "Rötungen & Spannungsgefühle",
        "Dünne oder geschwächte Hautbarriere"
      ],
      footerText: "Die Behandlung ist rein kosmetisch und ersetzt keine medizinische Therapie."
    },
    steps: {
      title: "Schonender Behandlungsablauf Schritt für Schritt",
      items: [
        { title: "Hautanalyse & Beratung", desc: "Analyse des Hautzustands und Auswahl geeigneter Pflegeprodukte." },
        { title: "Milde Reinigung", desc: "Sanfte Reinigung ohne Austrocknung oder Reizung." },
        { title: "Beruhigendes Peeling (optional)", desc: "Sanfte Reinigung ohne Austrocknung oder Reizung." },
        { title: "Intensive Wirkstoffpflege", desc: "Enzymatisch oder sehr mild – abgestimmt auf die Hautreaktion." },
        { title: "Regenerierende Maske", desc: "Feuchtigkeit, Lipide & hautstärkende Wirkstoffe." },
        { title: "Abschlusspflege & Schutz", desc: "Beruhigt, schützt & unterstützt die Hautbarriere." }
      ]
    },
    benefits: {
      title: "Ziel der Pflege für sensible & reife Haut",
      items: [
        "Beruhigtes & entspanntes Hautgefühl",
        "Verbesserte Feuchtigkeitsbalance",
        "Gestärkte Hautbarriere",
        "Ebenmäßigeres Hautbild",
        "Mehr Komfort & Geschmeidigkeit"
      ]
    },
    additionalSection: {
      title: "Erfahrung, Ruhe & verantwortungsvolle Hautpflege",
      paragraphs: [
        "Bei SKINDAS arbeiten wir mit besonders hautfreundlichen Pflegekonzepten. Jede Behandlung wird individuell auf die Hautreaktion abgestimmt, um Irritationen zu vermeiden und langfristig positive Effekte zu erzielen.",
        "Unsere ruhige Atmosphäre und die persönliche Betreuung schaffen Vertrauen – besonders wichtig für sensible & reife Haut."
      ]
    },
    availability: {
      title: "Pflege in vertrauter Umgebung",
      description: "Die Pflege für sensible & reife Haut kann im SKINDAS Studio oder – je nach Bedarf – auch im Rahmen unseres mobilen Beauty-Services durchgeführt werden."
    },
    faq: [
      { q: "Ist die Behandlung auch bei sehr empfindlicher Haut geeignet?", a: "Ja, die Pflege wird individuell angepasst und besonders schonend durchgeführt." },
      { q: "Wie oft sollte die Behandlung erfolgen?", a: "Je nach Hautzustand empfehlen regelmäßige Abstände von 4–6 Wochen." },
      { q: "Kann die Behandlung mit anderen Gesichtsbehandlungen kombiniert werden?", a: "Ja, nach individueller Hautanalyse können sanfte Kombinationen sinnvoll sein." },
      { q: "Gibt es Ausfallzeiten?", a: "Nein, die Behandlung ist nicht invasiv und alltagstauglich." }
    ],
    cta: {
      title: "Geben Sie Ihrer Haut die Pflege, die sie braucht",
      description: "Vereinbaren Sie jetzt Ihren Termin für eine individuelle Pflegebehandlung für sensible & reife Haut bei SKINDAS."
    }
  },
  {
    slug: "anti-aging-pflege",
    heroTitle: "Anti-Aging Pflege – frische Ausstrahlung & gepflegte Haut",
    heroDescription: "Kosmetische Anti-Aging Gesichtsbehandlungen zur Unterstützung der Hautstruktur, Feuchtigkeitsbalance und natürlichen Regeneration.",
    mainSection: {
      title: "Natürliche Unterstützung für die Haut im Wandel",
      paragraphs: [
        "Mit zunehmendem Alter verändern sich Feuchtigkeitsgehalt, Elastizität und Regenerationsfähigkeit der Haut. Anti-Aging Pflege im kosmetischen Bereich zielt darauf ab, diese Prozesse sanft zu begleiten – ohne invasive Eingriffe oder medizinische Wirkstoffe.",
        "Unsere Behandlungen fördern ein gepflegtes, frisches Hautbild und helfen dabei, die Hautstruktur zu unterstützen und äußere Zeichen der Hautalterung optisch zu mildern."
      ]
    },
    suitableFor: {
      title: "Ideal bei folgenden Hautbedürfnissen",
      items: [
        "Erste Linien & feine Fältchen",
        "Nachlassende Hautspannung",
        "Trockene oder feuchtigkeitsarme Haut",
        "Müde, fahle Haut",
        "Wunsch nach frischer Ausstrahlung ohne Eingriffe"
      ],
      footerText: "Geeignet für Frauen jeden Alters – individuell angepasst."
    },
    steps: {
      title: "Sanfte Pflege mit gezielten Wirkstoffen",
      items: [
        { title: "Hautanalyse & Beratung", desc: "Beurteilung des Hautzustands und Festlegung der Pflegeroutine." },
        { title: "Milde Reinigung", desc: "Schonende Reinigung zur Vorbereitung der Haut." },
        { title: "Aktivierende Pflegephase", desc: "Feuchtigkeitsspendende und hautunterstützende Wirkstoffe." },
        { title: "Regenerierende Maske", desc: "Fördert Hautkomfort und Frische." },
        { title: "Abschlusspflege & Schutz", desc: "Beruhigt, schützt & unterstützt die Hautbarriere." }
      ]
    },
    benefits: {
      title: "Ziele der kosmetischen Anti-Aging Pflege",
      items: [
        "Gepflegtes, ebenmäßiges Hautbild",
        "Verbesserte Feuchtigkeitsversorgung",
        "Unterstützte Hautelastizität",
        "Frischere & vitalere Ausstrahlung",
        "Entspanntes Hautgefühl"
      ]
    },
    additionalSection: {
      title: "Kosmetische Kompetenz mit Verantwortung",
      paragraphs: [
        "Bei SKINDAS steht eine verantwortungsvolle, ehrliche Hautpflege im Mittelpunkt. Unsere Anti-Aging Pflege wird individuell abgestimmt und ausschließlich im kosmetischen Rahmen durchgeführt – ohne medizinische Versprechen oder invasive Methoden.",
        "Wir nehmen uns Zeit, beraten transparent und wählen Pflegekonzepte, die zu Ihrer Haut und Ihrem Lebensstil passen."
      ]
    },
    availability: {
      title: "Anti-Aging Pflege – flexibel & komfortabel",
      description: "Die Anti-Aging Pflege kann im SKINDAS Studio oder im Rahmen unseres mobilen Beauty-Services durchgeführt werden – ideal für Kundinnen, die Wert auf Komfort und vertraute Umgebung legen."
    },
    faq: [
      { q: "Ab welchem Alter ist Anti-Aging Pflege sinnvoll?", a: "Anti-Aging Pflege kann bereits bei ersten Hautveränderungen sinnvoll sein – unabhängig vom Alter." },
      { q: "Ist die Behandlung schmerzhaft?", a: "Nein, die Behandlung ist sanft und entspannend." },
      { q: "Wie oft sollte die Pflege erfolgen?", a: "Je nach Hautzustand empfehlen wir regelmäßige Abstände von 4–6 Wochen." },
      { q: "Kann Anti-Aging Pflege mit anderen Gesichtsbehandlungen kombiniert werden?", a: "Ja, Kombinationen sind nach individueller Hautanalyse möglich." }
    ],
    cta: {
      title: "Gönnen Sie Ihrer Haut neue Frische",
      description: "Vereinbaren Sie jetzt Ihren Termin für eine kosmetische Anti-Aging Pflege bei SKINDAS – individuell, sanft & professionell."
    }
  },
  {
    slug: "green-peel",
    heroTitle: "Green Peel – natürliche Kräuterschälkur für die Haut",
    heroDescription: "Kosmetische Kräuterbehandlung zur Unterstützung der Hauterneuerung – ohne chemische Zusätze & ohne invasive Methoden.",
    mainSection: {
      title: "Natürliche Unterstützung für die Haut im Wandel",
      paragraphs: [
        "Die Green Peel Kräuterschälkur ist eine kosmetische Behandlung auf Basis ausgewählter Kräuter, Vitamine und Mineralstoffe. Sie wird äußerlich angewendet und dient dazu, die Hautpflege intensiv zu unterstützen und das Hautbild sichtbar zu beleben.",
        "Die Behandlung erfolgt ausschließlich im kosmetischen Rahmen und ersetzt keine medizinischen oder dermatologischen Verfahren."
      ]
    },
    suitableFor: {
      title: "Bei welchen Hautbedürfnissen wird Green Peel angewendet?",
      items: [
        "Unregelmäßiges Hautbild",
        "Fahle, müde Haut",
        "Grob wirkende Hautstruktur",
        "Pflegebedarf bei unreiner Haut",
        "Wunsch nach natürlicher Hautpflege"
      ],
      footerText: "Die Behandlung wird individuell an Hauttyp und Hautzustand angepasst."
    },
    steps: {
      title: "So verläuft eine Green Peel Behandlung bei SKINDAS",
      items: [
        { title: "Hautanalyse & Beratung", desc: "Individuelle Beurteilung der Haut und Festlegung der passenden Intensität." },
        { title: "Vorbereitung der Haut", desc: "Sanfte Reinigung zur optimalen Aufnahme der Kräuter." },
        { title: "Auftrag der Kräutermischung", desc: "Kosmetische Anwendung der Kräuter durch gezielte Massage." },
        { title: "Pflegephase", desc: "Beruhigende & schützende Pflegeprodukte." },
        { title: "Pflegehinweise für zu Hause", desc: "Individuelle Empfehlungen zur Hautpflege nach der Behandlung." }
      ]
    },
    benefits: {
      title: "Was kann die Kräuterschälkur unterstützen?",
      items: [
        "Frischeres Hautbild",
        "Gepflegte, glatter wirkende Haut",
        "Unterstützte Hautstruktur",
        "Natürliches Hautgefühl",
        "Belebte Ausstrahlung"
      ]
    },
    additionalSection: {
      title: "Kosmetisch, nicht medizinisch",
      paragraphs: [
        "Die Green Peel Kräuterschälkur wird bei SKINDAS ausschließlich als kosmetische Behandlung durchgeführt. Es werden keine medizinischen Wirkversprechen gegeben und keine Heilwirkungen zugesichert.",
        "Bei bestehenden Hauterkrankungen oder Unsicherheiten empfehlen wir vorab eine ärztliche Abklärung."
      ]
    },
    availability: {
      title: "Green Peel flexibel erleben",
      description: "Die Green Peel Kräuterschälkur kann im SKINDAS Studio oder – je nach Hautzustand – im Rahmen unseres mobilen Beauty-Services durchgeführt werden."
    },
    faq: [
      { q: "Ist Green Peel schmerzhaft?", a: "Das Hautgefühl kann je nach Hauttyp als intensiv, aber nicht schmerzhaft empfunden werden." },
      { q: "Wie oft kann die Behandlung durchgeführt werden?", a: "Die Häufigkeit wird individuell festgelegt, meist in mehrwöchigen Abständen." },
      { q: "Gibt es Ausfallzeiten?", a: "Je nach Intensität kann es zu vorübergehenden Hautreaktionen kommen. Dies wird vorab besprochen." },
      { q: "Für welche Hauttypen ist Green Peel geeignet?", a: "Die Behandlung kann an verschiedene Hauttypen angepasst werden." }
    ],
    cta: {
      title: "Natürliche Pflege für ein frisches Hautbild",
      description: "Vereinbaren Sie jetzt Ihren Termin für eine kosmetische Green Peel Kräuterschälkur bei SKINDAS – natürlich, professionell & individuell."
    }
  },
  {
    slug: "bb-glow",
    heroTitle: "BB Glow – kosmetische Behandlung für ein ebenmäßiges Hautbild",
    heroDescription: "Schonende Pigmentpflege zur optischen Verbesserung des Hautbildes – ohne Make-up, ohne invasive Methoden.",
    mainSection: {
      title: "Kosmetische Pigmentpflege für die Haut",
      paragraphs: [
        "BB Glow ist eine kosmetische Behandlung, bei der spezielle Pigmentseren oberflächlich in die Haut eingearbeitet werden. Ziel ist ein optisch gleichmäßigeres, frischeres Hautbild."
      ]
    },
    suitableFor: {
      title: "Wann wird eine BB Glow Behandlung gewählt?",
      items: [
        "Ungleichmäßiges Hautbild",
        "Fahle oder müde wirkende Haut",
        "Rötungen oder Farbunterschiede (optisch)",
        "Wunsch nach frischer Ausstrahlung ohne tägliches Make-up",
        "Pflegebedarf bei trockener oder normaler Haut"
      ],
      footerText: "Die Behandlung wird individuell an Hauttyp & Hautfarbe angepasst."
    },
    steps: {
      title: "So läuft eine BB Glow Behandlung bei SKINDAS ab",
      items: [
        { title: "Hautanalyse & Beratung", desc: "Analyse des Hautzustands und Auswahl des passenden Pigmentserums." },
        { title: "Sanfte Reinigung", desc: "Vorbereitung der Haut für eine gleichmäßige Anwendung." },
        { title: "Kosmetische Einarbeitung der Pigmente", desc: "Oberflächliche Anwendung mit professionellen Geräten." },
        { title: "Beruhigende Pflege", desc: "Abschluss mit schützenden Pflegeprodukten." },
        { title: "Pflegehinweise für zu Hause", desc: "Empfehlungen zur optimalen Hautpflege nach der Behandlung." }
      ]
    },
    benefits: {
      title: "Welche Effekte werden angestrebt?",
      items: [
        "Ebenmäßiger wirkender Teint",
        "Frische, gepflegte Ausstrahlung",
        "Reduzierter Make-up-Bedarf",
        "Natürliches Hautgefühl",
        "Unterstützte Hautpflege"
      ]
    },
    additionalSection: {
      title: "Kosmetisch & verantwortungsvoll",
      paragraphs: [
        "BB Glow wird bei SKINDAS ausschließlich als kosmetische Behandlung angeboten. Es werden keine medizinischen Wirkversprechen gemacht.",
        "Die Behandlung ist nicht geeignet bei aktiven Hauterkrankungen, offenen Hautstellen oder bekannten Unverträglichkeiten gegenüber Pigmentstoffen."
      ]
    },
    availability: {
      title: "BB Glow flexibel erleben",
      description: "BB Glow kann im SKINDAS Studio oder – je nach Hautzustand – im Rahmen unseres mobilen Beauty-Services durchgeführt werden."
    },
    faq: [
      { q: "Wie lange hält der BB Glow Effekt?", a: "Die optische Wirkung ist zeitlich begrenzt und variiert je nach Hauttyp & Pflege." },
      { q: "Ist BB Glow schmerzhaft?", a: "Die Behandlung wird in der Regel als sanft empfunden." },
      { q: "Wie viele Sitzungen sind sinnvoll?", a: "Oft werden mehrere Sitzungen in bestimmten Abständen empfohlen." },
      { q: "Ist BB Glow für jeden Hauttyp geeignet?", a: "Die Behandlung wird individuell angepasst, eine Beratung ist wichtig." }
    ],
    cta: {
      title: "Natürlich gepflegte Ausstrahlung erleben",
      description: "Vereinbaren Sie jetzt Ihren Termin für eine kosmetische BB Glow Behandlung bei SKINDAS – professionell, individuell & schonend."
    }
  },
  {
    slug: "couperose-rosacea-pflege",
    heroTitle: "Couperose & Rosacea Pflege – kosmetische Beruhigung empfindlicher Haut",
    heroDescription: "Schonende Hautpflege zur Unterstützung eines ruhigeren, ausgeglichener wirkenden Hautbildes – ohne medizinische Eingriffe.",
    mainSection: {
      title: "Kosmetische Pflege für empfindliche & reaktive Haut",
      paragraphs: [
        "Die kosmetische Couperose- und Rosacea-Pflege richtet sich an Menschen mit empfindlicher, zu Rötungen neigender Haut. Ziel ist es, die Haut zu beruhigen, Irritationen zu reduzieren und das Hautbild optisch auszugleichen.",
        "Diese Behandlung erfolgt ausschließlich im kosmetischen Rahmen und ersetzt keine ärztliche oder dermatologische Therapie."
      ]
    },
    suitableFor: {
      title: "Wann ist eine kosmetische Pflege sinnvoll?",
      items: [
        "Sichtbare Rötungen im Wangen-, Nasen- oder Kinnbereich",
        "Empfindliche, schnell reagierende Haut",
        "Spannungsgefühl oder Wärmeempfinden",
        "Wunsch nach sanfter, reizreduzierender Pflege",
        "Unverträglichkeit gegenüber aggressiven Produkten"
      ],
      footerText: "Jede Behandlung wird individuell an den Hautzustand angepasst."
    },
    steps: {
      title: "So verläuft die kosmetische Pflege bei SKINDAS",
      items: [
        { title: "Hautanalyse & Beratung", desc: "Beurteilung der Hautreaktion und Auswahl besonders milder Pflegeprodukte." },
        { title: "Sanfte Reinigung", desc: "Reizfreie Reinigung ohne Alkohol oder aggressive Tenside." },
        { title: "Beruhigende Pflegewirkstoffe", desc: "Auftragen speziell abgestimmter Produkte zur Unterstützung der Hautbarriere." },
        { title: "Kühlende & ausgleichende Maßnahmen", desc: "Förderung eines ruhigeren Hautgefühls." },
        { title: "Abschlusspflege & Schutz", desc: "Stärkung der Hautbarriere und Schutz vor äußeren Reizen." }
      ]
    },
    benefits: {
      title: "Was wird mit der kosmetischen Pflege angestrebt?",
      items: [
        "Optisch beruhigteres Hautbild",
        "Reduzierte Rötungswirkung (kosmetisch)",
        "Gestärktes Hautgefühl",
        "Verbesserte Hautverträglichkeit",
        "Mehr Wohlbefinden im Alltag"
      ]
    },
    additionalSection: {
      title: "Kosmetisch, verantwortungsvoll & transparent",
      paragraphs: [
        "Diese Behandlung dient der kosmetischen Pflege empfindlicher Haut. Es werden keine medizinischen Wirkversprechen gemacht."
      ]
    },
    availability: {
      title: "Beruhigende Hautpflege in vertrauter Umgebung",
      description: "Die Couperose- & Rosacea Pflege kann im SKINDAS Studio oder im Rahmen unseres mobilen Beauty-Services durchgeführt werden – besonders angenehm für empfindliche Haut."
    },
    faq: [
      { q: "Ist die Behandlung schmerzhaft?", a: "Nein, sie wird als besonders sanft und angenehm empfunden." },
      { q: "Kann die Pflege Rötungen heilen?", a: "Nein, es handelt sich um eine kosmetische Pflege ohne Heilversprechen." },
      { q: "Wie oft sollte die Behandlung durchgeführt werden?", a: "Regelmäßige Anwendungen können sinnvoll sein – individuell abgestimmt." },
      { q: "Ist die Behandlung für sehr empfindliche Haut geeignet?", a: "Ja, die Produkte werden speziell auf empfindliche Haut abgestimmt." }
    ],
    cta: {
      title: "Empfindliche Haut professionell pflegen lassen",
      description: "Vereinbaren Sie Ihren Termin für eine sanfte kosmetische Couperose- & Rosacea Pflege bei SKINDAS – individuell, beruhigend & professionell."
    }
  
  },
  {
    slug: "laser-haarentfernung",
    heroTitle: "Laser Haarentfernung für glatte Haut & langanhaltende Ergebnisse",
    heroDescription: "Moderne Technologie zur gezielten Reduktion unerwünschter Haare – sicher, effektiv und individuell auf Ihre Haut abgestimmt.",
    mainSection: {
      title: "Gezielte Haarreduktion mit moderner Lichttechnologie",
      paragraphs: [
        "Die Laser Haarentfernung ist eine moderne Methode zur langfristigen Reduktion unerwünschter Haare. Dabei wirken gezielte Lichtimpulse auf die Haarwurzel, ohne die umliegende Haut zu schädigen. Die Behandlung erfolgt schrittweise über mehrere Sitzungen, da Haare nur in bestimmten Wachstumsphasen effektiv behandelt werden können."
      ]
    },
    suitableFor: {
      title: "Geeignet für unterschiedliche Haut- & Haarbedürfnisse",
      items: [
        "Für Frauen mit unerwünschtem Haarwuchs",
        "Für verschiedene Haut- und Haartypen",
        "Für sensible Haut (nach individueller Einschätzung)",
        "Für Gesicht & Körperzonen",
        "Für alle, die langfristig glatte Haut wünschen"
      ]
    },
    steps: {
      title: "So verläuft Ihre Behandlung bei SKINDAS",
      items: [
        { title: "Beratung & Hautanalyse", desc: "individuelle Einschätzung Ihrer Haut" },
        { title: "Vorbereitung der Haut", desc: "Reinigung & Anpassung der Einstellungen" },
        { title: "Laserbehandlung", desc: "gezielte Lichtimpulse auf die Haarwurzel" },
        { title: "Beruhigende Pflege", desc: "Kühlung & Pflege nach der Behandlung" }
      ]
    },
    benefits: {
      title: "Warum sich Kundinnen für SKINDAS entscheiden",
      items: [
        "Individuelle Beratung & Behandlungsplanung",
        "Moderne, hautschonende Technologie",
        "Sichtbare Ergebnisse bei regelmäßiger Anwendung",
        "Sanfte Behandlung ohne unnötige Belastung",
        "Professionelle Betreuung während jeder Sitzung"
      ]
    },
    additionalSection: {
      title: "Sichtbare Ergebnisse – Schritt für Schritt",
      paragraphs: [
        "Die Ergebnisse entwickeln sich über mehrere Sitzungen hinweg. Ziel ist eine deutliche Reduktion des Haarwachstums und ein dauerhaft glatteres Hautgefühl."
      ]
    },
    availability: {
      title: "Laser Haarentfernung im Studio oder mobil",
      description: "Unsere Laser Haarentfernung bieten wir im Studio sowie – je nach Zone und Voraussetzung – auch im Rahmen unseres mobilen Beauty-Services an."
    },
    faq: [
      { q: "Wie viele Sitzungen sind notwendig?", a: "Je nach Haut- und Haartyp sind mehrere Sitzungen in regelmäßigen Abständen erforderlich." },
      { q: "Ist die Behandlung schmerzhaft?", a: "Die Behandlung wird in der Regel als gut verträglich empfunden." },
      { q: "Gibt es Ausfallzeiten?", a: "In der Regel nicht. Leichte Rötungen können kurzfristig auftreten." }
    ],
    cta: {
      title: "Bereit für glatte Haut ohne ständiges Rasieren?",
      description: "Lassen Sie sich persönlich beraten und erfahren Sie, ob die Laser Haarentfernung für Sie geeignet ist."
    }
  },
  {
    slug: "microneedling",
    heroTitle: "Microneedling – effektive Hauterneuerung ohne OP",
    heroDescription: "Gezielte Mikroimpulse zur Aktivierung der Hautregeneration – für ein glatteres, frischeres Hautbild.",
    mainSection: {
      title: "Gezielte Stimulation für natürliche Hautregeneration",
      paragraphs: [
        "Microneedling ist eine moderne, apparative Behandlung zur gezielten Aktivierung der Hauterneuerung. Mithilfe feinster Mikrokanäle wird die natürliche Regeneration der Haut angeregt, wodurch die Produktion von Kollagen und Elastin unterstützt wird.",
        "Die Behandlung wirkt in den tieferen Hautschichten, ohne die Hautoberfläche dauerhaft zu schädigen – für sichtbare Ergebnisse bei hoher Hautverträglichkeit."
      ]
    },
    suitableFor: {
      title: "Individuelle Lösung für unterschiedliche Hautbedürfnisse",
      items: [
        "Bei ungleichmäßiger Hautstruktur",
        "Bei feinen Linien & ersten Falten",
        "Bei Akne-Narben oder vergrößerten Poren",
        "Bei müder, fahler Haut",
        "Zur allgemeinen Hautverjüngung"
      ],
      footerText: "Auch für empfindliche Haut geeignet – nach professioneller Hautanalyse."
    },
    steps: {
      title: "Ablauf der Behandlung",
      items: [
        { title: "Hautanalyse & Beratung", desc: "Analyse des Hautzustands und Festlegung der Behandlungsintensität." },
        { title: "Vorbereitung der Haut", desc: "Sanfte Reinigung und Desinfektion der Behandlungszone." },
        { title: "Microneedling Anwendung", desc: "Gezielte Behandlung mit sterilen, feinsten Nadeln." },
        { title: "Wirkstoffversorgung", desc: "Auftragen individuell abgestimmter Seren zur Regeneration." },
        { title: "Beruhigung & Schutz", desc: "Abschließende Pflege zur Unterstützung der Hautheilung." }
      ]
    },
    benefits: {
      title: "Sichtbare Verbesserungen des Hautbildes",
      items: [
        "Verfeinerung der Hautstruktur",
        "Förderung der Kollagenbildung",
        "Glatteres, strafferes Hautbild",
        "Ebenmäßigerer Teint",
        "Verbesserte Aufnahme von Wirkstoffen"
      ]
    },
    additionalSection: {
      title: "Professionell, hygienisch & individuell",
      paragraphs: [
        "Bei SKINDAS arbeiten wir ausschließlich mit hochwertigen Geräten und sterilen Einweg-Nadeln. Jede Behandlung erfolgt nach klaren Hygiene- und Sicherheitsstandards und wird individuell auf Ihre Haut abgestimmt.",
        "Für optimale Ergebnisse empfehlen sich mehrere Sitzungen in individuell abgestimmten Abständen."
      ]
    },
    availability: {
      title: "Wo ist Microneedling verfügbar?",
      description: "Microneedling bieten wir in unserem Studio sowie im Rahmen ausgewählter mobiler Behandlungen an. Die Verfügbarkeit hängt vom Standort und individuellen Anforderungen ab."
    },
    faq: [
      { q: "Wie lange dauert eine Microneedling-Behandlung?", a: "Die Dauer variiert je nach Behandlungsareal und Hautzustand." },
      { q: "Ist Microneedling schmerzhaft?", a: "Die Behandlung wird in der Regel als gut verträglich empfunden." },
      { q: "Gibt es Ausfallzeiten?", a: "Leichte Rötungen können auftreten, eine längere Ausfallzeit besteht meist nicht." },
      { q: "Wann sind Ergebnisse sichtbar?", a: "Erste Verbesserungen zeigen sich nach wenigen Wochen." }
    ],
    cta: {
      title: "Bereit für sichtbar erneuerte Haut?",
      description: "Lassen Sie sich individuell beraten und erfahren Sie, ob Microneedling die richtige Behandlung für Ihre Haut ist."
    }
  },
  {
    slug: "radiofrequenz",
    heroTitle: "Radiofrequenz Skin Tightening– sanfte Hautstraffung ohne OP",
    heroDescription: "Tiefenwirksame Wärmeimpulse zur Aktivierung von Kollagen & Elastin – für ein glatteres, strafferes Hautbild.",
    mainSection: {
      title: "Moderne Technologie zur natürlichen Hautfestigung",
      paragraphs: [
        "Die Radiofrequenz-Behandlung ist eine bewährte apparative Methode zur Hautstraffung und Verbesserung der Hautstruktur. Durch gezielte Wärmeimpulse in den tieferen Hautschichten werden Kollagenfasern stimuliert und die natürliche Regeneration der Haut angeregt.",
        "Die Hautoberfläche bleibt dabei unversehrt – die Behandlung ist nicht-invasiv und gut verträglich."
      ]
    },
    suitableFor: {
      title: "Sanfte Straffung für verschiedene Hautbedürfnisse",
      items: [
        "Bei nachlassender Hautfestigkeit",
        "Bei feinen Linien & beginnender Hauterschlaffung",
        "Zur Unterstützung der Kollagenbildung",
        "Für Frauen, die eine sanfte Alternative zu invasiven Verfahren suchen",
        "Auch für empfindliche Haut – nach individueller Einschätzung"
      ]
    },
    steps: {
      title: "Ablauf der Behandlung",
      items: [
        { title: "Persönliche Beratung & Hautanalyse", desc: "Individuelle Beurteilung der Haut und Festlegung der Behandlungsintensität." },
        { title: "Vorbereitung der Haut", desc: "Reinigung und Auftragen eines leitfähigen Gels." },
        { title: "Radiofrequenz Anwendung", desc: "Gleichmäßige Wärmeabgabe in die tieferen Hautschichten zur Kollagenaktivierung." },
        { title: "Abschlusspflege", desc: "Beruhigende Pflege zur Unterstützung der Haut." }
      ]
    },
    benefits: {
      title: "Sichtbare Hautglättung & Festigung",
      items: [
        "Verbesserung der Hautspannung",
        "Straffere Gesichtskonturen",
        "Glatteres & ebenmäßigeres Hautbild",
        "Förderung der Durchblutung",
        "Aktivierung der körpereigenen Regenerationsprozesse"
      ]
    },
    additionalSection: {
      title: "Schonend, kontrolliert & professionell",
      paragraphs: [
        "Die Radiofrequenz-Behandlung bei SKINDAS erfolgt mit geprüften Geräten und unter strengen Qualitätsstandards. Die Wärmeentwicklung wird präzise gesteuert, um maximale Sicherheit und Wirksamkeit zu gewährleisten.",
        "Für optimale Ergebnisse sind mehrere Sitzungen in regelmäßigen Abständen sinnvoll."
      ]
    },
    availability: {
      title: "Wo ist Radiofrequenz Skin Tightening verfügbar?",
      description: "Die Radiofrequenz-Behandlung bieten wir in unserem Studio sowie im Rahmen unseres mobilen Beauty-Services an. Die Verfügbarkeit richtet sich nach Standort und individueller Behandlungsauswahl."
    },
    faq: [
      { q: "Ist die Behandlung schmerzhaft?", a: "Die Behandlung wird meist als angenehm warm empfunden." },
      { q: "Wann sind erste Ergebnisse sichtbar?", a: "Eine Hautverbesserung ist oft schon nach wenigen Sitzungen spürbar." },
      { q: "Gibt es Ausfallzeiten?", a: "Nein, die Behandlung ist gesellschaftsfähig." },
      { q: "Für welche Hautbereiche ist Radiofrequenz geeignet?", a: "Häufige Zonen sind Gesicht, Hals & Dekolleté." }
    ],
    cta: {
      title: "Bereit für straffere & festere Haut?",
      description: "Lassen Sie sich professionell beraten und erfahren Sie, ob Radiofrequenz Skin Tightening für Ihre Haut geeignet ist."
    }
  },
  {
    slug: "ultraschall-lifting",
    heroTitle: "Ultraschall Lifting (HIFU) – sichtbare Hautstraffung ohne OP",
    heroDescription: "Fokussierte Ultraschallenergie zur gezielten Straffung tiefer Hautschichten – natürlich, effektiv und präzise.",
    mainSection: {
      title: "Moderne Lifting-Technologie für tiefenwirksame Hautverjüngung",
      paragraphs: [
        "Das Ultraschall Lifting, auch bekannt als HIFU (High Intensity Focused Ultrasound), ist eine hochentwickelte apparative Behandlung zur nicht-invasiven Hautstraffung. Mithilfe fokussierter Ultraschallenergie werden gezielt tiefere Hautschichten erreicht, ohne die Hautoberfläche zu verletzen.",
        "Die gezielte Wärmewirkung stimuliert die körpereigene Kollagenproduktion und unterstützt die natürliche Straffung der Haut – ganz ohne chirurgischen Eingriff."
      ]
    },
    suitableFor: {
      title: "Ideal bei nachlassender Hautspannung",
      items: [
        "Bei erschlaffter Haut im Gesicht oder Halsbereich",
        "Bei ersten bis fortgeschrittenen Anzeichen der Hautalterung",
        "Bei Verlust von Elastizität & Spannkraft",
        "Für Frauen, die ein Lifting ohne OP wünschen",
        "Als präventive Anti-Aging-Maßnahme"
      ],
      footerText: "Auch für empfindliche Haut geeignet – nach individueller Hautanalyse."
    },
    steps: {
      title: "Ablauf der Behandlung",
      items: [
        { title: "Persönliche Beratung & Hautanalyse", desc: "Analyse der Hautstruktur und Festlegung der Behandlungszonen." },
        { title: "Vorbereitung der Haut", desc: "Reinigung und Markierung der Behandlungsareale." },
        { title: "Ultraschall Anwendung (HIFU)", desc: "Gezielte Abgabe fokussierter Ultraschallimpulse in definierte Hauttiefen." },
        { title: "Beruhigung & Pflege", desc: "Abschließende Pflege zur Unterstützung der Hautregeneration." }
      ]
    },
    benefits: {
      title: "Natürliches Lifting mit nachhaltigem Effekt",
      items: [
        "Straffung von Gesicht, Hals & Dekolleté",
        "Verbesserung der Hautelastizität",
        "Aktivierung der Kollagenneubildung",
        "Konturierung der Gesichtszüge",
        "Frischeres, jugendlicheres Hautbild"
      ]
    },
    additionalSection: {
      title: "Hochpräzise Technologie unter professioneller Anwendung",
      paragraphs: [
        "Bei SKINDAS wird Ultraschall Lifting ausschließlich mit geprüften Geräten und nach strengen Sicherheitsstandards durchgeführt. Die Behandlung ist nicht-invasiv und erfordert keine Ausfallzeit.",
        "In vielen Fällen reicht bereits eine Behandlung aus, um sichtbare Ergebnisse zu erzielen."
      ]
    },
    availability: {
      title: "Wo ist Ultraschall Lifting verfügbar?",
      description: "Das Ultraschall Lifting (HIFU) bieten wir in unserem Studio sowie an ausgewählten Standorten im Rahmen unseres mobilen Beauty-Services an. Die Verfügbarkeit richtet sich nach Region und individuellen Anforderungen."
    },
    faq: [
      { q: "Ist HIFU schmerzhaft?", a: "Die Behandlung wird individuell angepasst und in der Regel gut vertragen." },
      { q: "Wann sind Ergebnisse sichtbar?", a: "Erste Effekte zeigen sich nach einigen Wochen, mit fortschreitender Verbesserung." },
      { q: "Gibt es Ausfallzeiten?", a: "Nein, die Behandlung ist gesellschaftsfähig." },
      { q: "Wie lange hält das Ergebnis?", a: "Die Wirkung kann je nach Hauttyp mehrere Monate anhalten." }
    ],
    cta: {
      title: "Bereit für ein natürliches Lifting ohne OP?",
      description: "Jetzt Termin anfragen für eine individuelle Beratung."
    }
  },
  {
    slug: "carbon-peeling",
    heroTitle: "Carbon Peeling – Sanfte Laserbehandlung für klare & glatte Haut",
    heroDescription: "Moderne apparative Gesichtsbehandlung zur Tiefenreinigung, Porenverfeinerung und Hauterneuerung – effektiv & schonend.",
    mainSection: {
      title: "Laserbasierte Tiefenreinigung mit Aktivkohle",
      paragraphs: [
        "Das Carbon Peeling ist eine apparative Gesichtsbehandlung, bei der eine medizinische Carbon-Lotion auf die Haut aufgetragen und anschließend mit Laserenergie aktiviert wird. Die feinen Carbonpartikel dringen in Poren und Unreinheiten ein, binden überschüssigen Talg und abgestorbene Hautzellen und werden anschließend schonend entfernt.",
        "Gleichzeitig wird die Hautstruktur stimuliert und das Hautbild sichtbar verfeinert."
      ]
    },
    suitableFor: {
      title: "Für unreine, ölige & strukturierte Hautbilder",
      items: [
        "Bei vergrößerten Poren",
        "Bei fettiger oder zu Unreinheiten neigender Haut",
        "Bei fahlem, unruhigem Hautbild",
        "Zur Verfeinerung der Hautstruktur",
        "Als vorbereitende oder ergänzende Behandlung"
      ],
      footerText: "Auch für empfindliche Haut geeignet – nach individueller Hautanalyse."
    },
    steps: {
      title: "Ablauf der Behandlung",
      items: [
        { title: "Hautanalyse & Beratung", desc: "Beurteilung des Hautzustands und Reinigung der Haut." },
        { title: "Auftragen der Carbon-Lotion", desc: "Die Aktivkohle bindet Talg, Schmutz & abgestorbene Hautzellen." },
        { title: "Laseraktivierung & Abtragung", desc: "Die Carbonpartikel werden kontrolliert entfernt, die Haut wird stimuliert." },
        { title: "Beruhigung & Abschlusspflege", desc: "Pflegeprodukte zur Unterstützung der Hautregeneration." }
      ]
    },
    benefits: {
      title: "Sichtbare Hautverbesserung ohne Ausfallzeit",
      items: [
        "Tiefenreinigung der Poren",
        "Reduktion von überschüssigem Talg",
        "Verfeinerung des Hautbildes",
        "Glattere, klarere Hautoberfläche",
        "Frischer, gleichmäßiger Teint"
      ]
    },
    additionalSection: {
      title: "Kontrolliert, präzise & hautschonend",
      paragraphs: [
        "Bei SKINDAS setzen wir auf moderne Lasertechnologie und eine individuell abgestimmte Intensität. Das Carbon Peeling wird stets kontrolliert durchgeführt, um Hautirritationen zu minimieren und optimale Ergebnisse zu erzielen.",
        "Ein Carbon Peeling eignet sich sowohl als Einzelbehandlung als auch als Kur."
      ]
    },
    availability: {
      title: "Wo ist das Carbon Peeling verfügbar?",
      description: "Das Carbon Peeling bieten wir in unserem Studio sowie im Rahmen unseres mobilen Beauty-Services an. Die Verfügbarkeit richtet sich nach Standort und individueller Behandlungseignung."
    },
    faq: [
      { q: "Ist ein Carbon Peeling schmerzhaft?", a: "Nein, die Behandlung wird in der Regel als angenehm empfunden." },
      { q: "Wann sieht man Ergebnisse?", a: "Die Haut wirkt direkt nach der Behandlung klarer und glatter." },
      { q: "Ist das Carbon Peeling auch im Sommer geeignet?", a: "Ja, nach entsprechender Beratung und Sonnenschutz." },
      { q: "Kann das Peeling regelmäßig durchgeführt werden?", a: "Ja, je nach Hautzustand und Zielsetzung." }
    ],
    cta: {
      title: "Bereit für klare & verfeinerte Haut?",
      description: "Lassen Sie sich persönlich beraten und erfahren Sie, ob ein Carbon Peeling für Ihre Haut geeignet ist."
    }
  },
  {
    slug: "hydra-aqua-facial",
    heroTitle: "Hydra / Aqua Facial – Tiefenreinigung & sofortiger Glow",
    heroDescription: "Sanfte apparative Gesichtsbehandlung zur Reinigung, Durchfeuchtung und Hautverfeinerung – sichtbar frisch nach nur einer Sitzung.",
    mainSection: {
      title: "Moderne Tiefenpflege für ein klares & hydratisiertes Hautbild",
      paragraphs: [
        "Das Hydra / Aqua Facial ist eine apparative Gesichtsbehandlung, die Reinigung, Peeling, Tiefenhydration und Pflege in einem strukturierten Ablauf kombiniert. Mithilfe spezieller Aufsätze werden abgestorbene Hautzellen, Talg und Unreinheiten sanft entfernt, während gleichzeitig feuchtigkeitsspendende Wirkstoffe in die Haut eingeschleust werden.",
        "Die Behandlung ist nicht invasiv, schmerzfrei und sofort sichtbar wirksam."
      ]
    },
    suitableFor: {
      title: "Für viele Hauttypen & Hautzustände",
      items: [
        "Bei fahler, müder oder feuchtigkeitsarmer Haut",
        "Bei verstopften Poren & unreinem Hautbild",
        "Zur regelmäßigen Hautpflege & Prävention",
        "Vor besonderen Anlässen für einen frischen Glow",
        "Auch für empfindliche Haut – nach individueller Einschätzung"
      ],
      footerText: "Die Behandlung wird stets an den aktuellen Hautzustand angepasst."
    },
    steps: {
      title: "Ablauf der Behandlung",
      items: [
        { title: "Hautanalyse & Beratung", desc: "Beurteilung des Hautzustands und Auswahl der passenden Wirkstoffe." },
        { title: "Reinigung & sanftes Peeling", desc: "Entfernung abgestorbener Hautzellen und Vorbereitung der Haut." },
        { title: "Tiefenreinigung & Hydration", desc: "Porentiefe Ausreinigung und gleichzeitige Einschleusung von Feuchtigkeit." },
        { title: "Beruhigung & Abschlusspflege", desc: "Pflegende Wirkstoffe zur Unterstützung der Hautbarriere." }
      ]
    },
    benefits: {
      title: "Sofort sichtbare Hautverbesserung",
      items: [
        "Gründliche, porentiefe Reinigung",
        "Intensive Feuchtigkeitsversorgung",
        "Verfeinerung des Hautbildes",
        "Frischer, gleichmäßiger Teint",
        "Verbesserung der Hautelastizität"
      ]
    },
    additionalSection: {
      title: "Schonend & kontrolliert durchgeführt",
      paragraphs: [
        "Bei SKINDAS arbeiten wir mit hochwertigen Geräten und abgestimmten Wirkstofflösungen. Die Intensität der Behandlung wird präzise gesteuert, um maximale Verträglichkeit und optimale Ergebnisse zu erzielen.",
        "Das Hydra / Aqua Facial eignet sich sowohl als Einzelbehandlung als auch als regelmäßige Pflege."
      ]
    },
    availability: {
      title: "Wo ist das Hydra / Aqua Facial verfügbar?",
      description: "Das Hydra / Aqua Facial bieten wir in unserem Studio sowie im Rahmen unseres mobilen Beauty-Services an. Die genaue Verfügbarkeit hängt vom Standort und der gewünschten Behandlung ab."
    },
    faq: [
      { q: "Ist das Hydra / Aqua Facial schmerzhaft?", a: "Nein, die Behandlung ist in der Regel sehr angenehm." },
      { q: "Wann sieht man Ergebnisse?", a: "Der Glow ist meist sofort sichtbar." },
      { q: "Kann die Behandlung regelmäßig durchgeführt werden?", a: "Ja, sie eignet sich hervorragend als wiederkehrende Pflege." },
      { q: "Ist das Facial auch für empfindliche Haut geeignet?", a: "Ja, nach individueller Hautanalyse." }
    ],
    cta: {
      title: "Bereit für frische & hydratisierte Haut?",
      description: "Lassen Sie sich persönlich beraten und entdecken Sie, wie ein Hydra / Aqua Facial Ihr Hautbild verbessern kann."
    }
  },
  {
    slug: "led-lichttherapie",
    heroTitle: "LED Lichttherapie – Regeneration & Beruhigung für empfindliche Haut",
    heroDescription: "Moderne apparative Gesichtsbehandlung zur Unterstützung der Hauterneuerung – völlig schmerzfrei, ohne Ausfallzeit.",
    mainSection: {
      title: "Nicht-invasive Hautbehandlung mit gezielten Lichtwellen",
      paragraphs: [
        "Die LED Lichttherapie ist eine apparative Behandlung, bei der unterschiedliche Lichtwellen gezielt auf die Haut einwirken. Je nach Wellenlänge können regenerative, beruhigende oder klärende Prozesse in der Haut unterstützt werden – ganz ohne Hitze oder mechanische Reize.",
        "Die Behandlung ist besonders sanft und eignet sich ideal zur Unterstützung anderer kosmetischer Anwendungen oder als eigenständige Pflegeeinheit."
      ]
    },
    suitableFor: {
      title: "Sanfte Lösung für unterschiedliche Hautbedürfnisse",
      items: [
        "Bei empfindlicher oder gereizter Haut",
        "Bei zu Rötungen neigender Haut",
        "Zur Unterstützung der Hautregeneration",
        "Als Ergänzung nach apparativen Behandlungen",
        "Für Kundinnen, die eine besonders schonende Behandlung wünschen"
      ],
      footerText: "Auch für sensible Haut geeignet – nach individueller Hautanalyse."
    },
    steps: {
      title: "Ablauf der Behandlung",
      items: [
        { title: "Hautanalyse & Vorbereitung", desc: "Beurteilung des Hautzustands und Reinigung der Haut." },
        { title: "Auswahl des passenden Lichtprogramms", desc: "Die Lichtfarbe wird individuell auf das Hautbedürfnis abgestimmt." },
        { title: "LED Lichtanwendung", desc: "Sanfte Bestrahlung der Haut in entspannter Liegeposition." },
        { title: "Abschlusspflege", desc: "Beruhigende Pflegeprodukte zur Unterstützung der Hautbalance." }
      ]
    },
    benefits: {
      title: "Schonende Pflege mit vielseitigem Nutzen",
      items: [
        "Unterstützung der Hautberuhigung",
        "Förderung eines ausgeglichenen Hautbildes",
        "Begleitung regenerativer Prozesse",
        "Harmonisierung des Teints",
        "Entspannende Wirkung auf die Haut"
      ]
    },
    additionalSection: {
      title: "Schonend, kontrolliert & angenehm",
      paragraphs: [
        "Die LED Lichttherapie zählt zu den besonders hautfreundlichen Behandlungsmethoden. Die Lichtintensität wird bei SKINDAS individuell angepasst, um die Haut nicht zu überfordern.",
        "Die Behandlung ist schmerzfrei und wird von den meisten Kundinnen als sehr entspannend empfunden."
      ]
    },
    availability: {
      title: "Wo ist die LED Lichttherapie verfügbar?",
      description: "Die LED Lichttherapie bieten wir in unserem Studio sowie im Rahmen unseres mobilen Beauty-Services an. Die Verfügbarkeit richtet sich nach Standort und Behandlungsart."
    },
    faq: [
      { q: "Ist LED Lichttherapie schmerzhaft?", a: "Nein, die Behandlung ist vollkommen schmerzfrei." },
      { q: "Kann die Behandlung mit anderen Anwendungen kombiniert werden?", a: "Ja, sie eignet sich ideal als ergänzende Behandlung." },
      { q: "Wie oft sollte LED Lichttherapie durchgeführt werden?", a: "Je nach Hautbedürfnis als Einzelanwendung oder in regelmäßigen Abständen." },
      { q: "Ist die Behandlung für empfindliche Haut geeignet?", a: "Ja, nach individueller Hautanalyse." }
    ],
    cta: {
      title: "Sanfte Pflege für Ihre Haut – ganz ohne Belastung",
      description: "Lassen Sie sich beraten und erfahren Sie, ob LED Lichttherapie die richtige Ergänzung für Ihre Hautpflege ist."
    }
  },
  {
    slug: "plasma-pen",
    heroTitle: "Plasma Pen – Präzise Hautverfeinerung ohne chirurgischen Eingriff",
    heroDescription: "Kosmetische Plasma-Technologie zur gezielten Straffung und Verfeinerung oberflächlicher Hautareale – kontrolliert, punktuell und individuell abgestimmt.",
    mainSection: {
      title: "Kosmetische Plasma-Technologie zur Hautverfeinerung",
      paragraphs: [
        "Die Plasma Pen Behandlung ist eine kosmetische, nicht-chirurgische Methode zur gezielten Behandlung kleiner Hautareale. Mithilfe kontrollierter Plasmaimpulse werden oberflächliche Hautpunkte präzise stimuliert, wodurch natürliche Regenerationsprozesse der Haut angeregt werden können.",
        "Die Behandlung erfolgt punktuell, ohne direkten Hautkontakt, und eignet sich besonders für empfindliche oder schwer zugängliche Bereiche."
      ]
    },
    suitableFor: {
      title: "Gezielte Behandlung für definierte Hautbereiche",
      items: [
        "Bei feinen Linien & oberflächlichen Hautfältchen",
        "Zur optischen Hautverfeinerung",
        "Für kleine Hautareale mit Spannkraftverlust",
        "Bei Kundinnen, die eine Alternative zu invasiven Eingriffen suchen"
      ],
      footerText: "Nicht geeignet bei aktiven Hauterkrankungen oder entzündlichen Prozessen."
    },
    steps: {
      title: "Ablauf der Behandlung",
      items: [
        { title: "Beratung & Hautanalyse", desc: "Ausführliche Besprechung, realistische Einschätzung & Hautprüfung." },
        { title: "Vorbereitung der Haut", desc: "Reinigung & ggf. lokale Vorbereitung des Behandlungsareals." },
        { title: "Präzise Plasma-Anwendung", desc: "Gezielte Punktsetzung mit kontrollierter Intensität." },
        { title: "Abschlusspflege & Pflegehinweise", desc: "Beruhigende Pflegeprodukte und ausführliche Nachsorgehinweise." }
      ]
    },
    benefits: {
      title: "Typische Anwendungszonen",
      items: [
        "Augenpartie (z. B. Oberlidbereich – kosmetisch)",
        "Mund- & Lippenumfeld",
        "Stirn & Zornesfalte",
        "Halsbereich (punktuell)",
        "Dekolleté (oberflächliche Hautverfeinerung)"
      ]
    },
    additionalSection: {
      title: "Kontrolliert, professionell & verantwortungsvoll",
      paragraphs: [
        "Bei SKINDAS wird der Plasma Pen ausschließlich kosmetisch eingesetzt. Die Intensität wird individuell angepasst, um die Haut nicht zu überlasten. Jede Behandlung erfolgt mit sterilem Zubehör und unter strengen Hygienestandards.",
        "Nach der Plasma Pen Behandlung kann es zu kleinen oberflächlichen Krusten kommen, die Teil des natürlichen Regenerationsprozesses sind. Diese sollten nicht entfernt werden."
      ]
    },
    availability: {
      title: "Wo ist die Plasma Pen Behandlung verfügbar?",
      description: "Die Plasma Pen Behandlung bieten wir im Studio sowie – abhängig vom Behandlungsareal – im Rahmen unseres mobilen Beauty-Services an."
    },
    faq: [
      { q: "Ist die Plasma Pen Behandlung schmerzhaft?", a: "Das Empfinden ist individuell. Die Behandlung wird so schonend wie möglich durchgeführt." },
      { q: "Wie viele Sitzungen sind notwendig?", a: "Je nach Hautzustand kann eine oder mehrere Sitzungen sinnvoll sein." },
      { q: "Gibt es Ausfallzeiten?", a: "Es kann zu sichtbaren Regenerationsphasen kommen, die eingeplant werden sollten." },
      { q: "Ist die Behandlung dauerhaft?", a: "Die Haut unterliegt natürlichen Alterungsprozessen. Ergebnisse können individuell variieren." }
    ],
    cta: {
      title: "Gezielte Hautverfeinerung – professionell & verantwortungsvoll",
      description: "Lassen Sie sich persönlich beraten und erfahren Sie, ob eine Plasma Pen Behandlung für Ihre Haut geeignet ist."
    }
  },
  {
    slug: "hautverjuengung",
    heroTitle: "Hautverjüngung – Für eine frische, ebenmäßige & gepflegte Haut",
    heroDescription: "Kosmetische Behandlungen zur Unterstützung natürlicher Hauterneuerungsprozesse – individuell abgestimmt, sanft durchgeführt und professionell begleitet.",
    mainSection: {
      title: "Kosmetische Unterstützung natürlicher Hauterneuerung",
      paragraphs: [
        "Hautverjüngung beschreibt kosmetische Behandlungen, die darauf abzielen, das Hautbild sichtbar zu verbessern und die Haut in ihrer natürlichen Regeneration zu unterstützen. Mit zunehmendem Alter verlangsamen sich körpereigene Erneuerungsprozesse – die Haut wirkt müder, trockener oder ungleichmäßiger.",
        "Bei SKINDAS setzen wir auf schonende, apparative und manuelle Methoden, die gezielt auf Hautstruktur, Feuchtigkeitsbalance und Ausstrahlung wirken – ohne chirurgische Eingriffe."
      ]
    },
    suitableFor: {
      title: "Für unterschiedliche Hauttypen & Lebensphasen",
      items: [
        "Bei müder oder fahler Haut",
        "Bei ersten Zeichen der Hautalterung",
        "Zur Verbesserung von Hautstruktur & Teint",
        "Bei feinen Linien oder Spannkraftverlust",
        "Für Frauen, die Wert auf natürliche Ergebnisse legen"
      ],
      footerText: "Jede Behandlung erfolgt nach individueller Hautanalyse."
    },
    steps: {
      title: "Behandlungsablauf – transparent & professionell",
      items: [
        { title: "Beratung & Hautanalyse", desc: "Individuelle Analyse, Zieldefinition & Aufklärung." },
        { title: "Auswahl der Methode", desc: "Festlegung der geeigneten Technik & Intensität." },
        { title: "Durchführung der Behandlung", desc: "Schonende Anwendung entsprechend Hautzustand." },
        { title: "Abschlusspflege & Nachsorgehinweise", desc: "Beruhigende Pflege & individuelle Empfehlungen." }
      ]
    },
    benefits: {
      title: "Ganzheitliche Verbesserung des Hautbildes",
      items: [
        "Optische Verfeinerung der Hautoberfläche",
        "Frischer & gleichmäßiger Teint",
        "Unterstützung der Hautregeneration",
        "Förderung von Feuchtigkeit & Elastizität",
        "Gepflegtes, vitales Erscheinungsbild"
      ]
    },
    additionalSection: {
      title: "Verantwortungsvolle Hautverjüngung",
      paragraphs: [
        "Bei SKINDAS steht die Hautgesundheit immer im Vordergrund. Wir arbeiten ausschließlich mit geprüften Geräten, hochwertigen Pflegeprodukten und klar definierten kosmetischen Grenzen.",
        "Die Hautverjüngung bei SKINDAS basiert auf einer individuell abgestimmten Kombination aus apparativen und pflegenden Anwendungen."
      ]
    },
    availability: {
      title: "Wo ist Hautverjüngung verfügbar?",
      description: "Unsere Behandlungen zur Hautverjüngung bieten wir im Studio sowie – je nach Methode – im Rahmen unseres mobilen Beauty-Services an."
    },
    faq: [
      { q: "Wie oft sollte eine Hautverjüngung durchgeführt werden?", a: "Das hängt von Hautzustand und Methode ab – meist in kurmäßigen Abständen." },
      { q: "Sind die Behandlungen schmerzhaft?", a: "Die Anwendungen werden so angenehm wie möglich durchgeführt." },
      { q: "Ab welchem Alter ist Hautverjüngung sinnvoll?", a: "Eine kosmetische Hautverjüngung kann bereits präventiv sinnvoll sein." },
      { q: "Sind die Ergebnisse dauerhaft?", a: "Die Haut altert natürlich weiter – regelmäßige Pflege unterstützt langfristige Ergebnisse." }
    ],
    cta: {
      title: "Zeit für neue Frische & gepflegte Ausstrahlung",
      description: "Lassen Sie sich persönlich beraten und entdecken Sie, welche Form der Hautverjüngung zu Ihrer Haut passt."
    }
  }

  ,{
    slug: "pmu-augenbrauen",
    heroTitle: "Permanent Make-Up Augenbrauen für ein harmonisches & natürliches Erscheinungsbild",
    heroDescription: "Individuell geplante Augenbrauenpigmentierung – angepasst an Gesicht, Hauttyp und persönlichen Stil.",
    mainSection: {
      title: "Dauerhafte Augenbrauen – dezent & typgerecht",
      paragraphs: [
        "Permanent Make-Up für Augenbrauen ist eine kosmetische Pigmentierungstechnik, bei der Farbpigmente präzise in die oberen Hautschichten eingebracht werden. Ziel ist es, Form, Dichte und Symmetrie der Augenbrauen optisch zu verbessern – ohne künstlich zu wirken.",
        "Bei SKINDAS steht die natürliche Betonung im Vordergrund. Jede Augenbraue wird individuell entworfen, nicht kopiert."
      ]
    },
    suitableFor: {
      title: "Für unterschiedliche Bedürfnisse & Lebenssituationen",
      items: [
        "Bei dünnen, lückenhaften oder asymmetrischen Augenbrauen",
        "Nach Überzupfen oder hormonellen Veränderungen",
        "Für Frauen mit wenig Zeit für tägliches Schminken",
        "Bei Wunsch nach dauerhaft gepflegtem Look",
        "Für mehr Ausdruck & Gesichtsharmonie"
      ],
      footerText: "Vor jeder Behandlung erfolgt eine ausführliche Beratung."
    },
    steps: {
      title: "Ablauf – Schritt für Schritt",
      items: [
        { title: "Beratung & Analyse", desc: "Gesichtsform, Hauttyp und Wunsch werden analysiert." },
        { title: "Vorzeichnung & Farbabstimmung", desc: "Form und Pigmentfarbe werden exakt definiert." },
        { title: "Pigmentierung", desc: "Präzise und sanfte Umsetzung mit hochwertigen Pigmenten." },
        { title: "Pflege & Nachsorge", desc: "Pflegehinweise und mögliche Auffrischung." }
      ]
    },
    benefits: {
      title: "Welche PMU-Augenbrauen-Techniken bieten wir an?",
      items: [
        "Puderschattierung (Powder Brows) – sanft & gleichmäßig",
        "Ombre Brows – Farbverlauf von hell zu dunkel",
        "Kombinationstechniken – Struktur + Schattierung",
        "Individuelle Form & Farbintensität"
      ]
    },
    additionalSection: {
      title: "Verantwortung & Professionalität bei SKINDAS",
      paragraphs: [
        "Wir arbeiten ausschließlich mit zertifizierten Farben, sterilen Einmalmaterialien und unter strengen Hygienestandards. Die Behandlung erfolgt ruhig, sauber und ohne Zeitdruck.",
        "Die Haltbarkeit liegt in der Regel bei 1,5 bis 3 Jahren und hängt von Hauttyp, Stoffwechsel und Pflege ab."
      ]
    },
    availability: {
      title: "Wo sind PMU Augenbrauen Behandlungen möglich?",
      description: "PMU Augenbrauen bieten wir im Studio sowie – nach individueller Absprache – auch im Rahmen unseres mobilen Beauty-Services an."
    },
    faq: [
      { q: "Wirken die Augenbrauen unnatürlich?", a: "Nein – Ziel ist stets ein harmonisches, typgerechtes Ergebnis." },
      { q: "Ist die Behandlung schmerzhaft?", a: "Die Behandlung wird möglichst angenehm durchgeführt." },
      { q: "Gibt es eine Ausfallzeit?", a: "Leichte Rötungen sind möglich, klingen aber schnell ab." },
      { q: "Ist eine Nachbehandlung notwendig?", a: "Eine Nachbehandlung wird häufig empfohlen." }
    ],
    cta: {
      title: "Natürlich schöne Augenbrauen – jeden Tag",
      description: "Lassen Sie sich persönlich beraten und entdecken Sie die Möglichkeiten von Permanent Make-Up für Augenbrauen bei SKINDAS."
    }
  },
  {
    slug: "pmu-lippen",
    heroTitle: "Permanent Make-Up für Lippen – mehr Frische, Kontur & Harmonie",
    heroDescription: "Individuelle Lippenpigmentierung für ein natürliches, gepflegtes Erscheinungsbild – ohne täglichen Lippenstift.",
    mainSection: {
      title: "Dezente Lippenpigmentierung mit Langzeiteffekt",
      paragraphs: [
        "Permanent Make-Up für Lippen ist eine kosmetische Pigmentierung, bei der Farbpigmente sanft in die oberen Hautschichten eingebracht werden. Ziel ist es, die natürliche Lippenfarbe auszugleichen, Konturen zu definieren und dem Gesicht mehr Frische zu verleihen – ohne künstlichen Effekt.",
        "Bei SKINDAS legen wir besonderen Wert auf Natürlichkeit, Farbharmonie und ein typgerechtes Ergebnis."
      ]
    },
    suitableFor: {
      title: "Ideal für Frauen mit Wunsch nach dauerhaft gepflegten Lippen",
      items: [
        "Bei blassen, ungleichmäßigen Lippenfarben",
        "Bei unscharfer oder asymmetrischer Lippenkontur",
        "Für mehr Frische ohne tägliches Nachschminken",
        "Bei Verlust von Lippenfarbe durch Alter oder äußere Einflüsse",
        "Für ein harmonisches Gesamtbild des Gesichts"
      ],
      footerText: "Jede Behandlung beginnt mit einer individuellen Beratung."
    },
    steps: {
      title: "Ablauf – transparent & professionell",
      items: [
        { title: "Beratung & Analyse", desc: "Form, Lippenstruktur und Farbwunsch werden besprochen." },
        { title: "Farbauswahl & Vorzeichnung", desc: "Harmonische Pigmentfarbe passend zum Hautton." },
        { title: "Pigmentierung", desc: "Sanfte, präzise Umsetzung in mehreren Durchgängen." },
        { title: "Pflege & Nachsorge", desc: "Pflegehinweise & Information zur Heilungsphase." }
      ]
    },
    benefits: {
      title: "Welche PMU-Lippen-Techniken bieten wir an?",
      items: [
        "Full Lips (Vollschattierung) – Gleichmäßige Pigmentierung",
        "Lippenkontur mit Schattierung",
        "Aquarell- / Natural Lips – Dezente Farbakzente",
        "Die Technik wird individuell ausgewählt"
      ]
    },
    additionalSection: {
      title: "Höchste Hygienestandards & zertifizierte Pigmente",
      paragraphs: [
        "Bei SKINDAS arbeiten wir mit geprüften, hochwertigen Pigmenten und sterilen Einmalmaterialien. Jede Behandlung erfolgt sorgfältig, ruhig und nach höchsten Qualitätsstandards.",
        "Die Haltbarkeit beträgt in der Regel 2–3 Jahre. Während der Heilungsphase kann die Farbe zunächst intensiver erscheinen und hellt sich anschließend natürlich auf."
      ]
    },
    availability: {
      title: "Wo sind PMU Lippen Behandlungen möglich?",
      description: "PMU Lippen bieten wir im Studio sowie – nach individueller Absprache – auch im Rahmen unseres mobilen Beauty-Services an."
    },
    faq: [
      { q: "Wirken die Lippen unnatürlich oder zu stark?", a: "Nein – Ziel ist stets ein frisches, harmonisches Ergebnis." },
      { q: "Ist die Behandlung schmerzhaft?", a: "Die Behandlung wird möglichst angenehm durchgeführt." },
      { q: "Gibt es Ausfallzeiten?", a: "Leichte Schwellungen sind möglich, klingen aber rasch ab." },
      { q: "Ist eine Nachbehandlung notwendig?", a: "Ja, sie wird meist empfohlen." }
    ],
    cta: {
      title: "Natürlich schöne Lippen – jeden Tag",
      description: "Lassen Sie sich persönlich beraten und entdecken Sie die Möglichkeiten von Permanent Make-Up für Lippen bei SKINDAS."
    }
  },
  {
    slug: "pmu-eyeliner",
    heroTitle: "Permanent Make-Up Eyeliner – definierte Augen, jeden Tag",
    heroDescription: "Feine, typgerechte Lidpigmentierung für mehr Ausdruck – ohne tägliches Nachschminken.",
    mainSection: {
      title: "Dauerhafte Lidbetonung mit natürlichem Ergebnis",
      paragraphs: [
        "Permanent Make-Up für Eyeliner ist eine kosmetische Pigmentierung entlang des oberen oder unteren Wimpernkranzes. Ziel ist es, die Augen optisch zu öffnen, den Blick zu intensivieren und die Wimpernlinie dezent zu verdichten – ohne künstlich zu wirken.",
        "Bei SKINDAS steht Präzision, Symmetrie und Natürlichkeit im Vordergrund."
      ]
    },
    suitableFor: {
      title: "Ideal für Frauen mit Wunsch nach dauerhaft definierten Augen",
      items: [
        "Bei wenig sichtbarem oder hellem Wimpernansatz",
        "Für einen wachen, ausdrucksstarken Blick",
        "Bei empfindlichen Augen oder Make-Up-Unverträglichkeiten",
        "Für Zeitersparnis im Alltag",
        "Bei Wunsch nach perfekter Symmetrie"
      ],
      footerText: "Form & Stärke werden individuell abgestimmt."
    },
    steps: {
      title: "Ablauf – sicher, präzise & professionell",
      items: [
        { title: "Beratung & Vorzeichnung", desc: "Analyse der Augenform & individuelle Linienführung." },
        { title: "Pigmentauswahl", desc: "Harmonische Farbwahl passend zu Haut & Haar." },
        { title: "Pigmentierung", desc: "Präzise, schonende Umsetzung entlang des Wimpernkranzes." },
        { title: "Pflege & Heilung", desc: "Nachsorgehinweise für optimale Heilung." }
      ]
    },
    benefits: {
      title: "Welche PMU Eyeliner-Techniken bieten wir an?",
      items: [
        "Wimpernkranzverdichtung (Lash Liner)",
        "Klassischer Eyeliner – Dezente Linie zur Betonung",
        "Soft Liner / Schattierung – Weiche Übergänge",
        "Auswahl erfolgt nach Augenform & Wunsch"
      ]
    },
    additionalSection: {
      title: "Hygiene, Erfahrung & hochwertige Pigmente",
      paragraphs: [
        "Wir arbeiten ausschließlich mit geprüften Pigmenten und höchsten Hygienestandards. Jede Behandlung erfolgt sorgfältig, ruhig und individuell – für maximale Sicherheit & Vertrauen.",
        "PMU Eyeliner hält in der Regel 2–3 Jahre. Direkt nach der Behandlung kann die Linie dunkler wirken und hellt sich während der Heilungsphase auf."
      ]
    },
    availability: {
      title: "Wo sind PMU Eyeliner Behandlungen möglich?",
      description: "PMU Eyeliner bieten wir im Studio sowie – nach Absprache – auch im Rahmen unseres mobilen Beauty-Services an."
    },
    faq: [
      { q: "Wirkt der Eyeliner dauerhaft stark geschminkt?", a: "Nein – die Intensität wird individuell angepasst." },
      { q: "Ist die Behandlung schmerzhaft?", a: "Sie wird so angenehm wie möglich durchgeführt." },
      { q: "Kann man die Form später ändern?", a: "Ja, Anpassungen sind bei Auffrischungen möglich." },
      { q: "Gibt es Ausfallzeiten?", a: "Leichte Rötungen können kurzfristig auftreten." }
    ],
    cta: {
      title: "Ausdrucksstarke Augen – jeden Tag",
      description: "Lassen Sie sich persönlich beraten und entdecken Sie die Möglichkeiten von Permanent Make-Up für Eyeliner bei SKINDAS."
    }
  },
  {
    slug: "microblading",
    heroTitle: "Microblading – natürlich definierte Augenbrauen",
    heroDescription: "Präzise Augenbrauenkorrektur mit feiner Härchenzeichnung für einen natürlichen und dauerhaft gepflegten Look.",
    mainSection: {
      title: "Präzise Augenbrauenkorrektur mit natürlichem Effekt",
      paragraphs: [
        "Microblading ist eine manuelle Form des Permanent Make-Ups, bei der feinste Farbpigmente mit speziellen Blades oberflächlich in die Haut eingearbeitet werden. Ziel ist eine natürliche Härchenoptik, die sich harmonisch in die vorhandenen Augenbrauen einfügt.",
        "Bei SKINDAS steht absolute Präzision, Symmetrie und Natürlichkeit im Fokus."
      ]
    },
    suitableFor: {
      title: "Ideal für Frauen mit lückenhaften oder ungleichmäßigen Brauen",
      items: [
        "Bei dünnen oder spärlichen Augenbrauen",
        "Bei Asymmetrien oder Formverlust",
        "Für natürlich wirkende Augenbrauen ohne Make-Up",
        "Bei Wunsch nach dauerhaft gepflegtem Look",
        "Für mehr Ausdruck & Gesichtsharmonie"
      ],
      footerText: "Form & Farbintensität werden individuell angepasst."
    },
    steps: {
      title: "Ablauf – strukturiert & sicher",
      items: [
        { title: "Beratung & Vorzeichnung", desc: "Analyse der Brauenform & typgerechte Vorzeichnung." },
        { title: "Pigmentauswahl", desc: "Abstimmung auf Hautunterton & Wunsch." },
        { title: "Microblading", desc: "Manuelle Pigmentierung mit feinen Blades." },
        { title: "Pflege & Heilung", desc: "Individuelle Nachsorge für optimales Ergebnis." }
      ]
    },
    benefits: {
      title: "Natürlich statt künstlich",
      items: [
        "Individuelle Vorzeichnung – Anpassung an Gesichtsform",
        "Feine Härchenzeichnung – Imitiert echte Brauen",
        "Harmonische Farbwahl – Passend zu Hauttyp & Haarfarbe",
        "Präzise, manuelle Technik",
        "Langfristiges, harmonisches Ergebnis"
      ]
    },
    additionalSection: {
      title: "Höchste Hygienestandards & Erfahrung",
      paragraphs: [
        "Wir arbeiten ausschließlich mit geprüften Pigmenten, sterilen Einwegmaterialien und höchsten Hygienestandards. Jede Behandlung erfolgt sorgfältig und individuell.",
        "Microblading hält in der Regel 1,5–2 Jahre. Nach der Erstbehandlung ist eine Nachbehandlung empfehlenswert, um Farbintensität und Form zu stabilisieren."
      ]
    },
    availability: {
      title: "Wo ist Microblading möglich?",
      description: "Microblading bieten wir im Studio sowie – nach individueller Absprache – auch im Rahmen unseres mobilen Beauty-Services an."
    },
    faq: [
      { q: "Wirkt Microblading künstlich?", a: "Nein – bei fachgerechter Ausführung wirkt es sehr natürlich." },
      { q: "Ist die Behandlung schmerzhaft?", a: "Sie wird als gut tolerierbar empfunden." },
      { q: "Kann man die Form später verändern?", a: "Ja, bei Auffrischungen sind Anpassungen möglich." },
      { q: "Gibt es Ausfallzeiten?", a: "Leichte Rötungen können kurzzeitig auftreten." }
    ],
    cta: {
      title: "Perfekte Augenbrauen – dauerhaft & natürlich",
      description: "Lassen Sie sich persönlich beraten und entdecken Sie die Möglichkeiten von professionellem Microblading bei SKINDAS."
    }
  },
  {
    slug: "ombre-brows",
    heroTitle: "Ombre Brows – sanft definierte Augenbrauen mit Puder-Effekt",
    heroDescription: "Gleichmäßiger Farbverlauf für gepflegte, ausdrucksstarke Brauen – dauerhaft & natürlich.",
    mainSection: {
      title: "Moderne Pudertechnik für natürlich volle Augenbrauen",
      paragraphs: [
        "Ombre Brows sind eine Form des Permanent Make-Ups, bei der die Augenbrauen mit einer sanften Schattierung pigmentiert werden. Der Farbverlauf reicht von hell im vorderen Bereich bis intensiver am Brauenende – für einen weichen, pudrigen Effekt.",
        "Diese Technik wirkt besonders gleichmäßig und gepflegt, ohne harte Konturen."
      ]
    },
    suitableFor: {
      title: "Ideal für gleichmäßige & definierte Augenbrauen",
      items: [
        "Bei ungleichmäßigen oder lückenhaften Brauen",
        "Für einen gepflegten Make-up-Look ohne tägliches Schminken",
        "Bei fettiger Haut (sehr gute Haltbarkeit)",
        "Für Frauen, die einen weichen, pudrigen Effekt bevorzugen",
        "Als Alternative oder Ergänzung zu Microblading"
      ],
      footerText: "Intensität & Form werden individuell abgestimmt."
    },
    steps: {
      title: "Ablauf – professionell & sicher",
      items: [
        { title: "Beratung & Vorzeichnung", desc: "Analyse der Brauenform und typgerechte Planung." },
        { title: "Pigmentauswahl", desc: "Abstimmung auf Hauttyp, Haarfarbe & Wunschintensität." },
        { title: "Ombre Pigmentierung", desc: "Sanfte Schattierung für gleichmäßigen Farbverlauf." },
        { title: "Pflege & Heilungsphase", desc: "Nachsorgeanleitung für optimales Abheilen." }
      ]
    },
    benefits: {
      title: "Sanft, präzise & typgerecht",
      items: [
        "Harmonischer Farbverlauf",
        "Natürliches Ombre-Ergebnis ohne harte Übergänge",
        "Individuelle Formgestaltung angepasst an Gesichtsform",
        "Langlebige Pigmentierung",
        "Schonende Technik mit stabiler Farbwiedergabe"
      ]
    },
    additionalSection: {
      title: "Verantwortung & Erfahrung",
      paragraphs: [
        "Wir verwenden ausschließlich geprüfte Pigmente und sterile Einwegmaterialien. Jede Ombre-Brows-Behandlung erfolgt mit größter Sorgfalt, Erfahrung und nach aktuellen Hygienestandards.",
        "Die Haltbarkeit liegt in der Regel bei 2–3 Jahre. Eine Nachbehandlung nach der Erstpigmentierung wird empfohlen, um Farbe und Form zu perfektionieren."
      ]
    },
    availability: {
      title: "Wo sind Ombre Brows verfügbar?",
      description: "Ombre Brows bieten wir im Studio sowie – nach individueller Absprache – im Rahmen unseres mobilen Beauty-Services an."
    },
    faq: [
      { q: "Wirken Ombre Brows stark geschminkt?", a: "Nein, sie wirken weich und natürlich – die Intensität wird individuell gewählt." },
      { q: "Sind Ombre Brows schmerzhaft?", a: "Die Behandlung ist in der Regel gut verträglich." },
      { q: "Eignen sich Ombre Brows für jede Haut?", a: "Ja, besonders auch für fettige Haut sehr gut geeignet." },
      { q: "Gibt es Ausfallzeiten?", a: "Leichte Rötungen oder Schwellungen können kurzfristig auftreten." }
    ],
    cta: {
      title: "Perfekt definierte Augenbrauen – jeden Tag",
      description: "Lassen Sie sich individuell beraten und erfahren Sie, ob Ombre Brows die richtige Wahl für Sie sind."
    }
  },
  {
    slug: "lippenkontur",
    heroTitle: "Lippenkontur & PMU Lippen – frische, natürlich betonte Lippen",
    heroDescription: "Sanfte Lippenpigmentierung für gleichmäßige Farbe, klare Konturen und ein gepflegtes Erscheinungsbild – ohne tägliches Schminken.",
    mainSection: {
      title: "Natürlich schöne Lippen durch professionelle Pigmentierung",
      paragraphs: [
        "Bei der Lippenkontur und dem PMU Lippen handelt es sich um eine kosmetische Pigmentierung, die die natürliche Lippenform definiert und die Lippenfarbe sanft ausgleicht. Ziel ist kein stark geschminkter Look, sondern ein frisches, harmonisches Erscheinungsbild.",
        "Je nach Wunsch kann die Behandlung dezent konturierend oder vollflächig pigmentierend durchgeführt werden."
      ]
    },
    suitableFor: {
      title: "Mehr Ausdruck & Frische für unterschiedliche Bedürfnisse",
      items: [
        "Bei blasser oder ungleichmäßiger Lippenfarbe",
        "Bei unscharfen Lippenkonturen",
        "Zur optischen Vergrößerung ohne Volumenaufbau",
        "Bei Asymmetrien der Lippenform",
        "Für ein gepflegtes Aussehen im Alltag"
      ],
      footerText: "Farbe & Intensität werden individuell abgestimmt."
    },
    steps: {
      title: "Ablauf – professionell & sicher",
      items: [
        { title: "Beratung & Farbauswahl", desc: "Analyse der Lippenform, Farbberatung & Vorzeichnung." },
        { title: "Vorbereitung", desc: "Reinigung, Desinfektion und sanfte Betäubung." },
        { title: "Pigmentierung", desc: "Präzise Einarbeitung der Pigmente." },
        { title: "Heilungsphase & Pflege", desc: "Pflegehinweise für optimale Farbstabilität." }
      ]
    },
    benefits: {
      title: "Präzision, Erfahrung & Ästhetik",
      items: [
        "Natürliche Farbgebung",
        "Harmonische Töne passend zum Hauttyp",
        "Sanfte Konturdefinition ohne harte Linien",
        "Frisches, ebenmäßiges Lippenbild",
        "Langlebiges Beauty-Ergebnis"
      ]
    },
    additionalSection: {
      title: "Höchste Hygienestandards & geprüfte Pigmente",
      paragraphs: [
        "Alle Behandlungen erfolgen mit zertifizierten Farben, sterilen Einwegmaterialien und unter strengen Hygienerichtlinien. Unsere Erfahrung garantiert ein sicheres und ästhetisches Ergebnis.",
        "Die Haltbarkeit beträgt in der Regel 2–3 Jahre. Eine Nachbehandlung wird empfohlen, um Farbintensität und Form langfristig zu erhalten."
      ]
    },
    availability: {
      title: "Wo ist PMU Lippen verfügbar?",
      description: "Lippenkontur & PMU Lippen bieten wir im Studio sowie – nach individueller Absprache – im mobilen Service an."
    },
    faq: [
      { q: "Wirken PMU Lippen stark geschminkt?", a: "Nein, das Ergebnis ist natürlich und typgerecht." },
      { q: "Ist die Behandlung schmerzhaft?", a: "Dank sanfter Technik meist gut verträglich." },
      { q: "Gibt es Schwellungen?", a: "Leichte Schwellungen können kurzzeitig auftreten." },
      { q: "Wie lange dauert die Heilung?", a: "Die Abheilung dauert in der Regel einige Tage." }
    ],
    cta: {
      title: "Natürlich schöne Lippen – jeden Tag",
      description: "Lassen Sie sich persönlich beraten und entdecken Sie die Möglichkeiten der Lippenpigmentierung bei SKINDAS."
    }
  },
  {
    slug: "lash-liner",
    heroTitle: "Lash Liner – natürliche Betonung des Wimpernkranzes",
    heroDescription: "Dezente Pigmentierung entlang des Wimpernkranzes für mehr Ausdruck, ohne geschminkt zu wirken.",
    mainSection: {
      title: "Feine Wimpernkranzverdichtung für einen wachen Blick",
      paragraphs: [
        "Der Lash Liner ist eine besonders natürliche Form des Permanent Make-ups für die Augen. Dabei wird eine feine Pigmentierung direkt im Wimpernkranz gesetzt, die die Wimpern optisch verdichtet und den Blick intensiver wirken lässt – ganz ohne sichtbaren Eyeliner.",
        "Die Technik eignet sich ideal für Kundinnen, die einen frischen, gepflegten Ausdruck wünschen, ohne täglich Make-up aufzutragen."
      ]
    },
    suitableFor: {
      title: "Natürlich schöne Augen für jeden Tag",
      items: [
        "Bei hellen oder lichten Wimpern",
        "Für einen dezenten, ungeschminkten Look",
        "Bei empfindlichen Augen",
        "Für Frauen, die keinen klassischen Eyeliner möchten",
        "Zur Betonung der natürlichen Augenform"
      ],
      footerText: "Intensität und Linienführung werden individuell angepasst."
    },
    steps: {
      title: "Ablauf – sanft & professionell",
      items: [
        { title: "Beratung & Vorzeichnung", desc: "Analyse der Augenform und gewünschter Intensität." },
        { title: "Vorbereitung", desc: "Reinigung, Desinfektion und sanfte Betäubung." },
        { title: "Pigmentierung", desc: "Feine Einarbeitung der Farbe entlang des Wimpernkranzes." },
        { title: "Pflege & Abheilung", desc: "Pflegehinweise für optimale Ergebnisse." }
      ]
    },
    benefits: {
      title: "Präzision, Erfahrung & Natürlichkeit",
      items: [
        "Dezente Linienführung",
        "Unsichtbare Pigmentierung zwischen den Wimpern",
        "Abgestimmt auf Augenform und Wimperndichte",
        "Kein geschminkter Effekt, sondern Frische",
        "Harmonisches Gesamtbild"
      ]
    },
    additionalSection: {
      title: "Hygienisch, geprüft & professionell",
      paragraphs: [
        "Wir arbeiten ausschließlich mit zertifizierten Pigmenten, sterilen Einwegmaterialien und nach höchsten Hygienestandards – für sichere und ästhetische Ergebnisse.",
        "Die Haltbarkeit liegt bei etwa 2–3 Jahren. Eine Auffrischung sorgt für gleichbleibende Intensität und Frische."
      ]
    },
    availability: {
      title: "Wo ist Lash Liner verfügbar?",
      description: "Lash Liner bieten wir im Studio sowie – nach individueller Absprache – im mobilen Service an."
    },
    faq: [
      { q: "Ist Lash Liner sichtbar wie ein Eyeliner?", a: "Nein, der Effekt ist sehr dezent und natürlich." },
      { q: "Ist die Behandlung schmerzhaft?", a: "In der Regel gut verträglich dank sanfter Technik." },
      { q: "Gibt es Ausfallzeiten?", a: "Nein, leichte Rötungen klingen schnell ab." },
      { q: "Ist Lash Liner auch für empfindliche Augen geeignet?", a: "Ja, nach individueller Beratung." }
    ],
    cta: {
      title: "Natürlich ausdrucksstarke Augen – jeden Tag",
      description: "Lassen Sie sich persönlich beraten und erfahren Sie, ob Lash Liner für Sie geeignet ist."
    }
  }


  ,{
    slug: "haarschnitt",
    heroTitle: "Professioneller Haarschnitt– individuell & typgerecht",
    heroDescription: "Ein präziser Haarschnitt, abgestimmt auf Ihre Persönlichkeit, Haarstruktur und Ihren Alltag – für ein gepflegtes und harmonisches Erscheinungsbild.",
    mainSection: {
      title: "Mehr als nur Länge – Form, Struktur & Stil",
      paragraphs: [
        "Ein professioneller Haarschnitt berücksichtigt weit mehr als die gewünschte Länge. Entscheidend sind Haarstruktur, Wuchsrichtung, Gesichtsform und individueller Stil. Nur wenn diese Faktoren harmonisch zusammenspielen, entsteht ein Schnitt, der nicht nur gut aussieht, sondern auch im Alltag leicht zu stylen ist.",
        "Bei SKINDAS steht der typgerechte Haarschnitt im Mittelpunkt – präzise, durchdacht und nachhaltig."
      ]
    },
    suitableFor: {
      title: "Für Frauen mit Anspruch an Qualität & Stil",
      items: [
        "Für feines, dickes, lockiges oder glattes Haar",
        "Für Frauen, die Wert auf einen gepflegten Look legen",
        "Für Kundinnen mit anspruchsvoller Haarstruktur",
        "Für Veränderungswünsche oder Stilauffrischung",
        "Für einen professionellen, alltagstauglichen Schnitt"
      ],
      footerText: "Jeder Haarschnitt wird individuell angepasst – keine Standardschnitte."
    },
    steps: {
      title: "Ablauf – sanft & professionell",
      items: [
        { title: "Persönliche Beratung", desc: "Analyse von Haarstruktur, Gesichtsform und Stylingwünschen." },
        { title: "Vorbereitung & Pflege", desc: "Schonende Reinigung und Vorbereitung des Haares." },
        { title: "Präziser Haarschnitt", desc: "Individuelle Schnitttechnik für Form, Volumen und Haltbarkeit." },
        { title: "Styling & Finish", desc: "Typgerechtes Styling für ein harmonisches Gesamtbild." }
      ]
    },
    benefits: {
      title: "Individuelle Haarschnitte bei SKINDAS",
      items: [
        "Klassischer Haarschnitt – Zeitlos, gepflegt und präzise",
        "Typverändernder Haarschnitt – Individuelle Beratung und neue Schnittformen",
        "Struktur- & Formhaarschnitt – Angepasst an Haarwuchs und Volumen",
        "Pflegeorientierter Haarschnitt – Schonende Techniken",
        "Präzision statt Geschwindigkeit"
      ]
    },
    additionalSection: {
      title: "Sorgfalt, Erfahrung & hochwertige Produkte",
      paragraphs: [
        "Wir arbeiten ausschließlich mit schonenden Techniken und hochwertigen Pflegeprodukten. Unser Ziel ist ein Haarschnitt, der nicht nur optisch überzeugt, sondern die Haarstruktur langfristig erhält.",
        "Unser Fokus liegt auf Haar- & Kopfhautgesundheit und nachhaltigen Ergebnissen."
      ]
    },
    availability: {
      title: "Haarschnitt im Studio oder mobil",
      description: "Unsere Haarschnitt-Leistungen bieten wir im Studio sowie – nach Absprache – im Rahmen unseres mobilen Services an. Die Verfügbarkeit richtet sich nach Standort und gewünschter Leistung."
    },
    faq: [
      { q: "Wie oft sollte man einen Haarschnitt machen lassen?", a: "Je nach Schnitt und Haarwachstum empfehlen wir alle 6–8 Wochen." },
      { q: "Wird vor dem Schneiden beraten?", a: "Ja, eine persönliche Beratung ist fester Bestandteil jeder Behandlung." },
      { q: "Ist der Haarschnitt auch für empfindliches Haar geeignet?", a: "Ja, wir passen Technik und Pflege individuell an." },
      { q: "Kann ich Stylingwünsche äußern?", a: "Selbstverständlich – Ihre Wünsche stehen im Mittelpunkt." }
    ],
    cta: {
      title: "Bereit für einen Haarschnitt, der wirklich passt?",
      description: "Lassen Sie sich persönlich beraten und erleben Sie einen Haarschnitt, der zu Ihnen und Ihrem Alltag passt."
    }
  },
  {
    slug: "faerben",
    heroTitle: "Professionelles Haarefärben– individuell, typgerecht & schonend",
    heroDescription: "Haarfarbe, die zu Ihnen passt – abgestimmt auf Hautton, Haarstruktur und persönlichen Stil für ein harmonisches Gesamtbild.",
    mainSection: {
      title: "Mehr als Farbe – Beratung, Technik & Haarqualität",
      paragraphs: [
        "Professionelles Haarefärben bedeutet weit mehr als das Auftragen von Farbe. Entscheidend sind eine fundierte Farbberatung, die Auswahl der passenden Technik sowie der Schutz der Haarstruktur. Nur so entstehen Farbergebnisse, die natürlich wirken, lange halten und das Haar gesund erscheinen lassen.",
        "Bei SKINDAS legen wir besonderen Wert auf typgerechte Farbkonzepte und schonende Verfahren."
      ]
    },
    suitableFor: {
      title: "Für Frauen mit Wunsch nach Veränderung oder Veredelung",
      items: [
        "Bei grauen Haaren oder Ansatzkorrekturen",
        "Bei Wunsch nach natürlicher Farbauffrischung",
        "Bei Veränderung des Looks oder Stils",
        "Für harmonische, typgerechte Farbnuancen",
        "Für gepflegte, lebendige Haarfarben"
      ],
      footerText: "Jede Farbbehandlung basiert auf einer individuellen Beratung."
    },
    steps: {
      title: "Ablauf der Färbebehandlung",
      items: [
        { title: "Persönliche Farbberatung", desc: "Analyse von Hautton, Haarfarbe, Haarstruktur und Wunschfarbe." },
        { title: "Vorbereitung & Schutz", desc: "Schonende Vorbereitung und Pflege der Haarstruktur." },
        { title: "Professionelle Farbtechnik", desc: "Präzises Auftragen der Farbe mit abgestimmter Technik." },
        { title: "Pflege & Styling", desc: "Pflegende Nachbehandlung für Glanz, Haltbarkeit und ein harmonisches Finish." }
      ]
    },
    benefits: {
      title: "Farbtechniken bei SKINDAS",
      items: [
        "Klassisches Haarefärben – Gleichmäßige, natürliche Farbergebnisse",
        "Ansatzfärbung – Präzise Korrektur für ein frisches Farbbild",
        "Strähnen & Highlights – Sanfte Akzente für mehr Tiefe",
        "Farbauffrischung & Glanzbehandlung – Schonende Veredelung"
      ]
    },
    additionalSection: {
      title: "Haarfarbe mit Verantwortung",
      paragraphs: [
        "Wir arbeiten mit hochwertigen, möglichst schonenden Farbprodukten, die auf die Bedürfnisse unterschiedlicher Haarstrukturen abgestimmt sind. Unser Fokus liegt auf Farbbrillanz, Haltbarkeit und dem Schutz der Haarqualität.",
        "Unser Anspruch: Schonende Farbprozesse, Natürliche Farbergebnisse, Langfristige Haarpflege."
      ]
    },
    availability: {
      title: "Färben im Studio oder mobil",
      description: "Unsere Farb-Leistungen bieten wir im Studio sowie – je nach Behandlung – auch im mobilen Service an. Die Verfügbarkeit richtet sich nach Standort und gewünschter Technik."
    },
    faq: [
      { q: "Wie lange hält eine Haarfarbe?", a: "Je nach Technik und Haarstruktur mehrere Wochen bis Monate." },
      { q: "Ist Färben schädlich für das Haar?", a: "Bei professioneller Anwendung und Pflege bleibt die Haarqualität erhalten." },
      { q: "Wird vor dem Färben beraten?", a: "Ja, eine individuelle Farbberatung ist immer Teil der Behandlung." },
      { q: "Kann die Farbe an meinen Stil angepasst werden?", a: "Ja, jede Farbe wird typgerecht und individuell ausgewählt." }
    ],
    cta: {
      title: "Bereit für Ihre neue Haarfarbe?",
      description: "Lassen Sie sich persönlich beraten und finden Sie die Haarfarbe, die perfekt zu Ihnen passt."
    }
  },
  {
    slug: "pflegebehandlungen",
    heroTitle: "Professionelle Pflegebehandlungen für gesundes & gepflegtes Haar",
    heroDescription: "Individuelle Haarpflegekonzepte zur Regeneration, Stärkung und zum Schutz der Haarstruktur – abgestimmt auf Ihre Bedürfnisse.",
    mainSection: {
      title: "Haarpflege ist die Basis schöner Haare",
      paragraphs: [
        "Tägliche Belastungen wie Styling, Färben, Umwelteinflüsse oder Hitze können die Haarstruktur langfristig schädigen. Professionelle Pflegebehandlungen helfen dabei, das Haar gezielt zu regenerieren, Feuchtigkeit zurückzugeben und die natürliche Widerstandskraft zu stärken.",
        "Bei SKINDAS setzen wir auf individuell abgestimmte Pflegekonzepte statt standardisierter Anwendungen."
      ]
    },
    suitableFor: {
      title: "Für unterschiedliche Haarbedürfnisse & Haarzustände",
      items: [
        "Bei trockenem oder strapaziertem Haar",
        "Nach Färbe- oder Blondbehandlungen",
        "Bei feinem, kraftlosem Haar",
        "Bei Spliss oder brüchiger Haarstruktur",
        "Zur langfristigen Haarpflege & Prävention"
      ],
      footerText: "Jede Pflegebehandlung wird individuell angepasst."
    },
    steps: {
      title: "Ablauf der Haarpflegebehandlung",
      items: [
        { title: "Analyse von Haar & Kopfhaut", desc: "Beurteilung von Haarstruktur, Feuchtigkeitsgehalt und Pflegebedarf." },
        { title: "Auswahl der passenden Pflegeprodukte", desc: "Abgestimmt auf Haarzustand, Stylinggewohnheiten und Ziele." },
        { title: "Intensive Pflegeanwendung", desc: "Gezielte Anwendung zur Regeneration und Stärkung der Haarfaser." },
        { title: "Pflegeabschluss & Styling", desc: "Abschlussbehandlung für Glanz, Schutz und ein gepflegtes Finish." }
      ]
    },
    benefits: {
      title: "Pflegekonzepte bei SKINDAS",
      items: [
        "Feuchtigkeitspflege – Mehr Geschmeidigkeit und Glanz",
        "Aufbau- & Reparaturpflege – Stärkt geschädigte Haarstrukturen",
        "Pflege nach Farb- & Stylingbehandlungen – Schützt die Haarfarbe",
        "Kopfhautpflege – Beruhigende Pflege für eine gesunde Kopfhaut"
      ]
    },
    additionalSection: {
      title: "Schonende Pflege mit hochwertigen Produkten",
      paragraphs: [
        "Wir verwenden ausgewählte Pflegeprodukte, die auf Haar- und Kopfhautverträglichkeit ausgelegt sind. Ziel ist es, das Haar nachhaltig zu pflegen, ohne es zu beschweren oder zu belasten.",
        "Unser Fokus liegt auf: Haarverträglichkeit, Langfristiger Pflegewirkung, Natürlichem Glanz & Struktur."
      ]
    },
    availability: {
      title: "Pflegebehandlungen im Studio oder mobil",
      description: "Unsere Pflegebehandlungen bieten wir im Studio sowie – je Je nach Leistung – im Rahmen unseres mobilen Services an. Die Verfügbarkeit richtet sich nach Standort und Pflegeart."
    },
    faq: [
      { q: "Wie oft sollte man eine Pflegebehandlung durchführen lassen?", a: "Je nach Haarzustand empfehlen sich regelmäßige Abstände von 4–8 Wochen." },
      { q: "Sind Pflegebehandlungen auch für feines Haar geeignet?", a: "Ja, die Produkte und Intensität werden individuell angepasst." },
      { q: "Kann Pflege mit Färben kombiniert werden?", a: "Ja, Pflegebehandlungen sind ideal als Ergänzung zu Farbservices." },
      { q: "Wird vor der Behandlung beraten?", a: "Eine individuelle Haaranalyse ist immer Bestandteil der Behandlung." }
    ],
    cta: {
      title: "Geben Sie Ihrem Haar, was es braucht",
      description: "Lassen Sie sich persönlich beraten und entdecken Sie die passende Pflegebehandlung für gesundes, schönes Haar."
    }
  },
  {
    slug: "styling",
    heroTitle: "Professionelles Haarstyling – individuell, modern & typgerecht",
    heroDescription: "Perfekt abgestimmtes Styling für Ihren Look – von natürlich-elegant bis glamourös, immer passend zu Anlass und Persönlichkeit.",
    mainSection: {
      title: "Mehr als nur Frisur – Styling als Gesamtkonzept",
      paragraphs: [
        "Professionelles Haarstyling geht weit über das bloße Formen der Haare hinaus. Es berücksichtigt Gesichtsform, Haarstruktur, Outfit, Anlass und persönlichen Stil. Ziel ist ein harmonisches Gesamtbild, das Ihre Ausstrahlung unterstreicht und lange hält.",
        "Bei SKINDAS steht nicht der Trend im Vordergrund, sondern ein Styling, das zu Ihnen passt."
      ]
    },
    suitableFor: {
      title: "Styling für unterschiedliche Anlässe & Bedürfnisse",
      items: [
        "Für besondere Anlässe & Events",
        "Für ein gepflegtes Erscheinungsbild im Alltag",
        "Für Fotoshootings oder Business-Auftritte",
        "Für Frauen, die Wert auf ein typgerechtes Styling legen",
        "Für Kundinnen, die ein langanhaltendes Ergebnis wünschen"
      ],
      footerText: "Jedes Styling wird individuell geplant – keine Standardlösungen."
    },
    steps: {
      title: "Ablauf Ihres Styling-Termins",
      items: [
        { title: "Persönliche Beratung", desc: "Besprechung von Anlass, Stilwunsch, Haarstruktur und Haltbarkeit." },
        { title: "Vorbereitung des Haares", desc: "Pflege- und Schutzprodukte für optimale Styling-Ergebnisse." },
        { title: "Individuelles Styling", desc: "Gezielte Techniken für Form, Volumen, Struktur und Halt." },
        { title: "Finish & Anpassung", desc: "Feinabstimmung, Haltbarkeit und letzter Schliff." }
      ]
    },
    benefits: {
      title: "Styling bei SKINDAS",
      items: [
        "Natürliches Styling – Leichte, elegante Looks für Alltag.",
        "Volumen- & Wellenstyling – Mehr Fülle, Bewegung und Struktur.",
        "Glattes & elegantes Styling – Zeitlose Looks mit klarer Linie.",
        "Event- & Anlassstyling – Individuelle Stylings für Feiern."
      ]
    },
    additionalSection: {
      title: "Schonendes Styling mit professionellen Produkten",
      paragraphs: [
        "Wir arbeiten mit hochwertigen Stylingprodukten, die Halt geben, ohne das Haar zu beschweren oder zu schädigen. Unser Fokus liegt auf natürlicher Bewegung, Glanz und einem langanhaltenden Ergebnis.",
        "Unsere Stylings zeichnen sich aus durch: Haarfreundliche Produkte, Typgerechte Techniken und Langanhaltende Ergebnisse."
      ]
    },
    availability: {
      title: "Flexibel & individuell verfügbar",
      description: "Unser Styling-Service ist sowohl im Studio als auch – je nach Anlass – im Rahmen unseres mobilen Beauty-Services verfügbar. Ideal für Events, Feiern oder besondere Termine."
    },
    faq: [
      { q: "Wie lange hält ein professionelles Styling?", a: "Je nach Haarstruktur und Look mehrere Stunden bis den ganzen Tag." },
      { q: "Kann das Styling an mein Outfit angepasst werden?", a: "Ja, Outfit und Anlass werden in die Beratung einbezogen." },
      { q: "Ist Styling auch ohne Haarschnitt buchbar?", a: "Ja, Styling ist eine eigenständige Leistung." },
      { q: "Wird vorab beraten?", a: "Eine persönliche Beratung ist fester Bestandteil jedes Stylings." }
    ],
    cta: {
      title: "Bereit für Ihren perfekten Look?",
      description: "Lassen Sie sich professionell stylen und genießen Sie einen Look, der zu Ihnen passt und wirkt."
    }
  },
  {
    slug: "braut-eventstyling",
    heroTitle: "Braut- & Eventstyling  – Perfektion für Ihren besonderen Moment",
    heroDescription: "Individuelles Styling für Hochzeiten und besondere Anlässe – elegant, typgerecht und perfekt abgestimmt auf Ihren großen Tag.",
    mainSection: {
      title: "Styling, das Erinnerungen schafft",
      paragraphs: [
        "Braut- und Eventstyling ist mehr als ein schönes Haarstyling. Es geht um Sicherheit, Ausstrahlung und das gute Gefühl, sich an einem besonderen Tag vollkommen wohlzufühlen. Das Styling muss nicht nur optisch überzeugen, sondern auch über viele Stunden hinweg halten – unabhängig von Emotionen, Bewegung oder Wetter.",
        "Bei SKINDAS entwickeln wir Stylingkonzepte, die Eleganz, Haltbarkeit und Persönlichkeit miteinander verbinden."
      ]
    },
    suitableFor: {
      title: "Für besondere Anlässe & große Momente",
      items: [
        "Für Bräute an ihrem Hochzeitstag",
        "Für standesamtliche & freie Trauungen",
        "Für Gäste bei Hochzeiten & Feiern",
        "Für Gala-Abende, Events & Jubiläen",
        "Für Fotoshootings & besondere Auftritte"
      ],
      footerText: "Jedes Styling wird individuell geplant – nichts wird dem Zufall überlassen."
    },
    steps: {
      title: "Ablauf Ihres Styling-Erlebnisses",
      items: [
        { title: "Persönliche Beratung", desc: "Besprechung von Anlass, Kleid, Frisurwunsch und zeitlichem Ablauf." },
        { title: "Probestyling", desc: "Testen verschiedener Looks für maximale Sicherheit und Feinabstimmung." },
        { title: "Vorbereitung am Eventtag", desc: "Professionelle Vorbereitung von Haar und Styling." },
        { title: "Finales Styling", desc: "Perfektes Finish mit Fokus auf Haltbarkeit und Details." }
      ]
    },
    benefits: {
      title: "Individuelle Stylingkonzepte bei SKINDAS",
      items: [
        "Brautstyling – Ganzheitliches Styling für den Hochzeitstag.",
        "Eventstyling – Elegante Stylings für Feiern und Galas.",
        "Probestyling (Empfohlen) – Ein Termin im Vorfeld zur perfekten Abstimmung.",
        "Zuverlässiges Styling für lange Tage mit natürlicher Bewegung."
      ]
    },
    additionalSection: {
      title: "Zuverlässiges Styling für lange Tage",
      paragraphs: [
        "Unsere Braut- und Eventstylings werden mit professionellen Produkten und Techniken umgesetzt, die auch über viele Stunden hinweg zuverlässig halten – ohne das Haar zu beschweren.",
        "Unser Anspruch: Langanhaltender Halt, Natürliche Bewegung, Elegantes, zeitloses Finish."
      ]
    },
    availability: {
      title: "Entspanntes Styling am Ort Ihrer Wahl",
      description: "Auf Wunsch bieten wir Braut- und Eventstyling auch mobil an – ideal für Hochzeiten, Hotels oder Eventlocations. So genießen Sie Ihr Styling stressfrei in vertrauter Umgebung."
    },
    faq: [
      { q: "Ist ein Probestyling notwendig?", a: "Ein Probestyling wird empfohlen, um Sicherheit und perfekte Abstimmung zu gewährleisten." },
      { q: "Wie lange dauert das Styling am Hochzeitstag?", a: "Je nach Aufwand ca. 60–120 Minuten." },
      { q: "Wie lange hält das Styling?", a: "Unsere Stylings sind auf ganztägige Haltbarkeit ausgelegt." },
      { q: "Kann das Styling auf das Kleid abgestimmt werden?", a: "Ja, Kleid, Schmuck und Accessoires werden berücksichtigt." }
    ],
    cta: {
      title: "Ihr Moment verdient Perfektion",
      description: "Lassen Sie uns gemeinsam Ihr individuelles Braut- oder Eventstyling planen – mit Ruhe, Erfahrung und höchstem Anspruch."
    }
  }

,
  {
    "slug": "manikuere",
    "heroTitle": "Maniküre – Gepflegte Hände mit professioneller Präzision",
    "heroDescription": "Individuelle Nagelpflege für natürlich schöne Hände – sauber, schonend und typgerecht.",
    "mainSection": {
      "title": "Mehr als nur Nägel feilen",
      "paragraphs": [
        "Eine professionelle Maniküre dient nicht nur der optischen Verschönerung der Nägel, sondern auch der Pflege von Nagelhaut, Hautstruktur und Nagelgesundheit. Durch präzise Techniken und hochwertige Pflegeprodukte entstehen saubere, gepflegte Hände mit einem natürlichen Finish.",
        "Bei SKINDAS steht die Gesundheit der Nägel im Vordergrund – jede Behandlung wird individuell angepasst."
      ]
    },
    "suitableFor": {
      "title": "Für gepflegte Hände in jeder Lebenslage",
      "items": [
        "Für Frauen mit hohen Ansprüchen an gepflegte Hände",
        "Bei trockener oder beanspruchter Haut",
        "Für Beruf & Alltag",
        "Vor besonderen Anlässen",
        "Als regelmäßige Pflege zur Nagelstärkung"
      ],
      "footerText": "Auch für empfindliche Nägel geeignet."
    },
    "steps": {
      "title": "Ablauf der Behandlung",
      "items": [
        {
          "title": "Schritt 1 – Analyse & Vorbereitung",
          "desc": "Beurteilung von Nägeln, Nagelhaut und Hautzustand."
        },
        {
          "title": "Schritt 2 – Formgebung",
          "desc": "Kürzen und Feilen der Nägel in eine harmonische Form."
        },
        {
          "title": "Schritt 3 – Nagelhautpflege",
          "desc": "Sanfte Entfernung überschüssiger Nagelhaut."
        },
        {
          "title": "Schritt 4 – Pflege & Finish",
          "desc": "Pflegende Öle und auf Wunsch natürlicher Glanz oder Lack."
        }
      ]
    },
    "benefits": {
      "title": "Hygiene, Präzision & hochwertige Produkte",
      "items": [
        "Gesunde Nägel statt kurzfristiger Effekte",
        "Schonende Techniken",
        "Natürliche Optik",
        "Höchste hygienische Standards in der Aufbereitung der Instrumente"
      ]
    },
    "additionalSection": {
      "title": "Maniküre flexibel genießen",
      "paragraphs": [
        "Unsere Maniküre bieten wir sowohl im Studio als auch im Rahmen unseres mobilen Beauty-Services an – ideal für Kundinnen, die Komfort und Flexibilität schätzen."
      ]
    },
    "availability": {
      "title": "Verfügbarkeit",
      "description": "Im Studio sowie mobil verfügbar. Standort auswählen & Termin anfragen."
    },
    "faq": [
      {
        "q": "Wie oft sollte eine Maniküre durchgeführt werden?",
        "a": "Empfohlen wird ein Abstand von etwa 2–4 Wochen."
      },
      {
        "q": "Ist die Maniküre auch ohne Lack möglich?",
        "a": "Ja, selbstverständlich. Der Fokus liegt auf Pflege und Natürlichkeit."
      },
      {
        "q": "Ist die Behandlung für empfindliche Nägel geeignet?",
        "a": "Ja, alle Schritte werden individuell angepasst."
      },
      {
        "q": "Wie lange dauert eine Maniküre?",
        "a": "Je nach Aufwand ca. 30–45 Minuten."
      }
    ],
    "cta": {
      "title": "Gepflegte Hände beginnen mit professioneller Pflege",
      "description": "Lassen Sie Ihre Hände professionell pflegen – individuell, sauber und stilvoll."
    }
  },
  {
    "slug": "pedikuere",
    "heroTitle": "Pediküre – Gepflegte Füße durch professionelle Fußpflege",
    "heroDescription": "Sanfte, hygienische Fußpflege für ein angenehmes Hautgefühl und ein gepflegtes Erscheinungsbild.",
    "mainSection": {
      "title": "Pflege, die über Kosmetik hinausgeht",
      "paragraphs": [
        "Eine professionelle Pediküre dient der gründlichen Pflege der Füße, Nägel und Haut. Neben der optischen Verschönerung liegt der Fokus auf Hygiene, Hautkomfort und dem allgemeinen Wohlbefinden.",
        "Bei SKINDAS erfolgt jede Pediküre schonend, präzise und individuell abgestimmt."
      ]
    },
    "suitableFor": {
      "title": "Für gesunde, gepflegte Füße in jedem Alltag",
      "items": [
        "Bei trockener, verhornter Haut",
        "Für gepflegte Fußnägel",
        "Zur regelmäßigen Fußpflege",
        "Bei hoher Belastung der Füße",
        "Als Wellness- & Entspannungsbehandlung"
      ],
      "footerText": "Auch für empfindliche Füße geeignet."
    },
    "steps": {
      "title": "Ablauf der Behandlung",
      "items": [
        {
          "title": "Schritt 1 – Fußanalyse & Vorbereitung",
          "desc": "Beurteilung von Nägeln, Hautzustand und Pflegebedarf."
        },
        {
          "title": "Schritt 2 – Nagelpflege & Formgebung",
          "desc": "Kürzen und Feilen der Fußnägel."
        },
        {
          "title": "Schritt 3 – Hautpflege",
          "desc": "Sanfte Entfernung von Hornhaut und Pflege trockener Stellen."
        },
        {
          "title": "Schritt 4 – Pflege & Abschluss",
          "desc": "Pflegende Cremes, Massage und auf Wunsch Lack oder natürlicher Glanz."
        }
      ]
    },
    "benefits": {
      "title": "Sicherheit, Sauberkeit & Professionalität",
      "items": [
        "Schonende Techniken",
        "Saubere & sichere Behandlung nach strengen Hygiene-Standards",
        "Angenehmes Wohlfühlambiente"
      ]
    },
    "additionalSection": {
      "title": "Flexibilität nach Ihren Bedürfnissen",
      "paragraphs": [
        "Unsere Pediküre bieten wir im Studio sowie im Rahmen unseres mobilen Beauty-Services an – ideal für Zuhause oder Pflegeeinrichtungen."
      ]
    },
    "availability": {
      "title": "Verfügbarkeit",
      "description": "Im Studio sowie mobil verfügbar. Standort auswählen & Termin anfragen."
    },
    "faq": [
      {
        "q": "Wie oft sollte eine Pediküre durchgeführt werden?",
        "a": "Empfohlen wird ein Abstand von 4–6 Wochen."
      },
      {
        "q": "Ist die Pediküre schmerzfrei?",
        "a": "Ja, die Behandlung erfolgt sanft und ohne Schmerzen."
      },
      {
        "q": "Ist Pediküre auch ohne Lack möglich?",
        "a": "Selbstverständlich. Der Fokus liegt auf Pflege und Hygiene."
      },
      {
        "q": "Wie lange dauert eine Pediküre?",
        "a": "Je nach Umfang ca. 40–60 Minuten."
      }
    ],
    "cta": {
      "title": "Gepflegte Füße beginnen mit professioneller Fußpflege",
      "description": "Gönnen Sie Ihren Füßen eine professionelle Pediküre – sauber, schonend und individuell."
    }
  },
  {
    "slug": "gellack",
    "heroTitle": "Gellack – Perfekt gepflegte Nägel mit langanhaltendem Glanz",
    "heroDescription": "Hochwertiger Gel-Lack für natürliche Nägel – widerstandsfähig, elegant und gepflegt.",
    "mainSection": {
      "title": "Haltbarkeit trifft Natürlichkeit",
      "paragraphs": [
        "Gellack ist eine Kombination aus klassischem Nagellack und Gel-Technologie. Er wird wie ein Lack aufgetragen, härtet unter einer UV- oder LED-Lampe aus und überzeugt durch hohe Haltbarkeit sowie intensiven Glanz – ohne die Nägel zu beschweren.",
        "Bei SKINDAS setzen wir auf schonende Techniken und hochwertige Produkte, um die natürliche Nagelstruktur zu schützen."
      ]
    },
    "suitableFor": {
      "title": "Für gepflegte Nägel im Alltag & zu besonderen Anlässen",
      "items": [
        "Für Frauen mit wenig Zeit für regelmäßiges Nachlackieren",
        "Bei Wunsch nach dauerhaft gepflegtem Erscheinungsbild",
        "Für natürliche Nägel ohne Verlängerung",
        "Ideal für Alltag, Urlaub & besondere Anlässe",
        "Auch für empfindliche Nägel geeignet"
      ]
    },
    "steps": {
      "title": "Ablauf der Behandlung",
      "items": [
        {
          "title": "Schritt 1 – Vorbereitung der Nägel",
          "desc": "Reinigung, Kürzen und sanfte Vorbereitung der Nageloberfläche."
        },
        {
          "title": "Schritt 2 – Pflege & Formgebung",
          "desc": "Nagelhautpflege und exakte Formung der Nägel."
        },
        {
          "title": "Schritt 3 – Auftrag des Gellacks",
          "desc": "Mehrschichtiger Auftrag des Gellacks mit Aushärtung unter UV/LED-Licht."
        },
        {
          "title": "Schritt 4 – Versiegelung & Abschluss",
          "desc": "Versiegelung für langanhaltenden Glanz und Schutz."
        }
      ]
    },
    "benefits": {
      "title": "Was Sie über Gellack wissen sollten",
      "items": [
        "Hält in der Regel 2–3 Wochen, ohne abzusplittern",
        "Widerstandsfähiger Glanz für natürliche Nägel",
        "Schutz der natürlichen Nagelstruktur dank schonender Arbeitsweise"
      ]
    },
    "additionalSection": {
      "title": "Flexibilität für Ihren Alltag",
      "paragraphs": [
        "Unsere Gellack-Behandlungen bieten wir sowohl im Studio als auch mobil bei Ihnen zu Hause oder in Pflegeeinrichtungen an."
      ]
    },
    "availability": {
      "title": "Verfügbarkeit",
      "description": "Im Studio sowie mobil verfügbar. Standort auswählen & Termin anfragen."
    },
    "faq": [
      {
        "q": "Wie lange hält Gellack?",
        "a": "In der Regel 2–3 Wochen, abhängig von Nagelwachstum und Pflege."
      },
      {
        "q": "Schadet Gellack den Nägeln?",
        "a": "Bei fachgerechter Anwendung und Entfernung nicht."
      },
      {
        "q": "Kann Gellack entfernt werden?",
        "a": "Ja, die Entfernung erfolgt professionell und schonend."
      },
      {
        "q": "Ist Gellack auch ohne Farbe möglich?",
        "a": "Ja, auch transparente Varianten sind möglich."
      }
    ],
    "cta": {
      "title": "Langanhaltend schöne Nägel – ohne Aufwand",
      "description": "Genießen Sie gepflegte Nägel mit Gellack – elegant, haltbar und professionell umgesetzt."
    }
  },
  {
    "slug": "nagelmodellage",
    "heroTitle": "Nagelmodellage – Perfekte Nägel nach Ihren Wünschen",
    "heroDescription": "Professionelle Nagelverlängerung und -verstärkung für ein gepflegtes, individuelles Erscheinungsbild.",
    "mainSection": {
      "title": "Form, Stabilität & Ästhetik in perfekter Balance",
      "paragraphs": [
        "Die Nagelmodellage ist eine professionelle Technik zur Verlängerung oder Verstärkung der natürlichen Nägel. Mithilfe hochwertiger Materialien wie Gel oder Acryl entstehen stabile, formschöne Nägel, die individuell an Ihre Wünsche angepasst werden.",
        "Bei SKINDAS legen wir besonderen Wert auf Natürlichkeit, Tragekomfort und präzise Verarbeitung."
      ]
    },
    "suitableFor": {
      "title": "Individuelle Lösungen für unterschiedliche Bedürfnisse",
      "items": [
        "Bei brüchigen oder weichen Nägeln",
        "Für den Wunsch nach längeren oder gleichmäßigen Nägeln",
        "Als stabile Basis für Design oder Gellack",
        "Für besondere Anlässe oder den Alltag",
        "Auch bei unregelmäßiger Nagelform"
      ]
    },
    "steps": {
      "title": "Ablauf der Behandlung",
      "items": [
        {
          "title": "Schritt 1 – Beratung & Vorbereitung",
          "desc": "Analyse der Nägel, Form- und Längenwahl sowie Vorbereitung der Nageloberfläche."
        },
        {
          "title": "Schritt 2 – Modellage & Aufbau",
          "desc": "Aufbau der Nägel mit Gel oder Acryl für Stabilität und gewünschte Form."
        },
        {
          "title": "Schritt 3 – Feilarbeit & Design",
          "desc": "Exakte Formgebung, Glättung und optionales Design."
        },
        {
          "title": "Schritt 4 – Versiegelung & Finish",
          "desc": "Versiegelung für Haltbarkeit und Glanz."
        }
      ]
    },
    "benefits": {
      "title": "Langanhaltende Ergebnisse bei richtiger Pflege",
      "items": [
        "Eine Nagelmodellage hält in der Regel 3–4 Wochen.",
        "Regelmäßige Auffülltermine (Refills) sorgen für ein dauerhaft gepflegtes Ergebnis.",
        "Schutz für die natürliche Nagelstruktur durch fachgerechte Arbeit."
      ]
    },
    "additionalSection": {
      "title": "Flexibilität nach Ihren Bedürfnissen",
      "paragraphs": [
        "Unsere Nagelmodellage bieten wir im Studio sowie im Rahmen unseres mobilen Beauty-Services an – abhängig von Umfang und Wunschleistung."
      ]
    },
    "availability": {
      "title": "Verfügbarkeit",
      "description": "Im Studio sowie mobil verfügbar. Standort auswählen & Termin anfragen."
    },
    "faq": [
      {
        "q": "Welche Materialien werden verwendet?",
        "a": "Je nach Wunsch Gel oder Acryl in hochwertiger Qualität."
      },
      {
        "q": "Wirkt die Modellage natürlich?",
        "a": "Ja, Form und Länge werden individuell abgestimmt."
      },
      {
        "q": "Kann die Modellage entfernt werden?",
        "a": "Ja, fachgerecht und schonend."
      },
      {
        "q": "Ist eine Auffüllung notwendig?",
        "a": "Ja, für langfristig schöne Nägel empfehlen wir regelmäßige Auffülltermine (Refills) alle 3-4 Wochen."
      }
    ],
    "cta": {
      "title": "Zeit für perfekt geformte Nägel",
      "description": "Entscheiden Sie sich für professionelle Nagelmodellage – präzise, ästhetisch und individuell."
    }
  },
  {
    "slug": "wimpernlifting",
    "heroTitle": "Wimpernlifting – Perfekter Schwung ganz ohne Extensions",
    "heroDescription": "Natürlich geschwungene, optisch längere Wimpern für einen frischen und ausdrucksstarken Blick.",
    "mainSection": {
      "title": "Natürlicher Schwung für den eigenen Wimpernkranz",
      "paragraphs": [
        "Beim Wimpernlifting werden die natürlichen Wimpern sanft angehoben und in Form gebracht. Das Ergebnis sind sichtbar längere, geschwungene Wimpern – ganz ohne künstliche Extensions oder Mascara.",
        "Die Behandlung betont den Blick auf natürliche Weise und sorgt für ein dauerhaft gepflegtes Erscheinungsbild."
      ]
    },
    "suitableFor": {
      "title": "Für alle, die einen natürlichen Look bevorzugen",
      "items": [
        "Bei geraden oder nach unten wachsenden Wimpern",
        "Für einen offenen, wachen Blick",
        "Als Alternative zu Wimpernverlängerungen",
        "Für den Alltag oder besondere Anlässe",
        "Auch für empfindliche Augen geeignet (nach Beratung)"
      ]
    },
    "steps": {
      "title": "Ablauf der Behandlung",
      "items": [
        {
          "title": "Schritt 1 – Beratung & Vorbereitung",
          "desc": "Reinigung der Wimpern und Auswahl der passenden Form."
        },
        {
          "title": "Schritt 2 – Anheben & Fixieren",
          "desc": "Die Wimpern werden sanft angehoben und in Schwung gebracht."
        },
        {
          "title": "Schritt 3 – Pflege & Fixierung",
          "desc": "Pflegende Wirkstoffe sorgen für Stabilität und Haltbarkeit."
        }
      ]
    },
    "benefits": {
      "title": "Langanhaltender Effekt mit minimalem Aufwand",
      "items": [
        "Der Schwung hält in der Regel 6–8 Wochen.",
        "Optische Verlängerung der eigenen Naturwimpern.",
        "Pflegeleicht – Mascara nach 24 Stunden wieder problemlos möglich."
      ]
    },
    "additionalSection": {
      "title": "Flexibilität für Ihre Bedürfnisse",
      "paragraphs": [
        "Wimpernlifting bieten wir sowohl im Studio als auch im Rahmen unseres mobilen Beauty-Services an – abhängig von Verfügbarkeit und individueller Situation."
      ]
    },
    "availability": {
      "title": "Verfügbarkeit",
      "description": "Im Studio sowie mobil verfügbar. Standort auswählen & Termin anfragen."
    },
    "faq": [
      {
        "q": "Ist Wimpernlifting schädlich für die Wimpern?",
        "a": "Nein, bei fachgerechter Durchführung ist die Behandlung schonend."
      },
      {
        "q": "Kann ich Mascara nach dem Lifting verwenden?",
        "a": "Ja, nach 24 Stunden ist Make-up problemlos möglich."
      },
      {
        "q": "Ist die Behandlung schmerzfrei?",
        "a": "Ja, das Wimpernlifting ist angenehm und schmerzfrei."
      },
      {
        "q": "Wie oft kann die Behandlung wiederholt werden?",
        "a": "Nach ca. 6–8 Wochen, abhängig vom Wimpernwachstum."
      }
    ],
    "cta": {
      "title": "Natürlich schöne Wimpern – ganz ohne Aufwand",
      "description": "Lassen Sie Ihre natürlichen Wimpern perfekt in Szene setzen – sanft, effektiv und professionell."
    }
  },
  {
    "slug": "lash-extensions",
    "heroTitle": "Lash Extensions – Ausdrucksstarke Wimpern für einen perfekten Blick",
    "heroDescription": "Individuelle Wimpernverlängerung für mehr Länge, Volumen und Definition – abgestimmt auf Ihren persönlichen Stil.",
    "mainSection": {
      "title": "Professionelle Wimpernverlängerung für maximale Wirkung",
      "paragraphs": [
        "Lash Extensions sind künstliche Wimpern, die einzeln oder in feinen Fächern auf die natürlichen Wimpern appliziert werden. Ziel ist ein voller, definierter und dauerhaft gepflegter Augenaufschlag – ganz ohne tägliches Schminken.",
        "Bei SKINDAS legen wir besonderen Wert auf Präzision, hochwertige Materialien und ein natürlich wirkendes Ergebnis."
      ]
    },
    "suitableFor": {
      "title": "Für alle, die Wert auf gepflegte Augen legen",
      "items": [
        "Bei kurzen oder feinen Naturwimpern",
        "Für dauerhaft perfekte Wimpern ohne Mascara",
        "Für Alltag, Urlaub oder Events",
        "Für einen offenen, ausdrucksstarken Blick",
        "Auch bei empfindlichen Augen (nach Beratung)"
      ]
    },
    "steps": {
      "title": "Ablauf der Lash-Extensions-Behandlung",
      "items": [
        {
          "title": "Schritt 1 – Beratung & Styling-Auswahl",
          "desc": "Festlegung von Länge, Schwung und Volumen (Classic, Volumen, Mega Volumen)."
        },
        {
          "title": "Schritt 2 – Applikation",
          "desc": "Präzises Anbringen der Extensions auf jede einzelne Naturwimper."
        },
        {
          "title": "Schritt 3 – Abschluss & Pflegehinweise",
          "desc": "Kontrolle des Ergebnisses und individuelle Pflegetipps."
        }
      ]
    },
    "benefits": {
      "title": "Individuelle Looks – von natürlich bis glamourös",
      "items": [
        "Classic Lashes (1:1 Technik): Natürliches Ergebnis",
        "Volumen Lashes: Mehr Fülle durch feine Wimpernfächer",
        "Mega Volumen: Intensiver Look für besondere Anlässe",
        "Langanhaltend: Ca. 3–5 Wochen mit empfohlenen Refills alle 2-3 Wochen."
      ]
    },
    "additionalSection": {
      "title": "Langanhaltend bei richtiger Pflege",
      "paragraphs": [
        "Kein Wasser oder Dampf in den ersten 24 Stunden. Keine ölhaltigen Produkte im Augenbereich. Nicht an den Wimpern reiben oder ziehen. Wir beraten Sie ausführlich zur optimalen Pflege."
      ]
    },
    "availability": {
      "title": "Im Studio oder mobil verfügbar",
      "description": "Unsere Lash-Extensions-Behandlungen bieten wir im Studio sowie – je nach Verfügbarkeit – auch mobil an."
    },
    "faq": [
      {
        "q": "Schädigen Lash Extensions die Naturwimpern?",
        "a": "Nein, bei fachgerechter Anwendung und Pflege bleiben die Naturwimpern gesund."
      },
      {
        "q": "Fühlt man die Extensions?",
        "a": "Nein, korrekt angebrachte Lash Extensions sind kaum spürbar."
      },
      {
        "q": "Kann ich mich damit schminken?",
        "a": "Ja, allerdings wird meist keine Mascara mehr benötigt. Achten Sie auf ölfreie Produkte."
      },
      {
        "q": "Sind Auffülltermine notwendig?",
        "a": "Ja, für ein dauerhaft schönes Ergebnis werden regelmäßige Refill-Termine empfohlen."
      }
    ],
    "cta": {
      "title": "Ihr perfekter Augenaufschlag beginnt hier",
      "description": "Lassen Sie Ihre Augen professionell in Szene setzen – individuell, präzise und stilvoll."
    }
  }
,
  {
    "slug": "augenbrauen-formen-faerben",
    "heroTitle": "Augenbrauen formen & färben – Natürliche Harmonie für Ihr Gesicht",
    "heroDescription": "Typgerechtes Formen und Färben für ausdrucksstarke, gepflegte Augenbrauen – dezent, präzise und individuell abgestimmt.",
    "mainSection": {
      "title": "Präzise Brauenkorrektur für ein stimmiges Gesamtbild",
      "paragraphs": [
        "Das Formen und Färben der Augenbrauen ist ein essenzieller Bestandteil eines gepflegten Erscheinungsbildes. Durch präzises Zupfen, Trimmen oder Wachsen sowie eine typgerechte Farbwahl werden die natürlichen Brauen optimal betont und harmonisch an Gesichtszüge und Haarfarbe angepasst.",
        "Bei SKINDAS legen wir besonderen Wert auf Natürlichkeit, Symmetrie und individuelle Beratung."
      ]
    },
    "suitableFor": {
      "title": "Für alle, die Wert auf gepflegte Augenbrauen legen",
      "items": [
        "Bei ungleichmäßigen oder lückenhaften Brauen",
        "Bei sehr hellen oder kaum sichtbaren Augenbrauen",
        "Zur Betonung der Augenpartie",
        "Für einen natürlichen, ausdrucksstarken Look",
        "Auch bei empfindlicher Haut (nach Beratung)"
      ]
    },
    "steps": {
      "title": "Ablauf des Augenbrauenstylings",
      "items": [
        {
          "title": "Schritt 1 – Beratung & Analyse",
          "desc": "Festlegung von Form, Farbe und Intensität."
        },
        {
          "title": "Schritt 2 – Formen der Brauen",
          "desc": "Präzise Korrektur für klare Linien und Symmetrie (Zupfen, Trimmen oder Wachs)."
        },
        {
          "title": "Schritt 3 – Färben & Finish",
          "desc": "Auftragen der sanften, hautverträglichen Farbe, Kontrolle und Pflegeabschluss."
        }
      ]
    },
    "benefits": {
      "title": "Individuell, schonend & präzise",
      "items": [
        "Anpassung an Gesichtsform, Augenabstand und Mimik.",
        "Sanfte Farben für ein natürliches Ergebnis.",
        "Das Färbeergebnis hält 2-4 Wochen."
      ]
    },
    "additionalSection": {
      "title": "Pflegehinweise für langanhaltende Farbe",
      "paragraphs": [
        "In den ersten 24 Stunden kein Wasser im Brauenbereich. Keine ölhaltigen Produkte direkt nach der Behandlung. Sanfte Reinigung empfohlen."
      ]
    },
    "availability": {
      "title": "Verfügbarkeit",
      "description": "Im Studio sowie mobil möglich."
    },
    "faq": [
      {
        "q": "Ist das Färben der Augenbrauen schädlich?",
        "a": "Nein, wir verwenden hochwertige, hautverträgliche Farben."
      },
      {
        "q": "Wie oft sollte man die Behandlung wiederholen?",
        "a": "Je nach Wunsch alle 3–4 Wochen."
      },
      {
        "q": "Wirkt das Ergebnis natürlich?",
        "a": "Ja, unser Fokus liegt auf einem dezenten, typgerechten Look."
      },
      {
        "q": "Ist die Behandlung schmerzhaft?",
        "a": "Das Formen ist in der Regel gut verträglich und nur minimal spürbar."
      }
    ],
    "cta": {
      "title": "Perfekt geformte Augenbrauen – ganz ohne Aufwand",
      "description": "Geben Sie Ihrem Gesicht mehr Ausdruck mit professionell geformten und gefärbten Augenbrauen."
    }
  },
  {
    "slug": "head-spa",
    "heroTitle": "Head Spa – Tiefenentspannung für Kopfhaut, Nacken & Geist",
    "heroDescription": "Ganzheitliche Head-Spa-Behandlung zur Förderung von Entspannung, Durchblutung und Wohlbefinden – ruhig, achtsam und professionell.",
    "mainSection": {
      "title": "Entspannung beginnt am Kopf",
      "paragraphs": [
        "Ein Head Spa ist eine ganzheitliche Wellnessbehandlung, die gezielt auf Kopfhaut, Nacken und Schultern ausgerichtet ist. Durch sanfte Massagegriffe, beruhigende Abläufe und ausgewählte Pflegeprodukte wird die Durchblutung gefördert und tiefe Entspannung ermöglicht.",
        "Bei SKINDAS steht das Head Spa nicht für schnelle Anwendungen, sondern für bewusste Regeneration – körperlich wie mental."
      ]
    },
    "suitableFor": {
      "title": "Ideal bei Stress, Verspannung & mentaler Erschöpfung",
      "items": [
        "Bei Stress & innerer Unruhe",
        "Bei Nacken- & Schulterverspannungen",
        "Bei Kopfdruck oder Spannungskopfschmerzen",
        "Zur Förderung der Kopfhautdurchblutung",
        "Als bewusste Auszeit vom Alltag"
      ],
      "footerText": "Die Behandlung ist sanft und für empfindliche Personen geeignet."
    },
    "steps": {
      "title": "Ablauf der Behandlung",
      "items": [
        {
          "title": "Schritt 1 – Kurze Abstimmung",
          "desc": "Individuelle Einschätzung Ihrer Bedürfnisse und eventueller Empfindlichkeiten."
        },
        {
          "title": "Schritt 2 – Entspannende Vorbereitung",
          "desc": "Ruhige Lagerung, warme Kompressen und Einstimmung auf die Behandlung."
        },
        {
          "title": "Schritt 3 – Head Spa Anwendung",
          "desc": "Sanfte Massage von Kopfhaut, Nacken und Schultern mit gezielten Grifftechniken."
        },
        {
          "title": "Schritt 4 – Ruhephase",
          "desc": "Zeit zur Nachentspannung, damit Körper und Geist vollständig zur Ruhe kommen."
        }
      ]
    },
    "benefits": {
      "title": "Achtsamkeit statt Routine",
      "items": [
        "Jede Behandlung wird individuell durchgeführt.",
        "Achtsame Berührung & hochwertige Pflegeprodukte",
        "Nachhaltiger Entspannungseffekt",
        "Ruhiger Behandlungsablauf ohne Zeitdruck"
      ]
    },
    "additionalSection": {
      "title": "Abschalten in einer ruhigen Atmosphäre",
      "paragraphs": [
        "Druck, Tempo und Ablauf werden bewusst angepasst, um maximale Entspannung zu ermöglichen. Wir arbeiten ohne Zeitdruck und legen großen Wert auf Atmosphäre und Ruhe."
      ]
    },
    "availability": {
      "title": "Im Studio & ausgewählt mobil",
      "description": "In unserem Studio sowie – abhängig von Standort und Rahmenbedingungen – auch als mobilen Wellness-Service."
    },
    "faq": [
      {
        "q": "Wie lange dauert ein Head Spa?",
        "a": "Die Dauer variiert je nach individueller Ausführung und Entspannungsphase."
      },
      {
        "q": "Ist das Head Spa auch für empfindliche Kopfhaut geeignet?",
        "a": "Ja, die Behandlung wird sanft und individuell angepasst."
      },
      {
        "q": "Kann ich ein Head Spa regelmäßig buchen?",
        "a": "Regelmäßige Anwendungen werden häufig zur Stressreduktion empfohlen."
      },
      {
        "q": "Ist das Head Spa eine medizinische Behandlung?",
        "a": "Nein, es handelt sich um eine Wellness- & Entspannungsbehandlung."
      }
    ],
    "cta": {
      "title": "Zeit für bewusste Entspannung",
      "description": "Erleben Sie tiefe Ruhe und Regeneration mit einem professionellen Head Spa bei SKINDAS."
    }
  },
  {
    "slug": "relax-massage",
    "heroTitle": "Relax Massage – Entspannung, die Körper & Geist verbindet",
    "heroDescription": "Sanfte, rhythmische Massagetechniken zur Förderung von Entspannung, Durchblutung und innerer Ruhe.",
    "mainSection": {
      "title": "Sanfte Berührung für nachhaltige Entspannung",
      "paragraphs": [
        "Die Relax Massage ist eine wohltuende Ganzkörper- oder Teilmassage, die auf Entspannung und Stressabbau ausgerichtet ist. Durch ruhige, gleichmäßige Bewegungen wird das Nervensystem beruhigt und der Körper in einen Zustand tiefer Entspannung versetzt.",
        "Bei SKINDAS steht die Relax Massage nicht für kräftige Techniken, sondern für achtsame Berührung und bewusstes Loslassen."
      ]
    },
    "suitableFor": {
      "title": "Ideal bei Stress, Verspannung & mentaler Belastung",
      "items": [
        "Bei beruflichem oder emotionalem Stress",
        "Bei innerer Unruhe & Erschöpfung",
        "Bei leichten Muskelverspannungen",
        "Zur Förderung von Entspannung & Wohlbefinden",
        "Als regelmäßige Auszeit vom Alltag"
      ],
      "footerText": "Die Massage wird individuell in Intensität und Ablauf angepasst."
    },
    "steps": {
      "title": "Ablauf der Behandlung",
      "items": [
        {
          "title": "Schritt 1 – Kurzes Vorgespräch",
          "desc": "Abstimmung Ihrer Wünsche, Körperzonen und Druckintensität."
        },
        {
          "title": "Schritt 2 – Vorbereitung & Ruhe",
          "desc": "Angenehme Lagerung in ruhiger Atmosphäre zur mentalen Einstimmung."
        },
        {
          "title": "Schritt 3 – Massageanwendung",
          "desc": "Sanfte, fließende Bewegungen mit Fokus auf Entspannung und Gleichmäßigkeit."
        },
        {
          "title": "Schritt 4 – Nachruhe",
          "desc": "Zeit zum Nachspüren, um die Wirkung der Massage zu vertiefen."
        }
      ]
    },
    "benefits": {
      "title": "Achtsamkeit, Ruhe & Qualität",
      "items": [
        "Entspannung des Nervensystems",
        "Harmonischer Behandlungsablauf",
        "Individuelle Anpassung",
        "Nachhaltiges Wohlbefinden"
      ]
    },
    "additionalSection": {
      "title": "Ohne Zeitdruck",
      "paragraphs": [
        "Unsere Relax Massagen werden bewusst ohne Zeitdruck durchgeführt. Wir legen Wert auf eine ruhige Atmosphäre, hochwertige Massageöle und eine respektvolle, professionelle Ausführung."
      ]
    },
    "availability": {
      "title": "Im Studio & ausgewählt mobil",
      "description": "In unserem Studio sowie – je nach Rahmenbedingungen – auch mobil."
    },
    "faq": [
      {
        "q": "Wie lange dauert eine Relax Massage?",
        "a": "Die Dauer richtet sich nach individueller Buchung und gewünschtem Umfang."
      },
      {
        "q": "Ist die Massage auch für empfindliche Personen geeignet?",
        "a": "Ja, Druck und Technik werden individuell angepasst."
      },
      {
        "q": "Hilft die Relax Massage bei Verspannungen?",
        "a": "Sie wirkt entspannend bei leichten Verspannungen, ersetzt jedoch keine medizinische Therapie."
      },
      {
        "q": "Kann ich die Massage regelmäßig buchen?",
        "a": "Regelmäßige Anwendungen werden häufig zur Stressreduktion genutzt."
      }
    ],
    "cta": {
      "title": "Gönnen Sie sich bewusste Entspannung",
      "description": "Lassen Sie Stress los und bringen Sie Körper & Geist in Balance mit einer professionellen Relax Massage bei SKINDAS."
    }
  },
  {
    "slug": "aroma-massage",
    "heroTitle": "Aroma Massage – Entspannung für Körper, Sinne & Geist",
    "heroDescription": "Sanfte Massagetechniken kombiniert mit ausgewählten ätherischen Ölen für ganzheitliches Wohlbefinden.",
    "mainSection": {
      "title": "Ganzheitliche Entspannung durch Duft & Berührung",
      "paragraphs": [
        "Die Aroma Massage verbindet sanfte Massagetechniken mit der Wirkung natürlicher ätherischer Öle. Über Haut und Atemwege entfalten die Düfte ihre entspannende oder ausgleichende Wirkung und unterstützen Körper und Geist dabei, zur Ruhe zu kommen.",
        "Bei SKINDAS wählen wir die Öle individuell nach Stimmung, Bedürfnissen und gewünschter Wirkung aus."
      ]
    },
    "suitableFor": {
      "title": "Ideal bei Stress, Erschöpfung & innerer Unruhe",
      "items": [
        "Bei mentalem und körperlichem Stress",
        "Bei Erschöpfung oder Schlafproblemen",
        "Zur Förderung von Entspannung & Ausgleich",
        "Bei leichten Verspannungen",
        "Als bewusste Auszeit vom Alltag"
      ],
      "footerText": "Die Behandlung wird sanft und individuell angepasst."
    },
    "steps": {
      "title": "Ablauf der Behandlung",
      "items": [
        {
          "title": "Schritt 1 – Kurzes Vorgespräch",
          "desc": "Auswahl der ätherischen Öle und Abstimmung Ihrer Wünsche."
        },
        {
          "title": "Schritt 2 – Vorbereitung & Einstimmung",
          "desc": "Ruhige Atmosphäre zur bewussten Entspannung der Sinne."
        },
        {
          "title": "Schritt 3 – Aroma Massage",
          "desc": "Sanfte, fließende Bewegungen in Kombination mit warmen, duftenden Ölen."
        },
        {
          "title": "Schritt 4 – Nachruhe",
          "desc": "Zeit zum Nachspüren und bewussten Abschalten."
        }
      ]
    },
    "benefits": {
      "title": "Qualität, Achtsamkeit & natürliche Inhaltsstoffe",
      "items": [
        "Hochwertige, naturreine ätherische Öle",
        "Sanfte Techniken",
        "Individuelle Auswahl nach Stimmung",
        "Ruhige Atmosphäre ohne Zeitdruck"
      ]
    },
    "additionalSection": {
      "title": "Wirkung über alle Sinne",
      "paragraphs": [
        "Eine Aroma Massage spricht durch die warmen Öle und feinen Düfte alle Sinne an. Sie ist ideal, um nach einem fordernden Tag neue Kraft und Erdung zu finden."
      ]
    },
    "availability": {
      "title": "Studio & ausgewählter mobiler Wellness-Service",
      "description": "In unserem Studio sowie – nach individueller Absprache – auch im Rahmen unseres mobilen Wellness-Services."
    },
    "faq": [
      {
        "q": "Sind die ätherischen Öle für empfindliche Haut geeignet?",
        "a": "Die Öle werden individuell ausgewählt und bei Bedarf verdünnt."
      },
      {
        "q": "Kann ich bestimmte Düfte wählen?",
        "a": "Ja, die Auswahl erfolgt im persönlichen Vorgespräch."
      },
      {
        "q": "Ist die Massage stark oder sanft?",
        "a": "Die Aroma Massage ist bewusst sanft und entspannend."
      }
    ],
    "cta": {
      "title": "Entspannung für alle Sinne erleben",
      "description": "Gönnen Sie sich eine Auszeit und erleben Sie die wohltuende Wirkung einer professionellen Aroma Massage bei SKINDAS."
    }
  },
  {
    "slug": "schroepftherapie",
    "heroTitle": "Schröpftherapie – Tradition trifft moderne Wellness",
    "heroDescription": "Aktivierende Behandlung zur Förderung von Entspannung, Durchblutung und körperlichem Wohlbefinden.",
    "mainSection": {
      "title": "Traditionelle Methode für ganzheitliches Wohlbefinden",
      "paragraphs": [
        "Die Schröpftherapie ist eine traditionelle Anwendung, bei der spezielle Schröpfgläser auf ausgewählten Körperarealen platziert werden. Durch den entstehenden Unterdruck wird die Haut sanft angehoben und die Durchblutung angeregt.",
        "Bei SKINDAS setzen wir die Schröpftherapie ausschließlich im Wellness- und Entspannungsbereich ein – sanft, kontrolliert und individuell angepasst."
      ]
    },
    "suitableFor": {
      "title": "Aktivierende Entspannung für Körper & Muskulatur",
      "items": [
        "Bei muskulären Verspannungen",
        "Zur Förderung der Durchblutung",
        "Bei Stress und körperlicher Erschöpfung",
        "Als ergänzende Wellness-Anwendung",
        "Für Kundinnen, die tiefergehende Entspannung suchen"
      ],
      "footerText": "Die Behandlung erfolgt ausschließlich kosmetisch & nicht medizinisch."
    },
    "steps": {
      "title": "Ablauf der Behandlung",
      "items": [
        {
          "title": "Schritt 1 – Persönliches Vorgespräch",
          "desc": "Abstimmung der Intensität und Erklärung des Ablaufs."
        },
        {
          "title": "Schritt 2 – Vorbereitung",
          "desc": "Auftragen eines Pflegeöls zur schonenden Anwendung."
        },
        {
          "title": "Schritt 3 – Schröpfanwendung",
          "desc": "Sanftes Setzen oder Bewegen der Schröpfgläser entlang ausgewählter Areale."
        },
        {
          "title": "Schritt 4 – Nachruhe & Pflege",
          "desc": "Kurze Entspannungsphase zur Unterstützung des Wohlbefindens."
        }
      ]
    },
    "benefits": {
      "title": "Achtsamkeit, Sicherheit & Erfahrung",
      "items": [
        "Kontrollierte Anwendung",
        "Hygienische Standards",
        "Individuelle Anpassung an Ihr Empfinden",
        "Ruhige Atmosphäre"
      ]
    },
    "additionalSection": {
      "title": "Wohlbefinden durch Entlastung",
      "paragraphs": [
        "Intensität und Dauer werden individuell angepasst – stets im Rahmen einer sanften Wellness-Anwendung. Nur von geschultem Fachpersonal durchgeführt."
      ]
    },
    "availability": {
      "title": "Verfügbarkeit",
      "description": "Im Studio sowie nach individueller Absprache im Rahmen unseres mobilen Wellness-Angebots."
    },
    "faq": [
      {
        "q": "Ist die Schröpftherapie schmerzhaft?",
        "a": "Die Anwendung ist spürbar, jedoch nicht schmerzhaft. Die Intensität wird angepasst."
      },
      {
        "q": "Können Hautrötungen auftreten?",
        "a": "Leichte Rötungen (Schröpfzeichen) können auftreten und klingen in der Regel schnell ab."
      },
      {
        "q": "Ist die Schröpftherapie medizinisch?",
        "a": "Nein, bei SKINDAS wird sie ausschließlich als kosmetische Wellness-Anwendung angeboten."
      }
    ],
    "cta": {
      "title": "Neue Energie durch gezielte Entspannung",
      "description": "Erleben Sie eine aktivierende Wellness-Behandlung und gönnen Sie Ihrem Körper bewusste Entspannung."
    }
  },
  {
    "slug": "fussreflexzonenmassage",
    "heroTitle": "Fußreflexzonenmassage – Ganzheitliche Entspannung von Kopf bis Fuß",
    "heroDescription": "Aktivierende Behandlung zur Förderung von Entspannung, Durchblutung und körperlichem Wohlbefinden.",
    "mainSection": {
      "title": "Traditionelle Technik für tiefgehende Entspannung",
      "paragraphs": [
        "Die Fußreflexzonenmassage ist eine bewährte Wellness-Anwendung, bei der bestimmte Zonen an den Füßen gezielt massiert werden. Diese Zonen stehen in Verbindung mit verschiedenen Körperbereichen und tragen zur ganzheitlichen Entspannung bei.",
        "Bei SKINDAS wird die Fußreflexzonenmassage ausschließlich als kosmetische Wellness-Behandlung angeboten – sanft, achtsam und individuell abgestimmt."
      ]
    },
    "suitableFor": {
      "title": "Wohltuende Entspannung für Körper & Geist",
      "items": [
        "Bei allgemeiner Erschöpfung oder Stress",
        "Zur Förderung der Entspannung",
        "Bei schweren oder müden Füßen",
        "Als Ausgleich im Alltag",
        "Für Kundinnen, die tiefe Ruhe suchen"
      ],
      "footerText": "Die Behandlung ersetzt keine medizinische Therapie."
    },
    "steps": {
      "title": "Ablauf der Behandlung",
      "items": [
        {
          "title": "Schritt 1 – Kurzes Vorgespräch",
          "desc": "Abstimmung der Massageintensität und persönlicher Bedürfnisse."
        },
        {
          "title": "Schritt 2 – Vorbereitung",
          "desc": "Reinigung und Lockerung der Füße in entspannter Atmosphäre."
        },
        {
          "title": "Schritt 3 – Massage der Reflexzonen",
          "desc": "Gezielte Druck- und Streichbewegungen an ausgewählten Zonen."
        },
        {
          "title": "Schritt 4 – Nachruhe & Pflege",
          "desc": "Kurze Ruhephase zur Vertiefung der Entspannung."
        }
      ]
    },
    "benefits": {
      "title": "Achtsamkeit, Ruhe & Qualität",
      "items": [
        "Ruhige, geschützte Umgebung",
        "Individuelle Intensität",
        "Sorgfältige Ausführung",
        "Hochwertige Pflegeprodukte"
      ]
    },
    "additionalSection": {
      "title": "Regelmäßige Auszeit",
      "paragraphs": [
        "Viele Kundinnen nutzen die Fußreflexzonenmassage regelmäßig als Entspannungsritual und schätzen die tiefgreifende Erholung in einer entspannten Umgebung."
      ]
    },
    "availability": {
      "title": "Verfügbarkeit",
      "description": "Im Studio sowie auf Anfrage mobil."
    },
    "faq": [
      {
        "q": "Ist die Massage schmerzhaft?",
        "a": "Die Intensität wird individuell angepasst und ist in der Regel angenehm."
      },
      {
        "q": "Kann die Behandlung regelmäßig erfolgen?",
        "a": "Ja, viele Kundinnen nutzen sie regelmäßig als Entspannungsritual."
      },
      {
        "q": "Ist die Behandlung medizinisch?",
        "a": "Nein, es handelt sich um eine kosmetische Wellness-Anwendung."
      }
    ],
    "cta": {
      "title": "Entspannung beginnt bei den Füßen",
      "description": "Gönnen Sie sich eine wohltuende Auszeit und erleben Sie gezielte Entspannung über die Füße."
    }
  }
,
  {
    "slug": "zahnbleaching",
    "heroTitle": "Kosmetisches Zahnbleaching für ein sichtbar helleres Lächeln",
    "heroDescription": "Schonende Zahnaufhellung im kosmetischen Bereich – professionell, ästhetisch und verantwortungsvoll durchgeführt.",
    "mainSection": {
      "title": "Ästhetische Zahnaufhellung ohne medizinischen Eingriff",
      "paragraphs": [
        "Kosmetisches Zahnbleaching ist eine ästhetische Anwendung zur optischen Aufhellung der natürlichen Zahnfarbe. Ziel ist ein frisches, gepflegtes Lächeln – ohne medizinische Behandlung oder therapeutische Wirkung.",
        "Bei SKINDAS erfolgt das Zahnbleaching ausschließlich im kosmetischen Rahmen. Wir behandeln keine Zahn- oder Zahnfleischerkrankungen und ersetzen keinen Zahnarztbesuch."
      ]
    },
    "suitableFor": {
      "title": "Geeignet für viele – individuell geprüft",
      "items": [
        "Bei Verfärbungen durch Kaffee, Tee oder Nikotin",
        "Vor besonderen Anlässen oder Events",
        "Für Kundinnen, die ihr Lächeln optisch auffrischen möchten",
        "Als Ergänzung zu ästhetischen Beauty-Behandlungen",
        "Für alle, die eine sanfte Zahnaufhellung wünschen"
      ],
      "footerText": "Voraussetzung ist eine gesunde Mundsituation ohne akute Beschwerden."
    },
    "steps": {
      "title": "Ablauf der kosmetischen Zahnaufhellung",
      "items": [
        {
          "title": "Schritt 1 – Persönliche Beratung",
          "desc": "Besprechung Ihrer Wünsche, Aufklärung über Ablauf und mögliche Ergebnisse."
        },
        {
          "title": "Schritt 2 – Vorbereitung",
          "desc": "Sichtprüfung der Zähne und Vorbereitung der Zahnoberflächen."
        },
        {
          "title": "Schritt 3 – Zahnbleaching",
          "desc": "Schonende Anwendung der kosmetischen Bleaching-Methode unter professioneller Aufsicht."
        },
        {
          "title": "Schritt 4 – Abschluss & Pflegehinweise",
          "desc": "Empfehlungen zur Zahnpflege und zum Erhalt des Ergebnisses."
        }
      ]
    },
    "benefits": {
      "title": "Kosmetisch, schonend & transparent",
      "items": [
        "Keine medizinischen Heilversprechen",
        "Schonende Anwendung mit geprüften Produkten",
        "Klare & ehrliche Aufklärung",
        "Individuelle Einschätzung vor jeder Behandlung"
      ]
    },
    "additionalSection": {
      "title": "Sicherheit und Verantwortung",
      "paragraphs": [
        "Wir verwenden ausschließlich zugelassene kosmetische Produkte und arbeiten nach strengen Hygiene- und Sicherheitsstandards. Die Haltbarkeit ist individuell und abhängig von Lebensstil und Zahnpflege."
      ]
    },
    "availability": {
      "title": "Im Studio & auf Anfrage mobil",
      "description": "Das kosmetische Zahnbleaching bieten wir primär im Studio an. In speziellen Fällen mobil."
    },
    "faq": [
      {
        "q": "Ist Zahnbleaching schmerzhaft?",
        "a": "In der Regel wird die Behandlung als angenehm empfunden."
      },
      {
        "q": "Wie lange hält das Ergebnis?",
        "a": "Das Ergebnis ist individuell und abhängig von Lebensstil und Zahnpflege."
      },
      {
        "q": "Ist Zahnbleaching medizinisch?",
        "a": "Nein, es handelt sich um eine rein kosmetische Anwendung."
      },
      {
        "q": "Gibt es Einschränkungen nach der Behandlung?",
        "a": "Bestimmte stark färbende Nahrungsmittel sollten kurzfristig gemieden werden."
      }
    ],
    "cta": {
      "title": "Bereit für ein helleres Lächeln?",
      "description": "Lassen Sie sich persönlich beraten und erfahren Sie, ob kosmetisches Zahnbleaching für Sie geeignet ist."
    }
  },
  {
    "slug": "mobiler-service-zuhause",
    "heroTitle": "Mobiler Beauty-Service zu Hause – Komfort & Pflege in Ihrer vertrauten Umgebung",
    "heroDescription": "Professionelle Beauty- und Pflegebehandlungen direkt bei Ihnen zu Hause – ohne Anfahrt, ohne Stress, mit voller Aufmerksamkeit.",
    "mainSection": {
      "title": "Kosmetische Behandlungen dort, wo Sie sich am wohlsten fühlen",
      "paragraphs": [
        "Der mobile Beauty-Service zu Hause richtet sich an Kundinnen, die professionelle kosmetische Behandlungen in privater Atmosphäre genießen möchten. Anstatt ein Studio aufzusuchen, kommt SKINDAS direkt zu Ihnen – mit professioneller Ausstattung, hochwertigen Produkten und ausreichend Zeit für Ihre individuellen Bedürfnisse.",
        "Diese Form der Behandlung bietet maximale Flexibilität, Diskretion und Komfort."
      ]
    },
    "suitableFor": {
      "title": "Individuelle Pflege für unterschiedliche Lebenssituationen",
      "items": [
        "Für Kundinnen mit eingeschränkter Mobilität",
        "Für Seniorinnen, die Behandlungen zu Hause bevorzugen",
        "Für vielbeschäftigte Personen mit wenig Zeit",
        "Für Kundinnen, die Wert auf Privatsphäre legen",
        "Für regelmäßige Pflege ohne Studio-Besuch"
      ],
      "footerText": "Jede Behandlung wird an Ihre persönliche Situation angepasst."
    },
    "steps": {
      "title": "Ablauf Ihres mobilen Beauty-Termins",
      "items": [
        {
          "title": "Schritt 1 – Persönliche Beratung",
          "desc": "Kurzes Gespräch zu Ihren Wünschen, Bedürfnissen und Haut- bzw. Pflegesituation."
        },
        {
          "title": "Schritt 2 – Vorbereitung vor Ort",
          "desc": "Professionelle Vorbereitung des Arbeitsplatzes unter hygienischen Bedingungen."
        },
        {
          "title": "Schritt 3 – Durchführung",
          "desc": "Ruhige, respektvolle und individuell abgestimmte Behandlung in Ihrer privaten Umgebung."
        },
        {
          "title": "Schritt 4 – Nachpflege",
          "desc": "Entspannte Pflegehinweise und Terminabstimmung vor Ort."
        }
      ]
    },
    "benefits": {
      "title": "Professionelle Standards auch außerhalb des Studios",
      "items": [
        "Sauberkeit & Hygiene durch vorbereitete Ausstattung",
        "Diskretion & Respekt",
        "Sanfte Behandlungen in vertrauter Umgebung",
        "Zuverlässige Terminplanung"
      ]
    },
    "additionalSection": {
      "title": "Das bringen wir mit",
      "paragraphs": [
        "Alle Geräte, Materialien und Produkte werden von uns sorgfältig vorbereitet, desinfiziert und hygienisch transportiert. Alles, was wir von Ihnen benötigen, ist eine saubere, ruhige Umgebung mit Sitz- oder Liegefläche."
      ]
    },
    "availability": {
      "title": "Regional verfügbar",
      "description": "Der Service ist je nach Region und Verfügbarkeit buchbar. Einsatzgebiete werden kontinuierlich erweitert."
    },
    "faq": [
      {
        "q": "Welche Voraussetzungen sind zu Hause nötig?",
        "a": "Eine ruhige, saubere Umgebung mit Sitz- oder Liegefläche ist ausreichend."
      },
      {
        "q": "Wie lange dauert ein mobiler Termin?",
        "a": "Die Dauer richtet sich nach der gebuchten Behandlung plus etwas Rüstzeit."
      },
      {
        "q": "Sind mobile Behandlungen genauso professionell wie im Studio?",
        "a": "Ja, alle Anwendungen erfolgen mit professioneller Ausstattung und Fachkenntnis."
      },
      {
        "q": "Kann ich regelmäßige Termine buchen?",
        "a": "Ja, wiederkehrende Pflegeintervalle sind problemlos möglich."
      }
    ],
    "cta": {
      "title": "Möchten Sie professionelle Beauty-Pflege bequem zu Hause genießen?",
      "description": "Lassen Sie sich persönlich beraten und vereinbaren Sie Ihren mobilen Beauty-Termin bei Ihnen zu Hause."
    }
  },
  {
    "slug": "pflegeheime",
    "heroTitle": "Mobiler Beauty-Service im Pflegeheim – Würde, Pflege & Wohlbefinden",
    "heroDescription": "Sanfte kosmetische Behandlungen direkt im Pflegeheim – für mehr Wohlbefinden, Selbstwertgefühl und persönliche Zuwendung.",
    "mainSection": {
      "title": "Kosmetische Pflege angepasst an besondere Bedürfnisse",
      "paragraphs": [
        "Der mobile Beauty-Service im Pflegeheim richtet sich an Bewohnerinnen, die kosmetische Pflege in vertrauter Umgebung erhalten möchten. SKINDAS kommt direkt in die Einrichtung und bietet schonende, respektvolle Behandlungen, die auf die individuellen Bedürfnisse älterer oder pflegebedürftiger Menschen abgestimmt sind.",
        "Dabei steht nicht nur das äußere Erscheinungsbild im Vordergrund, sondern auch das emotionale Wohlbefinden und die Würde des Einzelnen."
      ]
    },
    "suitableFor": {
      "title": "Pflege & Aufmerksamkeit für Bewohnerinnen im Pflegeheim",
      "items": [
        "Bewohnerinnen in stationären Pflegeeinrichtungen",
        "Seniorinnen mit eingeschränkter Mobilität",
        "Personen mit erhöhtem Bedürfnis nach Ruhe & Sicherheit",
        "Bewohnerinnen, die Wert auf ein gepflegtes Erscheinungsbild legen",
        "Einrichtungen, die ihr Betreuungsangebot erweitern möchten"
      ],
      "footerText": "Jede Behandlung erfolgt achtsam und ohne Zeitdruck."
    },
    "steps": {
      "title": "Strukturierter & respektvoller Ablauf",
      "items": [
        {
          "title": "Schritt 1 – Abstimmung",
          "desc": "Planung, Terminierung und Klärung organisatorischer Abläufe mit der Einrichtung oder Angehörigen."
        },
        {
          "title": "Schritt 2 – Individuelle Beratung",
          "desc": "Kurzes, einfühlsames Gespräch mit der Bewohnerin vor Ort."
        },
        {
          "title": "Schritt 3 – Durchführung",
          "desc": "Ruhige, sanfte Behandlung mit besonderer Rücksicht auf körperliche Einschränkungen."
        },
        {
          "title": "Schritt 4 – Dokumentation",
          "desc": "Optional Empfehlungen für Pflegeintervalle oder Folgetermine zur Abstimmung mit dem Pflegepersonal."
        }
      ]
    },
    "benefits": {
      "title": "Höchste Standards auch im Pflegeumfeld",
      "items": [
        "Respekt & Würde",
        "Geduld & Einfühlungsvermögen",
        "Klare Kommunikation mit Pflegepersonal und Angehörigen",
        "Hygienisch einwandfreier Transport aller Arbeitsmaterialien"
      ]
    },
    "additionalSection": {
      "title": "Mehrwert für Bewohnerinnen & Einrichtungen",
      "paragraphs": [
        "Pflegeeinrichtungen profitieren von einem erweiterten Serviceangebot, das das Wohlbefinden der Bewohnerinnen stärkt und Angehörige entlastet. Regelmäßige Besuchsintervalle sind ebenso möglich wie individuelle Einzeltermine."
      ]
    },
    "availability": {
      "title": "Regional verfügbar",
      "description": "Gerne prüfen wir individuell die Möglichkeiten in den gewünschten Einrichtungen in der Region Krefeld & Umgebung."
    },
    "faq": [
      {
        "q": "Wer organisiert die Termine?",
        "a": "Die Terminplanung erfolgt in Absprache mit der Pflegeeinrichtung oder den Angehörigen."
      },
      {
        "q": "Sind die Behandlungen für gesundheitlich eingeschränkte Personen geeignet?",
        "a": "Ja, alle Anwendungen werden individuell angepasst und nur kosmetisch durchgeführt."
      },
      {
        "q": "Wie lange dauert eine Behandlung?",
        "a": "Die Dauer richtet sich nach Art und Umfang der Pflege und der tagesform."
      },
      {
        "q": "Sind regelmäßige Einsätze möglich?",
        "a": "Ja, regelmäßige Pflegeintervalle sind ausdrücklich erwünscht."
      }
    ],
    "cta": {
      "title": "Möchten Sie kosmetische Pflege direkt im Pflegeheim anbieten?",
      "description": "Kontaktieren Sie uns für eine persönliche Abstimmung und erfahren Sie, wie der Service umgesetzt werden kann."
    }
  },
  {
    "slug": "begleitservice",
    "heroTitle": "Begleitservice mit Abholung & Rückfahrt – Entspannung beginnt vor dem Termin",
    "heroDescription": "Wir holen Sie ab, begleiten Sie zu Ihrer Behandlung und bringen Sie sicher wieder nach Hause – diskret, komfortabel und zuverlässig.",
    "mainSection": {
      "title": "Mehr als ein Transport – ein Service für Ihr Wohlbefinden",
      "paragraphs": [
        "Der Begleitservice von SKINDAS wurde für Kundinnen entwickelt, die ihre Behandlung ohne organisatorischen Stress genießen möchten. Von der Abholung bis zur sicheren Rückfahrt übernehmen wir die komplette Begleitung – abgestimmt auf Ihre individuellen Bedürfnisse.",
        "Dieser Service eignet sich besonders für Kundinnen, die Wert auf Komfort, Sicherheit und persönliche Betreuung legen."
      ]
    },
    "suitableFor": {
      "title": "Unterstützung & Komfort für verschiedene Lebenssituationen",
      "items": [
        "Kundinnen ohne eigenes Transportmittel",
        "Seniorinnen oder Personen mit eingeschränkter Mobilität",
        "Kundinnen nach intensiven oder entspannenden Behandlungen",
        "Menschen, die eine entspannte An- & Abreise bevorzugen",
        "Termine außerhalb der üblichen Stoßzeiten"
      ],
      "footerText": "Der Service ist individuell planbar und diskret."
    },
    "steps": {
      "title": "Einfach, organisiert & stressfrei",
      "items": [
        {
          "title": "Schritt 1 – Terminvereinbarung",
          "desc": "Behandlung und Begleitservice werden gemeinsam vorab geplant."
        },
        {
          "title": "Schritt 2 – Abholung",
          "desc": "Wir holen Sie pünktlich an der vereinbarten Adresse ab."
        },
        {
          "title": "Schritt 3 – Begleitung",
          "desc": "Auf Wunsch begleiten wir Sie persönlich bis in den Behandlungsbereich."
        },
        {
          "title": "Schritt 4 – Rückfahrt",
          "desc": "Nach dem Termin bringen wir Sie sicher, entspannt und wohlbehalten zurück."
        }
      ]
    },
    "benefits": {
      "title": "Vertrauen steht an erster Stelle",
      "items": [
        "Zuverlässige Zeitplanung",
        "Freundliche, geschulte Begleitung",
        "Diskrete Abwicklung",
        "Individuelle Abstimmung auf Ihre Bedürfnisse"
      ]
    },
    "additionalSection": {
      "title": "Sicher & komfortabel ankommen",
      "paragraphs": [
        "Beim Begleitservice legen wir besonderen Wert auf Diskretion, Pünktlichkeit und respektvollen Umgang. Unsere Abläufe sind klar strukturiert, damit Sie sich jederzeit sicher und gut betreut fühlen."
      ]
    },
    "availability": {
      "title": "Regional auf Anfrage",
      "description": "Verfügbar in Verbindung mit einer gebuchten Leistung, abhängig von Standort und Entfernung."
    },
    "faq": [
      {
        "q": "Ist der Begleitservice verpflichtend?",
        "a": "Nein, der Service ist optional und kann individuell hinzugebucht werden."
      },
      {
        "q": "Kann der Begleitservice auch ohne Behandlung gebucht werden?",
        "a": "Nein, er ist ausschließlich in Verbindung mit einer SKINDAS-Behandlung verfügbar."
      },
      {
        "q": "Darf eine Begleitperson mitfahren?",
        "a": "Nach vorheriger Absprache ist dies organisatorisch meist möglich."
      },
      {
        "q": "Ist der Service auch für Pflegeeinrichtungen nutzbar?",
        "a": "Ja, insbesondere in Kombination mit unserem Service für Seniorinnen."
      }
    ],
    "cta": {
      "title": "Möchten Sie Ihren Termin ganz entspannt erleben?",
      "description": "Lassen Sie uns die Organisation übernehmen – von der Abholung bis zur Rückfahrt."
    }
  },
  {
    "slug": "regelmaessige-pflegebesuche",
    "heroTitle": "Regelmäßige Pflegebesuche – Kontinuität für Haut, Wohlbefinden & Vertrauen",
    "heroDescription": "Professionelle Pflege in festen Abständen – bei Ihnen zuhause, im Pflegeheim oder an einem vereinbarten Ort.",
    "mainSection": {
      "title": "Langfristige Betreuung statt Einzeltermine",
      "paragraphs": [
        "Regelmäßige Pflegebesuche bei SKINDAS bedeuten eine kontinuierliche Betreuung Ihrer Haut und Ihres Wohlbefindens. Anstatt einzelne Termine spontan zu buchen, profitieren Sie von einem festen Pflegekonzept mit abgestimmten Intervallen – individuell geplant und professionell umgesetzt.",
        "Dieser Service richtet sich an Kundinnen, die Wert auf Stabilität, persönliche Betreuung und nachhaltige Ergebnisse legen."
      ]
    },
    "suitableFor": {
      "title": "Ideal für langfristige Pflegebedürfnisse",
      "items": [
        "Kundinnen mit regelmäßigem kosmetischen Pflegebedarf",
        "Personen mit eingeschränkter Mobilität",
        "Seniorinnen oder Bewohnerinnen von Pflegeeinrichtungen",
        "Kundinnen, die feste Strukturen und vertraute Gesichter schätzen"
      ],
      "footerText": "Kontinuierliche Pflege fördert langfristig Wohlbefinden und Vertrauen."
    },
    "steps": {
      "title": "Ablauf der regelmäßigen Besuche",
      "items": [
        {
          "title": "Schritt 1 – Pflegeplan",
          "desc": "Zusammenstellung eines festen Pflegeplans im Abstand von 2, 4 oder 6 Wochen."
        },
        {
          "title": "Schritt 2 – Feste Termine",
          "desc": "Verlässliche, im Vorfeld abgestimmte Termine ohne erneuten Organisationsaufwand."
        },
        {
          "title": "Schritt 3 – Durchführung",
          "desc": "Professionelle, ruhige Umsetzung der abgestimmten Behandlungen vor Ort."
        },
        {
          "title": "Schritt 4 – Anpassung",
          "desc": "Wir passen die Pflegeprodukte bei jedem Besuch flexibel der aktuellen Hautsituation an."
        }
      ]
    },
    "benefits": {
      "title": "Vertrauen durch Konstanz",
      "items": [
        "Fester Rhythmus ohne administrativen Aufwand",
        "Kontinuität & Vertrauen",
        "Nachhaltige Verbesserung des Haut- & Wohlgefühls",
        "Persönliche, vertraute Betreuung"
      ]
    },
    "additionalSection": {
      "title": "Planbarkeit für Sie & Ihre Angehörigen",
      "paragraphs": [
        "Gerade für Angehörige oder Betreuer ist die Buchung regelmäßiger Pflegebesuche eine Erleichterung. Wir kümmern uns verlässlich um die kosmetische Grundversorgung – ob frische Maniküre, Haarpflege oder sanfte Gesichtsbehandlung."
      ]
    },
    "availability": {
      "title": "Verfügbarkeit",
      "description": "Auf Anfrage in der Region. Intervall und Umfang werden individuell vereinbart."
    },
    "faq": [
      {
        "q": "Wie oft finden die Pflegebesuche statt?",
        "a": "Abstände werden individuell festgelegt, z. B. alle 2, 4 oder 6 Wochen."
      },
      {
        "q": "Kann das Pflegeprogramm gewechselt werden?",
        "a": "Ja, Leistungen können je nach Termin flexibel angepasst werden."
      },
      {
        "q": "Werden die Termine flexibel geplant?",
        "a": "Wir arbeiten meist mit festen Kalenderintervallen, um größtmögliche Planungssicherheit zu bieten."
      },
      {
        "q": "Kann man den Service auch monatlich abrechnen?",
        "a": "Ja, nach individueller Absprache bieten wir entsprechende Modelle an."
      }
    ],
    "cta": {
      "title": "Interesse an regelmäßiger, verlässlicher Pflege?",
      "description": "Kontaktieren Sie uns für ein unverbindliches Konzept zu regelmäßigen Pflegebesuchen."
    }
  }
];
