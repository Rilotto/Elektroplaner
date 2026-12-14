# Konzept: Verlegung, Leerrohre, Fußboden und eigene Trassen

Stand: 14.12.2026. Gilt für 0.9 und 0.10, siehe `TODO.md`.

## Ausgangslage

- Heute kennt der Planer im Kern nur einen Verlegeweg: entlang der Wände in den Installationszonen. Für Lichtschaltungen gibt es zusätzlich „über die Decke direkt“ (`sw.ceil`) und Knickpunkte von Hand (`S.routes`).
- Leerrohre gibt es nur als Leerdose mit Leerrohr und als Hinweis auf eine Rohrgröße im Seitenfeld eines Bündels.
- Die Wand-Bauart kennt „hohl“ (Hohlwanddosen). Für Fußboden und Decke weiß der Planer nichts über den Aufbau.

Was in der Praxis fehlt:
- **Holzbau:** Leerrohr läuft im Hohlraum bis in die Hohlwanddose.
- **Massivbau:** Leerrohr liegt auf der Rohdecke unter dem Estrich und endet an der Estrichkante. Ab dort geht es im Schlitz nach oben.
- **Fußboden:** Bodentanks und Unterflur-Verlegung müssen vor dem Estrich fertig sein und dokumentiert werden.
- **Eigene Wege:** Leitungen laufen entlang von Bauteilen, zum Beispiel an Dachstreben, auf die auch Steckdosen montiert werden.

## Grundidee: Jede Leitung ist eine Folge von Abschnitten

Eine Leitung von A nach B besteht aus Abschnitten. Jeder Abschnitt hat eine **Ebene** und eine **Verlegeart**. Zwischen zwei Abschnitten liegt ein **Übergang**.

Beispiel Massivbau, Steckdose über den Fußboden:
`Verteiler → Wand (Schlitz, runter) → Estrichkante → Fußboden (Leerrohr M20 unter Estrich) → Estrichkante → Wand (Schlitz, hoch) → Steckdose`

Beispiel Holzbau:
`Verteiler → Wand (Hohlraum) → Fußboden (Leerrohr) → Wand (Leerrohr bis in die Hohlwanddose) → Steckdose`

Beispiel Dachstrebe:
`Abzweigdose → Trasse „Strebe 3“ (Aufputz, Schellen auf Holz) → Steckdose an der Strebe`

### Ebenen

| Ebene | Lage | Heute |
| --- | --- | --- |
| Wand | Installationszonen nach DIN 18015-3, senkrecht und waagrecht | vorhanden |
| Decke | in oder über der Decke, direkt zwischen zwei Punkten | nur für Lichtschaltungen |
| Fußboden | auf der Rohdecke unter dem Estrich bzw. im Fußbodenaufbau | neu |
| Trasse | eigener, frei gezeichneter Weg (Bauteil, Kabelrinne, Kanal) | neu |

### Verlegearten

| Verlegeart | Typisch für | Folgen |
| --- | --- | --- |
| Schlitz (Unterputz) | Mauerwerk, Beton | Schlitzliste, Schlitzbreite aus den Leitungen |
| Leerrohr | alle Ebenen | Rohrgröße, Füllgrad, Rohr in der Materialliste, kein Schlitz im Boden |
| Hohlraum | Holzständer, Trockenbau, Holzbalkendecke | keine Schlitze; Bohrungen bzw. Durchgänge als Hinweis |
| Einbetoniert (Rohr) | Betondecke, Betonwand | muss vor dem Betonieren liegen, Hinweis für die Baustelle |
| Aufputz | Altbau, Keller, Holzbau sichtbar | Kanal, Rohr AP oder Schellen; Befestigung in der Materialliste |
| Kanal / Rinne | Brüstungskanal, Kabelrinne, Unterflurkanal | Meter Kanal, Trennsteg Strom/Daten |

### Übergänge

| Übergang | Bedeutung |
| --- | --- |
| Estrichkante | Rohr endet an der Wand auf Höhe der Rohdecke, ab dort Schlitz oder Hohlraum nach oben |
| Bis in die Dose | Rohr geht bis in die Dose (Holzbau, Trockenbau, Betonwand) |
| Deckendurchgang | Wechsel Decke ↔ Wand, oder Durchgang in die Etage darüber oder darunter |
| Bodentank | Rohr bzw. Kanal endet im Tank |
| Offen (Reserve) | Rohrende mit Zugdraht und Beschriftung, für später |

Längen rechnen die senkrechten Stücke an jedem Übergang mit: Dosenhöhe, Estrichhöhe und Raumhöhe.

## Bauweise als Vorgabe

Damit nicht jede Leitung einzeln eingestellt werden muss, gibt es je Etage eine **Bauweise**. Sie legt fest, wie die Abschnitte automatisch verlegt werden. Jede Leitung und jeder Abschnitt kann davon abweichen.

| Einstellung je Etage | Auswahl |
| --- | --- |
| Bauweise | Massivbau · Holzständer/Holzrahmen · Trockenbau · Altbau Aufputz · gemischt |
| Fußbodenaufbau | Estrich auf Beton (mit Höhe der Ausgleichsschicht und Estrichdicke) · Holzbalken · Doppelboden · ohne |
| Deckenaufbau | Betondecke · Holzbalkendecke · abgehängte Decke · offener Dachstuhl |
| Standardweg Steckdosen | Wand · Fußboden · Decke |
| Standardweg Licht | Wand · Decke (wie heute) |
| Leerrohr Standard | aus · nur Fußboden · überall, mit Standardgröße (z. B. M20) |

Die Wand-Bauart je Wand bleibt (hohl ja/nein) und bestimmt die Verlegeart der Wandabschnitte.

## Leerrohre

Ein Leerrohr ist ein eigener Abschnitt mit Inhalt:

- **Größe und Art:** M16 bis M50; flexibel (Wellrohr), starr, für Beton geeignet.
- **Belegung:** Liste der Leitungen im Rohr, aus den Leitungswegen übernommen.
- **Füllgrad:** Summe der Leitungsquerschnitte durch den Innenquerschnitt des Rohrs. Ein Hinweis kommt über dem Grenzwert, Vorgabe ein Drittel, einstellbar unter Menü → Rechenvorgaben. Dazu der Vorschlag der nächsten passenden Größe. Die Durchmesser kommen aus der vorhandenen Kabeltabelle (`CAB_D`).
- **Reserve:** Ein Rohr darf leer bleiben, mit Zugdraht und Beschriftung, zum Beispiel „Reserve LAN Wohnen“. Es erscheint in der Rohrliste.
- **Bögen und Zugstellen:** Hinweis bei vielen Bögen ohne Zugdose dazwischen. Grenzwert einstellbar.
- **Enden:** je Ende ein Übergang aus der Tabelle oben.
- **Material:** Meter je Größe und Art, Zugdraht, Muffen, Rohrschellen bzw. Befestigungsband.

## Fußboden und Bodentank

- **Fußbodenabschnitte** liegen im Raum frei auf der Rohdecke. Gezeichnet werden sie rechtwinklig oder direkt, mit Knickpunkten wie bei den heutigen Schaltungslinien.
- **Bodentank** als Element im Katalog:
  - Tankhöhe, Einsätze (Schuko, Daten) und Deckel
  - Anschluss über Leerrohr oder Estrichkanal
  - Hinweis, wenn die Tankhöhe nicht zum Fußbodenaufbau passt
- **Unterflurkanal** zwischen Bodentanks als Trasse der Verlegeart „Kanal“.
- **Höhe im Fußbodenaufbau:** Hinweis, wenn das Rohr dicker ist als die Ausgleichsschicht. An Kreuzungen zweier Rohre zählt die doppelte Höhe.
- **Verlegeplan Fußboden** in ④ Ausgabe:
  - nur Fußbodenabschnitte, Rohre, Tanks und Rohrenden
  - mit Maßen von den Wänden
  - für die Rohinstallation und als Dokumentation vor dem Estrich
- Später in der Baustellen-Version: Fortschritt „Rohr verlegt“ und Foto vor dem Estrich.

## Eigene Trassen und Bauteile (Auswahlmöglichkeit)

- **Trasse zeichnen:**
  - ein Werkzeug in ② Elektro, gezeichnet wie eine Wand
  - mit Ebene, Verlegeart und Höhe am Anfang und am Ende; eine schräge Trasse, zum Beispiel an einer Dachstrebe, rechnet die echte Länge
- **Bauteile im Grundriss:**
  - Balken, Strebe, Stütze, Sparren als einfache Objekte
  - Querschnitt sowie Höhe am Anfang und am Ende
- **Montage am Bauteil:** Elemente wie Steckdosen und Schalter können statt an der Wand an einem Bauteil sitzen. Material dann Aufputz- oder Aufbaudose.
- **Wegwahl je Projekt:**
  - automatisch (wie heute)
  - automatisch, eigene Trassen bevorzugt
  - nur eigene Trassen und Knickpunkte
- Trassen sind optional. Wer keine zeichnet, merkt nichts davon.

## Umsetzung im Code (Plan)

- **Datenmodell:**
  - `f.trassen = [{id, pts:[{x,y,z}], ebene, art, rohr:{dn, typ}, ends:[…], reserve, name}]` für gezeichnete Trassen und festgelegte Rohre
  - Abschnitte der automatischen Wege werden beim Rechnen erzeugt und bekommen `ebene` und `art` aus Bauweise, Wand-Bauart und Einstellungen
  - Abweichungen je Leitung werden gespeichert wie heute die Knickpunkte (`S.routes`, erweitert um `art` je Abschnitt)
- **Wegenetz:**
  - `netOf` bekommt Ebenen: Wand (wie heute), Decke und Fußboden (direkte bzw. rechtwinklige Verbindungen im Raum), Trassen (gezeichnete Kanten mit eigenem Kostenfaktor)
  - Übergänge werden als Kanten mit senkrechter Länge eingefügt
- **Migration:** `sw.ceil` wird zu „Abschnitt Ebene Decke“. Vorhandene Knickpunkte bleiben. Etagen ohne Bauweise bekommen „Massivbau, Estrich auf Beton, Leerrohr aus“. Damit rechnen alte Projekte wie bisher.
- **Auswertungen:**
  - Längen mit z-Anteilen
  - Schlitzliste nur aus Abschnitten „Schlitz“
  - Bündel je Trasse bzw. Rohr
  - Material je Verlegeart
  - Rohrliste und Verlegeplan Fußboden in ④ Ausgabe

## Einordnung ins Designkonzept

| Funktion | Ort |
| --- | --- |
| Bauweise, Fußboden- und Deckenaufbau | ① Grundriss → Reiter „Etage“ |
| Bauteile (Balken, Strebe, Stütze) | ① Grundriss, Seitenfeld wie „Treppe setzen“ |
| Verlegeart je Abschnitt, Leerrohr, Übergänge | Seitenfeld der angetippten Leitung bzw. des Abschnitts (wie heute die Knickpunkte) |
| Trasse zeichnen | Werkzeugleiste unten links in ② Elektro |
| Bodentank | Katalog, Gruppe „Fußboden“ |
| Ein- und Ausblenden Wand / Decke / Fußboden / Rohre | Menü „Ebenen“ |
| Füllgrad, Rohrgrößen, Grenzwerte | Menü → Rechenvorgaben |
| Rohrliste, Verlegeplan Fußboden | ④ Ausgabe |
| Darstellung | Wand: wie heute · Decke: gestrichelt (wie heute) · Fußboden: Strich-Punkt · Leerrohr: Doppellinie mit Größe · Aufputz/Trasse: Linie mit Querstrichen. Keine neuen Farben, Unterscheidung über die Linienart |

Keine neuen Knöpfe in der Kopfzeile. Das Konzept bleibt damit unverändert und wird bei der Umsetzung um diese Einträge ergänzt.
