/*
 * Devora – vragenlijst, opslag en matching
 *
 * Dit bestand gebruikt alleen browser-API's. Het werkt dus rechtstreeks vanuit
 * een lokaal geopend HTML-bestand, zonder Node.js, server of externe library.
 */

(function () {
  "use strict";

  var STORAGE_KEY = "devora-user-answers-v1";
  var memoryAnswers = {};

  /*
   * Elke vraag heeft een stabiel id. Die id's zijn ook de sleutels in het
   * antwoordobject dat in localStorage wordt opgeslagen.
   */
  var questions = [
    {
      id: "primaryUses",
      category: "Gebruik",
      title: "Waarvoor gebruik je je smartphone het meest?",
      description:
        "Kies alles wat echt een groot deel van je dagelijks gebruik uitmaakt.",
      type: "checkbox",
      required: true,
      options: [
        {
          value: "daily",
          label: "Contact en dagelijks gebruik",
          description: "Bellen, chatten, sociale media en praktische apps.",
        },
        {
          value: "work",
          label: "Werk of studie",
          description:
            "E-mail, documenten, agenda's, videovergaderen en productiviteit.",
        },
        {
          value: "photo",
          label: "Foto's en video's maken",
          description: "Momenten vastleggen en delen is belangrijk voor me.",
        },
        {
          value: "gaming",
          label: "Games spelen",
          description:
            "Van een spelletje tussendoor tot grafisch zwaardere games.",
        },
        {
          value: "streaming",
          label: "Video en entertainment",
          description: "Series, YouTube, livestreams, muziek en lezen.",
        },
        {
          value: "travel",
          label: "Veel onderweg",
          description:
            "Navigatie, tickets, mobiel internet en gebruik buiten de deur.",
        },
      ],
    },
    {
      id: "dailyIntensity",
      category: "Gebruik",
      title: "Hoe intensief gebruik je je telefoon op een gewone dag?",
      description:
        "Denk aan actieve schermtijd, niet alleen aan hoe vaak je hem oppakt.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Licht",
        2: "Rustig",
        3: "Gemiddeld",
        4: "Intensief",
        5: "Zeer intensief",
      },
      lowLabel: "Af en toe",
      highLabel: "De hele dag",
    },
    {
      id: "useContext",
      category: "Gebruik",
      title: "Waar gebruik je je telefoon het vaakst?",
      description:
        "Dit helpt ons onder meer batterij, schermhelderheid en connectiviteit te wegen.",
      type: "radio",
      required: true,
      options: [
        {
          value: "mostlyHome",
          label: "Vooral thuis of op kantoor",
          description: "Meestal dichtbij een stopcontact en wifi.",
        },
        {
          value: "balanced",
          label: "Een mix van thuis en onderweg",
          description: "Ik wissel regelmatig tussen verschillende plekken.",
        },
        {
          value: "onTheGo",
          label: "Vaak onderweg",
          description:
            "Ik reken op mijn telefoon tijdens reizen, werk of uitstappen.",
        },
      ],
    },
    {
      id: "performancePriority",
      category: "Prestaties",
      title: "Hoe belangrijk is het dat alles snel en vlot reageert?",
      description:
        "Denk aan apps openen, navigeren, fotoverwerking en algemene soepelheid.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Niet zo belangrijk",
        2: "Licht belangrijk",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Essentieel",
      },
      lowLabel: "Basis is genoeg",
      highLabel: "Altijd razendsnel",
    },
    {
      id: "multitasking",
      category: "Prestaties",
      title: "Hoe vaak wissel je snel tussen meerdere apps?",
      description:
        "Bijvoorbeeld chatten tijdens navigatie, documenten, camera of muziek tegelijk gebruiken.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Bijna nooit",
        2: "Soms",
        3: "Regelmatig",
        4: "Vaak",
        5: "Constant",
      },
      lowLabel: "Eén app tegelijk",
      highLabel: "Veel tegelijk",
    },
    {
      id: "gamingFrequency",
      category: "Prestaties",
      title: "Hoe vaak speel je games op je smartphone?",
      description:
        "We vragen daarna nog naar het type games, zodat casual en veeleisend gebruik niet op één hoop belanden.",
      type: "radio",
      required: true,
      options: [
        {
          value: "none",
          label: "Nooit",
          description: "Games spelen is geen factor voor mijn keuze.",
        },
        {
          value: "occasional",
          label: "Af en toe",
          description: "Kleine of eenvoudige games tussendoor.",
        },
        {
          value: "regular",
          label: "Regelmatig",
          description: "Meerdere keren per week.",
        },
        {
          value: "frequent",
          label: "Vaak",
          description: "Bijna dagelijks of langere sessies.",
        },
        {
          value: "competitive",
          label: "Intensief",
          description: "Veeleisende of competitieve games zijn belangrijk.",
        },
      ],
    },
    {
      id: "gamingGenres",
      category: "Prestaties",
      title: "Welk soort games speel je vooral?",
      description: "Kies 'Ik speel geen games' als dat voor jou geldt.",
      type: "checkbox",
      required: true,
      exclusiveValue: "none",
      options: [
        {
          value: "none",
          label: "Ik speel geen games",
          description: "Gaming hoeft niet mee te tellen.",
        },
        {
          value: "casual",
          label: "Puzzels en casual games",
          description: "Korte, minder grafisch zware games.",
        },
        {
          value: "action",
          label: "Actie en shooters",
          description: "Snelheid en vloeiende beelden zijn belangrijk.",
        },
        {
          value: "racing",
          label: "Race- of sportgames",
          description: "Snelle respons en een goed scherm helpen.",
        },
        {
          value: "openWorld",
          label: "Grote of grafisch zware games",
          description: "Ik wil langere sessies zonder veel compromissen.",
        },
      ],
    },
    {
      id: "keepDuration",
      category: "Levensduur",
      title: "Hoe lang wil je idealiter met je volgende telefoon doen?",
      description:
        "Dit geeft meer gewicht aan bouwkwaliteit, prestaties en software-updates.",
      type: "select",
      required: true,
      placeholder: "Kies een periode",
      options: [
        { value: "2", label: "Ongeveer 2 jaar" },
        { value: "3", label: "Ongeveer 3 jaar" },
        { value: "4", label: "Ongeveer 4 jaar" },
        { value: "5", label: "5 jaar of langer" },
      ],
    },
    {
      id: "photoPriority",
      category: "Camera",
      title: "Hoe belangrijk zijn mooie foto's voor jou?",
      description:
        "Denk aan gewone foto's van mensen, reizen, huisdieren of dagelijkse momenten.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Een beetje",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Topprioriteit",
      },
      lowLabel: "Alleen praktisch",
      highLabel: "Ik wil topkwaliteit",
    },
    {
      id: "lowLight",
      category: "Camera",
      title: "Hoe vaak maak je foto's bij weinig licht?",
      description:
        "Bijvoorbeeld binnen, 's avonds, op een feestje of tijdens een concert.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Bijna nooit",
        2: "Soms",
        3: "Regelmatig",
        4: "Vaak",
        5: "Heel vaak",
      },
      lowLabel: "Meestal overdag",
      highLabel: "Ook in het donker",
    },
    {
      id: "videoPriority",
      category: "Camera",
      title: "Hoe belangrijk is video opnemen voor jou?",
      description:
        "Van korte video's voor sociale media tot vakanties of werkopnames.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Af en toe",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Essentieel",
      },
      lowLabel: "Alleen een clipje",
      highLabel: "Veel en graag filmen",
    },
    {
      id: "zoomPriority",
      category: "Camera",
      title: "Hoe belangrijk is een goede zoomcamera?",
      description:
        "Handig voor reizen, sport, dieren of details die niet dichtbij zijn.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 2,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Handig",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Essentieel",
      },
      lowLabel: "Ik kom dichterbij",
      highLabel: "Ik wil ver inzoomen",
    },
    {
      id: "selfiePriority",
      category: "Camera",
      title: "Hoeveel waarde hecht je aan selfies en videogesprekken?",
      description:
        "Dit kijkt vooral naar de frontcamera en consistente beeldkwaliteit.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Af en toe",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Topprioriteit",
      },
      lowLabel: "Zelden vooraan",
      highLabel: "Vaak in beeld",
    },
    {
      id: "motionPriority",
      category: "Camera",
      title: "Fotografeer je vaak bewegende onderwerpen?",
      description:
        "Bijvoorbeeld kinderen, huisdieren, sport of andere snelle momenten.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 2,
      valueLabels: {
        1: "Bijna nooit",
        2: "Soms",
        3: "Regelmatig",
        4: "Vaak",
        5: "Heel vaak",
      },
      lowLabel: "Meestal stilstaand",
      highLabel: "Vaak in beweging",
    },
    {
      id: "screenSize",
      category: "Scherm",
      title: "Welk schermformaat voelt het prettigst?",
      description:
        "Er is geen beter formaat: kies wat het beste bij je handen en gebruik past.",
      type: "radio",
      required: true,
      options: [
        {
          value: "compact",
          label: "Compact",
          description: "Gemakkelijk met één hand en in een broekzak.",
        },
        {
          value: "balanced",
          label: "Gemiddeld",
          description: "Een middenweg tussen comfort en kijkruimte.",
        },
        {
          value: "large",
          label: "Groot",
          description: "Meer ruimte voor video, werk en lezen.",
        },
        {
          value: "extraLarge",
          label: "Zo groot mogelijk",
          description: "Een ruim scherm is belangrijker dan compactheid.",
        },
      ],
    },
    {
      id: "displayQuality",
      category: "Scherm",
      title: "Hoe belangrijk zijn scherpe kleuren en een mooi scherm?",
      description:
        "Dit gaat om contrast, resolutie en de algemene kijkervaring.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Basis is genoeg",
        2: "Licht belangrijk",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Topprioriteit",
      },
      lowLabel: "Functioneel",
      highLabel: "Zo mooi mogelijk",
    },
    {
      id: "refreshPriority",
      category: "Scherm",
      title: "Hoe belangrijk voelt een extra vloeiend scherm?",
      description:
        "Een hogere verversingssnelheid maakt scrollen en games merkbaar soepeler.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Licht belangrijk",
        3: "Fijn om te hebben",
        4: "Zeer belangrijk",
        5: "Essentieel",
      },
      lowLabel: "60 Hz is genoeg",
      highLabel: "Zo vloeiend mogelijk",
    },
    {
      id: "outdoorVisibility",
      category: "Scherm",
      title: "Hoe belangrijk is goede leesbaarheid in fel daglicht?",
      description: "Bijvoorbeeld voor navigatie, berichten of foto's buiten.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Soms handig",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Essentieel",
      },
      lowLabel: "Meestal binnen",
      highLabel: "Veel buiten",
    },
    {
      id: "batteryPriority",
      category: "Batterij",
      title: "Hoe belangrijk is een lange batterijduur voor jou?",
      description:
        "Denk aan een dag zonder oplader, navigatie, veel schermtijd of reizen.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 4,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Handig",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Essentieel",
      },
      lowLabel: "Opladen kan tussendoor",
      highLabel: "Moet lang meegaan",
    },
    {
      id: "fastCharging",
      category: "Batterij",
      title: "Hoe belangrijk is snel opladen met een kabel?",
      description:
        "Dit gaat om snel weer op weg kunnen na een korte laadbeurt.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Handig",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Essentieel",
      },
      lowLabel: "Ik laad 's nachts",
      highLabel: "Snel weer verder",
    },
    {
      id: "wirelessCharging",
      category: "Batterij",
      title: "Hoe belangrijk is draadloos opladen?",
      description: "Kies wat past bij je huidige accessoires en gewoontes.",
      type: "radio",
      required: true,
      options: [
        {
          value: "noPreference",
          label: "Geen voorkeur",
          description: "Dit heeft geen invloed op mijn keuze.",
        },
        {
          value: "nice",
          label: "Leuk meegenomen",
          description: "Handig, maar geen vereiste.",
        },
        {
          value: "important",
          label: "Belangrijk",
          description: "Ik wil het liefst draadloos kunnen laden.",
        },
        {
          value: "mustHave",
          label: "Een vereiste",
          description: "Mijn volgende telefoon moet dit hebben.",
        },
      ],
    },
    {
      id: "brandPreferences",
      category: "Merk",
      title: "Heb je een voorkeur voor een merk?",
      description:
        "Kies geen voorkeur, of selecteer één of meerdere merken die je graag overweegt.",
      type: "checkbox",
      required: true,
      exclusiveValue: "noPreference",
      optionsFromDatabase: true,
    },
    {
      id: "operatingSystem",
      category: "Software",
      title: "Heb je een voorkeur voor een besturingssysteem?",
      description:
        "Kies geen voorkeur als je openstaat voor zowel Android als iOS.",
      type: "radio",
      required: true,
      options: [
        {
          value: "any",
          label: "Geen voorkeur",
          description: "De beste totale match mag Android of iOS zijn.",
        },
        {
          value: "android",
          label: "Android",
          description: "Ik wil graag bij Android blijven of het eens proberen.",
        },
        {
          value: "ios",
          label: "iPhone / iOS",
          description: "Ik wil graag bij Apple blijven of iOS gebruiken.",
        },
      ],
    },
    {
      id: "interfacePreference",
      category: "Software",
      title: "Welke software-ervaring past het best bij je?",
      description:
        "Dit gaat om de balans tussen eenvoud en ruimte om zelf veel in te stellen.",
      type: "radio",
      required: true,
      options: [
        {
          value: "simple",
          label: "Zo eenvoudig mogelijk",
          description:
            "Ik wil een heldere, rustige ervaring zonder veel instellingen.",
        },
        {
          value: "balanced",
          label: "Een goede middenweg",
          description: "Gebruiksgemak én enige vrijheid zijn beide welkom.",
        },
        {
          value: "customisation",
          label: "Veel kunnen aanpassen",
          description:
            "Ik wil meldingen, uiterlijk en gedrag naar mijn hand zetten.",
        },
      ],
    },
    {
      id: "updatesPriority",
      category: "Software",
      title: "Hoe belangrijk zijn jarenlange software- en beveiligingsupdates?",
      description:
        "Vooral relevant als je je toestel lang wilt gebruiken of veiligheid belangrijk vindt.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 4,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Handig",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Essentieel",
      },
      lowLabel: "Niet doorslaggevend",
      highLabel: "Lang ondersteund",
    },
    {
      id: "storageNeed",
      category: "Hardware",
      title: "Hoeveel opslagruimte denk je nodig te hebben?",
      description:
        "Houd rekening met foto's, video's, offline muziek, games en apps over een paar jaar.",
      type: "select",
      required: true,
      placeholder: "Kies je minimale opslag",
      options: [
        { value: "64", label: "64 GB – alleen licht gebruik" },
        { value: "128", label: "128 GB – voor de meeste mensen" },
        { value: "256", label: "256 GB – veel foto's, apps of games" },
        { value: "512", label: "512 GB – veel media of grote games" },
        { value: "1024", label: "1 TB – zeer veel opslag nodig" },
      ],
    },
    {
      id: "buildQuality",
      category: "Hardware",
      title: "Hoe belangrijk zijn een stevige bouwkwaliteit en premium gevoel?",
      description:
        "Denk aan materialen, duurzaamheid en vertrouwen bij dagelijks gebruik.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Een beetje",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Essentieel",
      },
      lowLabel: "Vooral praktisch",
      highLabel: "Moet jarenlang degelijk zijn",
    },
    {
      id: "waterResistance",
      category: "Hardware",
      title: "Hoe belangrijk is water- en stofbestendigheid?",
      description:
        "Bijvoorbeeld door sport, regen, kinderen, werk buiten of een actieve levensstijl.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Handig",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Essentieel",
      },
      lowLabel: "Ik ben voorzichtig",
      highLabel: "Moet goed beschermd zijn",
    },
    {
      id: "portability",
      category: "Hardware",
      title: "Hoe belangrijk is een lichte, makkelijk hanteerbare telefoon?",
      description:
        "Dit weegt formaat en gewicht mee, naast je eerdere schermvoorkeur.",
      type: "range",
      required: true,
      min: 1,
      max: 5,
      step: 1,
      default: 3,
      valueLabels: {
        1: "Niet belangrijk",
        2: "Licht belangrijk",
        3: "Belangrijk",
        4: "Zeer belangrijk",
        5: "Essentieel",
      },
      lowLabel: "Groot mag zijn",
      highLabel: "Zo handzaam mogelijk",
    },
    {
      id: "connectivityNeeds",
      category: "Connectiviteit",
      title: "Welke verbindingen wil je zeker op je volgende telefoon?",
      description: "Kies alleen functies die voor jou echt een verschil maken.",
      type: "checkbox",
      required: true,
      exclusiveValue: "none",
      options: [
        {
          value: "none",
          label: "Geen specifieke vereisten",
          description: "Standaardverbindingen zijn voor mij genoeg.",
        },
        {
          value: "fiveG",
          label: "5G",
          description: "Voor sneller mobiel internet waar beschikbaar.",
        },
        {
          value: "nfc",
          label: "NFC",
          description: "Voor contactloos betalen of toegangspassen.",
        },
        {
          value: "usbC",
          label: "USB-C",
          description: "Voor opladen en accessoires via USB-C.",
        },
        {
          value: "wifi",
          label: "Sterke wifi",
          description: "Voor stabiel streamen, werken en downloads.",
        },
        {
          value: "bluetooth",
          label: "Bluetooth",
          description: "Voor oortjes, horloges, auto of andere accessoires.",
        },
      ],
    },
    {
      id: "budget",
      category: "Budget",
      title: "Wat is ongeveer je maximale budget?",
      description:
        "Dit is belangrijk, maar Devora laat prijs nooit als enige factor beslissen.",
      type: "radio",
      required: true,
      options: [
        {
          value: "400",
          label: "Tot € 400",
          description: "Betaalbaar en functioneel.",
        },
        {
          value: "600",
          label: "Tot € 600",
          description: "Sterke middenklasse.",
        },
        {
          value: "800",
          label: "Tot € 800",
          description: "Veel keuze in het hogere segment.",
        },
        {
          value: "1000",
          label: "Tot € 1.000",
          description: "Premium mogelijkheden zijn welkom.",
        },
        {
          value: "1300",
          label: "Tot € 1.300",
          description: "Ik betaal voor duidelijke meerwaarde.",
        },
        {
          value: "1600",
          label: "Tot € 1.600",
          description: "Budget is ruim als het toestel echt past.",
        },
      ],
    },
    {
      id: "budgetFlexibility",
      category: "Budget",
      title: "Hoe strikt is dat budget voor jou?",
      description:
        "Zo kan Devora een uitzonderlijk passende telefoon net boven je budget wel of niet meewegen.",
      type: "radio",
      required: true,
      options: [
        {
          value: "1",
          label: "Strikt",
          description: "Boven mijn budget is geen optie.",
        },
        {
          value: "3",
          label: "Een kleine marge kan",
          description: "Een beetje meer mag bij duidelijke meerwaarde.",
        },
        {
          value: "5",
          label: "Flexibel",
          description: "De beste totale match mag iets meer kosten.",
        },
      ],
    },
  ];

  function byId(id) {
    return document.getElementById(id);
  }

  function clamp(value, minimum, maximum) {
    return Math.min(Math.max(value, minimum), maximum);
  }

  function asNumber(value, fallback) {
    var parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function answerNumber(answers, key, fallback) {
    return clamp(asNumber(answers[key], fallback), 1, 5);
  }

  function answerList(answers, key) {
    return Array.isArray(answers[key]) ? answers[key] : [];
  }

  function hasAnswer(value) {
    if (Array.isArray(value)) {
      return value.length > 0;
    }
    return value !== undefined && value !== null && String(value).trim() !== "";
  }

  function availableBrandOptions() {
    var brands = {};
    var phoneList =
      typeof smartphones !== "undefined" && Array.isArray(smartphones)
        ? smartphones
        : [];

    phoneList.forEach(function (phone) {
      var brand =
        phone && typeof phone.brand === "string" ? phone.brand.trim() : "";
      if (brand) {
        brands[brand.toLocaleLowerCase()] = brand;
      }
    });

    return [
      {
        value: "noPreference",
        label: "Geen voorkeur",
        description: "Alle merken mogen worden meegenomen in mijn advies.",
      },
    ].concat(
      Object.keys(brands)
        .map(function (key) {
          return brands[key];
        })
        .sort(function (left, right) {
          return left.localeCompare(right, "nl-BE");
        })
        .map(function (brand) {
          return {
            value: brand,
            label: brand,
          };
        }),
    );
  }

  function questionOptions(question) {
    return question.optionsFromDatabase
      ? availableBrandOptions()
      : question.options || [];
  }

  function getStoredAnswers() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        return {};
      }

      var parsed = JSON.parse(saved);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? parsed
        : {};
    } catch (error) {
      // Sommige privacy-instellingen blokkeren localStorage. De vragenlijst
      // blijft dan bruikbaar zolang de pagina open is.
      return memoryAnswers;
    }
  }

  function saveAnswers(answers) {
    memoryAnswers = Object.assign({}, answers);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch (error) {
      // Geen crash als opslag in deze browser niet beschikbaar is.
    }
  }

  function clearAnswers() {
    memoryAnswers = {};
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      // Geen actie nodig: de tijdelijke kopie is hierboven al gewist.
    }
  }

  function isComplete(answers) {
    return questions.every(function (question) {
      return !question.required || hasAnswer(answers[question.id]);
    });
  }

  function createOption(question, option, optionIndex, selected) {
    var label = document.createElement("label");
    label.className = "option-card";

    var input = document.createElement("input");
    input.className = "option-input";
    input.type = question.type;
    input.name = question.id;
    input.value = option.value;
    input.id = "answer-" + question.id + "-" + optionIndex;
    input.checked = Array.isArray(selected)
      ? selected.indexOf(option.value) !== -1
      : selected === option.value;

    var title = document.createElement("span");
    title.className = "option-card__title";
    title.textContent = option.label;

    label.appendChild(input);
    label.appendChild(title);

    if (option.description) {
      var description = document.createElement("span");
      description.className = "option-card__description";
      description.textContent = option.description;
      label.appendChild(description);
    }

    return label;
  }

  function valueLabel(question, value) {
    if (question.valueLabels && question.valueLabels[value]) {
      return question.valueLabels[value];
    }
    return String(value);
  }

  function renderQuestionnaire() {
    var form = byId("quiz-form");
    if (!form) {
      return;
    }

    var category = byId("question-category");
    var title = byId("question-title");
    var description = byId("question-description");
    var inputs = byId("question-inputs");
    var validation = byId("validation-message");
    var progressLabel = byId("progress-label");
    var progressTrack = byId("progress-track");
    var progressBar = byId("progress-bar");
    var backButton = byId("back-button");
    var nextButton = byId("next-button");

    if (
      !category ||
      !title ||
      !description ||
      !inputs ||
      !validation ||
      !progressLabel ||
      !progressTrack ||
      !progressBar ||
      !backButton ||
      !nextButton
    ) {
      return;
    }

    var state = {
      answers: getStoredAnswers(),
      index: 0,
    };

    function currentQuestion() {
      return questions[state.index];
    }

    function setValidation(message) {
      validation.textContent = message || "";
      validation.hidden = !message;
    }

    function readCurrentValue(question) {
      if (question.type === "checkbox") {
        return Array.prototype.slice
          .call(inputs.querySelectorAll("input:checked"))
          .map(function (input) {
            return input.value;
          });
      }

      var input = inputs.querySelector(
        "input:checked, input[type='range'], select",
      );
      return input ? input.value : "";
    }

    function isValid(question, value) {
      if (!question.required) {
        return true;
      }
      return hasAnswer(value);
    }

    function saveCurrentValue(requireValid) {
      var question = currentQuestion();
      var value = readCurrentValue(question);

      if (requireValid && !isValid(question, value)) {
        setValidation("Kies een antwoord om verder te gaan.");
        return false;
      }

      if (hasAnswer(value)) {
        state.answers[question.id] = value;
        saveAnswers(state.answers);
      }
      return true;
    }

    function enforceExclusiveCheckbox(question) {
      if (!question.exclusiveValue) {
        return;
      }

      inputs.addEventListener("change", function (event) {
        var changed = event.target;
        if (!changed.matches("input[type='checkbox']")) {
          return;
        }

        var all = Array.prototype.slice.call(
          inputs.querySelectorAll("input[type='checkbox']"),
        );
        if (changed.value === question.exclusiveValue && changed.checked) {
          all.forEach(function (input) {
            if (input !== changed) {
              input.checked = false;
            }
          });
        } else if (changed.checked) {
          all.forEach(function (input) {
            if (input.value === question.exclusiveValue) {
              input.checked = false;
            }
          });
        }
      });
    }

    function render() {
      var question = currentQuestion();
      var existingValue = state.answers[question.id];
      var selected = hasAnswer(existingValue)
        ? existingValue
        : question.default;
      var progress = Math.round(((state.index + 1) / questions.length) * 100);

      category.textContent = question.category;
      title.textContent = question.title;
      description.textContent = question.description || "";
      title.setAttribute("tabindex", "-1");
      progressLabel.textContent =
        "Vraag " + (state.index + 1) + " van " + questions.length;
      progressTrack.setAttribute("aria-valuemax", String(questions.length));
      progressTrack.setAttribute("aria-valuenow", String(state.index + 1));
      progressBar.style.width = progress + "%";
      backButton.disabled = state.index === 0;
      nextButton.textContent =
        state.index === questions.length - 1
          ? "Bekijk mijn matches"
          : "Volgende";
      setValidation("");

      inputs.replaceChildren();
      inputs.className = "question-inputs";

      if (question.type === "radio" || question.type === "checkbox") {
        questionOptions(question).forEach(function (option, optionIndex) {
          inputs.appendChild(
            createOption(question, option, optionIndex, selected),
          );
        });
        enforceExclusiveCheckbox(question);
      }

      if (question.type === "range") {
        inputs.classList.add("question-inputs--range");
        var rangeWrap = document.createElement("div");
        rangeWrap.className = "range-control";

        var topLine = document.createElement("div");
        topLine.className = "range-control__topline";
        var rangeHint = document.createElement("strong");
        rangeHint.textContent = "Jouw voorkeur";
        var rangeValue = document.createElement("output");
        rangeValue.className = "range-control__value";
        rangeValue.htmlFor = "answer-" + question.id;
        rangeValue.textContent = valueLabel(question, selected);
        topLine.appendChild(rangeHint);
        topLine.appendChild(rangeValue);

        var range = document.createElement("input");
        range.type = "range";
        range.id = "answer-" + question.id;
        range.name = question.id;
        range.min = String(question.min);
        range.max = String(question.max);
        range.step = String(question.step || 1);
        range.value = String(selected || question.default || question.min);
        range.setAttribute("aria-label", question.title);
        range.addEventListener("input", function () {
          rangeValue.textContent = valueLabel(question, range.value);
          setValidation("");
        });

        var labels = document.createElement("div");
        labels.className = "range-control__labels";
        var low = document.createElement("span");
        low.textContent = question.lowLabel || String(question.min);
        var high = document.createElement("span");
        high.textContent = question.highLabel || String(question.max);
        labels.appendChild(low);
        labels.appendChild(high);

        rangeWrap.appendChild(topLine);
        rangeWrap.appendChild(range);
        rangeWrap.appendChild(labels);
        inputs.appendChild(rangeWrap);
      }

      if (question.type === "select") {
        inputs.classList.add("question-inputs--select");
        var selectWrap = document.createElement("div");
        selectWrap.className = "select-control";
        var selectLabel = document.createElement("label");
        selectLabel.htmlFor = "answer-" + question.id;
        selectLabel.textContent = question.placeholder || "Kies een antwoord";
        var select = document.createElement("select");
        select.id = "answer-" + question.id;
        select.name = question.id;
        select.setAttribute("aria-label", question.title);

        var placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = question.placeholder || "Kies een antwoord";
        placeholder.disabled = true;
        placeholder.selected = !hasAnswer(selected);
        select.appendChild(placeholder);

        questionOptions(question).forEach(function (option) {
          var selectOption = document.createElement("option");
          selectOption.value = option.value;
          selectOption.textContent = option.label;
          selectOption.selected = String(selected) === option.value;
          select.appendChild(selectOption);
        });

        select.addEventListener("change", function () {
          setValidation("");
        });
        selectWrap.appendChild(selectLabel);
        selectWrap.appendChild(select);
        inputs.appendChild(selectWrap);
      }
    }

    nextButton.addEventListener("click", function () {
      if (!saveCurrentValue(true)) {
        return;
      }

      if (state.index === questions.length - 1) {
        window.location.href = "resultaten.html";
        return;
      }

      state.index += 1;
      render();
      try {
        title.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        window.scrollTo(0, 0);
      }
    });

    backButton.addEventListener("click", function () {
      saveCurrentValue(false);
      if (state.index > 0) {
        state.index -= 1;
        render();
        try {
          title.focus({ preventScroll: true });
          window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (error) {
          window.scrollTo(0, 0);
        }
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      nextButton.click();
    });

    render();
  }

  function readPath(object, path) {
    return path.split(".").reduce(function (value, key) {
      return value && typeof value === "object" ? value[key] : undefined;
    }, object);
  }

  function phoneMetric(phone, path, fallback) {
    var value = asNumber(readPath(phone, path), NaN);
    return Number.isFinite(value) ? clamp(value, 0, 10) : fallback;
  }

  function average(values, fallback) {
    var usable = values.filter(function (value) {
      return Number.isFinite(value);
    });
    if (!usable.length) {
      return fallback;
    }
    return (
      usable.reduce(function (total, value) {
        return total + value;
      }, 0) / usable.length
    );
  }

  function scoreAtLeast(actual, desired) {
    if (!Number.isFinite(actual)) {
      return 5;
    }
    return clamp((actual / Math.max(desired, 1)) * 10, 0, 10);
  }

  function scoreNear(actual, desired, falloff, fallback) {
    if (!Number.isFinite(actual)) {
      return fallback;
    }
    return clamp(10 - Math.abs(actual - desired) * falloff, 0, 10);
  }

  function featureScore(phone, path) {
    var value = readPath(phone, path);
    if (value === true) {
      return 10;
    }
    if (value === false) {
      return 0;
    }
    return 5;
  }

  function waterScore(phone) {
    var value = readPath(phone, "waterResistance");
    if (typeof value !== "string") {
      return 5;
    }
    var normalized = value.toUpperCase();
    if (
      normalized.indexOf("IP69") !== -1 ||
      normalized.indexOf("IP68") !== -1
    ) {
      return 10;
    }
    if (normalized.indexOf("IP67") !== -1) {
      return 8.5;
    }
    if (
      normalized.indexOf("IP66") !== -1 ||
      normalized.indexOf("IP65") !== -1
    ) {
      return 7;
    }
    if (
      normalized.indexOf("IP54") !== -1 ||
      normalized.indexOf("IP53") !== -1
    ) {
      return 5;
    }
    if (
      normalized.indexOf("GEEN") !== -1 ||
      normalized.indexOf("NONE") !== -1
    ) {
      return 0;
    }
    return 5;
  }

  function budgetScore(phone, answers) {
    var price = asNumber(readPath(phone, "price"), NaN);
    var budget = asNumber(answers.budget, NaN);
    var flexibility = clamp(asNumber(answers.budgetFlexibility, 3), 1, 5);
    if (!Number.isFinite(price) || !Number.isFinite(budget) || budget <= 0) {
      return 5;
    }
    if (price <= budget) {
      return clamp(8.8 + ((budget - price) / budget) * 2.1, 0, 10);
    }
    var overspend = (price - budget) / budget;
    var tolerance = 0.06 + flexibility * 0.065;
    return clamp(8.8 - (overspend / tolerance) * 7.6, 0, 10);
  }

  function operatingSystemScore(phone, answers) {
    var preference = answers.operatingSystem;
    if (preference === "any" || !preference) {
      return 5;
    }
    var os = readPath(phone, "operatingSystem");
    if (typeof os !== "string") {
      return 5;
    }
    return os.toLowerCase() === preference ? 10 : 0;
  }

  function preferredBrands(answers) {
    return answerList(answers, "brandPreferences").filter(function (brand) {
      return brand !== "noPreference" && typeof brand === "string";
    });
  }

  function brandPreferenceScore(phone, answers) {
    var preferences = preferredBrands(answers);
    if (!preferences.length) {
      return 5;
    }

    var brand =
      phone && typeof phone.brand === "string" ? phone.brand.trim() : "";
    if (!brand) {
      return 5;
    }

    return preferences.some(function (preference) {
      return (
        preference.trim().toLocaleLowerCase() === brand.toLocaleLowerCase()
      );
    })
      ? 10
      : 0;
  }

  function gamingNeed(answers) {
    var mapping = {
      none: 1,
      occasional: 4,
      regular: 6,
      frequent: 8,
      competitive: 10,
    };
    var need = mapping[answers.gamingFrequency] || 1;
    var genres = answerList(answers, "gamingGenres");
    if (genres.indexOf("openWorld") !== -1 || genres.indexOf("action") !== -1) {
      need += 0.8;
    }
    return clamp(need, 1, 10);
  }

  function screenSizeTarget(value) {
    var targets = { compact: 6.1, balanced: 6.45, large: 6.7, extraLarge: 6.9 };
    return targets[value] || 6.45;
  }

  function refreshTarget(importance) {
    if (importance <= 1) {
      return 60;
    }
    if (importance <= 3) {
      return 90;
    }
    return 120;
  }

  function storageScore(phone, requiredStorage) {
    var storage = readPath(phone, "storage");
    if (!Array.isArray(storage) || !storage.length) {
      return 5;
    }
    var maximum = Math.max.apply(
      null,
      storage.map(function (value) {
        return asNumber(value, 0);
      }),
    );
    if (!maximum) {
      return 5;
    }
    return scoreAtLeast(maximum, requiredStorage);
  }

  function portabilityScore(phone, answers) {
    var weight = asNumber(readPath(phone, "weight"), NaN);
    var size = asNumber(readPath(phone, "display.size"), NaN);
    if (!Number.isFinite(weight) && !Number.isFinite(size)) {
      return 5;
    }
    var importance = answerNumber(answers, "portability", 3);
    var targetWeight = 217 - importance * 10;
    var weightPart = Number.isFinite(weight)
      ? scoreAtLeast(targetWeight, weight)
      : 5;
    var targetSize = importance >= 4 ? 6.25 : 6.7;
    var sizePart = Number.isFinite(size)
      ? scoreNear(size, targetSize, 11, 5)
      : 5;
    return average([weightPart, sizePart], 5);
  }

  function weightedAverage(parts, fallback) {
    var totalWeight = 0;
    var total = 0;
    parts.forEach(function (part) {
      var score = Number.isFinite(part.score) ? clamp(part.score, 0, 10) : 5;
      var weight = Number.isFinite(part.weight) ? Math.max(part.weight, 0) : 0;
      if (weight > 0) {
        total += score * weight;
        totalWeight += weight;
      }
    });
    return totalWeight ? total / totalWeight : fallback;
  }

  function createComponent(key, score, weight, reason) {
    return {
      key: key,
      score: clamp(score, 0, 10),
      weight: Math.max(weight, 0),
      reason: reason,
    };
  }

  /*
   * Het dynamische deel van het algoritme:
   * - Elke antwoordgroep vormt een score van 0–10.
   * - Het gewicht groeit alleen wanneer de gebruiker die eigenschap belangrijk
   *   maakt (bijvoorbeeld veel games of foto's bij weinig licht).
   * - Budget blijft relevant, maar krijgt nooit genoeg gewicht om alle andere
   *   eigenschappen alleen te bepalen.
   */
  function matchPhone(phone, answers) {
    var uses = answerList(answers, "primaryUses");
    var brandPreferences = preferredBrands(answers);
    var intensity = answerNumber(answers, "dailyIntensity", 3);
    var performanceImportance = answerNumber(answers, "performancePriority", 3);
    var multitaskingImportance = answerNumber(answers, "multitasking", 3);
    var gameNeed = gamingNeed(answers);
    var longTermYears = clamp(asNumber(answers.keepDuration, 3), 2, 5);
    var photoImportance = answerNumber(answers, "photoPriority", 3);
    var lowLightImportance = answerNumber(answers, "lowLight", 3);
    var videoImportance = answerNumber(answers, "videoPriority", 3);
    var zoomImportance = answerNumber(answers, "zoomPriority", 2);
    var selfieImportance = answerNumber(answers, "selfiePriority", 3);
    var motionImportance = answerNumber(answers, "motionPriority", 2);
    var displayImportance = answerNumber(answers, "displayQuality", 3);
    var refreshImportance = answerNumber(answers, "refreshPriority", 3);
    var outdoorImportance = answerNumber(answers, "outdoorVisibility", 3);
    var batteryImportance = answerNumber(answers, "batteryPriority", 4);
    var fastChargingImportance = answerNumber(answers, "fastCharging", 3);
    var updatesImportance = answerNumber(answers, "updatesPriority", 4);
    var buildImportance = answerNumber(answers, "buildQuality", 3);
    var waterImportance = answerNumber(answers, "waterResistance", 3);
    var portabilityImportance = answerNumber(answers, "portability", 3);
    var context = answers.useContext;
    var isOnTheGo = context === "onTheGo" || uses.indexOf("travel") !== -1;

    var performanceTarget = clamp(
      Math.max(
        3.8,
        performanceImportance * 1.55 + intensity * 0.62,
        multitaskingImportance * 1.7,
        gameNeed * 0.82,
      ),
      1,
      10,
    );
    var performanceActual = weightedAverage(
      [
        { score: phoneMetric(phone, "performance", 5), weight: 1.25 },
        {
          score: phoneMetric(
            phone,
            "multitasking",
            phoneMetric(phone, "performance", 5),
          ),
          weight: 1,
        },
      ],
      5,
    );

    var cameraMotion = readPath(phone, "camera.motion");
    var motionActual = Number.isFinite(asNumber(cameraMotion, NaN))
      ? phoneMetric(phone, "camera.motion", 5)
      : average(
          [
            phoneMetric(phone, "camera.photo", 5),
            phoneMetric(phone, "camera.video", 5),
          ],
          5,
        );
    var cameraParts = [
      {
        score: scoreAtLeast(
          phoneMetric(phone, "camera.photo", 5),
          2 + photoImportance * 1.55,
        ),
        weight: 1 + photoImportance * 1.25,
      },
      {
        score: scoreAtLeast(
          phoneMetric(phone, "camera.night", 5),
          2 + lowLightImportance * 1.55,
        ),
        weight: 0.7 + lowLightImportance * 1.2,
      },
      {
        score: scoreAtLeast(
          phoneMetric(phone, "camera.video", 5),
          2 + videoImportance * 1.55,
        ),
        weight: 0.7 + videoImportance * 1.2,
      },
      {
        score: scoreAtLeast(
          phoneMetric(phone, "camera.zoom", 5),
          2 + zoomImportance * 1.55,
        ),
        weight: 0.5 + zoomImportance * 1.15,
      },
      {
        score: scoreAtLeast(
          phoneMetric(phone, "camera.selfie", 5),
          2 + selfieImportance * 1.55,
        ),
        weight: 0.5 + selfieImportance * 1.1,
      },
      {
        score: scoreAtLeast(motionActual, 2 + motionImportance * 1.55),
        weight: 0.5 + motionImportance * 1.1,
      },
    ];
    var cameraActual = weightedAverage(cameraParts, 5);

    var displaySize = asNumber(readPath(phone, "display.size"), NaN);
    var displayActual = weightedAverage(
      [
        {
          score: scoreNear(
            displaySize,
            screenSizeTarget(answers.screenSize),
            15,
            5,
          ),
          weight: 1.6,
        },
        {
          score: scoreAtLeast(
            phoneMetric(phone, "display.quality", 5),
            2 + displayImportance * 1.55,
          ),
          weight: 0.8 + displayImportance,
        },
        {
          score: scoreAtLeast(
            asNumber(readPath(phone, "display.refreshRate"), NaN) / 12,
            refreshTarget(refreshImportance) / 12,
          ),
          weight: 0.7 + refreshImportance,
        },
        {
          score: scoreAtLeast(
            phoneMetric(phone, "display.brightness", 5),
            2 + outdoorImportance * 1.5,
          ),
          weight: 0.7 + outdoorImportance,
        },
      ],
      5,
    );

    var batteryTarget = clamp(
      2.5 + batteryImportance * 1.35 + intensity * 0.42 + (isOnTheGo ? 1 : 0),
      1,
      10,
    );
    var wirelessImportanceMap = {
      noPreference: 0,
      nice: 1,
      important: 3,
      mustHave: 5,
    };
    var wirelessImportance =
      wirelessImportanceMap[answers.wirelessCharging] || 0;
    var interfaceScore;
    if (answers.interfacePreference === "simple") {
      interfaceScore = scoreAtLeast(phoneMetric(phone, "simplicity", 5), 8);
    } else if (answers.interfacePreference === "customisation") {
      interfaceScore = scoreAtLeast(phoneMetric(phone, "customisation", 5), 8);
    } else {
      interfaceScore = average(
        [
          phoneMetric(phone, "simplicity", 5),
          phoneMetric(phone, "customisation", 5),
        ],
        5,
      );
    }

    var connectivityNeeds = answerList(answers, "connectivityNeeds").filter(
      function (feature) {
        return feature !== "none";
      },
    );
    var connectivityActual = weightedAverage(
      connectivityNeeds.map(function (feature) {
        return {
          score: featureScore(phone, "connectivity." + feature),
          weight: 1,
        };
      }),
      5,
    );
    var storageNeed = clamp(asNumber(answers.storageNeed, 128), 64, 1024);
    var durabilityActual = average(
      [phoneMetric(phone, "updates", 5), phoneMetric(phone, "buildQuality", 5)],
      5,
    );
    var durabilityTarget = 3 + longTermYears * 1.25;
    var price = asNumber(readPath(phone, "price"), NaN);
    var budget = asNumber(answers.budget, NaN);
    var flexibility = clamp(asNumber(answers.budgetFlexibility, 3), 1, 5);

    var components = [
      createComponent(
        "merk",
        brandPreferenceScore(phone, answers),
        brandPreferences.length ? 10 : 0,
        "Het toestel komt van een merk dat je verkiest.",
      ),
      createComponent(
        "budget",
        budgetScore(phone, answers),
        8 + (6 - flexibility) * 1.35,
        Number.isFinite(price) && Number.isFinite(budget) && price <= budget
          ? "De prijs blijft binnen je gekozen budget."
          : "",
      ),
      createComponent(
        "besturingssysteem",
        operatingSystemScore(phone, answers),
        answers.operatingSystem && answers.operatingSystem !== "any" ? 10 : 0,
        "Het toestel gebruikt het besturingssysteem dat je verkiest.",
      ),
      createComponent(
        "prestaties",
        scoreAtLeast(performanceActual, performanceTarget),
        3.5 +
          performanceImportance * 1.65 +
          multitaskingImportance * 0.9 +
          (uses.indexOf("work") !== -1 ? 2 : 0),
        "Sterke prestaties sluiten aan bij je wens voor een vlotte telefoon.",
      ),
      createComponent(
        "gaming",
        scoreAtLeast(phoneMetric(phone, "gaming", 5), gameNeed),
        gameNeed <= 1.5
          ? 0.8
          : 1.5 + gameNeed * 1.25 + (uses.indexOf("gaming") !== -1 ? 2.5 : 0),
        "De gamingprestaties passen bij hoe intensief je speelt.",
      ),
      createComponent(
        "camera",
        cameraActual,
        2.5 +
          ((photoImportance +
            lowLightImportance +
            videoImportance +
            zoomImportance +
            selfieImportance +
            motionImportance) /
            6) *
            3 +
          (uses.indexOf("photo") !== -1 ? 2.5 : 0),
        "De camera sluit goed aan bij je foto- en videowensen.",
      ),
      createComponent(
        "scherm",
        displayActual,
        2.8 +
          displayImportance * 1.25 +
          refreshImportance * 0.8 +
          outdoorImportance * 0.8 +
          (uses.indexOf("streaming") !== -1 ? 2 : 0),
        "Het scherm past bij je voorkeur voor formaat, kwaliteit en vloeiendheid.",
      ),
      createComponent(
        "batterij",
        scoreAtLeast(phoneMetric(phone, "battery", 5), batteryTarget),
        3.5 +
          batteryImportance * 1.7 +
          (intensity >= 4 ? 1.5 : 0) +
          (isOnTheGo ? 2 : 0),
        "De batterijduur is geschikt voor jouw dagelijkse gebruik.",
      ),
      createComponent(
        "opladen",
        weightedAverage(
          [
            {
              score: scoreAtLeast(
                phoneMetric(phone, "charging", 5),
                2 + fastChargingImportance * 1.55,
              ),
              weight: Math.max(0.5, fastChargingImportance - 1),
            },
            {
              score: featureScore(phone, "wirelessCharging"),
              weight: wirelessImportance,
            },
          ],
          5,
        ),
        Math.max(
          0,
          (fastChargingImportance - 2) * 1.4 + wirelessImportance * 1.25,
        ),
        "De laadmogelijkheden passen bij jouw gewoontes.",
      ),
      createComponent(
        "software",
        interfaceScore,
        3.5,
        answers.interfacePreference === "customisation"
          ? "De software biedt de aanpasbaarheid die je zoekt."
          : "De software-ervaring sluit aan bij je voorkeur voor gebruiksgemak.",
      ),
      createComponent(
        "updates",
        scoreAtLeast(
          phoneMetric(phone, "updates", 5),
          2 + updatesImportance * 1.55,
        ),
        1.8 + updatesImportance * 1.45,
        "De lange softwareondersteuning past bij je prioriteiten.",
      ),
      createComponent(
        "opslag",
        storageScore(phone, storageNeed),
        2.5 +
          (storageNeed >= 256 ? 2 : 0) +
          (uses.indexOf("photo") !== -1 || uses.indexOf("gaming") !== -1
            ? 1.5
            : 0),
        "Er is een opslagvariant die bij je verwachte gebruik past.",
      ),
      createComponent(
        "levensduur",
        scoreAtLeast(durabilityActual, durabilityTarget),
        1.5 + longTermYears * 1.25,
        "Bouwkwaliteit en ondersteuning maken dit een sterke keuze voor langere tijd.",
      ),
      createComponent(
        "bouwkwaliteit",
        scoreAtLeast(
          phoneMetric(phone, "buildQuality", 5),
          2 + buildImportance * 1.55,
        ),
        Math.max(0.5, (buildImportance - 1) * 1.3),
        "De bouwkwaliteit sluit aan bij je wens voor een degelijk toestel.",
      ),
      createComponent(
        "waterbestendigheid",
        scoreAtLeast(waterScore(phone), 2 + waterImportance * 1.55),
        Math.max(0.3, (waterImportance - 1) * 1.25),
        "De water- en stofbestendigheid past bij je dagelijkse omgeving.",
      ),
      createComponent(
        "hanteerbaarheid",
        portabilityScore(phone, answers),
        Math.max(0.5, (portabilityImportance - 1) * 1.35),
        "Formaat en gewicht sluiten aan bij je wens voor een handzaam toestel.",
      ),
      createComponent(
        "connectiviteit",
        connectivityActual,
        connectivityNeeds.length * 1.7,
        "De verbindingen bevatten functies die jij belangrijk vindt.",
      ),
    ];

    var score = Math.round(clamp(weightedAverage(components, 5) * 10, 0, 100));
    var reasons = components
      .filter(function (component) {
        return (
          component.weight >= 2 && component.score >= 7.2 && component.reason
        );
      })
      .sort(function (left, right) {
        return right.weight * right.score - left.weight * left.score;
      })
      .map(function (component) {
        return component.reason;
      })
      .filter(function (reason, index, all) {
        return all.indexOf(reason) === index;
      })
      .slice(0, 3);

    if (!reasons.length) {
      reasons.push(
        "Deze telefoon is een evenwichtige match voor je volledige profiel.",
      );
    }

    return {
      phone: phone,
      score: score,
      components: components,
      reasons: reasons,
    };
  }

  function matchingPhones(phones, answers) {
    return phones
      .filter(function (phone) {
        return phone && typeof phone === "object";
      })
      .map(function (phone) {
        return matchPhone(phone, answers);
      })
      .sort(function (left, right) {
        return right.score - left.score;
      });
  }

  function escapeHtml(value) {
    return String(value === undefined || value === null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formatPrice(value) {
    var price = asNumber(value, NaN);
    if (!Number.isFinite(price)) {
      return "Prijs onbekend";
    }
    try {
      return new Intl.NumberFormat("nl-BE", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0,
      }).format(price);
    } catch (error) {
      return "€ " + Math.round(price);
    }
  }

  function phoneName(phone) {
    var brand =
      typeof phone.brand === "string" && phone.brand.trim()
        ? phone.brand.trim()
        : "Onbekend merk";
    var model =
      typeof phone.model === "string" && phone.model.trim()
        ? phone.model.trim()
        : "smartphone";
    return brand + " " + model;
  }

  function readableOperatingSystem(value) {
    if (String(value).toLowerCase() === "ios") {
      return "iOS";
    }
    if (String(value).toLowerCase() === "android") {
      return "Android";
    }
    return "Besturingssysteem onbekend";
  }

  function getSpecs(phone) {
    var specs = [];
    var displaySize = asNumber(readPath(phone, "display.size"), NaN);
    var refreshRate = asNumber(readPath(phone, "display.refreshRate"), NaN);
    var storage = readPath(phone, "storage");
    var maxStorage =
      Array.isArray(storage) && storage.length
        ? Math.max.apply(
            null,
            storage.map(function (value) {
              return asNumber(value, 0);
            }),
          )
        : 0;

    specs.push(readableOperatingSystem(readPath(phone, "operatingSystem")));
    if (Number.isFinite(displaySize)) {
      specs.push(String(displaySize).replace(".", ",") + "\u2033 scherm");
    }
    if (Number.isFinite(refreshRate)) {
      specs.push(Math.round(refreshRate) + " Hz");
    }
    if (maxStorage) {
      specs.push("tot " + (maxStorage >= 1024 ? "1 TB" : maxStorage + " GB"));
    }
    if (readPath(phone, "wirelessCharging") === true) {
      specs.push("draadloos laden");
    }
    if (typeof readPath(phone, "waterResistance") === "string") {
      specs.push(readPath(phone, "waterResistance"));
    }
    return specs.slice(0, 6);
  }

  function imageMarkup(phone) {
    var imageUrl =
      typeof phone.imageUrl === "string" ? phone.imageUrl.trim() : "";
    if (!/^https?:\/\//i.test(imageUrl)) {
      return '<div class="match-card__image match-card__image--placeholder" aria-hidden="true">Foto volgt</div>';
    }
    return (
      '<div class="match-card__image"><img src="' +
      escapeHtml(imageUrl) +
      '" alt="Foto van ' +
      escapeHtml(phoneName(phone)) +
      '" loading="lazy"></div>'
    );
  }

  function cardMarkup(match, rank, featured) {
    var phone = match.phone;
    var name = phoneName(phone);
    var priceTooltipId = "price-info-" + (featured ? "best" : "match-" + rank);
    var description =
      typeof phone.description === "string" && phone.description.trim()
        ? phone.description.trim()
        : "Voor dit toestel is nog geen beschrijving toegevoegd aan de Devora-database.";
    var specs = getSpecs(phone);
    var reasons = match.reasons;
    var rankText = rank === 1 ? "Beste match" : "Match " + rank;
    var specsMarkup = specs
      .map(function (spec) {
        return '<li class="spec-list__item">' + escapeHtml(spec) + "</li>";
      })
      .join("");
    var reasonsMarkup = reasons
      .map(function (reason) {
        return '<li class="reason-list__item">' + escapeHtml(reason) + "</li>";
      })
      .join("");
    var summary =
      reasons.length > 1
        ? "Deze smartphone past vooral omdat " +
          reasons[0].charAt(0).toLowerCase() +
          reasons[0].slice(1)
        : "Deze smartphone is geselecteerd op basis van je belangrijkste voorkeuren.";

    return (
      "" +
      '<div class="match-card__content">' +
      '<div class="match-card__topline">' +
      "<div>" +
      '<p class="match-card__rank">' +
      escapeHtml(rankText) +
      "</p>" +
      '<h3 class="match-card__name">' +
      escapeHtml(name) +
      "</h3>" +
      "</div>" +
      "</div>" +
      '<div class="match-card__price-block">' +
      '<div class="match-card__price-label-row">' +
      '<span class="match-card__price-label">Indicatieve prijs</span>' +
      '<span class="price-notice">' +
      '<button class="price-notice__trigger" type="button" aria-describedby="' +
      priceTooltipId +
      '" aria-label="Belangrijke prijsinformatie voor ' +
      escapeHtml(name) +
      '">?</button>' +
      '<span id="' +
      priceTooltipId +
      '" class="price-notice__tooltip" role="tooltip">' +
      "<strong>Prijzen zijn een indicatie.</strong> Ze kunnen afwijken per winkel, uitvoering of moment. Controleer de prijs daarom altijd nog even zelf." +
      "</span>" +
      "</span>" +
      "</div>" +
      '<p class="match-card__price">' +
      escapeHtml(formatPrice(phone.price)) +
      "</p>" +
      "</div>" +
      '<p class="match-card__description">' +
      escapeHtml(description) +
      "</p>" +
      (featured
        ? '<h4 class="match-card__details-title">Waarom dit goed bij je past</h4><ul class="reason-list">' +
          reasonsMarkup +
          '</ul><h4 class="match-card__details-title">Belangrijkste specificaties</h4><ul class="spec-list">' +
          specsMarkup +
          "</ul>"
        : '<ul class="spec-list">' +
          specsMarkup +
          '</ul><ul class="reason-list">' +
          reasonsMarkup +
          "</ul>") +
      (featured
        ? '<p class="match-card__summary">' + escapeHtml(summary) + "</p>"
        : "") +
      "</div>" +
      '<div class="match-card__media">' +
      '<span class="match-card__score">' +
      match.score +
      "%</span>" +
      imageMarkup(phone) +
      "</div>"
    );
  }

  function setResultsState(state, message, showRetry) {
    var stateElement = byId("results-state");
    var messageElement = document.querySelector("[data-results-message]");
    var retry = byId("retry-questionnaire");
    var content = byId("results-content");
    if (!stateElement || !messageElement || !retry || !content) {
      return;
    }

    stateElement.hidden = false;
    stateElement.dataset.resultsState = state;
    stateElement.classList.toggle(
      "results-state--error",
      state === "error" || state === "empty",
    );
    messageElement.textContent = message;
    retry.hidden = !showRetry;
    content.hidden = true;
  }

  function renderResults() {
    var stateElement = byId("results-state");
    var content = byId("results-content");
    var bestMatch = byId("best-match");
    var matchList = byId("match-list");
    if (!stateElement || !content || !bestMatch || !matchList) {
      return;
    }

    try {
      var answers = getStoredAnswers();
      if (!isComplete(answers)) {
        setResultsState(
          "error",
          "Vul eerst alle vragen in om een persoonlijk advies te krijgen.",
          true,
        );
        return;
      }

      var phoneList =
        typeof smartphones !== "undefined" && Array.isArray(smartphones)
          ? smartphones
          : [];
      if (!phoneList.length) {
        setResultsState(
          "empty",
          "Er zijn momenteel nog geen smartphones beschikbaar in de Devora-database.",
          true,
        );
        return;
      }

      var matches = matchingPhones(phoneList, answers);
      if (!matches.length) {
        setResultsState(
          "empty",
          "De beschikbare toestellen bevatten nog niet genoeg gegevens om een match te maken.",
          true,
        );
        return;
      }

      bestMatch.innerHTML = cardMarkup(matches[0], 1, true);
      bestMatch.setAttribute("aria-busy", "false");
      var alternatives = matches.slice(1, 5);
      matchList.innerHTML = alternatives.length
        ? alternatives
            .map(function (match, index) {
              return (
                '<article class="match-card">' +
                cardMarkup(match, index + 2, false) +
                "</article>"
              );
            })
            .join("")
        : '<p class="match-card__placeholder">Er is momenteel geen tweede toestel in de database om mee te vergelijken.</p>';

      stateElement.hidden = true;
      stateElement.dataset.resultsState = "ready";
      content.hidden = false;
    } catch (error) {
      // Ook bij onverwachte, handmatig ingevoerde databasewaarden blijft de
      // resultatenpagina vriendelijk en bruikbaar.
      setResultsState(
        "error",
        "We konden je resultaten niet veilig berekenen. Controleer de antwoorden of de gegevens in database.js.",
        true,
      );
    }
  }

  function renderPhoneDirectory() {
    var directory = byId("phone-directory");
    if (!directory) {
      return;
    }

    var phoneList =
      typeof smartphones !== "undefined" && Array.isArray(smartphones)
        ? smartphones.filter(function (phone) {
            return phone && typeof phone === "object";
          })
        : [];
    var countElements = document.querySelectorAll("[data-phone-count]");

    countElements.forEach(function (element) {
      element.textContent = String(phoneList.length);
    });

    if (!phoneList.length) {
      directory.innerHTML =
        '<p class="phone-directory__placeholder">Er staan momenteel geen modellen in de Devora-database.</p>';
      return;
    }

    var brands = {};
    phoneList.forEach(function (phone) {
      var brand =
        typeof phone.brand === "string" && phone.brand.trim()
          ? phone.brand.trim()
          : "Andere modellen";
      if (!brands[brand]) {
        brands[brand] = [];
      }
      brands[brand].push(phone);
    });

    directory.innerHTML =
      '<div class="phone-directory__slider">' +
      '<div class="phone-directory__controls">' +
      '<button class="phone-directory__arrow phone-directory__arrow--prev" type="button" aria-label="Vorige merken">←</button>' +
      '<button class="phone-directory__arrow phone-directory__arrow--next" type="button" aria-label="Volgende merken">→</button>' +
      "</div>" +
      '<div class="phone-directory__track" aria-label="Modellen per merk in een horizontale lijst">' +
      Object.keys(brands)
        .sort(function (left, right) {
          return left.localeCompare(right, "nl");
        })
        .map(function (brand) {
          var models = brands[brand].sort(function (left, right) {
            return phoneName(left).localeCompare(phoneName(right), "nl");
          });
          var modelLabel = models.length === 1 ? "model" : "modellen";
          var modelsMarkup = models
            .map(function (phone) {
              var model =
                typeof phone.model === "string" && phone.model.trim()
                  ? phone.model.trim()
                  : phoneName(phone);
              return (
                '<li class="phone-model-list__item"><span aria-hidden="true"></span>' +
                escapeHtml(model) +
                "</li>"
              );
            })
            .join("");

          return (
            '<section class="phone-brand" aria-label="' +
            escapeHtml(brand) +
            ' modellen">' +
            '<div class="phone-brand__header">' +
            '<div class="phone-brand__meta">' +
            "<h3>" +
            escapeHtml(brand) +
            "</h3>" +
            '<span class="phone-brand__count">' +
            models.length +
            " " +
            modelLabel +
            "</span>" +
            "</div>" +
            "</div>" +
            '<ul class="phone-model-list">' +
            modelsMarkup +
            "</ul>" +
            "</section>"
          );
        })
        .join("") +
      "</div>" +
      "</div>";

    var arrowButtons = directory.querySelectorAll(".phone-directory__arrow");
    var track = directory.querySelector(".phone-directory__track");

    if (track) {
      arrowButtons.forEach(function (button) {
        button.addEventListener("click", function () {
          var direction = button.classList.contains(
            "phone-directory__arrow--next",
          )
            ? 1
            : -1;
          var cardWidth = track.querySelector(".phone-brand")
            ? track.querySelector(".phone-brand").getBoundingClientRect()
                .width + 16
            : 240;

          track.scrollBy({
            left: direction * cardWidth,
            behavior: "smooth",
          });
        });
      });
    }
  }

  function initialiseHomeActions() {
    var startLinks = document.querySelectorAll(
      "[data-action='start-questionnaire']",
    );
    startLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        // Bewust niet wissen: zo kan een bezoeker terugkeren om één antwoord
        // te wijzigen. Een lege browser begint vanzelf met een lege vragenlijst.
      });
    });

    var resetLinks = document.querySelectorAll("[data-action='reset-answers']");
    resetLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        clearAnswers();
      });
    });
  }

  function initialiseHeroImageSlider() {
    var slider = document.querySelector(".hero-image-slider");
    if (!slider) {
      return;
    }

    var imageElement = slider.querySelector(".hero-image-slider__image");
    if (!imageElement) {
      return;
    }

    var phoneImages =
      typeof smartphones !== "undefined" && Array.isArray(smartphones)
        ? smartphones
            .filter(function (phone) {
              return (
                phone &&
                typeof phone.imageUrl === "string" &&
                phone.imageUrl.trim()
              );
            })
            .map(function (phone) {
              return {
                src: phone.imageUrl.trim(),
                alt:
                  (phone.brand || "Smartphone") +
                  " " +
                  (phone.model || "model"),
              };
            })
        : [];

    if (!phoneImages.length) {
      return;
    }

    var activeIndex = 0;
    var intervalMs = 10000;

    function getRandomIndex(currentIndex) {
      if (phoneImages.length <= 1) {
        return 0;
      }

      var nextIndex = Math.floor(Math.random() * phoneImages.length);
      while (nextIndex === currentIndex) {
        nextIndex = Math.floor(Math.random() * phoneImages.length);
      }
      return nextIndex;
    }

    function updateImage(index) {
      imageElement.classList.remove("is-active");
      setTimeout(function () {
        imageElement.src = phoneImages[index].src;
        imageElement.alt = phoneImages[index].alt;
        imageElement.classList.add("is-active");
      }, 180);
    }

    updateImage(activeIndex);

    setInterval(function () {
      activeIndex = getRandomIndex(activeIndex);
      updateImage(activeIndex);
    }, intervalMs);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initialiseHomeActions();
    initialiseHeroImageSlider();
    if (byId("quiz-form")) {
      renderQuestionnaire();
    }
    if (byId("results-content")) {
      renderResults();
    }
    if (byId("phone-directory")) {
      renderPhoneDirectory();
    }
  });
})();
