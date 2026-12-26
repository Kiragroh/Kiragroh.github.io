// English is the text in index.html. German lives here, keyed by data-i18n.
(() => {
  const de = {
    'skip': 'Zu den Projekten springen',
    'nav.projects': 'Projekte',
    'nav.talks': 'Vorträge',
    'nav.publications': 'Publikationen',
    'nav.cv': 'Vita',
    'nav.contact': 'Kontakt',
    'hero.lead': 'Medizinphysiker und Medical Informatics Specialist am Universitätsklinikum Leipzig. Für unsere Strahlentherapie entwickle ich Software, die im Arbeitsalltag Zeit sparen soll. Vieles davon veröffentliche ich als Open Source.',
    'hero.fields': 'ARIA und SQL · Skripte für ESAPI und RayStation · DICOM · HL7 und FHIR',
    'hero.cta': 'Zu den Projekten',
    'hero.alt': 'Porträt von Maximilian Grohmann',
    'facts.repos': 'öffentliche Repositories',
    'facts.works': 'Publikationen auf ORCID',
    'facts.updated': 'Stand',
    'projects.title': 'Projekte',
    'projects.intro': 'Die Repositories, die auf meinem GitHub-Profil angepinnt sind.',
    'stars': 'Sterne: ',
    'cat.title': 'Alle Repositories',
    'cat.intro.a': 'Alle',
    'cat.intro.b': 'öffentlichen Repositories, nach Programmiersprache gruppiert. Archivierte stehen am Ende.',
    'cat.key': 'eingekreist: oben vorgestellt',
    'cat.filter': 'Nach Name, Sprache oder Beschreibung suchen',
    'cat.placeholder': 'z. B. DICOM',
    'cat.none': 'Kein Treffer. Bitte einen kürzeren Suchbegriff eingeben.',
    'cat.archived': 'Archivierte ESAPI-Repositories liegen jetzt im Legacy-Ordner von ESAPI-Workshops.',
    'cat.toolbox': 'ESAPI-Linksammlung: Werkzeuge, Dokumentation und Community',
    'hall.other': 'Sonstige',
    'hall.archived': 'Archiviert',
    'pinned': 'angepinnt',
    'talks.title': 'Vorträge und Workshops',
    'talks.intro': 'Material aus Veranstaltungen, mit den gezeigten Skripten.',
    'talks.leipzig.when': '1. und 2. Dez. 2026',
    'talks.leipzig.title': 'Eclipse-Scripting-Workshop, Leipzig',
    'talks.leipzig.text': 'Zwei Tage zur Eclipse Scripting API im klinischen Alltag. Tag 1 führte vom ersten Skript zum klinischen Werkzeug, Tag 2 behandelte Workflows über Eclipse hinaus.',
    'talks.leipzig.repo': 'Workshop-Skripte auf GitHub',
    'talks.leipzig.links': 'ESAPI-Linksammlung',
    'work.title': 'Woran ich arbeite',
    'work.quote': 'Ein großer Teil meiner Arbeit besteht darin, Systeme zu verbinden, die nicht füreinander gebaut wurden.',
    'work.rt.t': 'Automatisierung in der Strahlentherapie',
    'work.rt.d': 'Werkzeuge für Bestrahlungsplanung, Planprüfung, Dosismetriken und SRS-Auswertung, geschrieben für Eclipse (ESAPI) und RayStation.',
    'work.dcm.t': 'DICOM und Bildgebung',
    'work.dcm.d': 'Verarbeitung von DICOM-RT-Daten: Struktursätze, Dosismatrizen, Bildgeometrie, Export und Import.',
    'work.aria.t': 'ARIA-Datenbank',
    'work.aria.d': 'SQL-Abfragen und Auswertungen von ARIA-Daten zu betrieblichen Fragen der Abteilung.',
    'work.api.t': 'Schnittstellen und Webservices',
    'work.api.d': 'Verbindungen zwischen Abteilungssystemen und klinikweiten Systemen mit HL7, FHIR und Webservices.',
    'work.net.t': 'Kliniknetzwerk',
    'work.net.d': 'Fehlersuche auf Protokollebene: Portfreigaben, Routing, Firewall-Regeln, DICOM und SMB.',
    'work.ai.t': 'KI und Coding-Assistenten',
    'work.ai.d': 'Einsatz von KI-Modellen und Coding-Assistenten, mit Blick auf Validierung, Datenschutz, Reproduzierbarkeit und Patientensicherheit.',
    'pubs.title': 'Aktuelle Publikationen',
    'pubs.intro': 'Aus ORCID übernommen und automatisch aktualisiert.',
    'pubs.all.a': 'Alle',
    'pubs.all.b': 'Publikationen auf ORCID',
    'cv.title': 'Über mich',
    'cv.study': 'Unsere Studie zu Kopfbewegungen bei der Radiochirurgie',
    'cv.intro': 'Nach knapp zehn Jahren in der klinischen Medizinphysik bin ich in die Medizininformatik gewechselt. Heute entwickle ich Software für die Strahlentherapie am Universitätsklinikum Leipzig. Die Ideen dafür kommen oft aus meinem früheren Klinikalltag, etwa aus der Arbeit an Bestrahlungsplänen oder der täglichen Kontrolle der Patientenlagerung.',
    'cv.research': 'Ich forsche zur stereotaktischen Radiochirurgie bei Hirnmetastasen. Dabei untersuche ich, wie sich kleine Kopfbewegungen auf die Dosis in den einzelnen Metastasen auswirken, wenn wir mehrere davon mit einem gemeinsamen Isozentrum bestrahlen. Die Software zur Auswertung von Lagerungsdaten stelle ich anderen Teams als Open Source zur Verfügung.',
    'cv.now.when': 'Heute',
    'cv.now.title': 'Medical Informatics Specialist, Universitätsklinikum Leipzig',
    'cv.now.text': 'Abteilungs-IT und Digitalisierung in der Strahlentherapie: Systemschnittstellen, ARIA und SQL, HL7 und FHIR, Netzwerkkoordination, Automatisierung und KI-Werkzeuge.',
    'cv.before.when': 'Davor',
    'cv.before.title': 'Medizinphysik-Experte, Universitätsklinikum Hamburg-Eppendorf',
    'cv.before.text': 'Klinische Medizinphysik in der Strahlentherapie, mit Schwerpunkt auf Patientensicherheit, Skripten für die Bestrahlungsplanung und der Verbesserung technischer Abläufe.',
    'cv.edu.when': 'Studium',
    'cv.edu.title': 'M.Sc. Medizinische Physik, Martin-Luther-Universität Halle-Wittenberg',
    'contact.title': 'Kontakt',
    'contact.github': 'Code, Issues und Fragen zu einem Werkzeug',
    'contact.linkedin': 'Berufliches Profil und Nachrichten',
    'contact.orcid': 'Vollständige Publikationsliste',
    'foot.note': 'Persönliche Seite, kein offizieller Auftritt des Universitätsklinikums Leipzig.',
    'foot.source': 'Quelltext',
    'foot.data': 'Profildaten (JSON)',
  };
  const ATTRS = { 'data-i18n-alt': 'alt', 'data-i18n-title': 'title', 'data-i18n-placeholder': 'placeholder' };
  let lang = 'en';

  function apply() {
    for (const node of document.querySelectorAll('[data-i18n]')) {
      if (node.dataset.en === undefined) node.dataset.en = node.textContent;
      const value = lang === 'de' ? de[node.dataset.i18n] : node.dataset.en;
      if (value !== undefined && node.textContent !== value) node.textContent = value;
    }
    for (const [marker, attribute] of Object.entries(ATTRS)) {
      for (const node of document.querySelectorAll(`[${marker}]`)) {
        const store = `en${attribute}`;
        if (node.dataset[store] === undefined) node.dataset[store] = node.getAttribute(attribute) || '';
        const value = lang === 'de' ? de[node.getAttribute(marker)] : node.dataset[store];
        if (value !== undefined) node.setAttribute(attribute, value);
      }
    }
  }

  function setLanguage(next) {
    lang = next === 'de' ? 'de' : 'en';
    document.documentElement.lang = lang;
    try { localStorage.setItem('siteLang', lang); } catch { /* private mode */ }
    const toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.textContent = lang === 'de' ? 'EN' : 'DE';
      toggle.setAttribute('aria-label', lang === 'de' ? 'Switch language to English' : 'Sprache auf Deutsch umschalten');
    }
    apply();
  }

  function init() {
    let stored = null;
    try { stored = localStorage.getItem('siteLang'); } catch { /* private mode */ }
    document.getElementById('langToggle')?.addEventListener('click', () => setLanguage(lang === 'de' ? 'en' : 'de'));
    setLanguage(stored || (navigator.language?.startsWith('de') ? 'de' : 'en'));
  }

  window.siteI18n = { apply, setLanguage, get lang() { return lang; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
