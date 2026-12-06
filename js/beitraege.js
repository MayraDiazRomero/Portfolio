/* =========================================================
   INHALTE DES BLOGS
   ---------------------------------------------------------
   Neues Projekt hinzufügen: einfach einen neuen Eintrag in
   BEITRAEGE kopieren und anpassen. Neueste Beiträge oben.
   Neues Thema (Ordner): einen Eintrag in THEMEN ergänzen.
   ========================================================= */

const THEMEN = [
  {
    slug: "sicherheitstechnik",
    titel: "Sicherheitstechnik",
    icon: "fa-shield-halved",
    beschreibung: "Risikobeurteilung und Sicherheitskonzepte für Maschinen und Anlagen."
  },
  {
    slug: "mobile-robotik",
    titel: "Mobile Robotik (ROS)",
    icon: "fa-robot",
    beschreibung: "Kinematik, Regelung, Pfadplanung und Lokalisierung mobiler Roboter mit ROS, C++, Docker, RViz und Gazebo."
  },
  {
    slug: "industrierobotik",
    titel: "Industrierobotik",
    icon: "fa-industry",
    beschreibung: "Planung und Programmierung robotergesteuerter Stationen."
  },
  {
    slug: "automatisierung",
    titel: "Automatisierungstechnik",
    icon: "fa-gears",
    beschreibung: "SPS-Programmierung und HMI-Design mit dem TIA-Portal."
  },
  {
    slug: "elektronik",
    titel: "Elektronik & Arduino",
    icon: "fa-microchip",
    beschreibung: "Elektronikdesign, Platinenherstellung und Arduino-Projekte."
  },
  {
    slug: "software",
    titel: "Softwareentwicklung",
    icon: "fa-code",
    beschreibung: "Programmier- und Webprojekte."
  }
];

/*  Felder eines Beitrags:
    slug      – eindeutiger Kurzname (für die URL)
    titel     – Überschrift
    thema     – slug aus THEMEN
    kurz      – ein Satz für die Vorschaukarte
    medien    – { typ: "youtube", id: "..." } | { typ: "bild", src: "..." } | { typ: "simulation", src: "..." }
    text      – Absätze (HTML erlaubt)
    links     – [{ typ: "github" | "pdf" | "link", url: "...", label: "..." }]
    quelle    – optional { text: "...", url: "..." }
    autor     – optional, z. B. wenn jemand anderes etwas erstellt hat
    tags      – Schlagwörter
*/
const BEITRAEGE = [
  {
    slug: "giesszelle-3d-modell",
    titel: "Zylinderkopf-Gießzelle – Sicherheitskonzept in 3D",
    thema: "sicherheitstechnik",
    kurz: "Interaktives 3D-Modell des Sicherheitskonzepts einer Gießzelle mit Schutzzaun, Türen, Lichtvorhang und Not-Halt.",
    medien: { typ: "simulation", src: "projekte/giesszelle-3d.html" },
    autor: { name: "Aron Szucs", rolle: "3D-Simulation" },
    text: [
      "Interaktives 3D-Modell einer Zylinderkopf-Gießzelle aus einer Gruppenarbeit (Gruppe 2) im Fach Sicherheitstechnik. Das Modell zeigt das Sicherheitskonzept der Zelle: Schutzzaun mit den Türen T1–T5, Not-Halt- und Quittiertaster, Kernschleusen, Lichtvorhang mit Muting am Austrag sowie die Fluchtwege.",
      "Über die Tasten 1–7 lassen sich verschiedene Stoppbedingungen auswählen (Automatik, geöffnete Türen, Lichtvorhang, Not-Halt). Die jeweils stillgesetzten Bereiche werden rot markiert, freigegebene Türen grün.",
      "<strong>Bedienung:</strong> Ziehen zum Drehen, Scrollen zum Zoomen, <kbd>F</kbd> für Vollbild, <kbd>H</kbd> blendet die Bedienelemente aus. Das Modell ist ein Entwurf und nicht maßstäblich."
    ],
    links: [
      { typ: "link", url: "projekte/giesszelle-3d.html", label: "Simulation im neuen Tab öffnen" }
    ],
    tags: ["Sicherheitstechnik", "3D-Simulation", "Three.js", "Teamarbeit"]
  },
  {
    slug: "vorwaertskinematik-allgemein",
    titel: "Vorwärtskinematik: Implementierung der allgemeinen Lösung",
    thema: "mobile-robotik",
    kurz: "C++-Node zur Berechnung der Roboterbewegung mit Odometrie auf /odom und TF-Transformationen für RViz.",
    medien: { typ: "youtube", id: "1HPHzMneE0I" },
    text: [
      "Ein C++-Node wurde entwickelt, um die Bewegung des Roboters zu berechnen, Odometrie-Daten auf /odom zu veröffentlichen und die erforderlichen TF-Transformationen für die Visualisierung in RViz zu senden."
    ],
    quelle: { text: "Informationen und Bedingungen dieses Projekts wurden übernommen von", url: "https://github.com/MusterLucas/MSROB_repeat_submission.git" },
    tags: ["ROS", "C++", "Docker", "RViz"]
  },
  {
    slug: "vorwaertskinematik-icr",
    titel: "Vorwärtskinematik mit dem Momentanpol (ICR)",
    thema: "mobile-robotik",
    kurz: "Berechnung der Roboterbewegung auf einer Kreisbahn (L = 2 m), Odometrie im /icr-Topic.",
    medien: { typ: "youtube", id: "5hiQgfmJteo" },
    text: [
      "Ein C++-Node dient zur Berechnung der Roboterbewegung auf einer Kreisbahn (L = 2 m) und veröffentlicht die Odometrie-Daten im /icr-Topic."
    ],
    quelle: { text: "Informationen und Bedingungen dieses Projekts wurden übernommen von", url: "https://github.com/MusterLucas/MSROB_repeat_submission.git" },
    tags: ["ROS", "C++", "Docker", "RViz"]
  },
  {
    slug: "linearer-regler",
    titel: "Linearer Regler",
    thema: "mobile-robotik",
    kurz: "Der Node linear_controller berechnet Zielgeschwindigkeiten aus einer vorgegebenen Zielpose – simuliert in Gazebo.",
    medien: { typ: "youtube", id: "DCLSbu42-aI" },
    text: [
      "Der C++-Node linear_controller berechnet und veröffentlicht die Zielgeschwindigkeiten (v_t und ω_t) basierend auf einer vorgegebenen Zielpose (x, y, θ). Der Roboter wird in Gazebo simuliert."
    ],
    quelle: { text: "Informationen und Bedingungen dieses Projekts wurden übernommen von", url: "https://github.com/MusterLucas/MSROB_repeat_submission.git" },
    tags: ["ROS", "C++", "Docker", "Gazebo"]
  },
  {
    slug: "pfadplaner",
    titel: "Pfadplaner",
    thema: "mobile-robotik",
    kurz: "Der Roboter fährt in Gazebo fünf vordefinierte Posen mit dem linearen Regler an.",
    medien: { typ: "youtube", id: "ZqG3V_TWNGA" },
    text: [
      "Der Roboter hat die Aufgabe, in einer Gazebo-Simulation fünf vordefinierte Posen zu erreichen, indem er den implementierten linearen Controller verwendet."
    ],
    quelle: { text: "Informationen und Bedingungen dieses Projekts wurden übernommen von", url: "https://github.com/MusterLucas/MSROB_repeat_submission.git" },
    tags: ["ROS", "C++", "Docker", "Gazebo"]
  },
  {
    slug: "lokalisierung",
    titel: "Lokalisierung",
    thema: "mobile-robotik",
    kurz: "SLAM-basierte Navigation für den MiR100 in Gazebo mit AMCL, map_server und RViz.",
    medien: { typ: "youtube", id: "XLBgL27nkcw" },
    text: [
      "Eine SLAM-basierte Navigation für den MiR100 in Gazebo mit AMCL, map_server und RViz. Der Roboter erkennt Stationen über gazebo/model_states und fährt autonom dorthin.",
      "Die euklidische Distanz zwischen jeder Partikel und der tatsächlichen Roboterpose wird berechnet und über /amcl_error grafisch dargestellt."
    ],
    quelle: { text: "Informationen und Bedingungen dieses Projekts wurden übernommen von", url: "https://github.com/MusterLucas/MSROB_repeat_submission.git" },
    tags: ["ROS", "C++", "Docker", "Gazebo"]
  },
  {
    slug: "robotstudio-station",
    titel: "Robotergesteuerte Station mit RobotStudio",
    thema: "industrierobotik",
    kurz: "Roboterbetriebene Station, die ein Werkstück fräst und schleift.",
    medien: { typ: "youtube", id: "lmubehfgcYs" },
    text: [
      "Konzipierte eine roboterbetriebene Station, die ein bereits bearbeitetes Werkstück fräst und schleift, um ein fertiges Produkt herzustellen."
    ],
    links: [
      { typ: "pdf", url: "docs/Projektprotokoll.pdf", label: "Projektprotokoll (PDF)" }
    ],
    tags: ["RobotStudio", "Projektmanagement", "Robotikprogrammierung"]
  },
  {
    slug: "foerderband",
    titel: "Förderband",
    thema: "automatisierung",
    kurz: "Förderband mit drei Betriebsmodi über ein HMI: Manuell, Joystick und Automatik.",
    medien: { typ: "bild", src: "img/Conveyorbelt.png" },
    text: [
      "Förderband mit drei Betriebsmodi über ein HMI: Manuell, Joystick-gesteuert und Automatikbetrieb."
    ],
    links: [
      { typ: "pdf", url: "docs/conveyorbelt.pdf", label: "Dokumentation (PDF)" }
    ],
    tags: ["SPS-Programmierung", "TIA-Portal", "HMI-Design", "Teamarbeit", "Projektmanagement"]
  },
  {
    slug: "stoppuhr",
    titel: "Stoppuhr",
    thema: "elektronik",
    kurz: "Eine einfache digitale Stoppuhr mit LCD-Anzeige und zwei Tasten.",
    medien: { typ: "youtube", id: "52biLnr28Fc" },
    text: [
      "Eine einfache digitale Stoppuhr mit LCD-Anzeige und zwei Tasten."
    ],
    links: [
      { typ: "github", url: "https://github.com/MayraDiazRomero/Stoppuhr", label: "Code auf GitHub" }
    ],
    tags: ["Arduino"]
  },
  {
    slug: "sicherheitswarnweste",
    titel: "Sicherheitswarnweste mit LED-Blinker",
    thema: "elektronik",
    kurz: "Warnweste mit LED-Blinkern: Rechtsblinken, Linksblinken und Warnmodus.",
    medien: { typ: "youtube", id: "v8FKFFQj9_k" },
    text: [
      "Das vorgestellte System ist eine Sicherheitswarnweste mit LED-Blinkern. Sie bietet drei Modi: Rechtsblinken, Linksblinken und Warnmodus."
    ],
    links: [
      { typ: "github", url: "https://github.com/MayraDiazRomero/Bicycle-Vest", label: "Code auf GitHub" }
    ],
    tags: ["Arduino", "Elektronisches Design"]
  },
  {
    slug: "audiorhythmische-leds",
    titel: "Audiorhythmische LEDs",
    thema: "elektronik",
    kurz: "LEDs, die tiefe, mittlere und hohe Frequenzen aus Audiosignalen erkennen.",
    medien: { typ: "youtube", id: "vipBzPpLLF8" },
    text: [
      "LEDs, die drei verschiedene Frequenzbereiche erkennen können: tiefe, mittlere und hohe Frequenzen aus Audiosignalen."
    ],
    tags: ["Elektronisches Design", "Platinenherstellung", "Autodesk Eagle", "Proteus"]
  },
  {
    slug: "raketen-simulation",
    titel: "Simulation einer Rakete",
    thema: "software",
    kurz: "Simulation des Starts und der Bewegung einer Rakete in der Konsole.",
    medien: { typ: "youtube", id: "imTIDb3ipyg" },
    text: [
      "Simulation des Starts und der Bewegung einer Rakete in der Konsole."
    ],
    links: [
      { typ: "github", url: "https://github.com/MayraDiazRomero/Rocket-Simulation", label: "Code auf GitHub" }
    ],
    tags: ["C++", "Teamarbeit"]
  },
  {
    slug: "portfolio",
    titel: "Portfolio",
    thema: "software",
    kurz: "Ein mit ChatGPT, HTML und CSS erstelltes Portfolio.",
    medien: { typ: "bild", src: "img/Portfolio.png" },
    text: [
      "Ein mit ChatGPT, HTML und CSS erstelltes Portfolio."
    ],
    links: [
      { typ: "github", url: "https://github.com/MayraDiazRomero/Portfolio", label: "Code auf GitHub" }
    ],
    tags: ["ChatGPT", "HTML", "CSS"]
  }
];
