# Konzept: Start, Projekte, Einführung und Wissensdatenbank

Stand: 14.12.2026. Gilt für 0.8.9 und folgende, siehe `TODO.md`.

## Ausgangslage

- Die App öffnet immer direkt das zuletzt benutzte Projekt.
- Projekte gibt es schon: ☰ → Projekte, als Liste, „Neues Projekt“ nur mit Namen, Sicherung als Datei, GitHub-Sync.
- Ein neues Projekt startet immer gleich: eine Etage „EG“, Standardhöhen, „mit Abzweigdosen“.
- Hilfe gibt es nur als Hinweistexte im Seitenfeld und als Änderungsliste.

## Leitlinien

1. **Erklären, wenn es gebraucht wird, nicht vorher.** Eine lange Tour beim ersten Start wird weggeklickt. Besser sind kurze Hilfen an der Stelle, an der jemand gerade hängt.
2. **Lernen am Beispiel.** Ein fertiges Beispielprojekt erklärt mehr als jeder Text.
3. **Fachwissen und Bedienung trennen, aber verlinken.** „Wie zeichne ich eine Wand?“ ist etwas anderes als „Warum 15–45 cm unter der Decke?“. Beides gehört in eine Wissensdatenbank mit Querverweisen.
4. **Nichts Neues in die Kopfzeile.** Der Projektname oben links (mit ▾) ist schon der Einstieg in die Projekte, ☰ der Einstieg in die Hilfe.

## 1. Startseite „Projekte“

Sie erscheint beim allerersten Start, wenn kein Projekt offen ist, und über den Projektnamen oben links → „Alle Projekte“.

- **Projektkarten:**
  - Name, Adresse, Projektart, Etagen
  - zuletzt geändert, Sync-Status
  - später Projektstatus und Fortschritt (0.11)
- **Aktionen je Karte:** Öffnen · Duplizieren · Als Vorlage speichern · Sicherung speichern · Archivieren · Löschen (mit Rückfrage)
- **Oben:**
  - Neues Projekt
  - Beispiel öffnen
  - Sicherung öffnen
  - Aus GitHub laden (wenn Sync eingerichtet)
- **Suche und Sortierung**, sobald es mehr als fünf Projekte gibt.
- **Erster Start, noch ohne Projekte:** drei große Wege
  - „Beispiel ansehen“
  - „Eigenes Projekt anlegen“
  - „Sicherung öffnen“

  Dazu ein Satz, was die App ist, und der Hinweis, dass sie keine Elektrofachkraft ersetzt.

## 2. Neues Projekt mit Voreinstellungen

Ein kurzer Assistent auf einer Seite, nicht fünf Dialoge. Alles hat sinnvolle Vorgaben. „Anlegen“ geht jederzeit, der Rest bleibt später änderbar.

| Feld | Auswahl | Wirkung |
| --- | --- | --- |
| Name, Adresse | frei | Plankopf |
| Projektart | Neubau · Sanierung/Umbau im Bestand · Erweiterung | Neubau blendet Ist/Umbau aus (nur Soll). Sanierung startet in der Ist-Aufnahme. |
| Etagen | KG · EG · OG · DG ankreuzen, Raumhöhe und Deckenstärke je Etage | legt Etagen an, Hauptverteiler-Etage wählbar |
| Bauweise | Massivbau · Holzbau · Trockenbau · Altbau Aufputz · gemischt | ab 0.9: Verlegeart, Fußboden- und Deckenaufbau, Leerrohr-Standard |
| Verdrahtung | mit Abzweigdosen · vorschlagen · ohne | wie Menü → Rechenvorgaben |
| Ausstattung | RAL-RG 678 Wert 1 · 2 · 3 | ab 0.12: Ausstattungs-Check |
| Standardhöhen | Vorgabe oder „Meine Standards“ | Schalter, Steckdosen, Arbeitsplatte … |
| Vorlage | leer · eigene Vorlage · Beispiel als Startpunkt | übernimmt Einstellungen, auf Wunsch auch Raumvorlagen |

**Meine Standards:** Ein gespeicherter Satz Voreinstellungen (Höhen, Wandtypen, Verdrahtung, Bauweise, Rechenvorgaben). Er entsteht aus „Als Vorlage speichern“ auf einer Projektkarte. Vorlagen enthalten keine Wände und keine Elemente, nur Einstellungen. Ein ganzes Projekt als Startpunkt geht über „Duplizieren“.

## 3. Einführung für neue Nutzer

Drei Bausteine statt einer langen Tour:

- **Erste-Schritte-Liste** im Seitenfeld eines neuen Projekts. Sie hakt sich selbst ab, wenn der Schritt getan ist:
  1. Raum zeichnen oder andocken
  2. Tür und Fenster setzen
  3. Element setzen
  4. Schalter mit Leuchte verbinden
  5. Stromkreis anlegen
  6. Verteiler bestücken
  7. Plan oder Material ausgeben

  Jeder Punkt hat „Zeig mir wie“: Das hebt die richtige Stelle hervor (Werkzeug, Reiter, Knopf) und zeigt einen Satz dazu. Die Liste ist ausblendbar und kommt im Menü wieder.
- **Leere Zustände erklären:** Wo noch nichts ist, steht ein Satz und der passende Knopf. Zum Beispiel „Noch keine Stromkreise. Lege den ersten an oder lass die Räume vorschlagen.“
- **Tipp-Erklärungen beim ersten Mal:** Beim ersten Bündel, ersten ⊕-Punkt oder ersten Hinweis erscheint einmal eine kurze Erklärung mit „Mehr dazu“.

Die geführte Tour aus der alten To-Do entfällt dadurch bzw. wird zu „Zeig mir wie“. Das bleibt auch dann richtig, wenn sich die Oberfläche ändert, weil es die Stelle zur Laufzeit sucht.

## 4. Wissensdatenbank (Hilfe)

- **Ort:** ☰ → „Hilfe und Wissen“. Sie öffnet sich als Seitenfeld bzw. Vollbild auf dem Handy. Dazu „?“-Links an Überschriften im Seitenfeld und „Warum?“ an jedem Hinweis im Hinweis-Dialog.
- **Inhalt in vier Bereichen:**
  - **Bedienung:** Gesten, Werkzeuge, Arbeitsschritte, Ist/Soll/Umbau, feste Maße, Notizen, Sync und Sicherung
  - **Fachwissen:**
    - Installationszonen DIN 18015-3
    - Leitungsarten und Querschnitte
    - Schaltungen mit Schaltbild: Aus, Serie, Wechsel, Doppel-Wechsel, Kreuz, Taster/Stromstoß
    - Abzweigdosen
    - RCD und FI-LS
    - Leerrohre und Füllgrad
    - Ausstattungswerte
  - **So rechnet der Planer:** Leitungslänge, Bündel und Schlitzbreite, Rohrfüllgrad, Dosenbelegung, Leistung je Stromkreis
  - **Probleme und Fragen:** Browser-Eigenheiten (Firefox-Druck), Daten auf ein neues Gerät bringen, Sicherung
- **Aufbau:** kurze Artikel (ein Thema, eine Bildschirmseite), Suche über Titel und Text, Querverweise, Schaltbilder als SVG.
- **Technik:**
  - Artikel als Markdown-Dateien im Repo (`hilfe/*.md`) mit einer Inhaltsliste (`hilfe/index.json`)
  - zur Laufzeit geladen und vom Service Worker offline vorgehalten
  - die App bleibt eine einzelne `index.html`, die Hilfe liegt daneben
  - im Artifact „Elektroplaner Test“ eingebettet
- **Pflege:** Jedes Release schreibt oder aktualisiert die Artikel zu seinen Änderungen. Das kommt als Punkt in die Arbeitsregeln. Die Änderungsliste verlinkt auf die Artikel.
- Kein Ersatz für Normen: Fachartikel nennen die Quelle und den Stand und haben den Hinweis „Planungshilfe, keine Elektrofachkraft“.

## Einordnung in die Versionen

| Version | Inhalt | Warum hier |
| --- | --- | --- |
| 0.8.8 | Suchleiste im Katalog bleibt oben und hat ✕ | klein, Bedienung |
| 0.8.9 | Startseite, neues Projekt mit Voreinstellungen, Meine Standards, Beispiel in der App, Wissensdatenbank mit Artikeln zu allem bis 0.8.8, Erste-Schritte-Liste mit „Zeig mir wie“, leere Zustände, Tipp-Erklärungen (Einführung auf Wunsch vorgezogen) | Mehrere Projekte sind schon Alltag (Haus, Grundriss 1, Holzbau). Je früher Vorlagen da sind, desto weniger Einstellen pro Projekt. Das Hilfe-Gerüst muss stehen, bevor die großen Themen kommen, damit sie gleich ihre Artikel bekommen. |
| 0.9 / 0.10 | Assistent bekommt Bauweise und Leerrohr-Standard, Artikel zu Verlegung, Leerrohr, Fußboden | wächst mit den Funktionen |
| 0.11 / 0.12 | Projektkarten mit Status und Fortschritt, Assistent mit Ausstattungswert | wächst mit |
| 0.13 | Einführung und Hilfe auf alle Funktionen bis 0.12 abrunden, Test mit einem neuen Nutzer | Damit das Vorziehen trägt, ergänzt jedes Release seine Schritte, Tipps und Artikel selbst (Arbeitsregel 5). „Zeig mir wie“ sucht die Stellen zur Laufzeit und übersteht so Umbauten. |
| 1.0 | | siehe Meilenstein in `TODO.md` |

## Einordnung ins Designkonzept

- Startseite ersetzt den Plan, solange kein Projekt offen ist. Kopfzeile dort: nur App-Name, Sync, ☰.
- Projektname oben links ▾ → „Alle Projekte“, die Projektliste in ☰ bleibt als Weg.
- Hilfe über ☰, „?“ im Seitenfeld und „Warum?“ im Hinweis-Dialog. Kein Hilfe-Knopf in der Kopfzeile.
- Erste-Schritte-Liste im Seitenfeld, Hervorhebung „Zeig mir wie“ in Akzentblau (Bedienbares).
