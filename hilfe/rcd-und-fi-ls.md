# FI (RCD) und FI-LS

Ein **FI** (Fehlerstrom-Schutzschalter, RCD) schaltet ab, wenn Strom über einen falschen Weg abfließt, zum Beispiel durch einen Menschen. Ein **LS** (Leitungsschutzschalter) schützt die Leitung vor Überlast und Kurzschluss.

## Wo ein FI nötig ist
- Steckdosen bis 32 A für Laien: 30 mA.
- Außenstromkreise und Bäder.
- Bei Neubau praktisch jeder Endstromkreis.

## Aufteilen
- Nicht mehr als etwa 6 Stromkreise an einen FI. Löst er aus, ist sonst viel auf einmal dunkel.
- Licht und Steckdosen eines Raums auf **verschiedene** FIs. Der Planer meldet, wenn sie am selben hängen.

## FI-LS
Ein **FI-LS** (RCBO) ist FI und LS in einem Gerät, meist 2 TE. Er schützt genau **einen** Stromkreis. Löst er aus, ist nur dieser Stromkreis betroffen.

Im Planer: im Stromkreis unter „FI oder FI-LS“ den FI-LS wählen oder „+ Neuer FI-LS für diesen Stromkreis“. Im Verteiler stellst du Charakteristik, Fehlerstrom (meist 30 mA) und Typ ein:
- **Typ A:** Standard.
- **Typ F:** für Geräte mit Frequenzumrichter, z. B. Waschmaschine oder Wärmepumpe.
- **Typ B:** allstromsensitiv, z. B. für manche Wallboxen.

Für diesen Stromkreis entfällt der eigene LS in Belegung und Material.
