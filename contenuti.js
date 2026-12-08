/* ============================================================
   CONTENUTI DEL SITO — questo è l'unico file da modificare
   per cambiare i testi.

   Regole semplici:
   - Ogni testo ha due versioni: it (italiano) ed en (inglese).
   - Le parti tra [parentesi quadre] sono segnaposto: sul sito
     appaiono tratteggiate, così vedi subito cosa manca.
   - Non cancellare virgole, virgolette o parentesi graffe:
     cambia solo le parole tra virgolette.
   ============================================================ */

window.CONTENUTI = {

  /* ---------- Dati generali ---------- */
  nome: "Luca Elia",
  foto: "foto-luca.jpg",
  email: "luca.elia60@gmail.com",
  linkedin: "https://www.linkedin.com/in/luca-elia100/",
  cv: {
    it: "CV_Luca_Elia_ITA.pdf",
    en: "CV_Luca_Elia_ENG.pdf"
  },

  /* ---------- Testi dell'interfaccia ---------- */
  ui: {
    menu: {
      chi:        { it: "Chi sono",            en: "About" },
      formazione: { it: "Formazione",          en: "Education" },
      esperienze: { it: "Esperienze",          en: "Experience" },
      progetti:   { it: "Progetti",            en: "Projects" },
      competenze: { it: "Competenze",          en: "Skills" },
      oltre:      { it: "Fuori dall'ufficio",  en: "Off the clock" },
      contatti:   { it: "Contatti",            en: "Contact" }
    },
    apriMenu:            { it: "Apri il menu",                     en: "Open menu" },
    chiudiMenu:          { it: "Chiudi il menu",                   en: "Close menu" },
    scaricaCv:           { it: "Scarica il CV",                    en: "Download CV" },
    scrivimi:            { it: "Scrivimi",                         en: "Get in touch" },
    toccaTappa:          { it: "Tocca una tappa per leggerne la storia.", en: "Tap a stop to read its story." },
    prossimaTappa:       { it: "Prossima tappa",                   en: "Next stop" },
    eventoSpeciale:      { it: "Evento speciale",                  en: "A special day" },
    competenzeSviluppate:{ it: "Competenze sviluppate",            en: "Skills developed" },
    sviluppataIn:        { it: "Sviluppata in",                    en: "Developed at" },
    inCorso:             { it: "In corso",                         en: "In progress" },
    tesi:                { it: "Tesi",                             en: "Thesis" },
    corsi:               { it: "Corsi principali",                 en: "Key courses" },
    certificazioni:      { it: "Corsi e certificazioni",           en: "Courses and certifications" },
    indirizzo:           { it: "Indirizzo",                        en: "Specialisation" },
    vediProgetto:        { it: "Vedi il progetto",                 en: "View project" },
    scriviEmail:         { it: "Scrivimi un'email",                en: "Send me an email" },
    profiloLinkedin:     { it: "Profilo LinkedIn",                 en: "LinkedIn profile" },
    cvItaliano:          { it: "CV in italiano",                   en: "CV in Italian" },
    cvInglese:           { it: "CV in inglese",                    en: "CV in English" },
    fotoMancante:        { it: "Foto in arrivo",                   en: "Photo coming soon" }
  },

  /* ---------- Presentazione (parte iniziale) ---------- */
  presentazione: {
    motto: { it: "", en: "" },
    testo: {
      it: "Ingegnere, con una laurea triennale in Aerospaziale e una magistrale in Gestionale. Lavoro tra finanza e strategia, a stretto contatto con il CFO e l'Head of Strategy. Mi appassionano l'innovazione, l'imprenditorialità e il mondo delle startup.",
      en: "An engineer with a bachelor's in Aerospace and a master's in Management Engineering. I work across finance and strategy, alongside the CFO and the Head of Strategy. I'm passionate about innovation, entrepreneurship and startups."
    },
    chiusura: {
      it: "Cerco di trasformare in endecasillabi la prosa quotidiana",
      en: "I try to turn everyday prose into verse"
    }
  },

  /* ---------- Titoli e citazioni delle sezioni ---------- */
  sezioni: {
    formazione: { titolo: { it: "Formazione", en: "Education" },
                  citazione: { it: "", en: "" } },
    esperienze: { titolo: { it: "Esperienze", en: "Experience" },
                  citazione: { it: "", en: "" } },
    progetti:   { titolo: { it: "Progetti", en: "Projects" },
                  citazione: { it: "", en: "" } },
    competenze: { titolo: { it: "Competenze", en: "Skills" },
                  citazione: { it: "", en: "" } },
    oltre:      { titolo: { it: "Fuori dall'ufficio", en: "Off the clock" },
                  sottotitolo: { it: "Quello che mi muove", en: "What drives me" },
                  citazione: { it: "", en: "" } },
    contatti:   { titolo: { it: "Contatti", en: "Contact" },
                  citazione: { it: "", en: "" },
                  testo: { it: "", en: "" } }
  },

  /* ---------- Roadmap (la curva che sale) ----------
     tipo: "studio", "lavoro", "attuale", "speciale", "prossima"
     vaiA: l'id della scheda a cui porta il clic                  */
  roadmap: [
    { anno: "2019", luogo: "Politecnico di Milano", ruolo: { it: "BSc Ingegneria aerospaziale", en: "BSc Aerospace Engineering" }, tipo: "studio", vaiA: "form-bsc" },
    { anno: "2023", luogo: "JEMP", ruolo: { it: "Head of Sales & Strategy", en: "Head of Sales & Strategy" }, tipo: "lavoro", vaiA: "esp-jemp" },
    { anno: "2024", luogo: "Politecnico di Milano", ruolo: { it: "MSc Management Engineering", en: "MSc Management Engineering" }, tipo: "studio", vaiA: "form-msc" },
    { anno: "2024", luogo: { it: "BTH, Svezia", en: "BTH, Sweden" }, ruolo: { it: "Erasmus Exchange", en: "Erasmus Exchange" }, tipo: "studio", vaiA: "form-erasmus" },
    { anno: "2025", tipo: "speciale", vaiA: "evento-speciale" },
    { anno: "2025", luogo: "OkioNetwork", ruolo: { it: "Business & Venture Analyst", en: "Business & Venture Analyst" }, tipo: "lavoro", vaiA: "esp-okio" },
    { anno: "2026", luogo: "MOVI S.p.A.", ruolo: { it: "Business Development Analyst", en: "Business Development Analyst" }, tipo: "attuale", vaiA: "esp-movi" },
    { tipo: "prossima", vaiA: "contatti" }
  ],

  /* ---------- Formazione ----------
     indirizzo: viene messo in evidenza nella scheda.
     lingua: la lingua in cui era il corso di studi.
     competenze: id dalla lista "competenze" (come per le esperienze). */
  formazione: [
    {
      id: "form-msc",
      periodo: { it: "Mar 2024 – Ott 2025", en: "Mar 2024 – Oct 2025" },
      scuola: "Politecnico di Milano",
      lingua: { it: "Corso in inglese", en: "Taught in English" },
      titolo: { it: "MSc in Management Engineering", en: "MSc in Management Engineering" },
      indirizzo: { it: "Business Strategy and Transformation", en: "Business Strategy and Transformation" },
      tesi: { it: "Growth Strategies and Organizational Structures: a qualitative study", en: "Growth Strategies and Organizational Structures: a qualitative study" },
      corsi: { it: "Accounting, finance & control; Strategy & marketing; Business & industrial economics; Operations management; Strategic innovation; Digital business",
               en: "Accounting, finance & control; Strategy & marketing; Business & industrial economics; Operations management; Strategic innovation; Digital business" },
      competenze: []
    },
    {
      id: "form-erasmus",
      periodo: { it: "Set 2024 – Gen 2025", en: "Sep 2024 – Jan 2025" },
      scuola: { it: "Blekinge Tekniska Högskola, Svezia", en: "Blekinge Institute of Technology, Sweden" },
      lingua: { it: "Corso in inglese", en: "Taught in English" },
      titolo: { it: "Erasmus Exchange", en: "Erasmus Exchange" },
      indirizzo: { it: "Ingegneria industriale", en: "Industrial Engineering" },
      tesi: null,
      corsi: null,
      competenze: []
    },
    {
      id: "form-bsc",
      periodo: { it: "Set 2019 – Mar 2024", en: "Sep 2019 – Mar 2024" },
      scuola: "Politecnico di Milano",
      lingua: { it: "Corso in italiano", en: "Taught in Italian" },
      titolo: { it: "BSc in Ingegneria aerospaziale", en: "BSc in Aerospace Engineering" },
      indirizzo: null,
      tesi: { it: "Analisi del sistema di propulsione del Boeing 787-8 con motore Rolls-Royce Trent 1000A", en: "Analysis of the Boeing 787-8 propulsion system with the Rolls-Royce Trent 1000A engine" },
      corsi: { it: "Meccanica aerospaziale; Ingegneria elettronica ed elettrica; Termodinamica; Propulsione aerospaziale; Fluidodinamica; Tecnologie aerospaziali e materiali",
               en: "Aerospace mechanics; Electronic and electrical engineering; Thermodynamics; Aerospace propulsion; Fluid dynamics; Aerospace technologies and materials" },
      competenze: ["analisi-quantitativa", "pensiero-critico"]
    }
  ],

  /* ---------- Corsi e certificazioni (sottosezione di Formazione) ----------
     inCorso: true mostra l'etichetta "In corso"
     competenze: id dalla lista "competenze", come per le esperienze */
  certificazioni: [
    { nome: { it: "Flex Executive Programme in Venture Capital", en: "Flex Executive Programme in Venture Capital" },
      ente: { it: "Luiss Business School, in collaborazione con Zest", en: "Luiss Business School, in partnership with Zest" },
      data: { it: "Ott 2026 – Gen 2027", en: "Oct 2026 – Jan 2027" },
      inCorso: false,
      competenze: ["venture-capital", "valutazione-startup", "term-sheet", "cap-table"] },
    { nome: { it: "Private Equity and Venture Capital", en: "Private Equity and Venture Capital" },
      ente: { it: "Università Bocconi, Coursera", en: "Bocconi University, Coursera" },
      data: { it: "Gen 2026", en: "Jan 2026" },
      inCorso: false,
      competenze: ["private-equity", "venture-capital"] },
    { nome: { it: "Financial Modeling & Valuation Analyst (FMVA®)", en: "Financial Modeling & Valuation Analyst (FMVA®)" },
      ente: { it: "Corporate Finance Institute", en: "Corporate Finance Institute" },
      data: { it: "Da apr 2026", en: "Since Apr 2026" },
      inCorso: true,
      competenze: ["financial-modeling", "dcf", "analisi-bilancio", "excel"] }
  ],

  /* ---------- Esperienze ----------
     competenze: elenco di id presi dalla lista "competenze" più sotto.
     Così la stessa competenza compare qui E nella sezione Competenze. */
  esperienze: [
    {
      id: "esp-movi",
      periodo: { it: "Apr 2026 – oggi", en: "Apr 2026 – present" },
      azienda: "MOVI S.p.A.",
      ruolo: "Business Development Analyst",
      intro: {
        it: "Ricopro un ruolo ibrido, diviso a metà tra controllo di gestione e business development.",
        en: "I hold a hybrid role, split evenly between management control and business development."
      },
      punti: {
        it: [
          "Curo budget e forecast, analizzo gli scostamenti dal budget, seguo le chiusure di bilancio e preparo il reporting periodico per il management.",
          "Lavoro in modo trasversale con i team Finance, Sales e Product e direttamente con i direttori di divisione, dal monitoraggio quotidiano delle performance alle iniziative di trasformazione strategica.",
          "Affianco il CFO in due diligence, analisi degli investimenti, valutazione di startup e nelle operazioni di M&A.",
          "Sviluppo business plan e analisi economico-finanziarie per valutare opportunità di crescita e l'ingresso in nuovi mercati.",
          "Costruisco modelli quantitativi per market sizing, stima dei ricavi e previsioni di vendita (Monte Carlo, Beta-PERT, analisi di sensibilità)."
        ],
        en: [
          "I manage budgeting and forecasting, analyse variances against budget, follow the financial closing process and prepare periodic reporting for management.",
          "I work across the Finance, Sales and Product teams and directly with division directors, from daily performance monitoring to strategic transformation initiatives.",
          "I support the CFO with due diligence, investment analysis, startup valuation and M&A deals.",
          "I develop business plans and financial analyses to assess growth opportunities and entry into new markets.",
          "I build quantitative models for market sizing, revenue estimates and sales forecasts (Monte Carlo, Beta-PERT, sensitivity analysis)."
        ]
      },
      competenze: ["budget-forecast", "reporting", "due-diligence", "valutazione-startup", "business-plan", "financial-modeling", "market-sizing", "forecasting"]
    },
    {
      id: "esp-okio",
      periodo: { it: "Set 2025 – Mar 2026", en: "Sep 2025 – Mar 2026" },
      azienda: "OkioNetwork",
      ruolo: "Business & Venture Analyst",
      intro: {
        it: "Ho lavorato in team su due progetti per due aziende clienti, unendo consulenza strategica, analisi finanziaria e venture building con un approccio strutturato e quantitativo.",
        en: "I worked in a team on two projects for two client companies, combining strategy consulting, financial analysis and venture building with a structured, quantitative approach."
      },
      punti: {
        it: [
          "Per una startup del settore dei droni ho contribuito a definire il business model: ricerca di mercato, mappatura di clienti e fornitori e scelta del revenue model.",
          "Per un'azienda italiana leader nel beverage ho contribuito ad analizzare il modello produttivo in private label, per individuare margini di efficienza nella gestione della produzione e delle scorte."
        ],
        en: [
          "For a drone startup, I helped define the business model: market research, mapping of customers and suppliers, and choice of the revenue model.",
          "For a leading Italian beverage company, I helped analyse the private-label production model to identify efficiency gains in production and inventory management."
        ]
      },
      competenze: ["consulenza-strategica", "venture-building", "business-model", "ricerche-mercato", "efficienza-operativa"]
    },
    {
      id: "esp-jemp",
      periodo: { it: "Mar 2023 – Set 2023", en: "Mar 2023 – Sep 2023" },
      azienda: "JEMP",
      ruolo: "Head of Sales & Strategy Consultant",
      intro: {
        it: "JEMP è la Junior Enterprise del Politecnico di Milano: offre servizi di consulenza a startup e PMI e collabora con PoliHub, l'incubatore di startup del Politecnico.",
        en: "JEMP is the Junior Enterprise of Politecnico di Milano: it provides consulting services to startups and SMEs and works with PoliHub, the Politecnico's startup incubator."
      },
      punti: {
        it: [
          "Ho realizzato progetti di consulenza per startup e PMI: business model, business plan, analisi di mercato e sviluppo di siti web.",
          "In parallelo sono diventato responsabile della divisione vendite: guidavo un team di 16 persone, assegnavo ruoli e obiettivi e preparavo i report da presentare al board.",
          "Seguivo la relazione con i clienti dal primo contatto alla chiusura del contratto, con attività di vendita attiva e passiva: partecipazione a eventi e ricerca di nuovi clienti, anche su LinkedIn."
        ],
        en: [
          "I delivered consulting projects for startups and SMEs: business models, business plans, market analysis and website development.",
          "In parallel, I became head of the sales division: I led a team of 16 people, assigned roles and objectives and prepared reports for the board.",
          "I managed client relationships from first contact to contract closing, through both outbound and inbound sales: attending events and prospecting new clients, including on LinkedIn."
        ]
      },
      competenze: ["business-model", "business-plan", "ricerche-mercato", "gestione-team", "vendita", "reporting"]
    }
  ],

  /* ---------- Progetti ---------- */
  progetti: [
    { id: "prog-ai",
      titolo: { it: "Agenti AI", en: "AI agents" },
      contesto: { it: "MOVI S.p.A.", en: "MOVI S.p.A." },
      periodo: { it: "2026", en: "2026" },
      testo: {
        it: "Ho progettato e sviluppato due agenti AI con Copilot Studio e Power Automate, trasformando processi manuali in flussi automatici.",
        en: "I designed and built two AI agents with Copilot Studio and Power Automate, turning manual processes into automated workflows."
      },
      punti: {
        it: [
          "Un agente per l'analisi dei bilanci e la valutazione degli investimenti.",
          "Un agente per il business development, a supporto della valutazione di nuove opportunità."
        ],
        en: [
          "An agent for financial statement analysis and investment appraisal.",
          "An agent for business development, supporting the assessment of new opportunities."
        ]
      },
      competenze: ["copilot-studio", "power-automate", "automazione-ai"],
      link: "" },
    { id: "prog-tesi",
      titolo: { it: "Growth Strategies and Organizational Structures: A qualitative study", en: "Growth Strategies and Organizational Structures: A qualitative study" },
      contesto: { it: "Tesi magistrale, Politecnico di Milano · relatore Angelo Cavallo", en: "Master's thesis, Politecnico di Milano · advisor Angelo Cavallo" },
      periodo: { it: "Ott 2025", en: "Oct 2025" },
      testo: {
        it: "Solo startup e scale-up possono crescere velocemente, o anche le aziende già affermate possono seguire la stessa rotta? Per capirlo ho intervistato Chief Growth Officer, Head of Growth e CEO di aziende che vanno dalle startup di 15 persone ai gruppi con oltre 10.000 dipendenti, alla ricerca degli schemi che funzionano.",
        en: "Can only startups and scale-ups grow fast, or can established companies follow the same path? To find out, I interviewed Chief Growth Officers, Heads of Growth and CEOs at companies ranging from 15-person startups to groups with over 10,000 employees, looking for the patterns that work."
      },
      punti: {
        it: [
          { testo: "Ho individuato quattro scelte che ogni azienda deve fare per organizzare la crescita:",
            sotto: [
              "chi la guida: il marketing o il prodotto;",
              "come è strutturata: un team centrale o persone distribuite nei vari team;",
              "a cosa punta: rafforzare il business attuale o aprirne di nuovi;",
              "dove guarda: dentro l'azienda o verso mercati e partner esterni."
            ] },
          { testo: "Combinando queste scelte emergono tre modelli ricorrenti:",
            sotto: [
              "Growth Efficiency Unit: un team centrale che rende più efficiente il business esistente;",
              "Experiments Hub: team diffusi nei prodotti che sperimentano di continuo;",
              "Business Expansion Task Force: un team centrale che porta l'azienda in nuovi mercati."
            ] }
        ],
        en: [
          { testo: "I identified four choices every company has to make to organise growth:",
            sotto: [
              "who leads it: marketing or product;",
              "how it is structured: a central team or people spread across teams;",
              "what it aims for: strengthening the current business or opening new ones;",
              "where it looks: inside the company or towards external markets and partners."
            ] },
          { testo: "Combining these choices, three recurring models emerge:",
            sotto: [
              "Growth Efficiency Unit: a central team that makes the existing business more efficient;",
              "Experiments Hub: teams embedded in products that experiment continuously;",
              "Business Expansion Task Force: a central team that takes the company into new markets."
            ] }
        ]
      },
      competenze: ["strategia-crescita", "design-organizzativo", "relazione-c-level"],
      link: "" },
    { id: "prog-europe",
      titolo: { it: "Around Europe in 365 Days", en: "Around Europe in 365 Days" },
      contesto: { it: "Collegio universitario Torrescalla, Milano", en: "Torrescalla university residence, Milan" },
      periodo: { it: "Mag 2021 – Mag 2022", en: "May 2021 – May 2022" },
      testo: {
        it: "Ho ideato un programma di scambio tra le residenze universitarie di merito europee della rete di Torrescalla: una settimana in un'altra città pagando solo il viaggio, con vitto e alloggio coperti dallo scambio reciproco dei posti. L'obiettivo era viaggiare e creare un network tra studenti delle migliori università europee.",
        en: "I designed an exchange programme between the European merit-based university residences in Torrescalla's network: a week in another city paying only for travel, with board and lodging covered by swapping places. The goal was to travel and build a network among students from Europe's leading universities."
      },
      competenze: ["imprenditorialita", "project-management", "networking"],
      link: "https://aroundeurope365.wordpress.com/" }
  ],

  /* ---------- Competenze ----------
     categorie: i gruppi della sezione Competenze.
     elenco: ogni competenza una sola volta, con la sua categoria. */
  categorie: [
    { id: "vc",        nome: { it: "Venture capital e M&A",      en: "Venture capital and M&A" } },
    { id: "finanza",   nome: { it: "Finanza e controllo",        en: "Finance and control" } },
    { id: "strategia", nome: { it: "Strategia e analisi",        en: "Strategy and analysis" } },
    { id: "persone",   nome: { it: "Persone e comunicazione",    en: "People and communication" } },
    { id: "strumenti", nome: { it: "Strumenti",                  en: "Tools" } },
    { id: "lingue",    nome: { it: "Lingue",                     en: "Languages" } }
  ],
  competenze: [
    { id: "venture-capital",          categoria: "vc",   nome: { it: "Venture capital",               en: "Venture capital" } },
    { id: "private-equity",           categoria: "vc",   nome: { it: "Private equity",                en: "Private equity" } },
    { id: "valutazione-startup",      categoria: "vc",   nome: { it: "Valutazione di startup",        en: "Startup valuation" } },
    { id: "due-diligence",            categoria: "vc",   nome: { it: "Due diligence M&A",             en: "M&A due diligence" } },
    { id: "term-sheet",               categoria: "vc",   nome: { it: "Term sheet",                    en: "Term sheets" } },
    { id: "cap-table",                categoria: "vc",   nome: { it: "Cap table",                     en: "Cap tables" } },
    { id: "business-plan",            categoria: "finanza",   nome: { it: "Business plan",                 en: "Business plans" } },
    { id: "financial-modeling",       categoria: "finanza",   nome: { it: "Financial modeling",            en: "Financial modeling" } },
    { id: "dcf",                      categoria: "finanza",   nome: { it: "Valutazione DCF",               en: "DCF valuation" } },
    { id: "analisi-bilancio",         categoria: "finanza",   nome: { it: "Analisi di bilancio",           en: "Financial statement analysis" } },
    { id: "budget-forecast",          categoria: "finanza",   nome: { it: "Budget e forecast",             en: "Budgeting and forecasting" } },
    { id: "consulenza-strategica",    categoria: "strategia", nome: { it: "Consulenza strategica",         en: "Strategy consulting" } },
    { id: "business-model",           categoria: "strategia", nome: { it: "Business model",                en: "Business model design" } },
    { id: "venture-building",         categoria: "strategia", nome: { it: "Venture building",              en: "Venture building" } },
    { id: "imprenditorialita",        categoria: "strategia", nome: { it: "Imprenditorialità",             en: "Entrepreneurship" } },
    { id: "strategia-crescita",       categoria: "strategia", nome: { it: "Strategie di crescita",          en: "Growth strategy" } },
    { id: "design-organizzativo",     categoria: "strategia", nome: { it: "Design organizzativo",           en: "Organisational design" } },
    { id: "ricerche-mercato",         categoria: "strategia", nome: { it: "Ricerche di mercato",           en: "Market research" } },
    { id: "market-sizing",            categoria: "strategia",     nome: { it: "Market sizing",                 en: "Market sizing" } },
    { id: "analisi-quantitativa",     categoria: "strategia",     nome: { it: "Analisi quantitativa",          en: "Quantitative analysis" } },
    { id: "forecasting",              categoria: "strategia",     nome: { it: "Previsioni di vendita",         en: "Sales forecasting" } },
    { id: "efficienza-operativa",     categoria: "strategia", nome: { it: "Efficienza operativa",          en: "Operational efficiency" } },
    { id: "pensiero-critico",         categoria: "persone",   nome: { it: "Pensiero critico",              en: "Critical thinking" } },
    { id: "vendita",                  categoria: "persone",   nome: { it: "Vendita e relazione con i clienti", en: "Sales and client relationships" } },
    { id: "project-management",       categoria: "persone",   nome: { it: "Project management",            en: "Project management" } },
    { id: "networking",               categoria: "persone",   nome: { it: "Networking internazionale",     en: "International networking" } },
    { id: "relazione-c-level",        categoria: "persone",   nome: { it: "Relazione con il C-level",       en: "C-level engagement" } },
    { id: "gestione-team",            categoria: "persone",   nome: { it: "Guida di team",                 en: "Team leadership" } },
    { id: "reporting",                categoria: "persone",   nome: { it: "Reporting per il management",   en: "Management reporting" } },
    { id: "excel",      categoria: "strumenti", nome: { it: "Excel",       en: "Excel" } },
    { id: "powerpoint", categoria: "strumenti", nome: { it: "PowerPoint",  en: "PowerPoint" } },
    { id: "python",     categoria: "strumenti", nome: { it: "Python",      en: "Python" } },
    { id: "matlab",     categoria: "strumenti", nome: { it: "MATLAB",      en: "MATLAB" } },
    { id: "copilot-studio",   categoria: "strumenti", nome: { it: "Copilot Studio",  en: "Copilot Studio" } },
    { id: "power-automate",   categoria: "strumenti", nome: { it: "Power Automate",  en: "Power Automate" } },
    { id: "automazione-ai",   categoria: "strumenti", nome: { it: "Automazione dei processi con AI", en: "AI process automation" } },
    { id: "italiano",   categoria: "lingue",    nome: { it: "Italiano, madrelingua", en: "Italian, native" } },
    { id: "inglese",    categoria: "lingue",    nome: { it: "Inglese, C1",           en: "English, C1" } }
  ],

  /* ---------- Fuori dall'ufficio ---------- */
  oltre: {
    sport: {
      titolo: { it: "Sport", en: "Sport" },
      voci: [
        { nome: { it: "Pallanuoto", en: "Water polo" }, icona: "pallanuoto" }
      ]
    },
    interessi: {
      titolo: { it: "Interessi", en: "Interests" },
      voci: [
        { nome: { it: "Healthcare", en: "Healthcare" }, icona: "healthcare" },
        { nome: { it: "Aerospazio", en: "Aerospace" }, icona: "aerospazio" },
        { nome: { it: "Automotive", en: "Automotive" }, icona: "automotive" },
        { nome: { it: "AI", en: "AI" }, icona: "ai" }
      ],
      podcast: {
        titolo: { it: "Podcast consigliati", en: "Recommended podcasts" },
        voci: [
          { nome: "Chapeau", link: "https://open.spotify.com/show/0wEyMhGKTnUK2Bc3T2FKCb" },
          { nome: "Market Mover", link: "https://open.spotify.com/show/0lWdGG4S6k8tAuuYMGhMNY" }
        ]
      }
    },
    evento: {
      etichetta: { it: "Evento speciale", en: "A special day" },
      titolo: { it: "Il mio matrimonio", en: "My wedding" },
      // [[...]] diventa un link verso "link"
      testo: {
        it: "Il 25 ottobre 2025, due giorni dopo la laurea magistrale, mi sono sposato con [[Aurora Tiberi]].",
        en: "On 25 October 2025, two days after my master's graduation, I married [[Aurora Tiberi]]."
      },
      link: "https://www.linkedin.com/in/aurora-tiberi-973985299/",
      foto: "foto-matrimonio.jpg"
    }
  }
};
