/**
 * Medical Research Resources Map – Data Layer
 * All dashboard content is driven from this single data source.
 */
const APP_DATA = Object.freeze({
  projectTitle: "Medical Research Resources Map",

  legend: [
    { label: "Free access", color: "#0cff27" },
    { label: "University access", color: "#ffda00" },
    { label: "Hospital access", color: "#ff0000" },
    { label: "VPN access via non-European server", color: "#0D47FF" },
  ],

  categories: [
    {
      name: "UNIVERSITÄTSBIBLIOTHEK",
      description: "Zentrale Einstiegspunkte der JKU.",
      cards: [
        {
          title: "JKU - Databases",
          color: "#ffda00",
          tooltip: "Einstiegsseite der JKU-UB. Hier findet man alle wissenschaftlichen Datenbanken, die von der Universität lizensiert wurden.",
          link: "https://dbis.ur.de/ubli"
        },
        {
          title: "JKU - Journals",
          color: "#ffda00",
          tooltip: "Einstiegsseite der JKU-UB. Hier findet man alle wissenschaftlichen Journals, die von der Universität lizensiert wurden.",
          link: "https://ezb.uni-regensburg.de/ezeit/fl.phtml?frames=&selected_colors%5B%5D=1&selected_colors%5B%5D=2&bibid=UBLI&selected_colors%5B%5D=4"
        }
      ]
    },
    {
      name: "LITERATURDATENBANKEN",
      description: "Globale Quellen für Fachartikel.",
      cards: [
        {
          title: "PubMed",
          color: "#0cff27",
          tooltip: "PubMed ist die weltweit bekannteste bibliographische Datenbank für biomedizinische Literatur, die durch ihre exzellente Indexierung mittels MeSH-Terms (Medical Subject Headings) eine hochpräzise, evidenzbasierte Recherche in über 40 Millionen Zitaten ermöglicht.",
          link: "https://pubmed.ncbi.nlm.nih.gov/"
        },
        {
          title: "Embase",
          color: "#ffda00",
          tooltip: "Zentrale biomedizinische und pharmakologische Literaturdatenbank (Elsevier) mit eigenem Emtree-Thesaurus. Methodisch unverzichtbare Ergänzung zu PubMed (besonders für europäische Fachzeitschriften, Pharmakologie und systematische Reviews).",
          link: "https://dbis.ur.de/UBLI/resources/205"
        },
        {
          title: "Google Scholar",
          color: "#0cff27",
          tooltip: "GOOGLE's Literaturdatenbank wissenschaftlicher Publikationen.",
          link: "https://scholar.google.de/"
        },
        {
          title: "BASE",
          color: "#0cff27",
          tooltip: "BASE umfasst knapp 500 Millionen Publikationen, darunter auch Bachelor- und Masterarbeiten, Dissertationen und Habilitationen; diese können zumeist im Volltext eingesehen werden.",
          link: "https://www.base-search.net/"
        },
        {
          title: "SCI / WebOfScience",
          color: "#ffda00",
          tooltip: "SCI / WebofScience stellt den Goldstandard in der Darstellung globaler Forschungszusammenhänge dar. Zitations-Mapping: Man kann sowohl die intellektuellen Vorläufer eines Artikels (References) als auch dessen nachfolgende Wirkung (Citations) lückenlos verfolgen. Strenge Selektionskriterien an die erfassten Zeitschriften (= Schutz vor Predatory Journals). Rasche Darstellung der Forschungsaktivitäten eines Landes, einer Institution oder eines bestimmten Forschers (= äußerst wertvoll zur Erkundung potentieller Famulatur-/ Arbeits-/ Forschungs-/ Ausbildungsmöglichkeiten).",
          link: "https://dbis.uni-regensburg.de/UBLI/resources/471?lang=de"
        },
        {
          title: "OpenAlex",
          color: "#0cff27",
          tooltip: "Literaturdatenbank einer kanadischen Non-ProfitOrganisation (OurResearch) – benannt nach der Bibliothek von Alexandria. Versuch einer kostenlosen Alternative zum WebOfScience. Die gesamte Datenbank ist Open Source. Die Quellen werden automatisiert erfasst – die inhaltliche Kuratierung ist weniger streng als beim WebOfScience. Sehr umfangreich, aktuell: 474 Mill. Einträge.",
          link: "https://openalex.org/"
        },
        {
          title: "Semantic Scholar",
          color: "#0cff27",
          tooltip: "Literaturdatenbank, die es ermöglicht, high Influencial Citations rasch zu lokalisieren. Author Influence Map: Zeigt an, welche Forscher besonders häufig zitiert wurden und von wem eigene Arbeiten zitiert wurden. Too Long – Didn't Read (TDLR): 1-Satz Zusammenfassungen eines ganzen Artikels.",
          link: "https://www.semanticscholar.org/"
        },
        {
          title: "medRxiv",
          color: "#0cff27",
          tooltip: "Zentraler Preprint-Server für klinische Medizin und Gesundheitswissenschaften (betrieben von Cold Spring Harbor, BMJ und Yale). ACHTUNG: Enthält ausschließlich vorläufige Forschungsberichte (Preprints), die noch KEINEM Peer-Review unterzogen wurden. Dürfen nicht als gesicherte klinische Handlungsanleitung oder Basis für Therapieentscheidungen herangezogen werden.",
          link: "https://www.medrxiv.org/"
        }
      ]
    },
    {
      name: "POINT-OF-CARE-SYSTEME & GUIDELINES",
      description: "Klinisches Wissen & Studien.",
      cards: [
        {
          title: "UpToDate",
          color: "#ff0000",
          tooltip: "Medizinisches Wissen, aufbereitet durch die weltbesten Experten. Alle Autoren müssen selbst Arzt sein und sie müssen zu den weltweit anerkanntesten Experten ihres Fachgebietes zählen. Unübertroffen in der Qualität! Nahezu jede Klinik bietet einen UpToDate-Zugang an.",
          link: "https://www.uptodate.com/"
        },
        {
          title: "Cochrane Library",
          color: "#0cff27",
          tooltip: "Weltweiter Goldstandard für evidenzbasierte Medizin (EBM). Beinhaltet hochqualitative systematische Reviews und Metaanalysen (Cochrane Database of Systematic Reviews) sowie kontrollierte Studien (CENTRAL). In Österreich über die Nationallizenz frei zugänglich.",
          link: "https://www.cochranelibrary.com/"
        },
        {
          title: "AWMF",
          color: "#0cff27",
          tooltip: "Sammlung hunderter Leitlinien der wissenschaftlich-medizinischen Fachgesellschaften. Evidenzgrade von S1 (Handlungsempfehlung/Konsens) bis S3 (höchste Qualitätsstufe: evidenz- und konsensbasiert).",
          link: "https://register.awmf.org/de/leitlinien"
        },
        {
          title: "ClinicalTrials.gov",
          color: "#0cff27",
          tooltip: "Zusammenstellung US-amerikanischer und internationaler klinischer Studien. Weltweit bedeutendste Studiendatenbank. Kostenlos zugängliches Repository nahezu aller relevanten Studien. Die NCT-Number [Formatbeispiel: NCT07204782] wird zumeist auch in den Publikationen angeführt, die eine bestimmte Studie besprechen.",
          link: "https://clinicaltrials.gov/"
        },
        {
          title: "PROSPERO",
          color: "#0cff27",
          tooltip: "Internationales prospektives Register für systematische Reviews und Metaanalysen (NIHR / University of York). Das zentrale Pendant zu ClinicalTrials.gov: Protokolle sollten vor Beginn eines systematischen Reviews hier registriert werden, um Transparenz zu sichern und Doppelarbeit zu vermeiden.",
          link: "https://www.crd.york.ac.uk/prospero/"
        },
        {
          title: "OpenEvidence",
          color: "#0D47FF",
          tooltip: "Hochqualitatives LLM unter Verwendung von RAG (Retrieval-Augmented Generation). Kostenloses, exzellentes und bisher medizinisch-wissenschaftlich unübertroffenes LLM. Entwickelt von Forschern aus Harvard, Stanford, MIT, … Zugriff auf erstklassige Wissensquellen wie NEJM, JAMA, NCCN, Cochrane. In Europa nur mittels eines VPN-Zuganges erreichbar, der einen nicht-europäischen Server verwendet.",
          link: "https://www.openevidence.com/"
        }
      ]
    },
    {
      name: "ARTIFICIAL INTELLIGENCE",
      description: "LLMs & Diagnosesysteme.",
      cards: [
        {
          title: "GEMINI",
          color: "#0cff27",
          tooltip: "GOOGLE's multimodales LLM-Modell, das Texte, Bilder, Videos und Code verarbeiten kann. Besonders wertvoll für wissenschaftliche Arbeiten ist die integrierte Option 'Deep Research': Sie erstellt zunächst einen anpassbaren Recherche-Plan, durchsucht anschließend selbstständig zahlreiche Quellen und liefert strukturierte Forschungsberichte mit Quellenangaben (inkl. direktem Google-Docs-Export).",
          link: "https://gemini.google.com/"
        },
        {
          title: "NotebookLM",
          color: "#0cff27",
          tooltip: "GEMINI mit der Möglichkeit der Analyse selbst definierter Wissensquellen (RAG-Technologie [Retrieval-Augmented-Generation]). Es analysiert die angebotenen Quellen und erstellt auf Wunsch Zusammenfassungen auch in Form von Podcasts, Mindmaps, Videos, Tabellen, Lern-Karteikarten, usw. Revolutioniert den Umgang mit Wissen.",
          link: "https://notebooklm.google/"
        },
        {
          title: "ChatGPT",
          color: "#0cff27",
          tooltip: "Multimodales Flaggschiff-LLM von OpenAI mit starken Reasoning- und Datenanalyse-Fähigkeiten. Besonders wertvoll für die medizinische Literaturarbeit ist die Option 'Deep Research': ein agentenbasierter Modus, der mehrstufig selbstständig zahlreiche Quellen durchsucht, Volltexte auswertet und daraus strukturierte Forschungsberichte mit Quellenangaben erstellt.",
          link: "https://chatgpt.com/"
        },
        {
          title: "DeepSeek",
          color: "#0cff27",
          tooltip: "Chinesisches LLM-Modell mit ausgeprägten Fähigkeiten im logischen Denken (Reasoning) sowie bei Programmieraufgaben.",
          link: "https://www.deepseek.com/en/"
        },
        {
          title: "Claude",
          color: "#0cff27",
          tooltip: "Leistungsstarkes LLM von Anthropic mit Schwerpunkt auf KI-Sicherheit und Interpretierbarkeit.",
          link: "https://claude.ai/"
        },
        {
          title: "Perplexity",
          color: "#0cff27",
          tooltip: "Amerikanisches LLM, mit Schwerpunkt auf Transparenz und Faktenorientierung.",
          link: "https://www.perplexity.ai/"
        },
        {
          title: "Consensus",
          color: "#0cff27",
          tooltip: "KI-gestützte Suchmaschine speziell für peer-reviewed wissenschaftliche Literatur (u. a. aus PubMed und Semantic Scholar). Extrahiert gezielt Studienergebnisse und zeigt den wissenschaftlichen Konsens zu konkreten Forschungsfragen direkt mit Quellenangaben.",
          link: "https://consensus.app/"
        },
        {
          title: "DeepRare",
          color: "#0cff27",
          tooltip: "DeepRare ist ein KI-gestütztes Multi-Agenten-System zur Diagnose von Rare Diseases. Es nutzt LLMs und hat in Tests menschliche Experten in seiner Diagnosegenauigkeit übertroffen.",
          link: "https://deeprare.onexai.com.cn/"
        }
      ]
    },
    {
      name: "AI KNOWLEDGE GRAPH TOOLS",
      description: "Visualisierung von Forschung.",
      cards: [
        {
          title: "Open Knowledge Maps",
          color: "#0cff27",
          tooltip: "Open Knowledge Maps strukturiert wissenschaftliche Inhalte aus PubMed und BASE zu Knowledge Maps. Zusammenhänge zwischen Forschungsarbeiten werden auf diese Weise visualisiert.",
          link: "https://openknowledgemaps.org/"
        },
        {
          title: "Connected Papers",
          color: "#0cff27",
          tooltip: "Connected Papers ist ein Literatur-Mapping-Tool, das auf der Basis eines Startartikels graphisch Zusammenhänge zu ähnlichen wissenschaftlichen Publikationen aufzeigt.",
          link: "https://www.connectedpapers.com/"
        },
        {
          title: "INCITEFUL Academic",
          color: "#0cff27",
          tooltip: "Inciteful Academic nutzt Zitationsnetzwerke und Graph-Analysen, um ausgehend von Startartikeln relevante wissenschaftliche Literatur, Querverbindungen und Schlüsselarbeiten interaktiv zu visualisieren.",
          link: "https://incitefulmed.com/academic/"
        }
      ]
    },
    {
      name: "LITERATURVERWALTUNG",
      description: "Organisation & Zitate.",
      cards: [
        {
          title: "Zotero",
          color: "#0cff27",
          tooltip: "Zotero ist ein kostenloses Open-Source - Programm zum Sammeln, Zitieren und Verwalten wissenschaftlicher Literatur.",
          link: "https://www.zotero.org/"
        },
        {
          title: "Mendeley",
          color: "#0cff27",
          tooltip: "Kostenloses Literaturverwaltungsprogramm mit stark ausgeprägtem Community-Charakter. Zusammenarbeit innerhalb einer Arbeitsgruppe möglich.",
          link: "https://www.mendeley.com/"
        },
        {
          title: "Citavi",
          color: "#ffda00",
          tooltip: "Umfassende Software zur Literaturverwaltung und Wissensorganisation (JKU Campuslizenz).",
          link: "https://www.jku.at/bibliothek/recherche/literaturverwaltung/citavi/"
        }
      ]
    },
    {
      name: "MASTERARBEIT",
      description: "Leitfäden & Richtlinien.",
      cards: [
        {
          title: "Allgemeine Prinzipien",
          color: "#0cff27",
          tooltip: "Allgemeines zum Verfassen einer medizinischen Masterarbeit.",
          link: "https://www.scribbr.at/category/masterarbeit-at/"
        },
        {
          title: "Wissenschaftlicher Schreibstil",
          color: "#0cff27",
          tooltip: "Kennzeichen eines guten wissenschaftlichen Schreibstiles.",
          link: "https://ghostwriter-berlin.com/2024/01/10/wissenschaftlicher-schreibstil/"
        },
        {
          title: "Academic Phrasebank",
          color: "#0cff27",
          tooltip: "Umfassende Sammlung akademischer Formulierungen der University of Manchester für guten englischen wissenschaftlichen Schreibstil – gegliedert nach Abschnitten (Introduction, Methods, Results, Discussion) und Sprachfunktionen.",
          link: "https://www.phrasebank.manchester.ac.uk/"
        },
        {
          title: "Research Question (RQ)",
          color: "#0cff27",
          tooltip: "Die Research Question (RQ) als zentraler Ausgangspunkt der Masterarbeit.",
          link: "https://www.scribbr.at/anfang-abschlussarbeit-at/forschungsfrage-formulieren/"
        },
        {
          title: "Methodology",
          color: "#0cff27",
          tooltip: "Informationen über die Abfassung des Methodenteils der Arbeit und Ziele des Methodenteils.",
          link: "https://www.kolabtree.com/blog/de/how-to-write-the-methods-section-of-your-research-paper/"
        },
        {
          title: "EQUATOR Network",
          color: "#0cff27",
          tooltip: "Zentrales internationales Dachportal für medizinische Reporting-Guidelines. Unerlässlich für die Methodik wissenschaftlicher Arbeiten (PRISMA für Reviews, CONSORT für Studien, STROBE für Beobachtungsstudien, CARE für Fallberichte).",
          link: "https://www.equator-network.org/"
        },
        {
          title: "CEBM Critical Appraisal",
          color: "#0cff27",
          tooltip: "Strukturierte Checklisten des Centre for Evidence-Based Medicine (University of Oxford) zur kritischen Bewertung wissenschaftlicher Studien (Risk of Bias, interne und externe Validität) – das zentrale Gegenstück zu den Reporting-Guidelines des EQUATOR Network.",
          link: "https://www.cebm.ox.ac.uk/resources/ebm-tools/critical-appraisal-tools"
        },
        {
          title: "JKU-Richtlinie",
          color: "#0cff27",
          tooltip: "Offizielle Richtlinie der JKU über die Abfassung einer Masterarbeit, Zentrum für Medizinische Lehre (ZML).",
          link: "https://www.jku.at/fileadmin/gruppen/381/PAS/Abschlussarbeiten/Masterarbeit/20250925_Richtlinie_Masterarbeiten_WS2025_end.pdf"
        }
      ]
    }
  ]
});
