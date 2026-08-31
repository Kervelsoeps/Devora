/*
 * DEVORA — lokale smartphonedatabase
 *
 * Dit bestand wordt vóór script.js geladen en gebruikt bewust `var` in plaats
 * van een JavaScript-module. Daardoor is `smartphones` ook beschikbaar voor
 * gewone scripts in de browser (bijvoorbeeld script.js en resultaten.html).
 * Er is geen server, account of internetverbinding nodig.
 *
 * DE VOORBEELDEN
 * De toestellen hieronder zijn testgegevens met afgeronde adviesprijzen in
 * euro. Prijzen en specificaties veranderen in de praktijk, dus werk ze bij
 * voordat je Devora als actuele koopgids gebruikt. Je mag alle voorbeelden
 * verwijderen en `var smartphones = [];` laten staan: de rest van de site
 * hoort daar netjes mee om te gaan.
 *
 * TOEGESTANE WAARDEN
 * - id: unieke, kleine tekst zonder spaties, bijvoorbeeld "merk-model-2026".
 * - brand en model: gewone, leesbare tekst voor de gebruiker.
 * - imageUrl: optionele URL naar een foto van het toestel, bijvoorbeeld
 *   "https://voorbeeld.nl/telefoon.jpg". Laat leeg zolang er geen foto is.
 * - price: een positief geheel getal in euro's, zonder euroteken.
 * - operatingSystem: precies "android" of "ios" (kleine letters).
 * - Alle velden die een score zijn: een geheel getal van 1 t/m 10.
 *   1-3 = beperkt / niet de sterke kant van dit toestel
 *   4-6 = voldoende tot goed voor dagelijks gebruik
 *   7-8 = erg goed
 *   9-10 = uitmuntend binnen deze prijsklasse of categorie
 * - storage: een lijst met beschikbare opslagvarianten in GB, bijvoorbeeld
 *   [128, 256, 512]. Zet dus alleen getallen in deze lijst.
 * - weight: gewicht in gram.
 * - wirelessCharging en de waarden in connectivity: true of false.
 * - waterResistance: bijvoorbeeld "IP68", "IP67" of "geen officiële IP-score".
 *
 * VEILIG OMGAAN MET ONTBREKENDE SPECIFICATIES
 * Een nieuw toestel mag optionele velden missen als de specificatie onbekend
 * is. Laat een onbekende score dan weg in plaats van te gokken. Het
 * matching-script moet een ontbrekende score als onbekend/neutraal behandelen
 * en nooit aannemen dat die 0 is. Gebruik `false` alleen wanneer je zeker weet
 * dat een functie niet aanwezig is.
 *
 * EEN NIEUWE TELEFOON TOEVOEGEN
 * 1. Kopieer een volledig object tussen de vierkante haken hieronder.
 * 2. Geef het een nieuw id; ieder id mag maar één keer bestaan.
 * 3. Vul de basisgegevens, `imageUrl` en de relevante scores in.
 * 4. Plaats na ieder telefoonobject een komma, behalve na het laatste object.
 * 5. Schrijf de uitleg voor bezoekers in `description`.
 *
 * MEERDERE TELEFOONS TOEVOEGEN
 * Plaats gewoon meerdere objecten achter elkaar in de `smartphones`-lijst.
 * Gebruik per toestel steeds dezelfde veldnamen. Extra, eigen specificaties
 * mogen ook worden toegevoegd, bijvoorbeeld `headphoneJack: true`; zij hebben
 * geen effect totdat script.js ze daadwerkelijk gebruikt.
 */

var smartphones = [
  {
    id: "iphone-17-pro-max",
    brand: "Apple",
    model: "iPhone 17 Pro Max",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJJXYu3DP3DUncZyrhiViK83Dc-sqk6DgZ_9j4OWi-vw&s=10",
    price: 1270,
    operatingSystem: "ios",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 9,
    customisation: 7,
    buildQuality: 10,
    battery: 10,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512, 1024, 2048],
    updates: 10,
    weight: 231,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 10,
      video: 10,
      zoom: 10,
      selfie: 9,
    },

    display: {
      size: 6.9,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Apple's ultieme iPhone voor wie maximale prestaties, een groot 120Hz-display, uitstekende camera's en lange batterijduur wil.",
  },
  {
    id: "iphone-17-pro",
    brand: "Apple",
    model: "iPhone 17 Pro",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN5GD9DkgmrPpa7AT9i75mvnz7KZsweqgUxx9wYBbymw&s=10",
    price: 1090,
    operatingSystem: "ios",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 9,
    customisation: 7,
    buildQuality: 10,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 10,
    weight: 204,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 10,
      video: 10,
      zoom: 9,
      selfie: 9,
    },

    display: {
      size: 6.3,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een krachtig professioneel iPhone-model met een uitstekend camerasysteem, 120Hz OLED-display en zeer sterke prestaties.",
  },
  {
    id: "iphone-air",
    brand: "Apple",
    model: "iPhone Air",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnCsQjsclWoMGOBOi7vbTFpV4DSnNgdcgKozKgcXKebA&s=10",
    price: 970,
    operatingSystem: "ios",

    performance: 10,
    gaming: 9,
    multitasking: 9,
    simplicity: 9,
    customisation: 7,
    buildQuality: 10,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 10,
    weight: 165,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 8,
      video: 9,
      zoom: 7,
      selfie: 9,
    },

    display: {
      size: 6.5,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een extreem dunne en lichte iPhone met een groot 120Hz-display en de krachtige A19 Pro-chip.",
  },
  {
    id: "iphone-17",
    brand: "Apple",
    model: "iPhone 17",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-baLOMJ82jx90tDwJSWSFBTxAfqRCC7THZiIlqbFGGg&s=10",
    price: 890,
    operatingSystem: "ios",

    performance: 9,
    gaming: 9,
    multitasking: 9,
    simplicity: 9,
    customisation: 7,
    buildQuality: 9,
    battery: 9,
    charging: 8,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 10,
    weight: 177,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 8,
      video: 9,
      zoom: 7,
      selfie: 9,
    },

    display: {
      size: 6.3,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een uitstekende allround iPhone met een helder 120Hz-display, sterke camera's en zeer goede prestaties.",
  },
  {
    id: "iphone-17e",
    brand: "Apple",
    model: "iPhone 17e",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtpntsw9nVLZEr2nWQmdmrgIycn1zbBW6IplS7K_s_Ag&s=10",
    price: 680,
    operatingSystem: "ios",

    performance: 9,
    gaming: 8,
    multitasking: 8,
    simplicity: 9,
    customisation: 7,
    buildQuality: 9,
    battery: 9,
    charging: 8,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 10,
    weight: 169,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 7,
      video: 8,
      zoom: 6,
      selfie: 8,
    },

    display: {
      size: 6.1,
      quality: 9,
      refreshRate: 60,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een betaalbaarder iPhone-model met een moderne chip, goede batterijduur en alle belangrijke iOS-functies.",
  },
  {
    id: "iphone-16-pro-max",
    brand: "Apple",
    model: "iPhone 16 Pro Max",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKImIgNDQVSN7ynI_fmZvnncLocRpQmSzN1TgpZpYvYg&s=10",
    price: 930,
    operatingSystem: "ios",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 9,
    customisation: 7,
    buildQuality: 10,
    battery: 10,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 10,
    weight: 227,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 9,
      video: 10,
      zoom: 10,
      selfie: 9,
    },

    display: {
      size: 6.9,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een groot professioneel iPhone-model met titanium behuizing, zeer sterke prestaties en een uitstekend camerasysteem.",
  },
  {
    id: "iphone-16-pro",
    brand: "Apple",
    model: "iPhone 16 Pro",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXWQiANgAN84_kanHRDI8HpKELxXbIZNMdvSuBNOOQAQ&s=10",
    price: 870,
    operatingSystem: "ios",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 9,
    customisation: 7,
    buildQuality: 10,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [128, 256, 512, 1024],
    updates: 10,
    weight: 199,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 9,
      video: 10,
      zoom: 9,
      selfie: 9,
    },

    display: {
      size: 6.3,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compacte Pro-iPhone met een titanium design, 120Hz-display en zeer sterke camera- en videoprestaties.",
  },
  {
    id: "iphone-16-plus",
    brand: "Apple",
    model: "iPhone 16 Plus",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF_OdXzTENB8bN4bGRXKdWOXW_WQJDDDoOcDC0XIJUog&s=10",
    price: 860,
    operatingSystem: "ios",

    performance: 9,
    gaming: 9,
    multitasking: 9,
    simplicity: 9,
    customisation: 7,
    buildQuality: 9,
    battery: 10,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256],
    updates: 10,
    weight: 199,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 8,
      video: 9,
      zoom: 6,
      selfie: 8,
    },

    display: {
      size: 6.7,
      quality: 9,
      refreshRate: 60,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een grote iPhone met sterke batterijduur, goede prestaties en een uitstekend OLED-display.",
  },
  {
    id: "iphone-16",
    brand: "Apple",
    model: "iPhone 16",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVoow2P5_okkqyr5JxfQy1aL1D8RVJniv_swP7vXBIbA&s=10",
    price: 780,
    operatingSystem: "ios",

    performance: 9,
    gaming: 9,
    multitasking: 9,
    simplicity: 9,
    customisation: 7,
    buildQuality: 9,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256],
    updates: 10,
    weight: 170,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 8,
      video: 9,
      zoom: 6,
      selfie: 8,
    },

    display: {
      size: 6.1,
      quality: 9,
      refreshRate: 60,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een krachtige standaard-iPhone met moderne functies, een goede camera en een compacte behuizing.",
  },
  {
    id: "iphone-15",
    brand: "Apple",
    model: "iPhone 15",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxnRN1qBzX_EHWz5bwYTJ7Vzwng-ETjb_WLoWsjt-fGQ&s=10",
    price: 560,
    operatingSystem: "ios",

    performance: 8,
    gaming: 8,
    multitasking: 8,
    simplicity: 9,
    customisation: 7,
    buildQuality: 9,
    battery: 8,
    charging: 7,
    wirelessCharging: true,
    storage: [128, 256, 512],
    updates: 9,
    weight: 171,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 8,
      video: 9,
      zoom: 6,
      selfie: 8,
    },

    display: {
      size: 6.1,
      quality: 9,
      refreshRate: 60,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een nog steeds sterke iPhone met een uitstekende hoofdcamera, USB-C en een licht ontwerp.",
  },
  {
    id: "iphone-15-plus",
    brand: "Apple",
    model: "iPhone 15 Plus",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg-l1zAiGjC8dFV7FMFuTxs1l_NfNGOq--OPx2Qvluxw&s=10",
    price: 500,
    operatingSystem: "ios",

    performance: 8,
    gaming: 8,
    multitasking: 8,
    simplicity: 9,
    customisation: 7,
    buildQuality: 9,
    battery: 10,
    charging: 7,
    wirelessCharging: true,
    storage: [128, 256, 512],
    updates: 9,
    weight: 201,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 8,
      video: 9,
      zoom: 6,
      selfie: 8,
    },

    display: {
      size: 6.7,
      quality: 9,
      refreshRate: 60,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een grote iPhone met uitstekende batterijduur, sterke prestaties en een helder OLED-display.",
  },
  {
    id: "iphone-15-pro",
    brand: "Apple",
    model: "iPhone 15 Pro",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5KsJutl3V8qYMrY5wE8B5Zq5OI_lQVla1_fwYPKos_A&s=10",
    price: 700,
    operatingSystem: "ios",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 9,
    customisation: 7,
    buildQuality: 10,
    battery: 9,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256, 512, 1024],
    updates: 10,
    weight: 187,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 9,
      video: 10,
      zoom: 9,
      selfie: 8,
    },

    display: {
      size: 6.1,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een krachtige Pro-iPhone met titanium frame, 120Hz-display en uitstekende foto- en videoprestaties.",
  },
  {
    id: "iphone-15-pro-max",
    brand: "Apple",
    model: "iPhone 15 Pro Max",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS80bIx2lOpQys4SG5vuuj0C6VhJygwLLBfbBDnB-tqWg&s=10",
    price: 750,
    operatingSystem: "ios",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 9,
    customisation: 7,
    buildQuality: 10,
    battery: 10,
    charging: 8,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 10,
    weight: 221,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 9,
      video: 10,
      zoom: 10,
      selfie: 8,
    },

    display: {
      size: 6.7,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een grote Pro-iPhone met titanium design, sterke batterij en een uitstekende 5x telelens.",
  },
  {
    id: "iphone-14",
    brand: "Apple",
    model: "iPhone 14",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCAJASMfsWsXw9-VhJ__Q8NFlmG69lhJcNqxLKwtyoLg&s=10",
    price: 350,
    operatingSystem: "ios",

    performance: 8,
    gaming: 8,
    multitasking: 8,
    simplicity: 9,
    customisation: 7,
    buildQuality: 9,
    battery: 8,
    charging: 7,
    wirelessCharging: true,
    storage: [128, 256, 512],
    updates: 9,
    weight: 172,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 7,
      video: 8,
      zoom: 5,
      selfie: 7,
    },

    display: {
      size: 6.1,
      quality: 9,
      refreshRate: 60,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: false,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een betrouwbare oudere iPhone met goede prestaties, een sterke camera en een compact OLED-display.",
  },
  {
    id: "samsung-galaxy-s26-ultra",
    brand: "Samsung",
    model: "Galaxy S26 Ultra",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7u637S3Oeg_b-5VqKigAMY7VS6YtuofQhjmEa8F4ojA&s",
    price: 1449,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 10,
    charging: 10,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 10,
    weight: 214,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 10,
      video: 10,
      zoom: 10,
      selfie: 9,
    },

    display: {
      size: 6.9,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Samsung's absolute topmodel met een 6,9-inch display, geavanceerd camerasysteem, S Pen en maximale prestaties.",
  },

  {
    id: "samsung-galaxy-s26-plus",
    brand: "Samsung",
    model: "Galaxy S26+",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7ZBxPyeRt8BNnTs_C2qlWsfOjxYqXoLvbxWCa9UEeYA&s=10",
    price: 700,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 10,
    charging: 10,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 10,
    weight: 190,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 9,
      zoom: 9,
      selfie: 9,
    },

    display: {
      size: 6.7,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een groot premium toestel met een helder 6,7-inch display, sterke batterij en uitstekende prestaties.",
  },

  {
    id: "samsung-galaxy-s26",
    brand: "Samsung",
    model: "Galaxy S26",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6Glnux_sGeZpFHA3DvJpZCpBuZwt7q8KT7tKaoTxOrQ&s=10",
    price: 890,
    operatingSystem: "android",

    performance: 10,
    gaming: 9,
    multitasking: 10,
    simplicity: 8,
    customisation: 10,
    buildQuality: 10,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 10,
    weight: 167,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 9,
      zoom: 8,
      selfie: 9,
    },

    display: {
      size: 6.3,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compact vlaggenschip met krachtige prestaties, 120Hz-display en uitgebreide Galaxy AI-functies.",
  },

  {
    id: "samsung-galaxy-s25-ultra",
    brand: "Samsung",
    model: "Galaxy S25 Ultra",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThiTUJeWfD79OOEseKEHwue0HnXQWtEGl7Ch2Cy3T1bQ&s=10",
    price: 999,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 10,
    weight: 218,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 9,
      video: 10,
      zoom: 10,
      selfie: 8,
    },

    display: {
      size: 6.9,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een zeer compleet Android-vlaggenschip met S Pen, uitstekende camera's, veel zoom en topprestaties.",
  },

  {
    id: "samsung-galaxy-s25-plus",
    brand: "Samsung",
    model: "Galaxy S25+",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFr3ZQI0YT6P2NNq1CTg0M7DXD3vLmqBVtRqSQkVAuCA&s",
    price: 580,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 10,
    weight: 190,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 9,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 6.7,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een groot Galaxy-vlaggenschip met een helder 120Hz-display, sterke batterij en krachtige processor.",
  },

  {
    id: "samsung-galaxy-s25-edge",
    brand: "Samsung",
    model: "Galaxy S25 Edge",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ073Gr0O6GdCflLS-8wRsMzm31h-g51KyQq4vTA1rIGA&s=10",
    price: 749,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 10,
    weight: 163,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 9,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 6.7,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een extreem dun Galaxy-model van slechts 163 gram met een premium titanium frame en krachtige Snapdragon-chip.",
  },

  {
    id: "samsung-galaxy-s25",
    brand: "Samsung",
    model: "Galaxy S25",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqhRF5_jHoMDS_qRdZBBLjG_qSXtV5As07xThrrgOxIw&s=10",
    price: 549,
    operatingSystem: "android",

    performance: 10,
    gaming: 9,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 9,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256, 512],
    updates: 10,
    weight: 162,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 8,
      video: 9,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 6.2,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compact premium toestel met zeer sterke prestaties, 120Hz-display en veelzijdige camera's.",
  },

  {
    id: "samsung-galaxy-s25-fe",
    brand: "Samsung",
    model: "Galaxy S25 FE",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR69dMbeRKsu2Lo8Jkt3OPIcbpTh_cjtOZvs_NoXcNA7Q&s=10",
    price: 529,
    operatingSystem: "android",

    performance: 9,
    gaming: 9,
    multitasking: 9,
    simplicity: 8,
    customisation: 10,
    buildQuality: 9,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [128, 256, 512],
    updates: 10,
    weight: 190,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 8,
      video: 9,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 6.7,
      quality: 10,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een aantrekkelijker geprijsde Fan Edition met een groot 120Hz AMOLED-display en een veelzijdig camerasysteem.",
  },

  {
    id: "samsung-galaxy-s24-ultra",
    brand: "Samsung",
    model: "Galaxy S24 Ultra",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm95jMinZsJ7E2p3k_mOs_KAWNBLjk3iJikW-4AC-Nzg&s=10",
    price: 599,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 10,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 10,
    weight: 232,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 9,
      video: 10,
      zoom: 10,
      selfie: 8,
    },

    display: {
      size: 6.8,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een krachtig Ultra-model met ingebouwde S Pen, uitstekend camerasysteem en lange batterijduur.",
  },

  {
    id: "samsung-galaxy-s24-plus",
    brand: "Samsung",
    model: "Galaxy S24+",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlk4s8mweqzjGutnalPPO4vk1clw1kItk2T_cefXtdXQ&s=10",
    price: 499,
    operatingSystem: "android",

    performance: 9,
    gaming: 9,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 10,
    weight: 196,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 8,
      video: 9,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 6.7,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een groot premium Galaxy-model met een uitstekend AMOLED-display, sterke prestaties en goede batterijduur.",
  },

  {
    id: "samsung-galaxy-s24",
    brand: "Samsung",
    model: "Galaxy S24",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd2529cq-_Axvuc-ik5-rUUYko0ufRaQy0U3uojK8StA&s=10",
    price: 549,
    operatingSystem: "android",

    performance: 9,
    gaming: 9,
    multitasking: 9,
    simplicity: 8,
    customisation: 10,
    buildQuality: 9,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256],
    updates: 10,
    weight: 167,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 8,
      video: 9,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 6.2,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compacte Galaxy met sterk AMOLED-display, goede camera's en zeer lange softwareondersteuning.",
  },

  {
    id: "samsung-galaxy-s24-fe",
    brand: "Samsung",
    model: "Galaxy S24 FE",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQha4-uo8lHcv6EAQaENFf3Cu1k5dbWRBtPM5Dz5m3jWw&s=10",
    price: 565,
    operatingSystem: "android",

    performance: 8,
    gaming: 8,
    multitasking: 9,
    simplicity: 8,
    customisation: 10,
    buildQuality: 9,
    battery: 9,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256],
    updates: 10,
    weight: 213,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 8,
      video: 8,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 6.7,
      quality: 9,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een betaalbaarder Fan Edition-model met groot AMOLED-display, 120Hz en een sterke allround camera.",
  },

  {
    id: "samsung-galaxy-s23",
    brand: "Samsung",
    model: "Galaxy S23",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxTAc1JQ6nZjV1jgIVHS8XOmSOOpFVSGPzoDICDXAfBA&s=10",
    price: 385,
    operatingSystem: "android",

    performance: 8,
    gaming: 9,
    multitasking: 8,
    simplicity: 8,
    customisation: 10,
    buildQuality: 9,
    battery: 8,
    charging: 7,
    wirelessCharging: true,
    storage: [128, 256],
    updates: 9,
    weight: 168,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 8,
      video: 9,
      zoom: 7,
      selfie: 8,
    },

    display: {
      size: 6.1,
      quality: 9,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compacte oudere flagship met zeer goede prestaties, een uitstekend display en een veelzijdige camera.",
  },

  {
    id: "samsung-galaxy-s23-fe",
    brand: "Samsung",
    model: "Galaxy S23 FE",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLLcXitxUd_Cf9aaXLcgm5xlDETY0-rhLjJh8EhbuE4g&s",
    price: 415,
    operatingSystem: "android",

    performance: 8,
    gaming: 8,
    multitasking: 8,
    simplicity: 8,
    customisation: 10,
    buildQuality: 9,
    battery: 9,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256],
    updates: 9,
    weight: 209,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 7,
      video: 8,
      zoom: 7,
      selfie: 8,
    },

    display: {
      size: 6.4,
      quality: 9,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een Fan Edition met een groot 120Hz-display, goede camera's en een aantrekkelijke prijs.",
  },

  {
    id: "samsung-galaxy-z-fold8",
    brand: "Samsung",
    model: "Galaxy Z Fold8",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_bc6kQR0hjomJCrD9hWdLz72ZiF9Ob1VyYJrDpH8gNA&s=10",
    price: 1449,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 10,
    weight: 215,
    waterResistance: "IP48",

    camera: {
      photo: 10,
      night: 9,
      video: 10,
      zoom: 9,
      selfie: 8,
    },

    display: {
      size: 8.0,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een premium vouwbare smartphone die als telefoon en compacte tablet kan worden gebruikt.",
  },

  {
    id: "samsung-galaxy-z-flip8",
    brand: "Samsung",
    model: "Galaxy Z Flip8",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHm1VwaoVOwAw8fBX77fu10mBa36Gi8L80_Md5B4A0hg&s=10",
    price: 999,
    operatingSystem: "android",

    performance: 10,
    gaming: 9,
    multitasking: 9,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 10,
    weight: 188,
    waterResistance: "IP48",

    camera: {
      photo: 9,
      night: 8,
      video: 9,
      zoom: 7,
      selfie: 9,
    },

    display: {
      size: 6.9,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een moderne flip-smartphone die compact opvouwt en een groot 120Hz-display biedt.",
  },

  {
    id: "samsung-galaxy-z-fold7",
    brand: "Samsung",
    model: "Galaxy Z Fold7",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTCSrD_fbKVwayRguLsZQT6vCW2eIJXzNCmZr_ERDyag&s=10",
    price: 1405,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 10,
    weight: 215,
    waterResistance: "IP48",

    camera: {
      photo: 10,
      night: 9,
      video: 10,
      zoom: 9,
      selfie: 8,
    },

    display: {
      size: 8.0,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een zeer dunne foldable met 200MP-camera, groot flexibel display en krachtige multitaskingfuncties.",
  },

  {
    id: "samsung-galaxy-z-flip7",
    brand: "Samsung",
    model: "Galaxy Z Flip7",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCwI8iIK1jV3D7Z0Kk8x9PT1In0Fu3dBrsLU5ZzU49bw&s=10",
    price: 1199,
    operatingSystem: "android",

    performance: 9,
    gaming: 9,
    multitasking: 9,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 10,
    weight: 188,
    waterResistance: "IP48",

    camera: {
      photo: 9,
      night: 8,
      video: 9,
      zoom: 7,
      selfie: 9,
    },

    display: {
      size: 6.9,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een stijlvolle flip-smartphone met groot hoofdscherm, uitgebreid coverscherm en sterke camera's.",
  },

  {
    id: "samsung-galaxy-z-flip7-fe",
    brand: "Samsung",
    model: "Galaxy Z Flip7 FE",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLZB2tq8gtMSHORIaQBoPx1ysr6BJKwvUkwO2-CDl_IQ&s=10",
    price: 649,
    operatingSystem: "android",

    performance: 8,
    gaming: 8,
    multitasking: 8,
    simplicity: 7,
    customisation: 10,
    buildQuality: 9,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256],
    updates: 10,
    weight: 187,
    waterResistance: "IP48",

    camera: {
      photo: 8,
      night: 8,
      video: 8,
      zoom: 6,
      selfie: 8,
    },

    display: {
      size: 6.7,
      quality: 9,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een toegankelijkere foldable met het kenmerkende Flip-ontwerp, 120Hz-display en een veelzijdig camerasysteem.",
  },

  {
    id: "samsung-galaxy-z-fold6",
    brand: "Samsung",
    model: "Galaxy Z Fold6",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI4h1ueowSuwObchQ_NVj0Jmp-9kJp4_WLmUrZdrhXMA&s=10",
    price: 1389,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 9,
    charging: 8,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 10,
    weight: 239,
    waterResistance: "IP48",

    camera: {
      photo: 9,
      night: 9,
      video: 9,
      zoom: 9,
      selfie: 8,
    },

    display: {
      size: 7.6,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een krachtige foldable voor multitasking met twee schermen en een groot tabletachtig hoofdscherm.",
  },

  {
    id: "samsung-galaxy-z-flip6",
    brand: "Samsung",
    model: "Galaxy Z Flip6",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZy6tYk4BOIk5i2ft_dbu-CfFmsU8uEPok-aqufwsufQ&s",
    price: 849,
    operatingSystem: "android",

    performance: 9,
    gaming: 9,
    multitasking: 9,
    simplicity: 7,
    customisation: 10,
    buildQuality: 9,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 10,
    weight: 187,
    waterResistance: "IP48",

    camera: {
      photo: 9,
      night: 8,
      video: 9,
      zoom: 6,
      selfie: 9,
    },

    display: {
      size: 6.7,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compacte flip-smartphone met sterke prestaties, uitstekende hoofdcamera en een groot 120Hz-display.",
  },

  {
    id: "samsung-galaxy-a57-5g",
    brand: "Samsung",
    model: "Galaxy A57 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5v_GJhQJXeg26z5RFVidZQncF4uHzGUt5_JzvLybyPw&s=10",
    price: 379,
    operatingSystem: "android",

    performance: 8,
    gaming: 8,
    multitasking: 8,
    simplicity: 9,
    customisation: 10,
    buildQuality: 9,
    battery: 9,
    charging: 9,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 10,
    weight: 181,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 8,
      video: 8,
      zoom: 7,
      selfie: 8,
    },

    display: {
      size: 6.7,
      quality: 9,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een sterke middenklasser met 120Hz AMOLED-display, IP68-bescherming en uitgebreide AI-functies.",
  },

  {
    id: "samsung-galaxy-a37-5g",
    brand: "Samsung",
    model: "Galaxy A37 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqWq4vR4IXGzgBAQW3I4hzRv0g-1SmL1TDH_eNsCoPag&s=10",
    price: 251,
    operatingSystem: "android",

    performance: 7,
    gaming: 7,
    multitasking: 8,
    simplicity: 9,
    customisation: 10,
    buildQuality: 9,
    battery: 9,
    charging: 9,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 10,
    weight: 197,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 7,
      video: 8,
      zoom: 6,
      selfie: 8,
    },

    display: {
      size: 6.7,
      quality: 9,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een betaalbare 5G-smartphone met groot 120Hz AMOLED-display, IP68 en sterke batterijduur.",
  },

  {
    id: "samsung-galaxy-a17-5g",
    brand: "Samsung",
    model: "Galaxy A17 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMMAYglouhaVmsv8zpmVu3GSLC2BoM_qgNZaXFP9iE9A&s=10",
    price: 159,
    operatingSystem: "android",

    performance: 6,
    gaming: 6,
    multitasking: 7,
    simplicity: 9,
    customisation: 10,
    buildQuality: 8,
    battery: 9,
    charging: 8,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 10,
    weight: 192,
    waterResistance: "IP54",

    camera: {
      photo: 7,
      night: 6,
      video: 7,
      zoom: 5,
      selfie: 7,
    },

    display: {
      size: 6.7,
      quality: 8,
      refreshRate: 90,
      brightness: 8,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een betaalbare 5G Galaxy met groot AMOLED-display, goede batterij en lange softwareondersteuning.",
  },

  {
    id: "samsung-galaxy-a17",
    brand: "Samsung",
    model: "Galaxy A17",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRt9ScNRwwDYd4GggPLz9MuG040mDhFmjJRbGPFCMWSw&s",
    price: 229,
    operatingSystem: "android",

    performance: 6,
    gaming: 5,
    multitasking: 7,
    simplicity: 9,
    customisation: 10,
    buildQuality: 8,
    battery: 9,
    charging: 8,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 10,
    weight: 192,
    waterResistance: "IP54",

    camera: {
      photo: 7,
      night: 6,
      video: 7,
      zoom: 5,
      selfie: 7,
    },

    display: {
      size: 6.7,
      quality: 8,
      refreshRate: 90,
      brightness: 8,
    },

    connectivity: {
      fiveG: false,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een betaalbare Samsung-smartphone voor dagelijks gebruik met groot scherm en lange batterijduur.",
  },

  {
    id: "samsung-galaxy-a26-5g",
    brand: "Samsung",
    model: "Galaxy A26 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8s9CCTmIN3gAAygqjYtMWgeK2ixp3zKlqzuyR6cnzfA&s=10",
    price: 249,
    operatingSystem: "android",

    performance: 7,
    gaming: 7,
    multitasking: 7,
    simplicity: 9,
    customisation: 10,
    buildQuality: 8,
    battery: 9,
    charging: 8,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 10,
    weight: 197,
    waterResistance: "IP67",

    camera: {
      photo: 8,
      night: 7,
      video: 8,
      zoom: 6,
      selfie: 7,
    },

    display: {
      size: 6.7,
      quality: 9,
      refreshRate: 120,
      brightness: 8,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een betaalbare 5G-smartphone met 120Hz AMOLED-display, IP67-bescherming en goede allround prestaties.",
  },

  {
    id: "samsung-galaxy-a16-5g",
    brand: "Samsung",
    model: "Galaxy A16 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROnKL_aJxgBP9i6u5WcNPODyWaJ9x6UCcdqCMOgqRWmw&s=10",
    price: 259,
    operatingSystem: "android",

    performance: 6,
    gaming: 6,
    multitasking: 7,
    simplicity: 9,
    customisation: 10,
    buildQuality: 8,
    battery: 9,
    charging: 8,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 9,
    weight: 192,
    waterResistance: "IP54",

    camera: {
      photo: 7,
      night: 6,
      video: 7,
      zoom: 5,
      selfie: 7,
    },

    display: {
      size: 6.7,
      quality: 8,
      refreshRate: 90,
      brightness: 8,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een betaalbare 5G-smartphone met groot Super AMOLED-display, goede batterij en lange softwareondersteuning.",
  },
  {
    id: "samsung-galaxy-a16-4g",
    brand: "Samsung",
    model: "Galaxy A16 4G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR20W0wkWLQsMhJwNnxzOmDTPw5IgyBbZBknxt-7JYFpA&s=10",
    price: 139,
    operatingSystem: "android",

    performance: 6,
    gaming: 5,
    multitasking: 7,
    simplicity: 9,
    customisation: 9,
    buildQuality: 8,
    battery: 9,
    charging: 8,
    wirelessCharging: false,
    storage: [128],
    updates: 9,
    weight: 200,
    waterResistance: "IP54",

    camera: {
      photo: 7,
      night: 6,
      video: 7,
      zoom: 5,
      selfie: 7,
    },

    display: {
      size: 6.7,
      quality: 8,
      refreshRate: 90,
      brightness: 8,
    },

    connectivity: {
      fiveG: false,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een betaalbare Samsung met groot 6,7-inch Super AMOLED-display, 5000 mAh batterij en lange softwareondersteuning.",
  },

  {
    id: "samsung-galaxy-a06",
    brand: "Samsung",
    model: "Galaxy A06",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy-0ioaD4WyRyIZuMNtdif4MLcGzIaG7pUvnreIoM5Wg&s=10",
    price: 180,
    operatingSystem: "android",

    performance: 5,
    gaming: 4,
    multitasking: 6,
    simplicity: 9,
    customisation: 8,
    buildQuality: 7,
    battery: 9,
    charging: 7,
    wirelessCharging: false,
    storage: [64, 128],
    updates: 7,
    weight: 189,
    waterResistance: "IP54",

    camera: {
      photo: 6,
      night: 5,
      video: 6,
      zoom: 4,
      selfie: 6,
    },

    display: {
      size: 6.7,
      quality: 6,
      refreshRate: 60,
      brightness: 7,
    },

    connectivity: {
      fiveG: false,
      nfc: false,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een eenvoudige budgetsmartphone voor basisgebruik, met een groot 6,7-inch scherm en 5000 mAh batterij.",
  },
  {
    id: "google-pixel-10-pro-xl",
    brand: "Google",
    model: "Pixel 10 Pro XL",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNCjpk19DmhMnQjdX_W7mQ79vCsrIW1aqoeRgtGG1aDQ&s",
    price: 999,
    operatingSystem: "android",

    performance: 9,
    gaming: 8,
    multitasking: 9,
    simplicity: 9,
    customisation: 8,
    buildQuality: 9,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 10,
    weight: 232,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 10,
      video: 9,
      zoom: 9,
      selfie: 9,
    },

    display: {
      size: 6.8,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een premium Google-smartphone met een groot hoogwaardig scherm, sterke camera's, krachtige prestaties en langdurige softwareondersteuning.",
  },

  {
    id: "google-pixel-10-pro",
    brand: "Google",
    model: "Pixel 10 Pro",
    imageUrl: "https://media.s-bol.com/qBxZljAPGgY0/El6pN3k/550x640.jpg",
    price: 1199,
    operatingSystem: "android",

    performance: 9,
    gaming: 8,
    multitasking: 9,
    simplicity: 9,
    customisation: 8,
    buildQuality: 9,
    battery: 8,
    charging: 9,
    wirelessCharging: true,
    storage: [128, 256, 512, 1024],
    updates: 10,
    weight: 207,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 10,
      video: 9,
      zoom: 9,
      selfie: 9,
    },

    display: {
      size: 6.3,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compacte premium Google-smartphone met uitstekende camera's, krachtige prestaties en een helder 120Hz-scherm.",
  },

  {
    id: "google-pixel-10",
    brand: "Google",
    model: "Pixel 10",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmcZCmaHnr1ojKqtovi_06jaEARqlK_C_mBzOKGTJBJw&s=10",
    price: 699,
    operatingSystem: "android",

    performance: 8,
    gaming: 7,
    multitasking: 8,
    simplicity: 9,
    customisation: 8,
    buildQuality: 8,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256],
    updates: 10,
    weight: 204,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 8,
      zoom: 7,
      selfie: 8,
    },

    display: {
      size: 6.3,
      quality: 9,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een veelzijdige Google-smartphone met een sterke camera, vloeiende prestaties en een helder 120Hz-scherm.",
  },

  {
    id: "google-pixel-10-pro-fold",
    brand: "Google",
    model: "Pixel 10 Pro Fold",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSIrwOUfvvXCDzYWghq2TK29zif8AgUkfXuJ1CzOnWkA&s=10",
    price: 1349,
    operatingSystem: "android",

    performance: 9,
    gaming: 8,
    multitasking: 10,
    simplicity: 8,
    customisation: 8,
    buildQuality: 9,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 10,
    weight: 258,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 8,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 8.0,
      quality: 10,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een premium vouwbare Google-smartphone met een groot intern scherm, sterke multitasking en geavanceerde camera's.",
  },

  {
    id: "google-pixel-10a",
    brand: "Google",
    model: "Pixel 10a",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHLvdgGySINHGP1EN2-WkgSXuikxfDkfBh5rowI6SAkw&s=10",
    price: 599,
    operatingSystem: "android",

    performance: 7,
    gaming: 6,
    multitasking: 7,
    simplicity: 9,
    customisation: 8,
    buildQuality: 8,
    battery: 9,
    charging: 7,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 10,
    weight: 193,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 8,
      video: 7,
      zoom: 6,
      selfie: 8,
    },

    display: {
      size: 6.3,
      quality: 8,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een betaalbare Pixel-smartphone met een goede camera, lange softwareondersteuning en een uitstekende batterijduur.",
  },

  {
    id: "google-pixel-9-pro-xl",
    brand: "Google",
    model: "Pixel 9 Pro XL",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpZyf7xCsT6rRFTK2VwgDpsdJKLwKmVvwmwKrugyUBMw&s",
    price: 749,
    operatingSystem: "android",

    performance: 9,
    gaming: 8,
    multitasking: 9,
    simplicity: 9,
    customisation: 8,
    buildQuality: 9,
    battery: 9,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256, 512, 1024],
    updates: 10,
    weight: 221,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 10,
      video: 9,
      zoom: 9,
      selfie: 9,
    },

    display: {
      size: 6.8,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een grote premium Pixel met een uitstekend scherm, geavanceerde camera's en krachtige prestaties.",
  },

  {
    id: "google-pixel-9-pro",
    brand: "Google",
    model: "Pixel 9 Pro",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRos_-gN82P4eFqmU5lThzvLLhbmVX1P4A-LjZwkKhupg&s",
    price: 899,
    operatingSystem: "android",

    performance: 9,
    gaming: 8,
    multitasking: 9,
    simplicity: 9,
    customisation: 8,
    buildQuality: 9,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256, 512, 1024],
    updates: 10,
    weight: 199,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 10,
      video: 9,
      zoom: 9,
      selfie: 9,
    },

    display: {
      size: 6.3,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compacte premium Pixel met uitstekende fotografie, een helder 120Hz-scherm en langdurige softwareondersteuning.",
  },

  {
    id: "google-pixel-9",
    brand: "Google",
    model: "Pixel 9",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAWL5zMg7lV9oXADjcoI0htFz-8ZcJ8Ypjjct9qxBQNw&s=10",
    price: 549,
    operatingSystem: "android",

    performance: 8,
    gaming: 7,
    multitasking: 8,
    simplicity: 9,
    customisation: 8,
    buildQuality: 8,
    battery: 8,
    charging: 8,
    wirelessCharging: true,
    storage: [128, 256],
    updates: 10,
    weight: 198,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 8,
      zoom: 6,
      selfie: 8,
    },

    display: {
      size: 6.3,
      quality: 9,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een krachtige Pixel voor dagelijks gebruik met een uitstekend scherm, sterke camera en lange softwareondersteuning.",
  },

  {
    id: "google-pixel-9a",
    brand: "Google",
    model: "Pixel 9a",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD1knK2mf_7EnJffdgFKRll5b_VlGI8LP4hWY9moltFA&s=10",
    price: 499,
    operatingSystem: "android",

    performance: 7,
    gaming: 6,
    multitasking: 7,
    simplicity: 9,
    customisation: 8,
    buildQuality: 8,
    battery: 9,
    charging: 7,
    wirelessCharging: true,
    storage: [128, 256],
    updates: 10,
    weight: 185,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 8,
      video: 7,
      zoom: 5,
      selfie: 8,
    },

    display: {
      size: 6.3,
      quality: 8,
      refreshRate: 120,
      brightness: 9,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een betaalbare Pixel met een goede camera, lange batterijduur en langdurige softwareondersteuning.",
  },

  {
    id: "google-pixel-8a",
    brand: "Google",
    model: "Pixel 8a",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2vn1hJD2Y2zuAsuvBWdpqEMX9k9mU9yfNMX6VCgUBVA&s",
    price: 399,
    operatingSystem: "android",

    performance: 7,
    gaming: 6,
    multitasking: 7,
    simplicity: 9,
    customisation: 8,
    buildQuality: 8,
    battery: 8,
    charging: 7,
    wirelessCharging: true,
    storage: [128, 256],
    updates: 10,
    weight: 188,
    waterResistance: "IP67",

    camera: {
      photo: 8,
      night: 8,
      video: 7,
      zoom: 5,
      selfie: 8,
    },

    display: {
      size: 6.1,
      quality: 8,
      refreshRate: 120,
      brightness: 8,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compacte en betaalbare Pixel met een goede camera, vloeiend scherm en langdurige softwareondersteuning.",
  },
  {
    id: "xiaomi-17-ultra",
    brand: "Xiaomi",
    model: "17 Ultra",
    imageUrl:
      "https://tse2.mm.bing.net/th?id=OIF.MXYgUqRuaXhyvx7%2bY5VZ0Q&r=0&pid=Api&h=220&P=0",
    price: 1299,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 9,
    charging: 10,
    wirelessCharging: true,
    storage: [512, 1024],
    updates: 9,
    weight: 219,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 10,
      video: 9,
      zoom: 10,
      selfie: 8,
    },

    display: {
      size: 6.9,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Xiaomi's ultieme flagship met extreme prestaties, een zeer uitgebreid camerasysteem en een groot helder OLED-scherm.",
  },

  {
    id: "xiaomi-17-pro",
    brand: "Xiaomi",
    model: "17 Pro",
    imageUrl:
      "https://tse1.mm.bing.net/th/id/OIP.UaCaqREIXbOOu2qeo03wXAAAAA?r=0&pid=Api&h=220&P=0",
    price: 729,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 9,
    charging: 10,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 9,
    weight: 215,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 9,
      video: 9,
      zoom: 9,
      selfie: 9,
    },

    display: {
      size: 6.3,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een premium Xiaomi Pro-flagship met zeer hoge prestaties, een uitstekend display en een veelzijdig camerasysteem.",
  },

  {
    id: "xiaomi-17",
    brand: "Xiaomi",
    model: "17",
    imageUrl:
      "https://tse3.mm.bing.net/th/id/OIP.L_m_-SH9uIjAebD9tISFhgHaHa?r=0&pid=Api&h=220&P=0",
    price: 849,
    operatingSystem: "android",

    performance: 10,
    gaming: 9,
    multitasking: 9,
    simplicity: 7,
    customisation: 10,
    buildQuality: 9,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 9,
    weight: 191,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 9,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 6.3,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compacte flagship met Snapdragon 8 Elite Gen 5, een helder 120Hz OLED-scherm en sterke allround prestaties.",
  },

  {
    id: "xiaomi-15-ultra",
    brand: "Xiaomi",
    model: "15 Ultra",
    imageUrl:
      "https://tse4.mm.bing.net/th/id/OIP.Qh2_RvlTfsf9t_nIsb_9ewHaHa?r=0&pid=Api&h=220&P=0",
    price: 999,
    operatingSystem: "android",

    performance: 10,
    gaming: 10,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 9,
    charging: 10,
    wirelessCharging: true,
    storage: [512, 1024],
    updates: 9,
    weight: 229,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 10,
      video: 9,
      zoom: 10,
      selfie: 8,
    },

    display: {
      size: 6.73,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een high-end cameraflagship met Leica-camera's, krachtige Snapdragon-prestaties en een zeer hoogwaardig WQHD+ AMOLED-display.",
  },

  {
    id: "xiaomi-15",
    brand: "Xiaomi",
    model: "15",
    imageUrl:
      "https://tse4.mm.bing.net/th/id/OIP.dgUPCsjF0K2XScCa53YSEgHaIn?r=0&pid=Api&h=220&P=0",
    price: 789,
    operatingSystem: "android",

    performance: 10,
    gaming: 9,
    multitasking: 9,
    simplicity: 7,
    customisation: 10,
    buildQuality: 9,
    battery: 9,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 9,
    weight: 191,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 9,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 6.36,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compacte flagship met Snapdragon 8 Elite, een uitstekend 120Hz AMOLED-scherm en sterke Leica-camera's.",
  },

  {
    id: "xiaomi-15t-pro",
    brand: "Xiaomi",
    model: "15T Pro",
    imageUrl:
      "https://tse1.mm.bing.net/th/id/OIP.JwJgT9pIflPVoaK_uhzm3gHaHa?r=0&pid=Api&h=220&P=0",
    price: 499,
    operatingSystem: "android",

    performance: 9,
    gaming: 9,
    multitasking: 9,
    simplicity: 7,
    customisation: 10,
    buildQuality: 9,
    battery: 10,
    charging: 9,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 9,
    weight: 210,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 9,
      zoom: 10,
      selfie: 8,
    },

    display: {
      size: 6.83,
      quality: 9,
      refreshRate: 144,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een krachtige T Pro met Dimensity 9400+, 144Hz AMOLED, Leica 5x telefoto en 90W bedraad plus 50W draadloos laden.",
  },

  {
    id: "xiaomi-15t",
    brand: "Xiaomi",
    model: "15T",
    imageUrl:
      "https://tse2.mm.bing.net/th/id/OIP.ZoqKih_nZYurzFkJiAbKKwHaHa?r=0&pid=Api&h=220&P=0",
    price: 499,
    operatingSystem: "android",

    performance: 9,
    gaming: 8,
    multitasking: 9,
    simplicity: 7,
    customisation: 10,
    buildQuality: 8,
    battery: 10,
    charging: 8,
    wirelessCharging: false,
    storage: [256, 512],
    updates: 9,
    weight: 194,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 8,
      video: 8,
      zoom: 7,
      selfie: 8,
    },

    display: {
      size: 6.83,
      quality: 9,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een grote en krachtige smartphone met Dimensity 8400-Ultra, 120Hz AMOLED-display en een grote 5500mAh-batterij.",
  },

  {
    id: "xiaomi-14t-pro",
    brand: "Xiaomi",
    model: "14T Pro",
    imageUrl:
      "https://tse2.mm.bing.net/th?id=OIF.Ca7Eree32mvo4XOeeA%2fl0g&r=0&pid=Api&h=220&P=0",
    price: 649,
    operatingSystem: "android",

    performance: 9,
    gaming: 9,
    multitasking: 9,
    simplicity: 7,
    customisation: 10,
    buildQuality: 9,
    battery: 8,
    charging: 10,
    wirelessCharging: true,
    storage: [256, 512, 1024],
    updates: 8,
    weight: 209,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 9,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 6.67,
      quality: 9,
      refreshRate: 144,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een krachtige T Pro met Dimensity 9300+, Leica-camera's, 144Hz AMOLED en extreem snel 120W opladen.",
  },

  {
    id: "xiaomi-14t",
    brand: "Xiaomi",
    model: "14T",
    imageUrl:
      "https://tse1.mm.bing.net/th/id/OIF.CB9nytvE3udKu53KsvtB3w?r=0&pid=Api&h=220&P=0",
    price: 339,
    operatingSystem: "android",

    performance: 8,
    gaming: 8,
    multitasking: 8,
    simplicity: 7,
    customisation: 10,
    buildQuality: 8,
    battery: 9,
    charging: 8,
    wirelessCharging: false,
    storage: [256, 512],
    updates: 8,
    weight: 195,
    waterResistance: "IP68",

    camera: {
      photo: 8,
      night: 8,
      video: 8,
      zoom: 7,
      selfie: 8,
    },

    display: {
      size: 6.67,
      quality: 9,
      refreshRate: 144,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een sterke middenklasse-smartphone met 144Hz AMOLED-display, Dimensity 8300-Ultra en een veelzijdig camerasysteem.",
  },

  {
    id: "xiaomi-14-ultra",
    brand: "Xiaomi",
    model: "14 Ultra",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJfCt4kcq9tN3MxcATsUkQtJZATbC-fCF9LLEkHrW9ag&s=10",
    price: 749,
    operatingSystem: "android",

    performance: 10,
    gaming: 9,
    multitasking: 10,
    simplicity: 7,
    customisation: 10,
    buildQuality: 10,
    battery: 8,
    charging: 10,
    wirelessCharging: true,
    storage: [512],
    updates: 8,
    weight: 219.8,
    waterResistance: "IP68",

    camera: {
      photo: 10,
      night: 10,
      video: 10,
      zoom: 9,
      selfie: 8,
    },

    display: {
      size: 6.73,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een cameragerichte Ultra-flagship met Leica-optiek, zeer sterke prestaties en een hoogwaardig 120Hz WQHD+ AMOLED-display.",
  },

  {
    id: "xiaomi-14",
    brand: "Xiaomi",
    model: "14",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWWFnRJVlXS6YOwGRasvU4eKNgmxW0JJrMVpZiz7WvQw&s=10",
    price: 369,
    operatingSystem: "android",

    performance: 9,
    gaming: 9,
    multitasking: 9,
    simplicity: 7,
    customisation: 10,
    buildQuality: 9,
    battery: 8,
    charging: 10,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 8,
    weight: 193,
    waterResistance: "IP68",

    camera: {
      photo: 9,
      night: 9,
      video: 9,
      zoom: 8,
      selfie: 8,
    },

    display: {
      size: 6.36,
      quality: 10,
      refreshRate: 120,
      brightness: 10,
    },

    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },

    description:
      "Een compacte flagship met Snapdragon 8 Gen 3, een 1-120Hz LTPO AMOLED-display en Leica-camera's.",
  },
  {
    id: "redmi-note-15-pro-plus-5g",
    brand: "Redmi",
    model: "Note 15 Pro+ 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJqG_DqnDyfEGzBPxCszMASNbO9WYzdKDG_ajhRo0BBQ&s=10",
    price: 449,
    operatingSystem: "android",
    performance: 9,
    gaming: 9,
    multitasking: 9,
    simplicity: 8,
    customisation: 10,
    buildQuality: 10,
    battery: 10,
    charging: 10,
    wirelessCharging: true,
    storage: [256, 512],
    updates: 8,
    weight: 205,
    waterResistance: "IP69K",
    camera: { photo: 9, night: 9, video: 9, zoom: 9, selfie: 8 },
    display: { size: 6.83, quality: 10, refreshRate: 120, brightness: 10 },
    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "Een krachtige mid-range flagship met Snapdragon 7s Gen 4, 200MP camera, een enorme 6500mAh batterij, 120W snelladen en IP69K-certificering.",
  },
  {
    id: "redmi-note-15-pro-5g",
    brand: "Redmi",
    model: "Note 15 Pro 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ3U2Fi_qEFP3PANVgLCodTiSFtXP3FxzF30KYpY5YuQ&s",
    price: 379,
    operatingSystem: "android",
    performance: 8,
    gaming: 8,
    multitasking: 8,
    simplicity: 8,
    customisation: 10,
    buildQuality: 9,
    battery: 10,
    charging: 9,
    wirelessCharging: false,
    storage: [256, 512],
    updates: 8,
    weight: 195,
    waterResistance: "IP68",
    camera: { photo: 9, night: 8, video: 8, zoom: 7, selfie: 8 },
    display: { size: 6.83, quality: 9, refreshRate: 120, brightness: 9 },
    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "Een uitgebalanceerde allrounder met Dimensity 7400 Ultra, 200MP camera en een 6580mAh batterij voor dagenlang gebruik.",
  },
  {
    id: "redmi-note-15-pro",
    brand: "Redmi",
    model: "Note 15 Pro",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCx2LnYrWPpfN8yykgtT2pKIM7w52qoa3Y19BHExZpDQ&s=10",
    price: 299,
    operatingSystem: "android",
    performance: 7,
    gaming: 7,
    multitasking: 7,
    simplicity: 8,
    customisation: 10,
    buildQuality: 8,
    battery: 9,
    charging: 8,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 7,
    weight: 190,
    waterResistance: "IP54",
    camera: { photo: 8, night: 7, video: 7, zoom: 6, selfie: 7 },
    display: { size: 6.67, quality: 9, refreshRate: 120, brightness: 8 },
    connectivity: {
      fiveG: false,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "Een betaalbare Pro-ervaring met 108MP camera, 120Hz AMOLED-scherm en 67W snelladen, ideaal voor dagelijks gebruik.",
  },
  {
    id: "redmi-note-15-5g",
    brand: "Redmi",
    model: "Note 15 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQumrDl-mg9wxnzPaskmNhoflO5o8_OFGJKF0cu-QE_dQ&s=10",
    price: 249,
    operatingSystem: "android",
    performance: 7,
    gaming: 7,
    multitasking: 7,
    simplicity: 8,
    customisation: 9,
    buildQuality: 8,
    battery: 9,
    charging: 8,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 7,
    weight: 190,
    waterResistance: "IP54",
    camera: { photo: 8, night: 7, video: 7, zoom: 5, selfie: 7 },
    display: { size: 6.77, quality: 8, refreshRate: 120, brightness: 8 },
    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "De 5G-standaard in het middensegment met Snapdragon 6 Gen 3, 108MP camera en een robuuste 5520mAh batterij.",
  },
  {
    id: "redmi-note-15",
    brand: "Redmi",
    model: "Note 15",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3yyooo3bXYAIKgp6pyRswrZ_4akR8ICssVDsi7AcN6g&s=10",
    price: 199,
    operatingSystem: "android",
    performance: 6,
    gaming: 6,
    multitasking: 6,
    simplicity: 8,
    customisation: 9,
    buildQuality: 7,
    battery: 9,
    charging: 7,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 6,
    weight: 195,
    waterResistance: "IP53",
    camera: { photo: 7, night: 6, video: 6, zoom: 4, selfie: 6 },
    display: { size: 6.67, quality: 7, refreshRate: 120, brightness: 7 },
    connectivity: {
      fiveG: false,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "Betrouwbaar en betaalbaar, met een 108MP camera, 120Hz scherm en 5500mAh batterij voor de dagelijkse taken.",
  },
  {
    id: "redmi-note-14-pro-plus-5g",
    brand: "Redmi",
    model: "Note 14 Pro+ 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRobW5GmEDjqd1nhfx541c96a0C1EENsmZpwIsvPy0FlQ&s=10",
    price: 399,
    operatingSystem: "android",
    performance: 8,
    gaming: 8,
    multitasking: 8,
    simplicity: 8,
    customisation: 10,
    buildQuality: 9,
    battery: 9,
    charging: 10,
    wirelessCharging: false,
    storage: [256, 512],
    updates: 8,
    weight: 190,
    waterResistance: "IP68",
    camera: { photo: 9, night: 8, video: 8, zoom: 8, selfie: 8 },
    display: { size: 6.67, quality: 9, refreshRate: 120, brightness: 9 },
    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "Een premium midranger met Snapdragon 7s Gen 3, 200MP camera, 120W HyperCharge en IP68-waterbestendigheid.",
  },
  {
    id: "redmi-note-14-pro-5g",
    brand: "Redmi",
    model: "Note 14 Pro 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgADiMaMHM5ffHYWEeyDpWLWMgYKnssiUolug1P3C0Qg&s=10",
    price: 329,
    operatingSystem: "android",
    performance: 8,
    gaming: 7,
    multitasking: 8,
    simplicity: 8,
    customisation: 10,
    buildQuality: 9,
    battery: 9,
    charging: 8,
    wirelessCharging: false,
    storage: [256, 512],
    updates: 7,
    weight: 190,
    waterResistance: "IP68",
    camera: { photo: 9, night: 8, video: 7, zoom: 6, selfie: 7 },
    display: { size: 6.67, quality: 9, refreshRate: 120, brightness: 9 },
    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "Uitstekende prijs-kwaliteitverhouding met Dimensity 7300-Ultra, 200MP camera en een duurzaam IP68-ontwerp.",
  },
  {
    id: "redmi-note-14-5g",
    brand: "Redmi",
    model: "Note 14 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr68h7mv7hd2p-xkFJOYymNgckrrbilIlZNT9yDYUtgA&s=10",
    price: 229,
    operatingSystem: "android",
    performance: 7,
    gaming: 6,
    multitasking: 7,
    simplicity: 8,
    customisation: 9,
    buildQuality: 8,
    battery: 9,
    charging: 8,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 7,
    weight: 190,
    waterResistance: "IP54",
    camera: { photo: 8, night: 7, video: 7, zoom: 5, selfie: 7 },
    display: { size: 6.67, quality: 8, refreshRate: 120, brightness: 8 },
    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "Toegankelijke 5G-prestaties met Dimensity 7025-Ultra, 108MP camera en 45W snelladen.",
  },
  {
    id: "redmi-note-14",
    brand: "Redmi",
    model: "Note 14",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsmvgWtrwAPb2HyftWdZvtU2szBrNg8DRNR9ITo69zJw&s=10",
    price: 179,
    operatingSystem: "android",
    performance: 6,
    gaming: 6,
    multitasking: 6,
    simplicity: 8,
    customisation: 9,
    buildQuality: 7,
    battery: 9,
    charging: 7,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 6,
    weight: 195,
    waterResistance: "IP53",
    camera: { photo: 7, night: 6, video: 6, zoom: 4, selfie: 6 },
    display: { size: 6.67, quality: 7, refreshRate: 120, brightness: 7 },
    connectivity: {
      fiveG: false,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "De budgetvriendelijke keuze met een 108MP camera, 5500mAh batterij en 33W opladen voor dagelijks gebruik.",
  },
  {
    id: "redmi-15-5g",
    brand: "Redmi",
    model: "15 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGVB6zZd8JHAZWj1wCLF8Q6uRVVC5Ba2yH-DG8Mz1ZDw&s",
    price: 199,
    operatingSystem: "android",
    performance: 7,
    gaming: 6,
    multitasking: 7,
    simplicity: 8,
    customisation: 9,
    buildQuality: 7,
    battery: 10,
    charging: 7,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 6,
    weight: 224,
    waterResistance: "IP53",
    camera: { photo: 7, night: 6, video: 6, zoom: 4, selfie: 6 },
    display: { size: 6.9, quality: 7, refreshRate: 120, brightness: 7 },
    connectivity: {
      fiveG: true,
      nfc: true,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "Een batterijmonsters met 7000mAh, Snapdragon 6s Gen 3 en een groot 6.9-inch scherm voor ultiem uithoudingsvermogen.",
  },
  {
    id: "redmi-15",
    brand: "Redmi",
    model: "15",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG_32dutV3oMthMLlLr7ewu4uU2DJpZj28hunkvnGvyw&s=10",
    price: 149,
    operatingSystem: "android",
    performance: 6,
    gaming: 5,
    multitasking: 6,
    simplicity: 8,
    customisation: 9,
    buildQuality: 7,
    battery: 9,
    charging: 7,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 5,
    weight: 214,
    waterResistance: "IP53",
    camera: { photo: 6, night: 5, video: 5, zoom: 4, selfie: 5 },
    display: { size: 6.8, quality: 6, refreshRate: 120, brightness: 6 },
    connectivity: {
      fiveG: false,
      nfc: false,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "Betaalbare basisfunctionaliteit met een 5500mAh batterij en een helder 120Hz-scherm voor media en communicatie.",
  },
  {
    id: "redmi-15c-5g",
    brand: "Redmi",
    model: "15C 5G",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhFqtv059w_a36TRSDe2f8B5hUFTrFJw3_9WBcaowvOQ&s",
    price: 139,
    operatingSystem: "android",
    performance: 6,
    gaming: 5,
    multitasking: 6,
    simplicity: 8,
    customisation: 8,
    buildQuality: 7,
    battery: 10,
    charging: 7,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 5,
    weight: 210,
    waterResistance: "IP53",
    camera: { photo: 6, night: 5, video: 5, zoom: 3, selfie: 5 },
    display: { size: 6.88, quality: 6, refreshRate: 120, brightness: 6 },
    connectivity: {
      fiveG: true,
      nfc: false,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "Instapmodel met 5G-ondersteuning, een enorme 6000mAh batterij en een ruim 6.88-inch scherm.",
  },
  {
    id: "redmi-15c",
    brand: "Redmi",
    model: "15C",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3vsDEi-FJX7-od2pcz6o3jLMZfozGcykzW02uRElSqw&s",
    price: 119,
    operatingSystem: "android",
    performance: 5,
    gaming: 4,
    multitasking: 5,
    simplicity: 8,
    customisation: 8,
    buildQuality: 6,
    battery: 10,
    charging: 6,
    wirelessCharging: false,
    storage: [128, 256],
    updates: 4,
    weight: 193,
    waterResistance: "Geen",
    camera: { photo: 5, night: 4, video: 4, zoom: 3, selfie: 4 },
    display: { size: 6.88, quality: 5, refreshRate: 120, brightness: 5 },
    connectivity: {
      fiveG: false,
      nfc: false,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "De ultieme budgetkeuze met een 6000mAh batterij, ideaal voor basisgebruik en langdurige levensduur.",
  },
  {
    id: "redmi-a5",
    brand: "Redmi",
    model: "A5",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFvET8MnggGEypNDsIHAKj9OYHrtvTSgo869q6mnP4rg&s=10",
    price: 99,
    operatingSystem: "android",
    performance: 4,
    gaming: 3,
    multitasking: 4,
    simplicity: 9,
    customisation: 7,
    buildQuality: 6,
    battery: 8,
    charging: 5,
    wirelessCharging: false,
    storage: [64, 128],
    updates: 4,
    weight: 185,
    waterResistance: "Geen",
    camera: { photo: 4, night: 3, video: 3, zoom: 2, selfie: 3 },
    display: { size: 6.88, quality: 5, refreshRate: 120, brightness: 5 },
    connectivity: {
      fiveG: false,
      nfc: false,
      usbC: true,
      wifi: true,
      bluetooth: true,
    },
    description:
      "Simpel, betrouwbaar en ultrabudgetvriendelijk met een 5200mAh batterij en 120Hz-scherm voor basisbehoeften.",
  },
];
