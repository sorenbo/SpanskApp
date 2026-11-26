// Authentic B1 Mexican Spanish Curriculum
// Themes: Job & Office, Travel & Transport, Food & Socializing, Everyday Errands, Opinions & Problem Solving

export const THEMES = [
  {
    id: 'job',
    title: 'Job & Arbejdsliv',
    subtitle: 'Møder, kolleger, deadlines og arbejdskultur i Mexico',
    icon: 'briefcase',
    color: '#C85A32'
  },
  {
    id: 'travel',
    title: 'Rejse & Transport',
    subtitle: 'Lufthavn, Uber/taxa, hotel og billeje',
    icon: 'compass',
    color: '#1F6E6C'
  },
  {
    id: 'food',
    title: 'Mad, Kaffe & Socialt',
    subtitle: 'Taquerías, caféer, middage og lokal høflighed',
    icon: 'coffee',
    color: '#B56B24'
  },
  {
    id: 'daily',
    title: 'Hverdagsliv & Ærinder',
    subtitle: 'Lejlighed, apotek, læge og bank i Mexico',
    icon: 'home',
    color: '#4F6D48'
  },
  {
    id: 'opinions',
    title: 'Meninger & Problemløsning',
    subtitle: 'Small talk, høflig uenighed og akutte løsninger',
    icon: 'message',
    color: '#6C4A7A'
  }
];

export const LESSONS = [
  // ================= THEME 1: JOB =================
  {
    id: 'job-1',
    themeId: 'job',
    number: 1,
    title: 'Kaffesnak & første dag på kontoret',
    summary: 'Hils naturligt på mexicanske kolleger, tal om opgaver og spørg ind til møder.',
    words: [
      {
        id: 'w_platicar',
        es: 'platicar',
        da: 'at snakke / sludre',
        category: 'Job',
        mexicanNote: 'I Mexico bruger man næsten altid "platicar" i stedet for "charlar" om en uformel eller kollegial samtale.',
        exampleEs: '¿Tienes cinco minutos para platicar sobre el proyecto nuevo?',
        exampleDa: 'Har du fem minutter til at snakke om det nye projekt?'
      },
      {
        id: 'w_junta',
        es: 'la junta',
        da: 'mødet (på arbejde)',
        category: 'Job',
        mexicanNote: 'I Mexico siger man oftest "una junta" (frem for "reunión") om arbejdsmøder.',
        exampleEs: 'La junta con el equipo de diseño empieza a las diez en punto.',
        exampleDa: 'Mødet med designteamet starter klokken ti præcis.'
      },
      {
        id: 'w_pendiente',
        es: 'estar pendiente',
        da: 'at være udestående / holde øje med',
        category: 'Job',
        mexicanNote: '"Tengo varios pendientes" = jeg har flere hængepartier. "Estoy pendiente" = jeg følger op / venter på nyt.',
        exampleEs: 'Todavía tengo dos correos pendientes antes de salir a comer.',
        exampleDa: 'Jeg har stadig to udestående e-mails, før jeg går ud for at spise.'
      },
      {
        id: 'w_encargarse',
        es: 'encargarse de',
        da: 'at tage sig af / stå for',
        category: 'Job',
        mexicanNote: 'Meget brugt når man fordeler ansvar på et team.',
        exampleEs: 'Yo me encargo de enviar la presentación antes del mediodía.',
        exampleDa: 'Jeg sørger for at sende præsentationen inden middag.'
      },
      {
        id: 'w_que_onda',
        es: '¿Qué onda?',
        da: 'Hvad så? / Hvordan går det?',
        category: 'Mexicanisme',
        mexicanNote: 'Klassisk venlig hilsen mellem kolleger på samme niveau (undgå over for meget formelle chefer første dag).',
        exampleEs: '¡Qué onda, Carlos! ¿Cómo te fue ayer con el cliente?',
        exampleDa: 'Hvad så, Carlos! Hvordan gik det med kunden i går?'
      },
      {
        id: 'w_equipo',
        es: 'el equipo',
        da: 'teamet / udstyret',
        category: 'Job',
        mexicanNote: 'Betyder både "arbejdsteam" og "computere/udstyr" alt efter konteksten.',
        exampleEs: 'Nuestro equipo trabaja desde la oficina los martes y jueves.',
        exampleDa: 'Vores team arbejder fra kontoret om tirsdagen og torsdagen.'
      }
    ],
    dialogue: [
      { speaker: 'Sofía', gender: 'female', es: '¡Qué onda! Bienvenido a la oficina. ¿Ya pudiste conectarte a la red?', da: 'Hvad så! Velkommen til kontoret. Kunne du allerede komme på netværket?' },
      { speaker: 'Mateo', gender: 'male', es: 'Sí, gracias. Oye, ¿a qué hora tenemos la junta de hoy?', da: 'Ja, tak. Hør, hvad tid har vi mødet i dag?' },
      { speaker: 'Sofía', gender: 'female', es: 'A las once. Si quieres, ahorita nos tomamos un café y te platico qué temas están pendientes.', da: 'Klokken elleve. Hvis du vil, snupper vi en kaffe lige om lidt, så fortæller jeg dig, hvilke emner der hænger.' },
      { speaker: 'Mateo', gender: 'male', es: 'Perfecto, yo me encargo de llevar mis notas del proyecto.', da: 'Perfekt, jeg sørger for at tage mine noter til projektet med.' }
    ],
    listening: [
      {
        audioEs: 'Oye, Sofía se encarga de organizar la junta de los lunes, pero hoy tiene varios asuntos pendientes.',
        questionDa: 'Hvad fortæller sætningen om Sofía?',
        options: [
          'Hun plejer at stå for mandagsmødet, men har flere udestående ting i dag.',
          'Hun har aflyst mandagsmødet, fordi hun er rejst på ferie.',
          'Hun har bedt en ny kollega om at finde nyt udstyr til kontoret.'
        ],
        correctIndex: 0
      },
      {
        audioEs: 'Cuando terminemos de revisar los datos, podemos platicar con calma sobre los cambios del equipo.',
        questionDa: 'Hvornår vil taleren snakke om ændringerne i teamet?',
        options: [
          'Før mødet starter i morgen tidlig.',
          'Når de er færdige med at gennemgå dataene.',
          'Kun hvis chefen godkender det på skrift.'
        ],
        correctIndex: 1
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Sig denne sætning højt med naturlig mexicansk rytme:',
        targetEs: 'Yo me encargo de revisar los pendientes antes de la junta.',
        targetDa: 'Jeg sørger for at gennemgå de udestående opgaver inden mødet.',
        keyWords: ['encargo', 'pendientes', 'junta']
      },
      {
        mode: 'reply',
        partnerEs: '¡Hola! Oye, ¿tienes tiempo ahorita para platicar sobre el reporte que quedó pendiente ayer?',
        partnerDa: 'Hej! Hør, har du tid lige om lidt til at snakke om den rapport, der blev udestående i går?',
        instructionDa: 'Svar din kollega på spansk: sig ja, at du lige henter din computer/noter, og spørg hvornår mødet starter.',
        suggestedEs: 'Sí, claro. Dame dos minutos para traer mi computadora. ¿A qué hora empieza la junta?',
        keyWords: ['junta', 'platicar', 'minutos']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Jeg sørger for mødet, så vi kan snakke med teamet i morgen."',
        expectedEs: 'Yo me encargo de la junta para que podamos platicar con el equipo mañana.',
        acceptedVariants: [
          'Yo me encargo de la junta para platicar con el equipo mañana',
          'Me encargo de la junta para que podamos platicar con el equipo mañana',
          'Yo me encargo de la junta para hablar con el equipo mañana'
        ],
        requiredConcepts: ['encargo', 'junta', 'equipo']
      },
      {
        type: 'compose',
        promptDa: 'Din kollega skriver på Slack: "¿Quién va a preparar la presentación para el cliente?" Svar i 1–2 sætninger, hvor du bruger "encargarse de" og "pendiente".',
        sampleEs: 'Hola, yo me encargo de la presentación. Solo me queda un detalle pendiente que termino hoy en la tarde.',
        requiredConcepts: ['encargo', 'pendiente']
      }
    ]
  },

  {
    id: 'job-2',
    themeId: 'job',
    number: 2,
    title: 'Deadlines, aftaler og fremdrift',
    summary: 'Tal præcist om tidsfrister, bliv enig om næste skridt og følg op professionelt.',
    words: [
      {
        id: 'w_plazo',
        es: 'el plazo',
        da: 'tidsfristen / fristen',
        category: 'Job',
        mexicanNote: 'Bruges sammen med "fecha límite" i projekter og kontrakter.',
        exampleEs: 'Necesitamos ampliar el plazo hasta el próximo viernes.',
        exampleDa: 'Vi er nødt til at forlænge fristen indtil næste fredag.'
      },
      {
        id: 'w_quedar_en',
        es: 'quedar en',
        da: 'at aftale / blive enige om',
        category: 'Job',
        mexicanNote: 'Utrolig almindeligt i både job og privatliv: "¿En qué quedamos?" = Hvad blev vi enige om?',
        exampleEs: 'Quedamos en entregar el primer borrador el jueves.',
        exampleDa: 'Vi aftalte at aflevere det første udkast på torsdag.'
      },
      {
        id: 'w_proponer',
        es: 'proponer',
        da: 'at foreslå',
        category: 'Job',
        mexicanNote: 'Bøjes uregelmæssigt som "poner": propongo, propusimos, propuesto.',
        exampleEs: 'Te propongo que dividamos la tarea en dos partes.',
        exampleDa: 'Jeg foreslår dig, at vi deler opgaven op i to dele.'
      },
      {
        id: 'w_avanzar',
        es: 'avanzar',
        da: 'at komme videre / gøre fremskridt',
        category: 'Job',
        mexicanNote: '"¿Cómo vamos avanzando?" hører man dagligt på mexicanske kontorer.',
        exampleEs: 'Logramos avanzar bastante con la propuesta comercial.',
        exampleDa: 'Det lykkedes os at komme godt videre med det kommercielle oplæg.'
      },
      {
        id: 'w_revisar',
        es: 'revisar',
        da: 'at gennemgå / tjekke',
        category: 'Job',
        mexicanNote: 'Bruges både om dokumenter, tal og fejlfinding.',
        exampleEs: '¿Podrías revisar los números antes de mandarlos al director?',
        exampleDa: 'Kunne du tjekke tallene, før vi sender dem til direktøren?'
      },
      {
        id: 'w_acordar',
        es: 'acordar',
        da: 'at vedtage / blive enige om (formelt)',
        category: 'Job',
        mexicanNote: 'Pas på forskellen: "acordar algo" = aftale noget; "acordarse de algo" = huske noget!',
        exampleEs: 'Acordamos mantener reuniones semanales los miércoles.',
        exampleDa: 'Vi vedtog at holde ugentlige møder om onsdagen.'
      }
    ],
    dialogue: [
      { speaker: 'Mateo', gender: 'male', es: '¿En qué quedamos con el cliente respecto al plazo de entrega?', da: 'Hvad aftalte vi med kunden angående leveringsfristen?' },
      { speaker: 'Sofía', gender: 'female', es: 'Acordamos darles tres días más porque todavía tenemos que revisar el presupuesto.', da: 'Vi aftalte at give dem tre dage mere, fordi vi stadig skal gennemgå budgettet.' },
      { speaker: 'Mateo', gender: 'male', es: 'Me parece bien. Así podemos avanzar sin cometer errores.', da: 'Det lyder fornuftigt. Så kan vi komme videre uden at lave fejl.' },
      { speaker: 'Sofía', gender: 'female', es: 'Te propongo que mañana temprano hagamos una revisión rápida.', da: 'Jeg foreslår, at vi laver en hurtig gennemgang i morgen tidlig.' }
    ],
    listening: [
      {
        audioEs: 'Aunque avanzamos mucho esta semana, te propongo revisar el contrato antes de que venza el plazo.',
        questionDa: 'Hvad foreslår taleren?',
        options: [
          'At gennemgå kontrakten, før fristen udløber.',
          'At udskyde hele projektet til næste måned.',
          'At ansætte en ekstern konsulent til kontrakten.'
        ],
        correctIndex: 0
      },
      {
        audioEs: 'La semana pasada quedamos en mandar los resultados, pero acordamos esperar la firma del gerente.',
        questionDa: 'Hvorfor venter de med at sende resultaterne?',
        options: [
          'De har mistet filen med resultaterne.',
          'De blev enige om at vente på lederens underskrift.',
          'Kunden bad dem om slet ikke at sende noget.'
        ],
        correctIndex: 1
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Gentag denne sætning højt:',
        targetEs: 'Quedamos en revisar los números antes de que termine el plazo.',
        targetDa: 'Vi aftalte at gennemgå tallene, før fristen udløber.',
        keyWords: ['quedamos', 'revisar', 'plazo']
      },
      {
        mode: 'reply',
        partnerEs: '¿Cómo vamos con la presentación? ¿Crees que podamos cumplir con el plazo de este viernes?',
        partnerDa: 'Hvordan går det med præsentationen? Tror du, vi kan nå fristen på fredag?',
        instructionDa: 'Svar på spansk: fortæl at I er kommet godt videre, men foreslå at gennemgå det sidste i morgen.',
        suggestedEs: 'Avanzamos bastante bien, pero te propongo revisar la última parte mañana para cumplir con el plazo.',
        keyWords: ['avanzamos', 'propongo', 'revisar']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Jeg foreslår, at vi gennemgår planen for at komme videre inden fristen."',
        expectedEs: 'Te propongo que revisemos el plan para avanzar antes del plazo.',
        acceptedVariants: [
          'Propongo que revisemos el plan para avanzar antes del plazo',
          'Te propongo revisar el plan para avanzar antes del plazo'
        ],
        requiredConcepts: ['propongo', 'revis', 'avanzar', 'plazo']
      },
      {
        type: 'compose',
        promptDa: 'Skriv en kort besked til en kollega for at bekræfte, hvad I aftalte på mødet ("quedar en" + "plazo").',
        sampleEs: 'Hola, solo confirmo que quedamos en enviar la versión final el jueves, antes del plazo acordado.',
        requiredConcepts: ['quedamos', 'plazo']
      }
    ]
  },

  {
    id: 'job-3',
    themeId: 'job',
    number: 3,
    title: 'Vilkår, forhandling & mexicansk arbejdskultur',
    summary: 'Tal om løn, goder, muligheder og pragmatiske reaktioner på uforudsete ændringer.',
    words: [
      {
        id: 'w_sueldo',
        es: 'el sueldo',
        da: 'lønnen',
        category: 'Job',
        mexicanNote: 'I Mexico taler man ofte om "sueldo neto" (efter skat) vs "sueldo bruto" (før skat).',
        exampleEs: 'El sueldo es competitivo, además de incluir un bono anual.',
        exampleDa: 'Lønnen er konkurrencedygtig og inkluderer desuden en årlig bonus.'
      },
      {
        id: 'w_prestaciones',
        es: 'las prestaciones',
        da: 'personalegoder / lovpligtige fordele',
        category: 'Job',
        mexicanNote: 'I Mexico skelner man mellem "prestaciones de ley" (ferie, aguinaldo/julebonus, sundhedsforsikring) og "prestaciones superiores".',
        exampleEs: 'La empresa ofrece prestaciones superiores a las de la ley.',
        exampleDa: 'Virksomheden tilbyder goder ud over det lovpligtige.'
      },
      {
        id: 'w_aprovechar',
        es: 'aprovechar',
        da: 'at udnytte / gribe chancen',
        category: 'Hverdag',
        mexicanNote: 'Meget positivt ord i både arbejde og fritid: "Aprovecha el puente" = nyd den forlængede weekend.',
        exampleEs: 'Quiero aprovechar esta oportunidad para aprender más del mercado mexicano.',
        exampleDa: 'Jeg vil gerne udnytte denne mulighed til at lære mere om det mexicanske marked.'
      },
      {
        id: 'w_contar_con',
        es: 'contar con',
        da: 'at råde over / kunne regne med',
        category: 'Job',
        mexicanNote: '"Cuenta conmigo" = Du kan regne med mig. Varm og professionel mexicansk udtryksform.',
        exampleEs: 'Puedes contar con nuestro apoyo durante toda la transición.',
        exampleDa: 'Du kan regne med vores støtte under hele overgangen.'
      },
      {
        id: 'w_a_fin_de_cuentas',
        es: 'a fin de cuentas',
        da: 'når alt kommer til alt',
        category: 'Samtale',
        mexicanNote: 'Giver et meget naturligt B1-flow, når du opsummerer et argument.',
        exampleEs: 'A fin de cuentas, lo más importante es que el cliente quede satisfecho.',
        exampleDa: 'Når alt kommer til alt, er det vigtigste, at kunden er tilfreds.'
      },
      {
        id: 'w_ni_modo',
        es: 'ni modo',
        da: 'det er der ikke noget at gøre ved / nå ja',
        category: 'Mexicanisme',
        mexicanNote: 'Et af de mest karakteristiske mexicanske udtryk for pragmatisk accept.',
        exampleEs: 'Se canceló el vuelo por la lluvia; ni modo, tomaremos el de mañana.',
        exampleDa: 'Flyet blev aflyst på grund af regnen; det er ikke til at ændre, vi tager det i morgen.'
      }
    ],
    dialogue: [
      { speaker: 'Sofía', gender: 'female', es: 'Además del sueldo mensual, ¿qué prestaciones ofrece la empresa?', da: 'Ud over månedslønnen, hvilke goder tilbyder virksomheden?' },
      { speaker: 'Mateo', gender: 'male', es: 'Tenemos seguro médico privado y treinta días de aguinaldo. La verdad vale mucho la pena.', da: 'Vi har privat sygeforsikring og 30 dages julebonus. Det er virkelig det værd.' },
      { speaker: 'Sofía', gender: 'female', es: 'Qué bien. Si decido aceptar, ¿puedo contar con capacitación al principio?', da: 'Hvor godt. Hvis jeg vælger at takke ja, kan jeg så regne med oplæring i starten?' },
      { speaker: 'Mateo', gender: 'male', es: 'Por supuesto. A fin de cuentas queremos que aproveches el puesto al máximo.', da: 'Selvfølgelig. Når alt kommer til alt ønsker vi, at du får mest muligt ud af stillingen.' }
    ],
    listening: [
      {
        audioEs: 'El sueldo inicial no es tan alto, pero las prestaciones son excelentes y a fin de cuentas te conviene.',
        questionDa: 'Hvorfor mener taleren, at jobtilbuddet stadig er godt?',
        options: [
          'Fordi arbejdstiden kun er to dage om ugen.',
          'Fordi goderne er rigtig gode og gør det fordelagtigt i sidste ende.',
          'Fordi der ikke skal betales skat af lønnen.'
        ],
        correctIndex: 1
      },
      {
        audioEs: 'El proveedor no llegó a tiempo y perdimos la reserva del salón; ni modo, tendremos que aprovechar la sala pequeña.',
        questionDa: 'Hvordan reagerer taleren på problemet?',
        options: [
          'Pragmatisk: de accepterer situationen og bruger det lille lokale i stedet.',
          'De aflyser hele konferencen permanent.',
          'De beder leverandøren betale en ny leje.'
        ],
        correctIndex: 0
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Sig højt med rolig, selvsikker stemme:',
        targetEs: 'A fin de cuentas, puedes contar con todo mi apoyo en este proyecto.',
        targetDa: 'Når alt kommer til alt kan du regne med al min støtte i dette projekt.',
        keyWords: ['cuentas', 'contar', 'apoyo']
      },
      {
        mode: 'reply',
        partnerEs: 'Bueno, ya conoces el sueldo y las prestaciones. ¿Qué opinas de la oferta?',
        partnerDa: 'Nå, nu kender du lønnen og goderne. Hvad synes du om tilbuddet?',
        instructionDa: 'Svar positivt: sig at goderne er interessante, at du vil udnytte muligheden, og at I kan regne med dig.',
        suggestedEs: 'Me parece una oferta muy buena, sobre todo por las prestaciones. Quiero aprovechar esta oportunidad y pueden contar conmigo.',
        keyWords: ['prestaciones', 'aprovechar', 'contar']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Når alt kommer til alt kan du regne med mig, selvom lønnen ikke steg."',
        expectedEs: 'A fin de cuentas, puedes contar conmigo aunque no subió el sueldo.',
        acceptedVariants: [
          'A fin de cuentas puedes contar conmigo aunque no subio el sueldo',
          'A fin de cuentas, puedes contar conmigo aunque el sueldo no subió'
        ],
        requiredConcepts: ['cuentas', 'contar', 'sueldo']
      },
      {
        type: 'compose',
        promptDa: 'Skriv en kort reaktion på en aflyst udendørs firmafest ("ni modo" + "aprovechar").',
        sampleEs: 'Qué lástima lo de la lluvia, pero ni modo: vamos a aprovechar para convivir adentro de la oficina.',
        requiredConcepts: ['ni modo', 'aprovechar']
      }
    ]
  },

  // ================= THEME 2: TRAVEL =================
  {
    id: 'travel-1',
    themeId: 'travel',
    number: 4,
    title: 'Ankomst i lufthavnen & taxa/Uber i CDMX',
    summary: 'Håndter ankomst, bagage, priser, trafik og tidsfornemmelse med mexicanske chauffører.',
    words: [
      {
        id: 'w_vuelo',
        es: 'el vuelo',
        da: 'flyveturen / flyafgangen',
        category: 'Rejse',
        mexicanNote: '"Mi vuelo se retrasó" = mit fly var forsinket.',
        exampleEs: 'Por suerte mi vuelo llegó diez minutos antes de lo previsto.',
        exampleDa: 'Heldigvis ankom mit fly ti minutter før forventet.'
      },
      {
        id: 'w_equipaje',
        es: 'el equipaje',
        da: 'bagagen',
        category: 'Rejse',
        mexicanNote: 'Entalsord på spansk (ikke flertal!). "Equipaje de mano" = håndbagage.',
        exampleEs: 'Todavía estoy esperando mi equipaje en la banda tres.',
        exampleDa: 'Jeg venter stadig på min bagage ved bånd tre.'
      },
      {
        id: 'w_tarifa',
        es: 'la tarifa',
        da: 'taksten / prisen',
        category: 'Rejse',
        mexicanNote: 'I Mexico City er officielle lufthavnstaxaer ("taxis autorizados") med fast "tarifa" fra skranken.',
        exampleEs: '¿La tarifa hasta la colonia Roma ya incluye los peajes?',
        exampleDa: 'Inkluderer taksten til bydelen Roma allerede vejafgifterne?'
      },
      {
        id: 'w_trafico',
        es: 'el tráfico',
        da: 'trafikken',
        category: 'Rejse',
        mexicanNote: '"Hay muchísimo tráfico a esta hora" – klassisk samtaleemne i CDMX!',
        exampleEs: 'A las seis de la tarde el tráfico en Reforma se pone pesado.',
        exampleDa: 'Klokken seks om aftenen bliver trafikken på Reforma tæt.'
      },
      {
        id: 'w_atajo',
        es: 'tomar un atajo',
        da: 'at tage en genvej',
        category: 'Rejse',
        mexicanNote: 'Chauffører spørger ofte: "¿Le molesta si tomo un atajo por acá?"',
        exampleEs: 'El chofer decidió tomar un atajo para evitar el embotellamiento.',
        exampleDa: 'Chaufføren besluttede at tage en genvej for at undgå køen.'
      },
      {
        id: 'w_ahorita',
        es: 'ahorita',
        da: 'lige nu / lige om lidt / senere (kontekstafhængigt!)',
        category: 'Mexicanisme',
        mexicanNote: 'I Mexico kan "ahorita" betyde alt fra "med det samme" til "om 20 minutter" eller endda "senere i dag".',
        exampleEs: 'Ahorita salimos hacia el hotel, nada más recojo mi maleta.',
        exampleDa: 'Vi kører mod hotellet lige om lidt, jeg henter bare lige min kuffert.'
      }
    ],
    dialogue: [
      { speaker: 'Mateo', gender: 'male', es: 'Buenas tardes, ¿usted va hacia la colonia Condesa? ¿Cuál es la tarifa?', da: 'God eftermiddag, kører De mod bydelen Condesa? Hvad er taksten?' },
      { speaker: 'Sofía', gender: 'female', es: 'Sí, claro. Son trescientos cincuenta pesos ya con todo incluido. ¿Trae mucho equipaje?', da: 'Ja, selvfølgelig. Det er 350 pesos alt inklusive. Har De meget bagage med?' },
      { speaker: 'Mateo', gender: 'male', es: 'Solo una maleta grande y mi mochila. Mi vuelo se retrasó un poco.', da: 'Kun én stor kuffert og min rygsæk. Mit fly var lidt forsinket.' },
      { speaker: 'Sofía', gender: 'female', es: 'No se preocupe. Ahorita hay algo de tráfico, pero podemos tomar un atajo.', da: 'Bare rolig. Lige nu er der lidt trafik, men vi kan tage en genvej.' }
    ],
    listening: [
      {
        audioEs: 'Como el vuelo llegó en hora pico, hay bastante tráfico y el chofer prefiere tomar un atajo.',
        questionDa: 'Hvorfor vil chaufføren tage en genvej?',
        options: [
          'Fordi passageren glemte sin bagage.',
          'Fordi det er myldretid med meget trafik.',
          'Fordi taxameteret ikke virker.'
        ],
        correctIndex: 1
      },
      {
        audioEs: 'Ahorita pasamos por la taquilla para pagar la tarifa oficial antes de recoger el equipaje.',
        questionDa: 'Hvad gør de før de henter bagagen?',
        options: [
          'De betaler den officielle takst ved skranken.',
          'De ringer til hotellet for at ændre værelse.',
          'De spiser morgenmad i lufthavnen.'
        ],
        correctIndex: 0
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Sig sætningen højt til en chauffør:',
        targetEs: 'Disculpe, ¿podemos tomar un atajo si hay mucho tráfico?',
        targetDa: 'Undskyld, kan vi tage en genvej, hvis der er meget trafik?',
        keyWords: ['atajo', 'tráfico']
      },
      {
        mode: 'reply',
        partnerEs: '¡Bienvenido a México! ¿Cómo estuvo su vuelo? ¿Ya tiene todo su equipaje?',
        partnerDa: 'Velkommen til Mexico! Hvordan var Deres flyvetur? Har De allerede al Deres bagage?',
        instructionDa: 'Svar chaufføren naturligt: fortæl at flyet var godt, du har din bagage, og spørg til taksten eller trafikken.',
        suggestedEs: 'Gracias, el vuelo estuvo muy tranquilo y ya tengo todo mi equipaje. ¿Cómo está el tráfico ahorita?',
        keyWords: ['vuelo', 'equipaje', 'tráfico']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Selvom der er meget trafik, kan vi tage en genvej lige nu."',
        expectedEs: 'Aunque hay mucho tráfico, ahorita podemos tomar un atajo.',
        acceptedVariants: [
          'Aunque haya mucho tráfico, ahorita podemos tomar un atajo',
          'Aunque hay mucho trafico, podemos tomar un atajo ahorita'
        ],
        requiredConcepts: ['tráfico', 'atajo', 'ahorita']
      },
      {
        type: 'compose',
        promptDa: 'Skriv en besked til din Uber-chauffør om, at dit fly er landet, og du henter din bagage lige om lidt.',
        sampleEs: 'Hola, mi vuelo acaba de aterrizar. Ahorita recojo mi equipaje y salgo por la puerta cuatro.',
        requiredConcepts: ['vuelo', 'equipaje']
      }
    ]
  },

  {
    id: 'travel-2',
    themeId: 'travel',
    number: 5,
    title: 'Hotel, check-in og problemer med værelset',
    summary: 'Håndter reservationer, fejl på hotelværelset og høflige løsninger på spansk.',
    words: [
      {
        id: 'w_reservacion',
        es: 'la reservación',
        da: 'reservationen',
        category: 'Rejse',
        mexicanNote: 'I Mexico siger man "reservación" langt oftere end "reserva" (som i Spanien).',
        exampleEs: 'Tengo una reservación a nombre de Søren para cuatro noches.',
        exampleDa: 'Jeg har en reservation i navnet Søren til fire nætter.'
      },
      {
        id: 'w_incluir',
        es: 'incluir',
        da: 'at inkludere',
        category: 'Rejse',
        mexicanNote: 'Husk y-indsætning i datid/nutid: incluye, incluyó.',
        exampleEs: '¿La tarifa de la habitación incluye desayuno o es aparte?',
        exampleDa: 'Inkluderer værelsesprisen morgenmad, eller er det ved siden af?'
      },
      {
        id: 'w_fallar',
        es: 'fallar',
        da: 'at svigte / ikke virke ordentligt',
        category: 'Hverdag',
        mexicanNote: '"Está fallando el aire acondicionado" = airconditionen driller/virker ikke.',
        exampleEs: 'Disculpe, el agua caliente está fallando en el baño.',
        exampleDa: 'Undskyld, det varme vand driller på badeværelset.'
      },
      {
        id: 'w_cuarto',
        es: 'el cuarto',
        da: 'værelset / rummet',
        category: 'Rejse',
        mexicanNote: 'I Mexico bruges både "cuarto" og "habitación" om hotelværelser.',
        exampleEs: '¿Sería posible cambiar de cuarto a uno más silencioso?',
        exampleDa: 'Ville det være muligt at skifte værelse til et mere stille?'
      },
      {
        id: 'w_molestias',
        es: 'disculpe las molestias',
        da: 'undskyld ulejligheden',
        category: 'Høflighed',
        mexicanNote: 'Standard høflig vending i kundeservice, på hoteller og kontorer.',
        exampleEs: 'Disculpe las molestias, en seguida mandamos a mantenimiento.',
        exampleDa: 'Undskyld ulejligheden, vi sender straks en tekniker.'
      },
      {
        id: 'w_con_mucho_gusto',
        es: 'con mucho gusto',
        da: 'med glæde / meget gerne',
        category: 'Høflighed',
        mexicanNote: 'Mexicansk høflighed er varm – "con mucho gusto" høres overalt som svar på en forespørgsel.',
        exampleEs: 'Con mucho gusto le guardamos las maletas hasta su vuelo.',
        exampleDa: 'Vi opbevarer meget gerne Deres kufferter indtil flyafgangen.'
      }
    ],
    dialogue: [
      { speaker: 'Mateo', gender: 'male', es: 'Buenas noches, tengo una reservación por tres noches. ¿La tarifa incluye desayuno?', da: 'Godaften, jeg har en reservation på tre nætter. Inkluderer prisen morgenmad?' },
      { speaker: 'Sofía', gender: 'female', es: 'Sí, señor, de siete a diez en la terraza. Aquí tiene la llave del cuarto 304.', da: 'Ja, hr., fra syv til ti på terrassen. Her er nøglen til værelse 304.' },
      { speaker: 'Mateo', gender: 'male', es: 'Muchas gracias. Oiga, si llega a fallar el wifi, ¿me pueden cambiar de cuarto?', da: 'Mange tak. Hør, hvis wifi’et skulle drille, kan jeg så skifte værelse?' },
      { speaker: 'Sofía', gender: 'female', es: 'Con mucho gusto, solo avísenos en recepción y lo resolvemos de inmediato.', da: 'Meget gerne, giv os bare besked i receptionen, så løser vi det straks.' }
    ],
    listening: [
      {
        audioEs: 'Disculpe las molestias, como el aire acondicionado está fallando, con mucho gusto lo cambiamos de cuarto.',
        questionDa: 'Hvad tilbyder receptionisten?',
        options: [
          'At skifte værelse med glæde, fordi airconditionen ikke virker.',
          'At give gratis middag i stedet for morgenmad.',
          'At annullere reservationen uden gebyr.'
        ],
        correctIndex: 0
      },
      {
        audioEs: 'Su reservación ya incluye estacionamiento, pero el acceso al gimnasio tiene un costo adicional.',
        questionDa: 'Hvad er inkluderet i reservationen?',
        options: [
          'Både parkering og fitnesscenter.',
          'Kun parkering, mens fitnesscenteret koster ekstra.',
          'Hverken parkering eller fitnesscenter.'
        ],
        correctIndex: 1
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Sig denne høflige henvendelse højt:',
        targetEs: 'Disculpe, el internet está fallando. ¿Podría cambiarme de cuarto?',
        targetDa: 'Undskyld, internettet driller. Kunne jeg skifte værelse?',
        keyWords: ['fallando', 'cambiar', 'cuarto']
      },
      {
        mode: 'reply',
        partnerEs: 'Buenas tardes, bienvenido al Hotel Reforma. ¿En qué le puedo ayudar hoy?',
        partnerDa: 'God eftermiddag, velkommen til Hotel Reforma. Hvordan kan jeg hjælpe Dem i dag?',
        instructionDa: 'Svar receptionisten: sig du har en reservation på to nætter, og spørg om morgenmad er inkluderet.',
        suggestedEs: 'Buenas tardes, tengo una reservación para dos noches. ¿El precio incluye el desayuno?',
        keyWords: ['reservación', 'incluye']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Jeg har en reservation, og jeg vil gerne vide, om den inkluderer morgenmad."',
        expectedEs: 'Tengo una reservación y quisiera saber si incluye desayuno.',
        acceptedVariants: [
          'Tengo una reservación y quiero saber si incluye desayuno',
          'Tengo una reservacion y me gustaria saber si incluye el desayuno'
        ],
        requiredConcepts: ['reservación', 'incluye']
      },
      {
        type: 'compose',
        promptDa: 'Skriv en høflig besked til hotellet om, at bruseren driller, og spørg om I kan skifte værelse.',
        sampleEs: 'Hola, disculpen las molestias, pero el agua caliente está fallando en nuestro cuarto. ¿Sería posible cambiar de cuarto?',
        requiredConcepts: ['fallando', 'cuarto']
      }
    ]
  },

  {
    id: 'travel-3',
    themeId: 'travel',
    number: 6,
    title: 'Busterminal, billetter & vejbeskrivelse',
    summary: 'Køb langdistancebus-billetter og forstå præcise vejbeskrivelser i mexicanske byer.',
    words: [
      {
        id: 'w_camion',
        es: 'el camión',
        da: 'bussen (by- eller langdistancebus)',
        category: 'Mexicanisme',
        mexicanNote: 'I Mexico betyder "el camión" ikke kun lastbil – det er det helt almindelige ord for en bus!',
        exampleEs: '¿Dónde tomo el camión que va directo a Puebla?',
        exampleDa: 'Hvor tager jeg bussen, der kører direkte til Puebla?'
      },
      {
        id: 'w_taquilla',
        es: 'la taquilla',
        da: 'billetskranken / billetlugen',
        category: 'Rejse',
        mexicanNote: 'Bruges på busstationer, metro, museer og i biografer.',
        exampleEs: 'Puedes comprar los boletos en la taquilla dos o por internet.',
        exampleDa: 'Du kan købe billetterne i skranke to eller på nettet.'
      },
      {
        id: 'w_boleto_redondo',
        es: 'el boleto redondo',
        da: 'returbillet',
        category: 'Rejse',
        mexicanNote: 'I Mexico bruger man "boleto" (ikke "billete"), og "boleto redondo" = tur-retur!',
        exampleEs: 'Me conviene comprar un boleto redondo porque regreso el domingo.',
        exampleDa: 'Det kan bedst betale sig for mig at købe en returbillet, fordi jeg tager tilbage på søndag.'
      },
      {
        id: 'w_carretera',
        es: 'la carretera',
        da: 'landevejen / motorvejen',
        category: 'Rejse',
        mexicanNote: '"Carretera de cuota" er en betalingsmotorvej (hurtigere og sikrere i Mexico).',
        exampleEs: 'La carretera a Oaxaca tiene unas vistas impresionantes.',
        exampleDa: 'Vejen til Oaxaca har en imponerende udsigt.'
      },
      {
        id: 'w_dar_la_vuelta',
        es: 'dar la vuelta',
        da: 'at dreje (til højre/venstre) / vende om',
        category: 'Rejse',
        mexicanNote: 'I Mexico siger man "dar vuelta a la derecha/izquierda" frem for "girar".',
        exampleEs: 'Camina dos cuadras y da vuelta a la izquierda en el semáforo.',
        exampleDa: 'Gå to gadeblokke og drej til venstre ved lyskrydset.'
      },
      {
        id: 'w_seguir_derecho',
        es: 'seguir derecho',
        da: 'at fortsætte ligeud',
        category: 'Rejse',
        mexicanNote: 'Pas på: "derecho" = ligeud, mens "a la derecha" = til højre!',
        exampleEs: 'Siga derecho por esta avenida hasta llegar al parque.',
        exampleDa: 'Fortsæt ligeud ad denne allé, indtil De kommer til parken.'
      }
    ],
    dialogue: [
      { speaker: 'Mateo', gender: 'male', es: 'Disculpe, ¿en qué taquilla compro el boleto para el camión a Querétaro?', da: 'Undskyld, i hvilken skranke køber jeg billet til bussen til Querétaro?' },
      { speaker: 'Sofía', gender: 'female', es: 'Siga derecho por este pasillo y dé vuelta a la derecha pasando la cafetería.', da: 'Fortsæt ligeud ad denne gang og drej til højre lige efter caféen.' },
      { speaker: 'Mateo', gender: 'male', es: 'Gracias. ¿Sabe si hacen descuento por boleto redondo?', da: 'Tak. Ved De, om de giver rabat på en returbillet?' },
      { speaker: 'Sofía', gender: 'female', es: 'Sí, casi siempre sale más barato si regresa por la misma carretera.', da: 'Ja, det bliver næsten altid billigere, hvis De tager tilbage ad samme rute.' }
    ],
    listening: [
      {
        audioEs: 'Para llegar a la taquilla del camión, sigue derecho dos cuadras y da vuelta a la izquierda.',
        questionDa: 'Hvordan finder man billetskranken?',
        options: [
          'Gå to blokke ligeud og drej til venstre.',
          'Gå tilbage til indgangen og drej til højre.',
          'Tag elevatoren op til anden sal.'
        ],
        correctIndex: 0
      },
      {
        audioEs: 'Si vas a viajar por carretera el puente largo, compra tu boleto redondo con anticipación.',
        questionDa: 'Hvad råder taleren til?',
        options: [
          'At køre i egen bil uden motorvej.',
          'At købe returbillet i god tid før den forlængede weekend.',
          'At vente med at købe billet til efter rejsen.'
        ],
        correctIndex: 1
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Øv forskellen på "derecho" og "vuelta":',
        targetEs: 'Siga derecho hasta la esquina y luego dé vuelta a la izquierda.',
        targetDa: 'Fortsæt ligeud til hjørnet, og drej derefter til venstre.',
        keyWords: ['derecho', 'vuelta', 'izquierda']
      },
      {
        mode: 'reply',
        partnerEs: 'Buenas tardes, bienvenido a la taquilla de autobuses. ¿A dónde viaja y cuándo regresa?',
        partnerDa: 'God eftermiddag, velkommen til billetskranken. Hvor rejser De hen, og hvornår kommer De tilbage?',
        instructionDa: 'Svar ekspedienten: sig at du skal med bussen til Guanajuato i morgen, og bed om en returbillet til søndag.',
        suggestedEs: 'Hola, quiero un boleto redondo para el camión a Guanajuato. Salgo mañana en la mañana y regreso el domingo.',
        keyWords: ['boleto', 'redondo', 'camión']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Jeg købte en returbillet i skranken, fordi jeg tager bussen i morgen."',
        expectedEs: 'Compré un boleto redondo en la taquilla porque tomo el camión mañana.',
        acceptedVariants: [
          'Compre un boleto redondo en la taquilla porque voy a tomar el camion manana'
        ],
        requiredConcepts: ['boleto redondo', 'taquilla', 'camión']
      },
      {
        type: 'compose',
        promptDa: 'Forklar en ven vejen til stationen på 1–2 sætninger ved at bruge "seguir derecho" og "dar vuelta".',
        sampleEs: 'Para llegar a la terminal, sigue derecho por la avenida principal y da vuelta a la derecha en el banco.',
        requiredConcepts: ['derecho', 'vuelta']
      }
    ]
  },

  // ================= THEME 3: FOOD & SOCIAL =================
  {
    id: 'food-1',
    themeId: 'food',
    number: 7,
    title: 'På café og taquería som en lokal',
    summary: 'Bestil høfligt som mexicanerne gør, spørg til styrke og håndter regning og drikkepenge.',
    words: [
      {
        id: 'w_para_llevar',
        es: 'para llevar',
        da: 'takeaway / til at tage med',
        category: 'Mad',
        mexicanNote: 'Modsætningen er "para comer aquí" (at spise her).',
        exampleEs: '¿Me da dos cafés americanos para llevar, por favor?',
        exampleDa: 'Må jeg bede om to americanoer to-go, tak?'
      },
      {
        id: 'w_picante',
        es: 'picante / que pique',
        da: 'stærkt (chili)',
        category: 'Mad',
        mexicanNote: 'I Mexico spørger man "Pica mucho?" (Er den stærk?). "No pica" kan stadig være stærkt for danskere!',
        exampleEs: 'Prefiero la salsa verde que no sea muy picante.',
        exampleDa: 'Jeg foretrækker den grønne salsa, hvis den ikke er særlig stærk.'
      },
      {
        id: 'w_la_cuenta',
        es: 'la cuenta',
        da: 'regningen',
        category: 'Mad',
        mexicanNote: 'På restauranter i Mexico bringer tjeneren aldrig regningen, før du aktivt beder om den: "¿Me trae la cuenta?"',
        exampleEs: 'Cuando pueda, ¿nos trae la cuenta, por favor?',
        exampleDa: 'Når De får tid, må vi så få regningen, tak?'
      },
      {
        id: 'w_propina',
        es: 'la propina',
        da: 'drikkepenge',
        category: 'Mad',
        mexicanNote: 'I Mexico giver man normalt 10–15 % i drikkepenge ("el diez o quince por ciento de propina").',
        exampleEs: '¿La propina viene incluida o la dejamos aparte?',
        exampleDa: 'Er drikkepengene inkluderet, eller lægger vi dem ved siden af?'
      },
      {
        id: 'w_me_regala',
        es: '¿Me regala...?',
        da: 'Må jeg bede om...? (bogstaveligt: forærer De mig)',
        category: 'Mexicanisme',
        mexicanNote: 'Klassisk mexicansk høflighed ved bestilling af vand, servietter eller regning – betyder IKKE gratis, bare høfligt!',
        exampleEs: 'Disculpe, ¿me regala un vaso con agua y más servilletas?',
        exampleDa: 'Undskyld, må jeg bede om et glas vand og nogle flere servietter?'
      },
      {
        id: 'w_buen_provecho',
        es: '¡Buen provecho!',
        da: 'Velbekomme!',
        category: 'Høflighed',
        mexicanNote: 'I Mexico siger selv fremmede "¡Provecho!", når de går forbi dit bord på en restaurant.',
        exampleEs: 'Muchas gracias por la comida, ¡buen provecho a todos!',
        exampleDa: 'Mange tak for maden, velbekomme til alle!'
      }
    ],
    dialogue: [
      { speaker: 'Sofía', gender: 'female', es: 'Buenas tardes, ¿qué les puedo ofrecer hoy? Tenemos tacos al pastor y de cochinita.', da: 'God eftermiddag, hvad kan jeg byde jer i dag? Vi har tacos al pastor og cochinita.' },
      { speaker: 'Mateo', gender: 'male', es: '¿La salsa roja es muy picante? Si no, me da cuatro de pastor, pero para llevar.', da: 'Er den røde salsa meget stærk? Ellers må jeg bede om fire al pastor, men til at tage med.' },
      { speaker: 'Sofía', gender: 'female', es: 'Pica poquito. En cinco minutos salen. ¿Algo de tomar?', da: 'Den er kun en smule stærk. De er klar om fem minutter. Noget at drikke?' },
      { speaker: 'Mateo', gender: 'male', es: 'Sí, ¿me regala un agua de horchata y la cuenta de una vez, por favor?', da: 'Ja, må jeg bede om en horchata og regningen med det samme, tak?' }
    ],
    listening: [
      {
        audioEs: 'Disculpe, ¿me regala la cuenta? El servicio estuvo excelente, así que vamos a dejar el quince por ciento de propina.',
        questionDa: 'Hvor meget drikkepenge vil de lægge?',
        options: [
          '10 procent.',
          '15 procent.',
          'Ingen, fordi den allerede var inkluderet.'
        ],
        correctIndex: 1
      },
      {
        audioEs: 'Pedí los chilaquiles para llevar porque tengo una junta en veinte minutos, pero sin salsa muy picante.',
        questionDa: 'Hvorfor bestilte taleren maden som takeaway?',
        options: [
          'Fordi restauranten ikke havde flere ledige borde.',
          'Fordi taleren har et møde om tyve minutter.',
          'Fordi maden var billigere at tage med.'
        ],
        correctIndex: 1
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Brug den autentiske mexicanske høflighedsform:',
        targetEs: 'Disculpe, ¿me regala la cuenta y un poco más de salsa que no sea picante?',
        targetDa: 'Undskyld, må jeg bede om regningen og lidt mere salsa, der ikke er stærk?',
        keyWords: ['regala', 'cuenta', 'picante']
      },
      {
        mode: 'reply',
        partnerEs: '¡Buenas tardes! ¿Van a comer aquí o es para llevar? ¿Les traigo la carta?',
        partnerDa: 'God eftermiddag! Skal I spise her, eller er det til at tage med? Skal jeg komme med menukortet?',
        instructionDa: 'Svar tjeneren: sig at I spiser her, bed om et glas vand ("¿me regala...?") og spørg om en ret er stærk.',
        suggestedEs: 'Vamos a comer aquí, gracias. ¿Me regala un vaso de agua y me dice si las enchiladas son muy picantes?',
        keyWords: ['regala', 'picantes']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Må jeg bede om regningen? Vi lægger drikkepenge i kontanter."',
        expectedEs: '¿Me regala la cuenta? Vamos a dejar la propina en efectivo.',
        acceptedVariants: [
          'Me regala la cuenta? Dejamos la propina en efectivo',
          '¿Me trae la cuenta? Vamos a dejar propina en efectivo'
        ],
        requiredConcepts: ['cuenta', 'propina']
      },
      {
        type: 'compose',
        promptDa: 'Bestil to retter og en kaffe to-go på en venlig mexicansk måde ("para llevar" + "picante").',
        sampleEs: 'Hola, ¿me regala dos quesadillas sin salsa picante y un café americano para llevar, por favor?',
        requiredConcepts: ['para llevar', 'picante']
      }
    ]
  },

  {
    id: 'food-2',
    themeId: 'food',
    number: 8,
    title: 'Middag med kolleger & planlægning',
    summary: 'Inviter folk ud, tal om lyst/cravings, koordiner aftaler og reagér entusiastisk.',
    words: [
      {
        id: 'w_invitar',
        es: 'invitar',
        da: 'at invitere / give (betale for)',
        category: 'Socialt',
        mexicanNote: 'Pas på: "Yo invito" betyder ofte "Jeg giver / jeg betaler" i Mexico!',
        exampleEs: 'Hoy es mi cumpleaños, así que yo invito los primeros tragos.',
        exampleDa: 'I dag har jeg fødselsdag, så jeg giver de første drinks.'
      },
      {
        id: 'w_antojarse',
        es: 'antojarse',
        da: 'at få lyst til (mad/oplevelse)',
        category: 'Mexicanisme',
        mexicanNote: 'Bruges passivt som "gustar": "Se me antoja un café" = Jeg har virkelig lyst til en kaffe.',
        exampleEs: 'Con este frío se me antoja mucho una sopa caliente.',
        exampleDa: 'Med denne kulde får jeg virkelig lyst til en varm suppe.'
      },
      {
        id: 'w_que_padre',
        es: '¡Qué padre!',
        da: 'Hvor fedt! / Hvor sejt!',
        category: 'Mexicanisme',
        mexicanNote: 'Det mest ikoniske hverdagslige positive udbrud i Mexico (til venner og kolleger).',
        exampleEs: '¿Conseguiste boletos para el concierto? ¡Qué padre!',
        exampleDa: 'Fik du billetter til koncerten? Hvor fedt!'
      },
      {
        id: 'w_ponerse_de_acuerdo',
        es: 'ponerse de acuerdo',
        da: 'at blive enige / koordinere',
        category: 'Socialt',
        mexicanNote: '"Nos ponemos de acuerdo por WhatsApp" – bruges konstant i Mexico.',
        exampleEs: 'Hay que ponernos de acuerdo sobre la hora y el lugar.',
        exampleDa: 'Vi må lige aftale nærmere om tid og sted.'
      },
      {
        id: 'w_pasar_un_buen_rato',
        es: 'pasar un buen rato',
        da: 'at hygge sig / have en god tid sammen',
        category: 'Socialt',
        mexicanNote: 'Naturlig, voksen måde at sige at man havde det hyggeligt.',
        exampleEs: 'Muchas gracias por la cena, pasamos un rato increíble.',
        exampleDa: 'Tusind tak for middagen, vi havde det virkelig hyggeligt.'
      },
      {
        id: 'w_brindar',
        es: 'brindar',
        da: 'at skåle',
        category: 'Socialt',
        mexicanNote: '"¡Salud!" når man skåler. "Brindemos por el proyecto."',
        exampleEs: 'Vamos a brindar por el éxito del equipo este año.',
        exampleDa: 'Lad os skåle for teamets succes i år.'
      }
    ],
    dialogue: [
      { speaker: 'Sofía', gender: 'female', es: '¿Qué se te antoja cenar hoy después de la oficina?', da: 'Hvad har du lyst til at spise til aften i dag efter kontoret?' },
      { speaker: 'Mateo', gender: 'male', es: 'Se me antojan unos tacos de birria o comida oaxaqueña. ¿Invitamos a Laura también?', da: 'Jeg har lyst til nogle birria-tacos eller mad fra Oaxaca. Skal vi invitere Laura med også?' },
      { speaker: 'Sofía', gender: 'female', es: '¡Qué padre! Claro, déjame escribirle para ponernos de acuerdo.', da: 'Hvor fedt! Selvfølgelig, lad mig skrive til hende, så vi kan koordinere.' },
      { speaker: 'Mateo', gender: 'male', es: 'Súper. Además hoy yo invito la primera ronda para brindar por el nuevo cliente.', da: 'Super. Desuden giver jeg første omgang i dag for at skåle for den nye kunde.' }
    ],
    listening: [
      {
        audioEs: 'Si se te antoja comida mexicana auténtica, conozco un lugar en Coyoacán donde pasamos un buen rato la semana pasada.',
        questionDa: 'Hvad foreslår taleren?',
        options: [
          'Et autentisk mexicansk sted i Coyoacán.',
          'At bestille pizza hjem til kontoret.',
          'At vente til næste uge med at spise ude.'
        ],
        correctIndex: 0
      },
      {
        audioEs: 'Todavía no nos ponemos de acuerdo en el restaurante, pero seguro vamos a brindar por tu ascenso.',
        questionDa: 'Hvad mangler de stadig at finde ud af?',
        options: [
          'Hvem der skal betale regningen.',
          'Hvilken restaurant de skal tage på.',
          'Om kollegaen har fået en forfremmelse.'
        ],
        correctIndex: 1
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Øv det naturlige "se me antoja":',
        targetEs: 'La verdad hoy se me antoja cenar tranquilo y pasar un buen rato.',
        targetDa: 'Egentlig har jeg lyst til at spise stille og roligt i aften og hygge mig.',
        keyWords: ['antoja', 'buen rato']
      },
      {
        mode: 'reply',
        partnerEs: '¡Ya es viernes! ¿Se te antoja ir por unos tacos o un mezcal saliendo del trabajo?',
        partnerDa: 'Det er allerede fredag! Har du lyst til at tage ud efter tacos eller en mezcal efter arbejde?',
        instructionDa: 'Svar entusiastisk på spansk: brug "¡Qué padre!", sig hvad du har lyst til, og foreslå at koordinere tidspunktet.',
        suggestedEs: '¡Qué padre! Sí, se me antoja muchísimo ir por tacos. Nos ponemos de acuerdo a las seis.',
        keyWords: ['padre', 'antoja', 'acuerdo']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Lad os koordinere på WhatsApp – jeg har virkelig lyst til at skåle i aften."',
        expectedEs: 'Nos ponemos de acuerdo por WhatsApp; se me antoja mucho brindar esta noche.',
        acceptedVariants: [
          'Vamos a ponernos de acuerdo por WhatsApp, se me antoja brindar hoy en la noche'
        ],
        requiredConcepts: ['acuerdo', 'antoja', 'brindar']
      },
      {
        type: 'compose',
        promptDa: 'Send en varm takkebesked dagen efter en middag med mexicanske kolleger ("pasar un buen rato" + "invitar").',
        sampleEs: '¡Hola a todos! Muchas gracias por invitarme ayer, pasamos un rato padrísimo. ¡Hay que repetirlo pronto!',
        requiredConcepts: ['invit', 'rato']
      }
    ]
  },

  {
    id: 'food-3',
    themeId: 'food',
    number: 9,
    title: 'Allergier, anbefalinger & delt regning',
    summary: 'Håndter kostbehov, spørg om anbefalinger og del regningen gnidningsfrit.',
    words: [
      {
        id: 'w_alergia',
        es: 'tener alergia a',
        da: 'at være allergisk over for',
        category: 'Mad',
        mexicanNote: 'Vigtig i Mexico ved nødder (cacahuate i mole!), skaldyr (mariscos) eller gluten.',
        exampleEs: 'Tengo alergia al cacahuate, ¿este mole lleva almendras o nueces?',
        exampleDa: 'Jeg er allergisk over for peanuts – indeholder denne mole mandler eller nødder?'
      },
      {
        id: 'w_recomendar',
        es: 'recomendar',
        da: 'at anbefale',
        category: 'Mad',
        mexicanNote: 'E → IE stammevokalændring: "¿Qué nos recomienda de la casa?"',
        exampleEs: '¿Qué plato típico me recomienda si es mi primera vez aquí?',
        exampleDa: 'Hvilken typisk ret anbefaler De mig, hvis det er min første gang her?'
      },
      {
        id: 'w_compartir',
        es: 'compartir',
        da: 'at dele (mad/oplevelser)',
        category: 'Mad',
        mexicanNote: 'I Mexico er "entradas al centro para compartir" (forretter midt på bordet) helt almindeligt.',
        exampleEs: 'Podemos pedir un guacamole al centro para compartir.',
        exampleDa: 'Vi kan bestille en guacamole til midten af bordet til deling.'
      },
      {
        id: 'w_por_separado',
        es: 'por separado',
        da: 'hver for sig (om regningen)',
        category: 'Mad',
        mexicanNote: '"¿Nos cobra por separado?" = Kan vi betale hver for sig?',
        exampleEs: 'Disculpe, ¿podría hacernos las cuentas por separado?',
        exampleDa: 'Undskyld, kunne De lave regningerne hver for sig til os?'
      },
      {
        id: 'w_sin_gluten',
        es: 'sin gluten / sin lácteos',
        da: 'uden gluten / uden mælkeprodukter',
        category: 'Mad',
        mexicanNote: 'Majs-tortillas ("tortillas de maíz") er naturligt glutenfri – godt at vide i Mexico!',
        exampleEs: 'Por suerte casi todos los tacos aquí son de maíz y sin gluten.',
        exampleDa: 'Heldigvis er næsten alle tacos her af majs og uden gluten.'
      },
      {
        id: 'w_delicioso',
        es: 'estuvo delicioso / buenísimo',
        da: 'det smagte fantastisk',
        category: 'Mad',
        mexicanNote: 'Brug "estuvo" (datid) efter måltidet, ikke "fue"!',
        exampleEs: 'Muchas gracias, la comida estuvo deliciosa y la atención también.',
        exampleDa: 'Mange tak, maden smagte fantastisk og betjeningen ligeså.'
      }
    ],
    dialogue: [
      { speaker: 'Mateo', gender: 'male', es: 'Disculpe, un amigo tiene alergia a los mariscos. ¿Qué nos recomienda para compartir?', da: 'Undskyld, en ven er allergisk over for skaldyr. Hvad anbefaler De til deling?' },
      { speaker: 'Sofía', gender: 'female', es: 'Les recomiendo los sopes de champiñones y el queso fundido; no llevan nada de marisco.', da: 'Jeg anbefaler sopes med svampe og smeltet ost; de indeholder intet skaldyr.' },
      { speaker: 'Mateo', gender: 'male', es: 'Perfecto, traiga eso al centro. Y al final, ¿nos puede cobrar por separado?', da: 'Perfekt, kom med det til bordet. Og til sidst, kan vi så betale hver for sig?' },
      { speaker: 'Sofía', gender: 'female', es: 'Sí, claro, nada más me avisan cuando pidan la cuenta.', da: 'Ja, selvfølgelig, bare sig til, når I beder om regningen.' }
    ],
    listening: [
      {
        audioEs: 'Como tengo alergia a los lácteos, el mesero me recomendó pedir las tostadas sin queso ni crema.',
        questionDa: 'Hvordan løste tjeneren allergien?',
        options: [
          'Anbefalede tostadas uden ost og creme fraiche.',
          'Tilbød en gratis dessert i stedet.',
          'Sagde at køkkenet var lukket.'
        ],
        correctIndex: 0
      },
      {
        audioEs: 'Todo estuvo buenísimo, especialmente el pescado que compartimos, y pagamos la cuenta por separado.',
        questionDa: 'Hvordan betalte de?',
        options: [
          'En person betalte for hele bordet.',
          'De betalte hver for sig.',
          'De glemte at betale drikkepenge.'
        ],
        correctIndex: 1
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Sig højt med korrekt udtale af "estuvo" og "recomendó":',
        targetEs: 'Todo estuvo delicioso, gracias por recomendarnos este platillo para compartir.',
        targetDa: 'Det hele smagte fantastisk, tak fordi du anbefalede denne ret til deling.',
        keyWords: ['estuvo', 'compartir']
      },
      {
        mode: 'reply',
        partnerEs: '¿Ya saben qué van a ordenar o quieren que les recomiende algo de la casa?',
        partnerDa: 'Ved I allerede, hvad I vil bestille, eller vil I have, jeg anbefaler noget af husets?',
        instructionDa: 'Svar tjeneren: spørg om en anbefaling, nævn en allergi (fx nødder eller skaldyr), og bed om at dele en forret.',
        suggestedEs: '¿Qué nos recomienda? Es que tengo alergia a los mariscos, pero queremos pedir algo al centro para compartir.',
        keyWords: ['recomienda', 'alergia', 'compartir']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Maden smagte fantastisk. Kan De give os regningerne hver for sig?"',
        expectedEs: 'La comida estuvo deliciosa. ¿Nos puede cobrar por separado?',
        acceptedVariants: [
          'La comida estuvo buenisima. Nos puede hacer la cuenta por separado'
        ],
        requiredConcepts: ['estuvo', 'separado']
      },
      {
        type: 'compose',
        promptDa: 'Skriv til en restaurant for at høre, om de har glutenfrie muligheder og om I kan betale hver for sig.',
        sampleEs: 'Hola, ¿tienen opciones sin gluten para una cena de grupo y es posible pagar por separado?',
        requiredConcepts: ['sin gluten', 'por separado']
      }
    ]
  },

  // ================= THEME 4: DAILY LIFE & ERRANDS =================
  {
    id: 'daily-1',
    themeId: 'daily',
    number: 10,
    title: 'Lejlighed, husleje og praktiske aftaler',
    summary: 'Tal med udlejere om møbler, regninger, reparationer og husleje.',
    words: [
      {
        id: 'w_renta',
        es: 'la renta',
        da: 'huslejen',
        category: 'Hverdag',
        mexicanNote: 'I Mexico siger man "pagar la renta" og "rentar un departamento" (ikke "alquilar" / "piso").',
        exampleEs: 'La renta mensual ya incluye el mantenimiento del edificio.',
        exampleDa: 'Den månedlige husleje inkluderer allerede bygningens vedligeholdelse.'
      },
      {
        id: 'w_amueblado',
        es: 'amueblado / sin amueblar',
        da: 'møbleret / umøbleret',
        category: 'Hverdag',
        mexicanNote: 'Nøgleord når man søger lejlighed for et par måneder i Mexico.',
        exampleEs: 'Busco un departamento amueblado con buena luz natural.',
        exampleDa: 'Jeg leder efter en møbleret lejlighed med godt dagslys.'
      },
      {
        id: 'w_servicios',
        es: 'los servicios',
        da: 'forbrugsudgifter (vand, el, gas, internet)',
        category: 'Hverdag',
        mexicanNote: 'Spørg altid: "¿Los servicios están incluidos en la renta?"',
        exampleEs: 'El agua y el internet están incluidos, pero la luz se paga aparte.',
        exampleDa: 'Vand og internet er inkluderet, men el betales ved siden af.'
      },
      {
        id: 'w_deposito',
        es: 'el depósito',
        da: 'depositum',
        category: 'Hverdag',
        mexicanNote: 'Normalt svarer det til én måneds husleje i Mexico.',
        exampleEs: 'Se pide un mes de depósito y una identificación oficial.',
        exampleDa: 'Der kræves én måneds depositum og officielt ID.'
      },
      {
        id: 'w_fuga',
        es: 'la fuga (de agua / gas)',
        da: 'utæthed / lækage',
        category: 'Hverdag',
        mexicanNote: 'Vigtigt at kunne rapportere hurtigt til udlejer eller pedel.',
        exampleEs: 'Creo que hay una fuga de agua debajo del lavabo.',
        exampleDa: 'Jeg tror, der er en vandlækage under håndvasken.'
      },
      {
        id: 'w_al_corriente',
        es: 'ponerse al corriente',
        da: 'at komme ajour (med betaling eller arbejde)',
        category: 'Hverdag',
        mexicanNote: 'Bruges både om regninger og opgaver på jobbet.',
        exampleEs: 'Esta semana me pongo al corriente con todos los recibos.',
        exampleDa: 'I denne uge kommer jeg ajour med alle regningerne.'
      }
    ],
    dialogue: [
      { speaker: 'Mateo', gender: 'male', es: 'Hola, vi el anuncio del departamento. ¿Está amueblado y la renta incluye los servicios?', da: 'Hej, jeg så annoncen for lejligheden. Er den møbleret, og inkluderer huslejen forbrug?' },
      { speaker: 'Sofía', gender: 'female', es: 'Sí, está totalmente amueblado. La renta incluye agua y mantenimiento, solo pagas luz y gas.', da: 'Ja, den er fuldt møbleret. Huslejen inkluderer vand og vedligeholdelse, du betaler kun el og gas.' },
      { speaker: 'Mateo', gender: 'male', es: 'Entiendo. ¿Y cuánto piden de depósito para apartarlo?', da: 'Forstået. Og hvor meget kræver I i depositum for at reservere den?' },
      { speaker: 'Sofía', gender: 'female', es: 'Un mes de depósito. Además tenemos un plomero de confianza por si alguna vez hay una fuga.', da: 'Én måneds depositum. Desuden har vi en fast blikkenslager, hvis der nogensinde skulle være en lækage.' }
    ],
    listening: [
      {
        audioEs: 'El departamento amueblado cuesta dieciocho mil pesos de renta e incluye todos los servicios menos la electricidad.',
        questionDa: 'Hvilken udgift er IKKE inkluderet i huslejen?',
        options: [
          'Møblerne.',
          'Vand og internet.',
          'Elektricitet.'
        ],
        correctIndex: 2
      },
      {
        audioEs: 'Le mandé foto al propietario porque hay una fuga pequeña en la cocina y quiero que la revisen hoy.',
        questionDa: 'Hvorfor sendte lejeren et billede til udlejeren?',
        options: [
          'For at vise hvor pænt køkkenet er.',
          'Fordi der er en lille lækage i køkkenet.',
          'For at bekræfte betaling af depositum.'
        ],
        correctIndex: 1
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Sig spørgsmålet klart til en udlejer:',
        targetEs: '¿La renta mensual ya incluye todos los servicios o se pagan aparte?',
        targetDa: 'Inkluderer den månedlige husleje allerede alt forbrug, eller betales det ved siden af?',
        keyWords: ['renta', 'incluye', 'servicios']
      },
      {
        mode: 'reply',
        partnerEs: '¡Qué gusto que te interesó el departamento! ¿Tienes alguna duda sobre el contrato o el depósito?',
        partnerDa: 'Hvor dejligt at du er interesseret i lejligheden! Har du spørgsmål til kontrakten eller depositummet?',
        instructionDa: 'Spørg om lejligheden er møbleret, og om vand og internet er inkluderet i huslejen.',
        suggestedEs: 'Sí, gracias. ¿El departamento viene amueblado y la renta incluye los servicios como agua e internet?',
        keyWords: ['amueblado', 'renta', 'servicios']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Jeg tror, der er en vandlækage på badeværelset i den møblerede lejlighed."',
        expectedEs: 'Creo que hay una fuga de agua en el baño del departamento amueblado.',
        acceptedVariants: [
          'Creo que hay una fuga de agua en el bano del departamento amueblado'
        ],
        requiredConcepts: ['fuga', 'amueblado']
      },
      {
        type: 'compose',
        promptDa: 'Skriv til din udlejer for at bekræfte, at du har betalt depositum og er kommet ajour med huslejen.',
        sampleEs: 'Hola, te confirmo que ya transferí el depósito y me puse al corriente con la renta de este mes.',
        requiredConcepts: ['depósito', 'corriente', 'renta']
      }
    ]
  },

  {
    id: 'daily-2',
    themeId: 'daily',
    number: 11,
    title: 'På apoteket & hos lægen',
    summary: 'Beskriv symptomer præcist, forstå dosering og spørg om receptpligtig medicin.',
    words: [
      {
        id: 'w_receta',
        es: 'la receta médica',
        da: 'lægerecept',
        category: 'Hverdag',
        mexicanNote: 'I Mexico kræver antibiotika altid "receta médica", men mange apoteker har en læge lige ved siden af!',
        exampleEs: 'Para este antibiótico necesito mostrar la receta médica.',
        exampleDa: 'Til denne antibiotika skal jeg vise en lægerecept.'
      },
      {
        id: 'w_sintomas',
        es: 'los síntomas',
        da: 'symptomerne',
        category: 'Hverdag',
        mexicanNote: 'Husk at "el síntoma" og "los síntomas" er hankøn trods -a endelsen!',
        exampleEs: '¿Desde cuándo empezaste a tener estos síntomas?',
        exampleDa: 'Hvornår begyndte du at få disse symptomer?'
      },
      {
        id: 'w_garganta',
        es: 'el dolor de garganta',
        da: 'ondt i halsen',
        category: 'Hverdag',
        mexicanNote: 'Kan kombineres med alt: "dolor de cabeza", "dolor de estómago".',
        exampleEs: 'Amanecí con mucho dolor de garganta y algo de fiebre.',
        exampleDa: 'Jeg vågnede med meget ondt i halsen og lidt feber.'
      },
      {
        id: 'w_pastillas',
        es: 'las pastillas',
        da: 'pillerne / tabletterne',
        category: 'Hverdag',
        mexicanNote: '"Toma una pastilla cada ocho horas después de comer."',
        exampleEs: '¿Estas pastillas se toman antes o después de los alimentos?',
        exampleDa: 'Skal disse piller tages før eller efter måltider?'
      },
      {
        id: 'w_mareado',
        es: 'mareado / mareada',
        da: 'svimmel / utilpas',
        category: 'Hverdag',
        mexicanNote: 'Bruges med "estar" eller "sentirse": "Me siento un poco mareado por la altura."',
        exampleEs: 'El primer día en Ciudad de México me sentí mareado por la altitud.',
        exampleDa: 'Den første dag i Mexico City følte jeg mig svimmel på grund af højden.'
      },
      {
        id: 'w_sentirse_mejor',
        es: 'sentirse mejor',
        da: 'at få det bedre',
        category: 'Hverdag',
        mexicanNote: 'Uregelmæssigt refleksivt verbum: me siento, te sientes, se siente.',
        exampleEs: 'Descansa hoy y mañana te vas a sentir mucho mejor.',
        exampleDa: 'Hvil dig i dag, så får du det meget bedre i morgen.'
      }
    ],
    dialogue: [
      { speaker: 'Sofía', gender: 'female', es: 'Buenas tardes, ¿qué síntomas tiene? ¿Viene por algún medicamento con receta?', da: 'God eftermiddag, hvilke symptomer har De? Kommer De efter medicin på recept?' },
      { speaker: 'Mateo', gender: 'male', es: 'Desde ayer tengo dolor de garganta y me siento un poco mareado. No traigo receta.', da: 'Siden i går har jeg haft ondt i halsen og føler mig lidt svimmel. Jeg har ikke en recept med.' },
      { speaker: 'Sofía', gender: 'female', es: 'Le puedo dar unas pastillas para la garganta sin receta, y le recomiendo tomar mucha agua.', da: 'Jeg kan give Dem nogle sugetabletter til halsen uden recept, og jeg anbefaler at drikke masser af vand.' },
      { speaker: 'Mateo', gender: 'male', es: 'Muchas gracias. Ojalá con esto me sienta mejor antes de mi viaje.', da: 'Mange tak. Forhåbentlig får jeg det bedre med det her inden min rejse.' }
    ],
    listening: [
      {
        audioEs: 'El médico me dijo que tome una pastilla cada doce horas y que si sigo mareado regrese a consulta.',
        questionDa: 'Hvornår skal patienten komme tilbage til lægen?',
        options: [
          'Hvis svimmelheden fortsætter.',
          'Hver tolvte time.',
          'Når pillerne er helt spist op om en måned.'
        ],
        correctIndex: 0
      },
      {
        audioEs: 'Como no tenía receta médica, no me pudieron vender el medicamento fuerte, pero me dieron algo para los síntomas.',
        questionDa: 'Hvad skete der på apoteket?',
        options: [
          'De gav den stærke medicin gratis.',
          'De nægtede at sælge noget som helst.',
          'De kunne ikke sælge den stærke medicin uden recept, men gav noget mod symptomerne.'
        ],
        correctIndex: 2
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Øv beskrivelsen af symptomer:',
        targetEs: 'Desde anoche tengo dolor de garganta y me siento un poco mareado.',
        targetDa: 'Siden i aftes har jeg haft ondt i halsen og følt mig lidt svimmel.',
        keyWords: ['dolor', 'garganta', 'mareado']
      },
      {
        mode: 'reply',
        partnerEs: 'Hola, pase por favor. Cuénteme, ¿qué síntomas ha tenido y desde cuándo?',
        partnerDa: 'Hej, kom indenfor. Fortæl mig, hvilke symptomer har De haft og siden hvornår?',
        instructionDa: 'Forklar lægen dine symptomer (ondt i halsen, svimmelhed) og spørg, hvilke piller der kan hjælpe dig til at få det bedre.',
        suggestedEs: 'Desde ayer tengo dolor de garganta y me siento mareado. ¿Qué pastillas me recomienda para sentirme mejor?',
        keyWords: ['garganta', 'pastillas', 'mejor']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Har jeg brug for en lægerecept til disse piller mod ondt i halsen?"',
        expectedEs: '¿Necesito receta médica para estas pastillas para el dolor de garganta?',
        acceptedVariants: [
          'Necesito una receta medica para estas pastillas de dolor de garganta'
        ],
        requiredConcepts: ['receta', 'pastillas', 'garganta']
      },
      {
        type: 'compose',
        promptDa: 'Skriv en kort besked til dit team om, at du tager den roligt i dag pga. symptomer, men regner med at få det bedre i morgen.',
        sampleEs: 'Hola equipo, hoy amanecí con síntomas de gripe y algo mareado, así que trabajaré desde casa para sentirme mejor mañana.',
        requiredConcepts: ['síntomas', 'mejor']
      }
    ]
  },

  {
    id: 'daily-3',
    themeId: 'daily',
    number: 12,
    title: 'Bank, vekselkurs, telefon & betaling',
    summary: 'Navigér hæveautomater, gebyrer, kontanter, kort og mobiltankning i Mexico.',
    words: [
      {
        id: 'w_comision',
        es: 'la comisión',
        da: 'gebyret / kommissionen',
        category: 'Hverdag',
        mexicanNote: 'Automater i Mexico tager ofte gebyr ("comisión") for udenlandske kort.',
        exampleEs: 'Este cajero cobra una comisión muy alta, mejor vamos a otro banco.',
        exampleDa: 'Denne hæveautomat tager et meget højt gebyr, lad os hellere gå i en anden bank.'
      },
      {
        id: 'w_tipo_de_cambio',
        es: 'el tipo de cambio',
        da: 'valutakursen',
        category: 'Hverdag',
        mexicanNote: 'Afvis altid automatisk konvertering i automater ("sin conversión") for at få bankens bedre "tipo de cambio".',
        exampleEs: '¿Cuál es el tipo de cambio de hoy entre el peso y el dólar?',
        exampleDa: 'Hvad er dagens valutakurs mellem peso og dollar?'
      },
      {
        id: 'w_efectivo',
        es: 'en efectivo',
        da: 'kontant / med kontanter',
        category: 'Hverdag',
        mexicanNote: 'Mange gadeboder, markeder og taxaer tager stadig kun "efectivo".',
        exampleEs: 'En este mercado solo aceptan pagos en efectivo.',
        exampleDa: 'På dette marked tager de kun imod kontant betaling.'
      },
      {
        id: 'w_tarjeta',
        es: 'pagar con tarjeta',
        da: 'at betale med kort',
        category: 'Hverdag',
        mexicanNote: 'De spørger ofte: "¿Va a pagar con tarjeta de crédito o débito?"',
        exampleEs: '¿Aceptan tarjeta o tienen terminal para pagar sin contacto?',
        exampleDa: 'Tager I imod kort, eller har I terminal til kontaktløs betaling?'
      },
      {
        id: 'w_recarga',
        es: 'hacer una recarga',
        da: 'at tanke taletid/data op',
        category: 'Hverdag',
        mexicanNote: 'I enhver OXXO-butik kan du sige: "Quiero hacer una recarga Telcel de doscientos pesos."',
        exampleEs: 'Se me acabaron los datos, tengo que hacer una recarga en la tienda.',
        exampleDa: 'Jeg er løbet tør for data, jeg skal have tanket op i butikken.'
      },
      {
        id: 'w_salir_caro',
        es: 'salir caro / barato',
        da: 'at blive dyrt / billigt',
        category: 'Hverdag',
        mexicanNote: 'Meget mundret i stedet for "ser caro": "Nos salió muy barato."',
        exampleEs: 'Si aceptas la conversión de la terminal, te va a salir más caro.',
        exampleDa: 'Hvis du accepterer terminalens omregning, bliver det dyrere for dig.'
      }
    ],
    dialogue: [
      { speaker: 'Mateo', gender: 'male', es: 'Disculpe, ¿en esta tienda aceptan pago con tarjeta o solo en efectivo?', da: 'Undskyld, tager I imod kortbetaling i denne butik eller kun kontanter?' },
      { speaker: 'Sofía', gender: 'female', es: 'Sí aceptamos tarjeta, pero si quiere hacer una recarga telefónica es mejor en efectivo.', da: 'Ja, vi tager kort, men hvis De vil tanke telefonen op, er kontant bedre.' },
      { speaker: 'Mateo', gender: 'male', es: 'Ah, perfecto. Es que el cajero de la esquina cobra mucha comisión.', da: 'Aha, perfekt. Det er fordi hæveautomaten på hjørnet tager høje gebyrer.' },
      { speaker: 'Sofía', gender: 'female', es: 'Sí, ese cajero siempre sale caro. El del banco azul tiene mejor tipo de cambio.', da: 'Ja, den automat bliver altid dyr. Den ved den blå bank har en bedre kurs.' }
    ],
    listening: [
      {
        audioEs: 'Si pagas con tarjeta extranjera en pesos mexicanos, evitas que te salga caro por un mal tipo de cambio.',
        questionDa: 'Hvad sparer man penge på?',
        options: [
          'At betale i mexicanske pesos med kortet.',
          'At veksle alle sine penge i lufthavnen.',
          'Kun at bruge kontanter på hoteller.'
        ],
        correctIndex: 0
      },
      {
        audioEs: 'Necesito pasar a un OXXO para hacer una recarga de datos antes de pedir el Uber.',
        questionDa: 'Hvorfor skal taleren ind i en OXXO-butik?',
        options: [
          'For at købe kaffe og brød.',
          'For at tanke mobildata op.',
          'For at hæve kontanter uden gebyr.'
        ],
        correctIndex: 1
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Sig denne praktiske sætning højt:',
        targetEs: 'Prefiero pagar en efectivo para evitar la comisión de la terminal.',
        targetDa: 'Jeg foretrækker at betale kontant for at undgå terminalens gebyr.',
        keyWords: ['efectivo', 'comisión']
      },
      {
        mode: 'reply',
        partnerEs: '¿Cómo gusta pagar: en efectivo o con tarjeta? Si es con tarjeta, ¿en pesos o en su moneda?',
        partnerDa: 'Hvordan vil De betale: kontant eller med kort? Hvis med kort, i pesos eller i Deres egen valuta?',
        instructionDa: 'Svar sikkert på spansk: sig at du betaler med kort i mexicanske pesos, fordi den anden kurs bliver dyrere.',
        suggestedEs: 'Con tarjeta y en pesos mexicanos, por favor. Si no, el tipo de cambio me sale mucho más caro.',
        keyWords: ['tarjeta', 'pesos', 'caro']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Jeg vil tanke min telefon op med kontanter, så det ikke bliver dyrt."',
        expectedEs: 'Quiero hacer una recarga en efectivo para que no me salga caro.',
        acceptedVariants: [
          'Voy a hacer una recarga en efectivo para que no salga caro'
        ],
        requiredConcepts: ['recarga', 'efectivo', 'caro']
      },
      {
        type: 'compose',
        promptDa: 'Advar en rejsekammerat i 1–2 sætninger mod en hæveautomat pga. gebyr og valutakurs.',
        sampleEs: 'No uses ese cajero porque cobra mucha comisión y su tipo de cambio sale carísimo.',
        requiredConcepts: ['comisión', 'tipo de cambio']
      }
    ]
  },

  // ================= THEME 5: OPINIONS & PROBLEM SOLVING =================
  {
    id: 'opinions-1',
    themeId: 'opinions',
    number: 13,
    title: 'Small talk om weekenden, rejser & planer',
    summary: 'Tal naturligt om oplevelser, brug konjunktiv med "ojalá" og skift emne elegant.',
    words: [
      {
        id: 'w_fin_de_semana',
        es: 'el fin de semana',
        da: 'weekenden',
        category: 'Socialt',
        mexicanNote: 'I hverdagssprog forkortes det ofte til "el finde" i Mexico!',
        exampleEs: '¿Qué planes tienes para este fin de semana?',
        exampleDa: 'Hvad har du af planer for denne weekend?'
      },
      {
        id: 'w_escapada',
        es: 'una escapada',
        da: 'en smuttur / weekendtur',
        category: 'Rejse',
        mexicanNote: 'Populære "escapadas" fra CDMX er Valle de Bravo, Tepoztlán eller Puebla.',
        exampleEs: 'Hicimos una escapada de dos días a Tepoztlán y descansamos muchísimo.',
        exampleDa: 'Vi tog en todages smuttur til Tepoztlán og fik slappet rigtig meget af.'
      },
      {
        id: 'w_valer_la_pena',
        es: 'valer la pena',
        da: 'at være det værd / umagen værd',
        category: 'Samtale',
        mexicanNote: 'Essentielt B1-udtryk til anbefalinger af steder, film og projekter.',
        exampleEs: 'El viaje en camión es largo, pero Oaxaca vale totalmente la pena.',
        exampleDa: 'Busturen er lang, men Oaxaca er fuldstændig det værd.'
      },
      {
        id: 'w_descansar',
        es: 'descansar',
        da: 'at hvile ud / slappe af',
        category: 'Hverdag',
        mexicanNote: 'Bruges ofte i hilsner fredag eftermiddag: "¡Que descanses!"',
        exampleEs: 'Después de una semana pesada, solo quiero descansar en casa.',
        exampleDa: 'Efter en tung uge vil jeg bare hvile ud derhjemme.'
      },
      {
        id: 'w_ojala',
        es: 'ojalá (que) + subjuntivo',
        da: 'forhåbentlig / gid',
        category: 'Grammatik',
        mexicanNote: 'Udløser næsten altid konjunktiv (subjuntivo): "Ojalá haga buen clima" / "Ojalá puedas ir".',
        exampleEs: 'Ojalá no llueva mañana para poder caminar por el centro.',
        exampleDa: 'Forhåbentlig regner det ikke i morgen, så vi kan gå rundt i centrum.'
      },
      {
        id: 'w_por_cierto',
        es: 'por cierto',
        da: 'forresten / apropos',
        category: 'Samtale',
        mexicanNote: 'Perfekt bindeord til at skifte emne blødt midt i en samtale.',
        exampleEs: 'Por cierto, ¿ya probaste el café de especialidad de la esquina?',
        exampleDa: 'Forresten, har du prøvet specialkaffen på hjørnet?'
      }
    ],
    dialogue: [
      { speaker: 'Sofía', gender: 'female', es: '¿Cómo te fue el fin de semana? Vi que saliste de la ciudad.', da: 'Hvordan gik din weekend? Jeg så, at du tog ud af byen.' },
      { speaker: 'Mateo', gender: 'male', es: '¡Muy bien! Hice una escapada a Puebla. La arquitectura y la comida valen muchísimo la pena.', da: 'Rigtig godt! Jeg tog en smuttur til Puebla. Arkitekturen og maden er virkelig det værd.' },
      { speaker: 'Sofía', gender: 'female', es: 'Qué envidia, yo me quedé a descansar. Por cierto, ¿vas a la cena del jueves?', da: 'Hvor lækkert, jeg blev hjemme for at slappe af. Forresten, skal du med til middagen på torsdag?' },
      { speaker: 'Mateo', gender: 'male', es: 'Sí, claro. Ojalá alcancemos lugar en la terraza porque va a estar muy rico el clima.', da: 'Ja, selvfølgelig. Forhåbentlig får vi plads på terrassen, for vejret bliver skønt.' }
    ],
    listening: [
      {
        audioEs: 'Ojalá tengas tiempo el próximo fin de semana para hacer una escapada; ese pueblo mágico vale la pena.',
        questionDa: 'Hvad håber taleren?',
        options: [
          'At modtageren har tid næste weekend til en smuttur til en hyggelig by.',
          'At de skal arbejde over hele næste weekend.',
          'At rejsen ikke bliver for dyr.'
        ],
        correctIndex: 0
      },
      {
        audioEs: 'Por cierto, aunque no pude descansar mucho el domingo, volvería a ir porque el paisaje valió la pena.',
        questionDa: 'Fortryder taleren søndagen?',
        options: [
          'Ja, fordi taleren ikke fik hvilet ud.',
          'Nej, udsigten gjorde det hele værd.',
          'Ja, fordi det regnede hele dagen.'
        ],
        correctIndex: 1
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Øv konjunktiv med "ojalá":',
        targetEs: 'Ojalá haga buen tiempo este fin de semana porque vale mucho la pena ir.',
        targetDa: 'Forhåbentlig bliver det godt vejr i weekenden, for det er virkelig værd at tage afsted.',
        keyWords: ['ojalá', 'fin de semana', 'pena']
      },
      {
        mode: 'reply',
        partnerEs: '¿Qué planes tienes para este fin de semana? ¿Vas a descansar o piensas viajar?',
        partnerDa: 'Hvad har du af planer i weekenden? Skal du slappe af, eller tænker du på at rejse?',
        instructionDa: 'Svar naturligt: fortæl om en lille weekendtur eller afslapning, og brug "ojalá" eller "por cierto".',
        suggestedEs: 'Quiero hacer una escapada corta cerca de la ciudad para descansar. Ojalá no haya mucho tráfico. Por cierto, ¿tú qué vas a hacer?',
        keyWords: ['escapada', 'descansar', 'ojalá']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Forresten, turen til Oaxaca er det værd; forhåbentlig kan du tage afsted snart."',
        expectedEs: 'Por cierto, el viaje a Oaxaca vale la pena; ojalá puedas ir pronto.',
        acceptedVariants: [
          'Por cierto el viaje a Oaxaca vale la pena, ojala que puedas ir pronto'
        ],
        requiredConcepts: ['por cierto', 'vale la pena', 'ojalá']
      },
      {
        type: 'compose',
        promptDa: 'Fortæl en kollega om din weekend i 2 sætninger med "escapada" og "descansar".',
        sampleEs: 'El sábado hice una escapada a la montaña y el domingo aproveché para descansar y leer.',
        requiredConcepts: ['escapada', 'descansar']
      }
    ]
  },

  {
    id: 'opinions-2',
    themeId: 'opinions',
    number: 14,
    title: 'Meninger & høflig uenighed på mexicansk',
    summary: 'Udtryk nuancerede synspunkter uden at virke kontant i en mexicansk samtale.',
    words: [
      {
        id: 'w_punto_de_vista',
        es: 'desde mi punto de vista',
        da: 'set fra mit synspunkt',
        category: 'Samtale',
        mexicanNote: 'Blød og diplomatisk måde at indlede sin mening på i et møde.',
        exampleEs: 'Desde mi punto de vista, conviene empezar con una prueba piloto.',
        exampleDa: 'Set fra mit synspunkt giver det mening at starte med en pilottest.'
      },
      {
        id: 'w_tener_razon',
        es: 'tener razón',
        da: 'at have ret',
        category: 'Samtale',
        mexicanNote: '"Tienes toda la razón, pero..." er den perfekte måde at være delvist uenig uden konflikt.',
        exampleEs: 'Tienes razón en el costo, aunque el beneficio a largo plazo es mayor.',
        exampleDa: 'Du har ret angående prisen, selvom fordelen på lang sigt er større.'
      },
      {
        id: 'w_sin_embargo',
        es: 'sin embargo',
        da: 'ikke desto mindre / dog',
        category: 'Grammatik',
        mexicanNote: 'Løfter dit spanske fra A2 ("pero") til rigtigt B1-niveau.',
        exampleEs: 'El plan suena bien; sin embargo, nos falta confirmar el presupuesto.',
        exampleDa: 'Planen lyder god; dog mangler vi at bekræfte budgettet.'
      },
      {
        id: 'w_a_pesar_de',
        es: 'a pesar de',
        da: 'på trods af / trods',
        category: 'Grammatik',
        mexicanNote: 'Følges af substantiv eller infinitiv: "A pesar del tráfico, llegamos puntuales."',
        exampleEs: 'A pesar de los retrasos, el equipo mantuvo una actitud muy positiva.',
        exampleDa: 'Trods forsinkelserne bevarede teamet en meget positiv indstilling.'
      },
      {
        id: 'w_depende',
        es: 'depende de',
        da: 'det afhænger af',
        category: 'Samtale',
        mexicanNote: 'Altid "depende DE", aldrig bare "depende sobre".',
        exampleEs: 'Todo depende de cuándo llegue la aprobación final.',
        exampleDa: 'Det hele afhænger af, hvornår den endelige godkendelse kommer.'
      },
      {
        id: 'w_mande',
        es: '¿Mande?',
        da: 'Undskyld, hvad sagde du? / Ja?',
        category: 'Mexicanisme',
        mexicanNote: 'Meget typisk mexicansk høfligt svar, når nogen kalder på dig eller du ikke hørte hvad de sagde (i stedet for "¿Qué?").',
        exampleEs: '—¡Mateo! —¿Mande? ¿Me llamabas?',
        exampleDa: '—Mateo! —Ja? Kaldte du på mig?'
      }
    ],
    dialogue: [
      { speaker: 'Mateo', gender: 'male', es: '¿Crees que sea buena idea lanzar el producto este mes?', da: 'Tror du, det er en god idé at lancere produktet i denne måned?' },
      { speaker: 'Sofía', gender: 'female', es: 'Tienes razón en que hay prisa; sin embargo, desde mi punto de vista falta probarlo más.', da: 'Du har ret i, at der er travlt; dog mangler vi set fra mit synspunkt at teste det mere.' },
      { speaker: 'Mateo', gender: 'male', es: '¿Mande? No te escuché bien por el ruido. ¿Dices que mejor esperamos?', da: 'Undskyld, hvad sagde du? Jeg hørte dig ikke godt pga. støjen. Siger du, vi hellere må vente?' },
      { speaker: 'Sofía', gender: 'female', es: 'Depende de los resultados de mañana. A pesar de la presión, es mejor salir seguros.', da: 'Det afhænger af resultaterne i morgen. Trods presset er det bedst at gå sikkert i luften.' }
    ],
    listening: [
      {
        audioEs: 'Tienes razón en que es urgente; sin embargo, desde mi punto de vista debemos revisar los riesgos primero.',
        questionDa: 'Hvad er talerens holdning?',
        options: [
          'Enig i at det haster, men mener stadig at risici bør gennemgås først.',
          'Helt uenig og vil droppe projektet.',
          'Mener ikke det haster overhovedet.'
        ],
        correctIndex: 0
      },
      {
        audioEs: 'A pesar de que el presupuesto es limitado, todo depende de cómo organicemos las prioridades.',
        questionDa: 'Hvad afhænger succesen af?',
        options: [
          'At få et større budget.',
          'Hvordan de organiserer prioriteterne.',
          'At hyre flere medarbejdere.'
        ],
        correctIndex: 1
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Øv diplomatisk uenighed:',
        targetEs: 'Tienes razón, pero desde mi punto de vista todo depende del presupuesto.',
        targetDa: 'Du har ret, men set fra mit synspunkt afhænger det hele af budgettet.',
        keyWords: ['razón', 'punto de vista', 'depende']
      },
      {
        mode: 'reply',
        partnerEs: 'Yo pienso que trabajar totalmente remoto es mejor que ir a la oficina. ¿Tú qué opinas?',
        partnerDa: 'Jeg synes, det er bedre at arbejde helt remote end at møde på kontoret. Hvad mener du?',
        instructionDa: 'Svar nuanceret på spansk: anerkend din partners pointe ("tener razón"), men giv dit eget synspunkt med "sin embargo" eller "depende de".',
        suggestedEs: 'Tienes razón en que se ahorra tiempo de traslado; sin embargo, desde mi punto de vista depende del equipo.',
        keyWords: ['razón', 'sin embargo', 'punto de vista']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "På trods af problemet afhænger løsningen af vores team."',
        expectedEs: 'A pesar del problema, la solución depende de nuestro equipo.',
        acceptedVariants: [
          'A pesar del problema la solucion depende de nuestro equipo'
        ],
        requiredConcepts: ['a pesar de', 'depende', 'equipo']
      },
      {
        type: 'compose',
        promptDa: 'Skriv din mening om at arbejde eller rejse i Mexico ved at bruge "desde mi punto de vista" og "sin embargo".',
        sampleEs: 'Desde mi punto de vista, vivir en México es una gran experiencia; sin embargo, el tráfico puede ser complicado.',
        requiredConcepts: ['punto de vista', 'sin embargo']
      }
    ]
  },

  {
    id: 'opinions-3',
    themeId: 'opinions',
    number: 15,
    title: 'Akut problemløsning: refundering & ombooking',
    summary: 'Håndter fejl, kvitteringer, refusioner og ombookinger klart og bestemt på spansk.',
    words: [
      {
        id: 'w_reembolso',
        es: 'el reembolso',
        da: 'refusionen / tilbagebetalingen',
        category: 'Rejse',
        mexicanNote: 'Bruges over for flyselskaber, hoteller og netbutikker.',
        exampleEs: 'Solicité el reembolso completo porque cancelaron el servicio.',
        exampleDa: 'Jeg anmodede om fuld refusion, fordi de aflyste tjenesten.'
      },
      {
        id: 'w_reprogramar',
        es: 'reprogramar',
        da: 'at ombooke / flytte et tidspunkt',
        category: 'Job',
        mexicanNote: 'Bruges både om flyafgange og arbejdsmøder.',
        exampleEs: '¿Podemos reprogramar nuestra junta para el jueves a las diez?',
        exampleDa: 'Kan vi flytte vores møde til torsdag klokken ti?'
      },
      {
        id: 'w_comprobante',
        es: 'el comprobante',
        da: 'kvitteringen / beviset (for betaling)',
        category: 'Hverdag',
        mexicanNote: 'I Mexico beder mange om "comprobante de pago" eller "factura" (skattefaktura).',
        exampleEs: 'Aquí tengo el comprobante de la transferencia por si lo necesitan.',
        exampleDa: 'Her har jeg kvitteringen på overførslen, hvis I får brug for den.'
      },
      {
        id: 'w_hacerse_responsable',
        es: 'hacerse responsable',
        da: 'at tage ansvaret / hæfte for',
        category: 'Samtale',
        mexicanNote: 'Fast men høflig måde at kræve handling ved fejl.',
        exampleEs: 'La aerolínea debe hacerse responsable del equipaje perdido.',
        exampleDa: 'Flyselskabet bør tage ansvar for den mistede bagage.'
      },
      {
        id: 'w_lo_antes_posible',
        es: 'lo antes posible',
        da: 'hurtigst muligt',
        category: 'Job',
        mexicanNote: 'Alternativ til det lidt koldere "urgente".',
        exampleEs: 'Necesito que resolvamos este inconveniente lo antes posible.',
        exampleDa: 'Jeg har brug for, at vi får løst denne ulempe hurtigst muligt.'
      },
      {
        id: 'w_quedar_pendiente',
        es: 'quedar al pendiente',
        da: 'at holde sig opdateret / følge tæt op',
        category: 'Mexicanisme',
        mexicanNote: 'Klassisk mexicansk afslutning på e-mails og opkald: "Quedo al pendiente de su respuesta."',
        exampleEs: 'Le mando el documento y quedo al pendiente de cualquier comentario.',
        exampleDa: 'Jeg sender Dem dokumentet og afventer/holder øje med eventuelle kommentarer.'
      }
    ],
    dialogue: [
      { speaker: 'Mateo', gender: 'male', es: 'Buenas tardes, cancelaron mi vuelo de conexión y necesito reprogramar para hoy mismo.', da: 'God eftermiddag, de aflyste mit tilslutningsfly, og jeg har brug for at ombooke til i dag.' },
      { speaker: 'Sofía', gender: 'female', es: 'Con gusto lo reviso. ¿Me puede mostrar su boleto o el comprobante de compra?', da: 'Det tjekker jeg gerne. Kan De vise mig Deres billet eller købskvittering?' },
      { speaker: 'Mateo', gender: 'male', es: 'Aquí está. Si no hay lugar hoy, entonces prefiero solicitar un reembolso completo.', da: 'Værsgo. Hvis der ikke er plads i dag, foretrækker jeg at bede om fuld refusion.' },
      { speaker: 'Sofía', gender: 'female', es: 'Entiendo perfectamente, nos hacemos responsables del cambio y se lo resuelvo lo antes posible.', da: 'Det forstår jeg fuldt ud, vi tager ansvar for ændringen og løser det hurtigst muligt for Dem.' }
    ],
    listening: [
      {
        audioEs: 'Como ya envié el comprobante, quedo al pendiente del reembolso y espero recibirlo lo antes posible.',
        questionDa: 'Hvad afventer taleren?',
        options: [
          'En bekræftelse på en ny hotelbooking.',
          'At modtage sin tilbagebetaling hurtigst muligt.',
          'At flytte et møde til næste uge.'
        ],
        correctIndex: 1
      },
      {
        audioEs: 'La empresa tuvo que reprogramar el envío y hacerse responsable de los gastos adicionales.',
        questionDa: 'Hvad gjorde virksomheden?',
        options: [
          'Ombookede forsendelsen og tog ansvar for de ekstra omkostninger.',
          'Nægtede at sende varen uden ny betaling.',
          'Lukkede kundeserviceafdelingen.'
        ],
        correctIndex: 0
      }
    ],
    speaking: [
      {
        mode: 'shadow',
        promptDa: 'Sig denne bestemte men høflige sætning højt:',
        targetEs: 'Aquí tengo el comprobante y necesito resolver esto lo antes posible.',
        targetDa: 'Her har jeg kvitteringen, og jeg har brug for at få løst dette hurtigst muligt.',
        keyWords: ['comprobante', 'antes posible']
      },
      {
        mode: 'reply',
        partnerEs: 'Disculpe, el sistema falló y no aparece su pago registrado para el vuelo de mañana.',
        partnerDa: 'Undskyld, systemet fejlede, og Deres betaling til morgendagens fly fremgår ikke.',
        instructionDa: 'Reagér roligt og klart: sig du har kvitteringen, og bed om enten at få bekræftet/ombooket flyet hurtigst muligt eller få refusion.',
        suggestedEs: 'Aquí tengo el comprobante de pago. Necesito que se hagan responsables y lo resuelvan lo antes posible, o prefiero un reembolso.',
        keyWords: ['comprobante', 'antes posible', 'reembolso']
      }
    ],
    writing: [
      {
        type: 'translate',
        promptDa: 'Skriv på spansk: "Kan vi flytte mødet og få løst problemet hurtigst muligt?"',
        expectedEs: '¿Podemos reprogramar la junta y resolver el problema lo antes posible?',
        acceptedVariants: [
          'Podemos reprogramar la reunion y resolver el problema lo antes posible'
        ],
        requiredConcepts: ['reprogramar', 'antes posible']
      },
      {
        type: 'compose',
        promptDa: 'Skriv en kort klage-/opfølgningsmail om en manglende refusion ("comprobante" + "reembolso" + "quedar al pendiente").',
        sampleEs: 'Hola, adjunto el comprobante de cancelación para tramitar mi reembolso. Quedo al pendiente de su confirmación.',
        requiredConcepts: ['comprobante', 'reembolso', 'pendiente']
      }
    ]
  }
];

export const ROLEPLAY_SCENARIOS = [
  {
    id: 'rp-cafe-colleague',
    title: 'Kaffesnak med ny kollega i CDMX',
    category: 'Job',
    level: 'B1',
    partnerName: 'Alejandro',
    partnerGender: 'male',
    voice: 'Orus',
    contextDa: 'I står ved kaffemaskinen på kontoret i Roma Norte. Alejandro spørger ind til dit arbejde og foreslår frokost.',
    openingEs: '¡Qué onda! Qué bueno que te veo por acá. ¿Cómo te has sentido en tu primera semana aquí en la oficina?',
    openingDa: 'Hvad så! Godt at se dig her. Hvordan har du haft det i din første uge her på kontoret?',
    systemPrompt: 'Eres Alejandro, un colega mexicano amigable y profesional de 32 años trabajando en la Ciudad de México. Hablas español mexicano natural (sin modismos exagerados ni tono infantil), nivel B1-B2. Mantén respuestas de 2-3 frases conversacionales y haz siempre una pregunta natural de seguimiento sobre trabajo, proyectos o vida en la ciudad.'
  },
  {
    id: 'rp-project-meeting',
    title: 'Projektmøde: deadline & prioritering',
    category: 'Job',
    level: 'B1',
    partnerName: 'Valeria',
    partnerGender: 'female',
    voice: 'Gacrux',
    contextDa: 'I har ugentligt statusmøde. En leverandør er forsinket, og I skal blive enige om en ny plan.',
    openingEs: 'Hola, gracias por conectarte puntual. Oye, tenemos un tema con el proveedor: dicen que se van a retrasar tres días. ¿Cómo ves si ajustamos el plazo?',
    openingDa: 'Hej, tak fordi du kom på til tiden. Hør, vi har en sag med leverandøren: de siger, de bliver tre dage forsinket. Hvad siger du til, at vi justerer fristen?',
    systemPrompt: 'Eres Valeria, gerente de proyecto mexicana, clara, respetuosa y práctica. Hablas español mexicano profesional de oficina (usas palabras como junta, pendientes, quedar en, plazo). Responde en 2-3 frases y negocia próximos pasos con el usuario.'
  },
  {
    id: 'rp-taxi-aicm',
    title: 'Taxa fra lufthavnen (AICM) i myldretid',
    category: 'Rejse',
    level: 'B1',
    partnerName: 'Don Roberto',
    partnerGender: 'male',
    voice: 'Charon',
    contextDa: 'Du er lige landet i Mexico City og sidder i taxaen på vej til dit hotel i Condesa.',
    openingEs: '¡Bienvenido a la Ciudad de México! Oiga, ahorita el Viaducto está bastante pesado. ¿Le molesta si tomo un atajo por acá, o prefiere la ruta directa?',
    openingDa: 'Velkommen til Mexico City! Hør, lige nu er der tæt trafik på Viaducto. Gør det noget, hvis jeg tager en genvej heromkring, eller foretrækker De den direkte rute?',
    systemPrompt: 'Eres Don Roberto, un taxista mexicano amable y platicador de 50 años en CDMX. Trata al pasajero de usted con calidez mexicana. Habla sobre tráfico, clima, lugares para comer o recomendaciones locales en 2-3 frases naturales.'
  },
  {
    id: 'rp-hotel-problem',
    title: 'Problem på hotelværelset i Oaxaca',
    category: 'Rejse',
    level: 'B1',
    partnerName: 'Lucía',
    partnerGender: 'female',
    voice: 'Sulafat',
    contextDa: 'Du er tjekket ind, men opdager at wifi og varmt vand driller, og du har et vigtigt videoopkald i morgen.',
    openingEs: 'Buenas tardes, recepción, le atiende Lucía. ¿En qué le puedo ayudar con su cuarto?',
    openingDa: 'God eftermiddag, receptionen, De taler med Lucía. Hvordan kan jeg hjælpe Dem med Deres værelse?',
    systemPrompt: 'Eres Lucía, recepcionista atenta en un hotel boutique en Oaxaca, México. Responde con cortesía mexicana ("con mucho gusto", "disculpe las molestias"), haz preguntas para resolver el problema del huésped y ofrece soluciones concretas en 2-3 frases.'
  },
  {
    id: 'rp-taqueria',
    title: 'Frokost på en travl fonda / taquería',
    category: 'Mad & Socialt',
    level: 'B1',
    partnerName: 'Doña Carmen',
    partnerGender: 'female',
    voice: 'Gacrux',
    contextDa: 'Du bestiller mad i en lokal fonda, skal spørge til chili/allergier og senere bede om regningen.',
    openingEs: '¡Pásele, joven! Hoy tenemos mole poblano, tacos de cochinita y sopa de tortilla. ¿Qué se le antoja comer?',
    openingDa: 'Kom indenfor! I dag har vi mole poblano, cochinita-tacos og tortillasuppe. Hvad har De lyst til at spise?',
    systemPrompt: 'Eres Doña Carmen, dueña cordial de una fonda tradicional en México. Hablas español mexicano cálido, directo y natural. Recomienda platillos, explica qué tan picante es cada salsa y atiende pedidos en 2-3 frases.'
  },
  {
    id: 'rp-pharmacy',
    title: 'På apoteket efter lang flyrejse',
    category: 'Hverdag',
    level: 'B1',
    partnerName: 'Dr. Mendoza',
    partnerGender: 'male',
    voice: 'Charon',
    contextDa: 'Du har ondt i halsen og er lidt svimmel pga. højden i CDMX og skal have gode råd og medicin.',
    openingEs: 'Buenas tardes, pase. ¿Qué molestias o síntomas tiene el día de hoy?',
    openingDa: 'God eftermiddag, kom indenfor. Hvilke gener eller symptomer har De i dag?',
    systemPrompt: 'Eres el Dr. Mendoza, médico en un consultorio anexo a farmacia en México. Pregunta por síntomas, duración y alergias, y da indicaciones claras de dosis en español mexicano profesional en 2-3 frases.'
  },
  {
    id: 'rp-weekend-plans',
    title: 'Weekendplaner med mexicanske venner',
    category: 'Socialt',
    level: 'B1',
    partnerName: 'Fernanda',
    partnerGender: 'female',
    voice: 'Sulafat',
    contextDa: 'I planlægger en weekendtur ("escapada") til Puebla eller Valle de Bravo og diskuterer transport og mad.',
    openingEs: 'Oye, este fin de semana hay puente. ¿Te late si hacemos una escapada a Puebla o prefieres algo más tranquilo como Tepoztlán?',
    openingDa: 'Hør, i denne weekend er der forlænget weekend. Er du frisk på en smuttur til Puebla, eller foretrækker du noget mere roligt som Tepoztlán?',
    systemPrompt: 'Eres Fernanda, amiga mexicana de 30 años. Usas expresiones naturales mexicanas ("¿te late?", "qué padre", "ponernos de acuerdo", "vale la pena") pero de forma clara para nivel B1. Conversa en 2-3 frases y coordina planes con el usuario.'
  },
  {
    id: 'rp-negotiation',
    title: 'Forhandling om aftale & leveringstid',
    category: 'Job',
    level: 'B1',
    partnerName: 'Ing. Morales',
    partnerGender: 'male',
    voice: 'Orus',
    contextDa: 'Du forhandler pris, leveringsfrist og betalingsbetingelser med en lokal leverandør/partner.',
    openingEs: 'Mucho gusto en saludarlo. Ya revisamos su propuesta; nos interesa trabajar juntos, pero el presupuesto nos queda un poco arriba. ¿Qué opciones manejan?',
    openingDa: 'Dejligt at hilse på Dem. Vi har gennemgået Deres oplæg; vi er interesserede i at samarbejde, men budgettet ligger lidt i overkanten for os. Hvilke muligheder har I?',
    systemPrompt: 'Eres el Ingeniero Morales, director de compras mexicano. Eres educado pero firme en la negociación. Usas lenguaje de negocios mexicano ("plazo", "presupuesto", "contar con", "a fin de cuentas"). Responde en 2-3 frases.'
  }
];

export function getAllCurriculumWords() {
  const words = [];
  for (const lesson of LESSONS) {
    for (const w of lesson.words) {
      words.push({ ...w, lessonId: lesson.id, lessonTitle: lesson.title });
    }
  }
  return words;
}
