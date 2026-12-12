import type { Dictionary } from "./en";

const de: Dictionary = {
  meta: {
    title: "Lykpass: Event-Tickets, einfach verkauft",
    description:
      "Finde Events und buche in einer Minute, ganz ohne Konto. Veranstalter verkaufen Tickets, scannen sie am Einlass und werden in ihrer eigenen Währung ausgezahlt. Auf Englisch, Französisch, Deutsch und Spanisch.",
  },
  pagesMeta: {
    attendees: {
      title: "Für Gäste",
      description: "Finde, was los ist, sieh den vollen Preis von Anfang an, zahle in einer Minute und geh mit einem QR-Code rein. Kein Konto nötig.",
    },
    organizers: {
      title: "Für Veranstalter",
      description: "Event-Seite, Kasse, Tickets, Check-in, Gutscheincodes, E-Mails und Auszahlungen an einem Ort. Der Start ist kostenlos.",
    },
    boris: {
      title: "Boris, der KI-Assistent",
      description: "Boris ist der KI-Assistent in Lykpass. Er findet Events aus ein paar Wörtern, entwirft Event-Seiten und E-Mails und antwortet Veranstaltern aus ihren echten Zahlen. Jede Entscheidung trifft ein Mensch.",
    },
    help: {
      title: "Hilfe",
      description: "Antworten zu Tickets, Gruppenbuchungen, Erstattungen, Online-Events, Zahlungen und Datenschutz bei Lykpass.",
    },
    terms: { title: "Nutzungsbedingungen", description: "Die Regeln für die Nutzung von Lykpass." },
    privacy: { title: "Datenschutzerklärung", description: "Wie Lykpass deine personenbezogenen Daten erhebt, nutzt und schützt." },
  },
  nav: {
    attendees: "Für Gäste",
    organizers: "Für Veranstalter",
    boris: "Boris",
    help: "Hilfe",
    signIn: "Anmelden",
    findEvents: "Events finden",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    home: "Lykpass-Startseite",
    skip: "Zum Inhalt springen",
    language: "Sprache",
    toDark: "Zum dunklen Modus wechseln",
    toLight: "Zum hellen Modus wechseln",
    main: "Hauptnavigation",
  },
  common: {
    findEvents: "Events finden",
    sellTickets: "Tickets verkaufen",
    createEvent: "Dein Event erstellen",
    sample: "Die Screenshots zeigen die Lykpass-App mit Beispiel-Events.",
  },
  shots: {
    "m-discover": "Die Liste kommender Events in der Lykpass-App auf einem Handy",
    "m-event": "Eine Event-Seite in der Lykpass-App auf einem Handy, mit Ticketarten und Preisen",
    "m-checkout": "Die Lykpass-Kasse auf einem Handy, mit Bestellübersicht und Gesamtbetrag",
    "m-ticket": "Ein Ticket mit QR-Code in der Lykpass-App auf einem Handy",
    "d-discover": "Der Event-Katalog von Lykpass mit Suche und Filtern",
    "d-event": "Eine Event-Seite auf Lykpass mit Datum, Location und Ticketarten",
    "d-dashboard": "Das Veranstalter-Dashboard mit Verkäufen pro Währung und kommenden Events",
    "d-create": "Ein Event auf Lykpass erstellen",
    "d-attendees": "Die Gästeliste eines Events mit eingecheckten Gästen",
    "d-coupons": "Die Gutscheincodes eines Veranstalters auf Lykpass",
    "d-payouts": "Guthaben und Auszahlungsverlauf eines Veranstalters",
    "d-marketing": "E-Mail-Abonnenten und Kampagnen eines Veranstalters",
    "d-team": "Das Team eines Veranstalters mit Rollen und einer offenen Einladung",
  },
  hero: {
    l1: "Event finden.",
    l2: "Ticket holen.",
    l3: "Einfach reingehen.",
    sub: "Auf Lykpass finden Menschen Events und buchen in einer Minute. Veranstalter verkaufen hier Tickets, regeln den Einlass und werden ausgezahlt.",
    note: "Für den Ticketkauf brauchst du kein Konto.",
    stamp: "Eingecheckt",
    strip: [
      { label: "Buchung", value: "Kein Konto nötig" },
      { label: "Preis", value: "Endpreis, von Anfang an sichtbar" },
      { label: "Einlass", value: "QR-Check-in mit jedem Handy" },
      { label: "Auszahlung", value: "In deiner eigenen Währung" },
    ],
  },
  going: {
    eyebrow: "Für alle, die ausgehen",
    title: "Von „Was ist los?“ zu deinem Ticket in einer Minute.",
    steps: [
      {
        tab: "Finden",
        title: "Finde etwas, für das sich das Rausgehen lohnt.",
        body: "Suche nach Stadt, Datum oder Kategorie oder sag Boris einfach, worauf du Lust hast. Jede Event-Seite liest du in deiner Sprache.",
      },
      {
        tab: "Wählen",
        title: "Sieh den ganzen Preis, bevor du zahlst.",
        body: "Jede Ticketart zeigt, was enthalten ist, und ihren vollen Preis, inklusive Servicegebühr und Steuern. Im letzten Schritt kommt nichts mehr dazu.",
      },
      {
        tab: "Zahlen",
        title: "Bezahle ohne Konto.",
        body: "Dein Name und deine E-Mail-Adresse, mehr nicht. Zahle mit Karte oder Wallet auf einer sicheren Zahlungsseite, während deine Tickets für dich reserviert bleiben.",
      },
      {
        tab: "Hingehen",
        title: "Dein Ticket, auf deinem Handy.",
        body: "Ein QR-Code in deinem Postfach und unter „Meine Tickets“, dazu ein PDF-Beleg. Zeig den Code am Einlass und geh rein.",
      },
    ],
    more: "Alles für Gäste",
  },
  run: {
    eyebrow: "Für Veranstalter",
    title: "Alles für ein ausverkauftes Event, an einem Ort.",
    body: "Erstelle dein Event, lege deine Tickets fest und teile den Link. Lykpass kümmert sich um Kasse, Tickets, Erinnerungen und Erstattungen. Der Abend gehört dir.",
    tabs: [
      { tab: "Dashboard", body: "Verkaufte Tickets, Einnahmen und Check-ins für jedes Event, pro Währung summiert." },
      { tab: "Erstellen", body: "Beschreib es in einem Satz und Boris entwirft die Seite, oder füll sie selbst aus. Speichere einen Entwurf und veröffentliche, wenn alles passt." },
      { tab: "Gutscheincodes", body: "Prozente, ein fester Betrag oder Gratistickets zum Kauf dazu, mit den Limits, die du festlegst." },
      { tab: "Einlass", body: "Scanne QR-Codes mit jedem Handy. Ein Ticket kommt nur einmal rein, auch bei zwei Scannern." },
      { tab: "Auszahlungen", body: "Deine Ticketeinnahmen auf deinem Bankkonto, in der Währung, in der du verkauft hast." },
      { tab: "E-Mails", body: "Schreib den Menschen, die von dir hören wollen. Abmelden kostet sie einen Klick." },
      { tab: "Team", body: "Inhaber, Manager und Einlasspersonal, jeweils mit dem Zugriff, den die Aufgabe braucht." },
    ],
    more: "Alles für Veranstalter",
  },
  details: {
    eyebrow: "Das Kleingedruckte, richtig gemacht",
    title: "Kleinigkeiten, die auffallen.",
    items: [
      { title: "Endpreise", body: "Der Preis auf der Event-Seite ist der Preis an der Kasse: das Ticket plus Servicegebühr, inklusive Steuern." },
      { title: "Volle Erstattung", body: "Wird ein Event abgesagt, erfahren es alle Käufer sofort und bekommen alles erstattet, inklusive Gebühr. Niemand muss danach fragen." },
      { title: "Buchungsnummer", body: "Sechs Zeichen öffnen deine Buchung auf jedem Gerät. Ohne Konto und ohne Passwort." },
      { title: "Erinnerungen", body: "Eine E-Mail am Vortag, mit Uhrzeit und Ort. Du kannst sie jederzeit abschalten." },
      { title: "Belege", body: "Ein nummerierter PDF-Beleg zu jeder bezahlten Bestellung, in der Sprache deiner Buchung." },
      { title: "Gruppentickets", body: "Zu zweit, zu dritt oder ein ganzer Tisch: Ein Ticket kann für mehrere Personen gelten." },
      { title: "Gemerkte Events", body: "Merk dir die Events, die dich reizen. Sie warten auf dich, wenn du zurückkommst." },
      { title: "Dein Postfach, deine Entscheidung", body: "Ein Veranstalter schreibt dir nur, wenn du es wolltest, und ein Klick beendet es." },
    ],
  },
  where: {
    eyebrow: "Wo es läuft",
    title: "In {count} Ländern verfügbar.",
    titleFallback: "In Afrika, Europa und darüber hinaus verfügbar.",
    body: "Tickets werden in der Landeswährung verkauft, und Veranstalter werden in ihr ausgezahlt, über Zahlungspartner wie Stripe, Paystack und Xendit.",
    payouts: "In {count} davon sind Auszahlungen an Veranstalter schon heute möglich.",
    languages: "English · Français · Deutsch · Español",
  },
  faq: {
    eyebrow: "Fragen",
    title: "Gut zu wissen.",
    more: "Alle Hilfethemen ansehen",
    items: [
      {
        q: "Brauche ich ein Konto, um ein Ticket zu kaufen?",
        a: "Nein. Gib an der Kasse deinen Namen und deine E-Mail-Adresse ein, und dein Ticket kommt per E-Mail. Wenn du später ein Konto mit dieser E-Mail-Adresse erstellst, sind deine Buchungen schon drin.",
      },
      {
        q: "Was ist im Preis enthalten?",
        a: "Alles. Der Preis, den du siehst, ist das Ticket plus die Servicegebühr von Lykpass, inklusive Steuern. Kostenlose Tickets haben keine Gebühr.",
      },
      {
        q: "Wie komme ich rein?",
        a: "Zeig den QR-Code aus deiner Ticket-E-Mail oder aus „Meine Tickets“. Das Personal scannt ihn am Einlass.",
      },
      {
        q: "Was passiert, wenn ein Event abgesagt wird?",
        a: "Alle Ticketinhaber bekommen sofort eine E-Mail, und bezahlte Bestellungen werden vollständig erstattet, inklusive Servicegebühr. Du musst nichts beantragen.",
      },
      {
        q: "Was kostet Lykpass für Veranstalter?",
        a: "Events zu erstellen und zu veröffentlichen ist kostenlos, und kostenlose Events bleiben kostenlos. Bei kostenpflichtigen Tickets zahlt der Käufer eine Servicegebühr zusätzlich zu deinem Preis. Du bekommst also deinen vollen Ticketpreis.",
      },
      {
        q: "Wie werden Veranstalter ausgezahlt?",
        a: "Die Ticketeinnahmen gehen nach dem Event auf dein Bankkonto, in der Währung, in der die Tickets verkauft wurden. Um Auszahlungen einzurichten, ist eine kurze Identitätsprüfung nötig.",
      },
      {
        q: "Nutzt Lykpass KI?",
        a: "Ja, als Assistenten namens Boris. Er hilft dir, Events zu finden, entwirft Event-Seiten und E-Mails für Veranstalter und beantwortet ihre Fragen aus echten Zahlen. Kaufen, veröffentlichen, senden oder erstatten kann er nichts: Jede Entscheidung trifft ein Mensch.",
      },
      {
        q: "Welche Sprachen spricht Lykpass?",
        a: "Englisch, Französisch, Deutsch und Spanisch. Event-Seiten werden automatisch übersetzt, und E-Mails und Belege kommen in der Sprache deiner Buchung.",
      },
    ],
  },
  cta: {
    title: "Dein Abend beginnt hier.",
    going: { title: "Lust auszugehen?", body: "Schau, was los ist, und buche in einer Minute.", cta: "Events finden" },
    running: { title: "Du planst ein Event?", body: "Richte es heute ein und teile den Link noch heute Abend.", cta: "Dein Event erstellen" },
  },
  attendees: {
    eyebrow: "Für Gäste",
    title: "Ein guter Abend beginnt mit einem einfachen Ticket.",
    sub: "Finde, was los ist, sieh den echten Preis, zahle in einer Minute und geh mit einem QR-Code rein. Kein Konto nötig.",
    rows: [
      {
        title: "Sieh, was los ist.",
        body: "Suche nach Stadt, Datum und Kategorie oder tippe ein paar Wörter ein. Groß- und Kleinschreibung und Akzente spielen nie eine Rolle.",
        points: ["Events in deiner Nähe und online", "Filter für Datum und Kategorie", "Events für später merken"],
      },
      {
        title: "Alles wissen, bevor du kaufst.",
        body: "Datum und Uhrzeit vor Ort, Line-up, Ablauf, Erstattungsrichtlinie und jede Ticketart mit ihrem vollen Preis.",
        points: ["In deine Sprache übersetzt", "Endpreise, keine Überraschungen", "Zum Kalender hinzufügen"],
      },
      {
        title: "In einer Minute bezahlt.",
        body: "An der Kasse brauchst du nur deinen Namen und deine E-Mail-Adresse, mehr nicht. Deine Tickets bleiben für dich reserviert, während du zahlst.",
        points: ["Kein Konto nötig", "Gutscheincodes willkommen", "Karten und Wallets auf einer sicheren Zahlungsseite"],
      },
      {
        title: "Dein Ticket ist immer griffbereit.",
        body: "In deinem Postfach, unter „Meine Tickets“ oder mit deiner Buchungsnummer auf jedem Handy geöffnet.",
        points: ["Ein QR-Code für den Einlass", "Ein PDF-Beleg", "Eine Erinnerung am Vortag"],
      },
    ],
    moreTitle: "Und wenn sich Pläne ändern.",
  },
  organizers: {
    eyebrow: "Für Veranstalter",
    title: "Tickets verkaufen. Einlass regeln. Geld erhalten.",
    sub: "Event-Seite, Kasse, Tickets, Check-in, E-Mails und Auszahlungen an einem Ort. Der Start ist kostenlos.",
    secondary: "Sieh, was drinsteckt",
    rows: [
      {
        title: "In Minuten online.",
        body: "Trag die Eckdaten ein, füge deine Ticketarten und ein Titelbild hinzu. Speichere das Event als Entwurf oder veröffentliche es und teile den Link.",
        points: ["Ticketarten mit eigenem Preis, eigener Menge und eigenem Verkaufszeitraum", "Line-up, Ablauf und FAQ auf der Seite", "Öffentlich oder nicht gelistet für geladene Gäste"],
      },
      {
        title: "Sieh, wie der Verkauf läuft.",
        body: "Verkaufte Tickets, Einnahmen und Check-ins für jedes Event, pro Währung summiert.",
        points: ["Verkäufe nach Event und nach Ticketart", "Mehrere Währungen, nie vermischt", "Ein Aktivitätsprotokoll jeder Änderung"],
      },
      {
        title: "Gib einen Grund, jetzt zu buchen.",
        body: "Codes für Prozente, einen festen Betrag oder Gratistickets zum Kauf dazu.",
        points: ["Limits für Einlösungen, Zeitraum und Ticketarten", "Ein Link, der den Code für den Käufer einlöst", "Sieh, was jeder Code gebracht hat"],
      },
      {
        title: "Ein Einlass, der nicht stockt.",
        body: "Scanne Tickets mit jedem Handy. Die Gästeliste aktualisiert sich für alle am Einlass.",
        points: ["Ein Ticket kommt nur einmal rein", "Finde Gäste per Name oder Buchungsnummer", "Das Einlasspersonal sieht Check-in-Zahlen, nie Einnahmen"],
      },
      {
        title: "Auszahlung in deiner eigenen Währung.",
        body: "Die Einnahmen gehen nach jedem Event auf dein Bankkonto. Verkaufst du in mehreren Ländern, zahlt jedes lokal aus.",
        points: ["Guthaben und Verlauf pro Währung", "Erstattungen übernehmen wir für dich", "Deine Bankdaten bleiben beim Zahlungsanbieter"],
      },
      {
        title: "Hol sie zurück.",
        body: "Schreib den Menschen, die Neuigkeiten von dir wollen. Jede Nachricht lässt sich mit einem Klick abbestellen.",
        points: ["Nur Abonnenten, die Ja gesagt haben", "Ein Entwurf für dein nächstes Event, bereit zum Bearbeiten", "Keine Tracking-Pixel"],
      },
      {
        title: "Bring dein Team mit.",
        body: "Lade Manager und Einlasspersonal ein. Alle bekommen genau das, was ihre Aufgabe braucht.",
        points: ["Rollen für Inhaber, Manager und Einlass", "Einladungen per E-Mail", "Sieh, wer was wann geändert hat"],
      },
    ],
    fees: {
      eyebrow: "Preise",
      title: "Was es kostet.",
      items: [
        { title: "Kostenlose Events", value: "Kostenlos", body: "Keine Gebühr für dich und keine für deine Gäste." },
        { title: "Kostenpflichtige Tickets", value: "Dein Preis gehört dir", body: "Käufer zahlen zusätzlich eine Servicegebühr, die sie vor dem Bezahlen sehen. Sie geht nie von deinem Ticketpreis ab." },
        { title: "Loslegen", value: "Kostenlos", body: "Keine Einrichtungskosten, keine Monatsgebühr. Erstellen, veröffentlichen, teilen." },
      ],
    },
  },
  help: {
    eyebrow: "Hilfe",
    title: "Wie können wir helfen?",
    sub: "Antworten zu Tickets, Erstattungen, Zahlungen und deinen Daten.",
    search: "Antworten durchsuchen",
    all: "Alle Themen",
    empty: "Nichts gefunden für „{q}“. Versuch es mit anderen Wörtern.",
    contactTitle: "Kommst du nicht weiter?",
    contactBody: "In der App antwortet Boris sofort, und ein Mensch aus dem Support-Team ist da, wenn du einen brauchst. Oder schreib uns.",
    contactCta: "Support kontaktieren",
  },
  legal: {
    eyebrow: "Rechtliches",
    inForce: "In Kraft seit dem {date}",
    version: "Version {version}",
    minutes: "{count} Min. Lesezeit",
    contents: "Auf dieser Seite",
    upcoming: "Am {date} tritt eine neue Version in Kraft.",
    versions: "Alle Versionen in der App ansehen",
    terms: "Nutzungsbedingungen",
    privacy: "Datenschutzerklärung",
    alsoRead: "Lies auch",
    unavailableTitle: "Dieses Dokument konnte gerade nicht geladen werden.",
    unavailableBody: "In der Lykpass-App ist es jederzeit verfügbar.",
    open: "In der App öffnen",
  },
  boris: {
    eyebrow: "Boris · KI-Assistent",
    title: "Frag einfach Boris.",
    body: "Boris ist der KI-Assistent in Lykpass. Sag ihm, worauf du Lust hast, und er findet den Abend. Beschreib dein Event in einem Satz, und er entwirft die Seite. Frag, wie der Verkauf läuft, und er antwortet aus deinen echten Zahlen. Er entwirft und erklärt. Du entscheidest.",
    more: "Boris kennenlernen",
    alt: "Boris, der KI-Assistent von Lykpass: ein orangefarbenes Gesicht mit Partyhut",
    demo: {
      label: "Ein Beispielgespräch mit Boris",
      ai: "KI-gestützt",
      thinking: "Boris denkt nach",
      basedOn: "Grundlage:",
      understood: "Boris hat verstanden:",
      suggestions: "Vorgeschlagene Fragen",
      sample: "Ein Beispielgespräch mit Beispiel-Events.",
      sides: [
        {
          tab: "Du gehst aus",
          title: "Sag Boris, worauf du Lust hast.",
          body: "Ein paar Wörter reichen. Boris zeigt, was er verstanden hat, und findet passende Events. Nach der Buchung findet er dein Ticket und bereitet einen Erstattungsantrag vor, über den ein Mensch entscheidet.",
          status: "Findet Events und prüft deine Buchungen",
          note: "Boris kann sich irren. Preise, Termine und deine Tickets kommen aus den Daten von Lykpass, nicht aus der KI.",
          asks: [
            {
              q: "Amapiano in Berlin am Wochenende",
              a: "",
              tags: [
                "Berlin",
                "Dieses Wochenende",
                "Amapiano",
              ],
              event: "Sunbird Sessions: Berlin",
              eventMeta: "Sa. · 22:00 · Halle am Ufer",
              basis: "",
              action: "Event ansehen",
            },
            {
              q: "Wo ist mein Ticket?",
              a: "Buchung 7Q4MX2 ist bestätigt: 2 Tickets für Sunbird Sessions: Berlin. Du findest sie unter Meine Tickets und in deinem Postfach.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "deine Buchungen",
              action: "Meine Tickets öffnen",
            },
            {
              q: "Ich möchte eine Erstattung",
              a: "Ich kann den Antrag für Buchung 7Q4MX2 vorbereiten. Ein Mensch prüft ihn: Du bekommst dein Geld nicht automatisch zurück, und deine Tickets bleiben gültig, bis der Antrag genehmigt ist.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "die Erstattungsregeln des Events",
              action: "Antrag vorbereiten",
            }
          ],
        },
        {
          tab: "Du veranstaltest",
          title: "Frag Boris, wie es läuft.",
          body: "Boris liest deine Events, Verkäufe und Gästeliste und antwortet daraus, mit der Grundlage jeder Antwort. Er entwirft auch deine Event-Seite und deine nächste E-Mail. Du prüfst alles und drückst selbst auf den Knopf.",
          status: "Liest deine Events und Verkäufe",
          note: "Boris antwortet aus deinen Daten und kann nichts veröffentlichen, senden oder ändern.",
          asks: [
            {
              q: "Wird Sunbird Sessions: Berlin ausverkauft?",
              a: "Sunbird Sessions: Berlin: 319 von 480 Tickets verkauft. Bis zum Event erwarte ich 410 bis 460, etwa 436 (Konfidenz mittel). Das ist eine Schätzung.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "Prognose nach Verkaufstempo für Sunbird Sessions: Berlin",
              action: "Prognose ansehen",
            },
            {
              q: "Welche Kategorie verkauft sich am besten?",
              a: "Standard für Afrobeats an der Lagune ist dein Bestseller mit 874 Tickets.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "verkaufte Tickets pro Kategorie, sortiert",
              action: "",
            },
            {
              q: "Kampagne entwerfen",
              a: "Ich entwerfe Betreffzeilen, Texte und Zielgruppen für Sunbird Sessions: Berlin. Du bearbeitest und gibst jeden Versand frei.",
              tags: [],
              event: "",
              eventMeta: "",
              basis: "",
              action: "Kampagne entwerfen",
            }
          ],
        }
      ],
    },
    notes: {
      attendees: {
        title: "Noch keine Idee, was du suchst?",
        body: "Sag Boris, worauf du Lust hast. Er zeigt, was er verstanden hat, und findet passende Events.",
      },
      organizers: {
        title: "Wenig Zeit?",
        body: "Beschreib dein Event in einem Satz und Boris entwirft die Seite. Du bearbeitest sie und veröffentlichst selbst.",
      }
    },
    page: {
      title: "Das ist Boris.",
      sub: "Der KI-Assistent in Lykpass. Er hilft Menschen, ihren Abend zu finden, und Veranstaltern, ihren auszuverkaufen. Boris entwirft, erklärt und zeigt den Weg. Du entscheidest.",
      hello: "Hi, ich bin Boris.",
      helloMeta: "KI-Assistent · EN · FR · DE · ES",
      demoEyebrow: "In Aktion",
      demoTitle: "Frag ihn etwas.",
      doesEyebrow: "Was Boris kann",
      doesTitle: "Ein Assistent, auf beiden Seiten des Einlasses.",
      going: {
        title: "Wenn du ausgehst",
        items: [
          {
            title: "Findet deinen Abend",
            body: "Schreib, worauf du Lust hast. Boris zeigt, was er verstanden hat, damit du es korrigieren kannst.",
          },
          {
            title: "Beantwortet Fragen zum Event",
            body: "Frag nach Preisen, Parkplätzen oder den Erstattungsregeln. Er antwortet aus der Event-Seite und nennt die Quelle.",
          },
          {
            title: "Erklärt seine Auswahl",
            body: "Schalte die Personalisierung ein und Boris sagt dir, warum er ein Event zeigt. Sie bleibt aus, bis du sie einschaltest.",
          },
          {
            title: "Hilft nach der Buchung",
            body: "Er findet dein Ticket, erklärt die Erstattungsregeln und bereitet einen Antrag vor. Ein Mensch entscheidet und kann den Chat übernehmen.",
          }
        ],
      },
      running: {
        title: "Wenn du veranstaltest",
        items: [
          {
            title: "Entwirft deine Event-Seite",
            body: "Beschreib das Event in einem Satz. Boris entwirft Titel, Beschreibung, Tags, Kategorie und Altersempfehlung, und du bearbeitest alles.",
          },
          {
            title: "Kennt deine Zahlen",
            body: "Verkäufe, das meistverkaufte Ticket, was ausverkauft ist und wer auf der Gästeliste steht, beantwortet aus deinen eigenen Daten.",
          },
          {
            title: "Prognostiziert mit Vorsicht",
            body: "Eine Schätzung, wo der Verkauf landet und wie viele Gäste kommen. Bei zu wenig Daten sagt er das, statt zu raten.",
          },
          {
            title: "Entwirft deine nächste E-Mail",
            body: "Betreffzeilen und Texte für die Menschen, die von dir hören wollten. Du bearbeitest und gibst jeden Versand frei.",
          }
        ],
      },
      rules: {
        eyebrow: "Hausregeln",
        title: "Hilfsbereit, und er kennt seinen Platz.",
        items: [
          {
            title: "Du drückst den Knopf",
            body: "Boris kann nichts kaufen, veröffentlichen, senden oder ändern. Er entwirft, antwortet und bringt dich zur richtigen Seite.",
          },
          {
            title: "Er nennt seine Quelle",
            body: "Jede Antwort sagt, worauf sie beruht: deine Verkäufe, deine Gästeliste, die Seite des Events.",
          },
          {
            title: "Fakten aus den Daten",
            body: "Preise, Termine, Verfügbarkeit und der Status einer Bestellung kommen aus den Daten von Lykpass, nicht aus der KI.",
          },
          {
            title: "Er rät nicht",
            body: "Wenn zu wenig bekannt ist, sagt Boris das. Irren kann er sich trotzdem: Prüf das Wichtige auf der Event-Seite.",
          },
          {
            title: "Erstattungen entscheidet ein Mensch",
            body: "Boris kann einen Erstattungsantrag vorbereiten. Ein Mensch prüft jeden einzelnen, und jede Auszahlung.",
          },
          {
            title: "Ein Mensch ist in der Nähe",
            body: "Im Support übergibt Boris an jemanden aus dem Team, und dein Chat kann mitkommen.",
          },
          {
            title: "Kein Trainingsmaterial",
            body: "Die KI-Anbieter hinter Boris arbeiten nur nach unseren Vorgaben und dürfen ihre Modelle nicht mit deinen Daten trainieren.",
          },
          {
            title: "Du kannst ihn abschalten",
            body: "Personalisierung ist freiwillig, deine KI-Daten kannst du jederzeit löschen, und alles funktioniert auch ohne Boris.",
          }
        ],
      },
      faq: {
        eyebrow: "Fragen",
        title: "Zur KI.",
        items: [
          {
            q: "Ist Boris ein Mensch?",
            a: "Nein. Boris ist ein KI-Assistent, und was er schreibt, ist als KI-gestützt gekennzeichnet. Wenn du einen Menschen brauchst, ist das Support-Team in der App.",
          },
          {
            q: "Kann Boris sich irren?",
            a: "Ja. Preise, Termine, Verfügbarkeit und der Status deiner Tickets kommen aus unseren Daten, nicht aus der KI, aber Boris kann eine Frage falsch verstehen. Prüf wichtige Angaben auf der Event-Seite oder an der Kasse.",
          },
          {
            q: "Kann Boris in meinem Namen handeln?",
            a: "Nein. Er kann nichts kaufen, veröffentlichen, senden, erstatten oder ändern. Er entwirft, antwortet und bringt dich zur richtigen Seite, und jede Entscheidung triffst du.",
          },
          {
            q: "Was passiert mit dem, was ich Boris schreibe?",
            a: "Wir nutzen es, um dir zu antworten. Die KI-Anbieter hinter Boris handeln nach unseren Vorgaben und dürfen ihre Modelle nicht mit deinen Daten trainieren. Deine KI-Daten kannst du in der App unter Datenschutz und KI-Daten löschen.",
          },
          {
            q: "Muss ich Boris benutzen?",
            a: "Nein. Suche, Kasse, Tickets und das Dashboard funktionieren auch ohne ihn, und die Personalisierung bleibt aus, bis du sie einschaltest.",
          }
        ],
      }
    },
  },
  notFound: {
    title: "Diese Seite steht nicht auf der Liste.",
    body: "Vielleicht ist der Link veraltet oder die Seite ist umgezogen.",
    cta: "Zurück zum Start",
  },
  card: {
    bar: "Konzerte, Partys, Talks und mehr",
    left: "In einer Minute gebucht",
    right: "Endpreise",
  },
  footer: {
    tagline: "Tickets für die Abende, für die sich das Ausgehen lohnt.",
    site: "Lykpass",
    app: "App",
    legal: "Rechtliches",
    myTickets: "Meine Tickets",
    createEvent: "Event erstellen",
    rights: "Alle Rechte vorbehalten.",
  },
};

export default de;
