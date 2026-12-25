# Sandkoloss

[**Spielen**](https://godmodeai2025.github.io/sandkoloss/)

Reite 770 Meter durch die Felsentore, bevor nach 42 Sekunden die Nacht einbricht. Die dunklen Ringe folgen einander mit Verzögerung. Unter dem Sand macht der Wurm deutlich mehr Strecke. Zwei niedrige Riegel zwingen zum Tauchen.

## Start und Steuerung

„Aufsteigen“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Beim Öffnen lädt der Browser Three.js 0.180.0 von jsDelivr. Modelle, Texturen und Ton entstehen im Browser.

- Links und rechts oder A und D lenken. Richte den Kopf früh auf die Öffnung aus.
- Halte Leertaste oder Umschalt zum Festhalten. Halte zusätzlich Unten oder S zum Tauchen. Lass die Richtung zum Auftauchen los und halte dich weiter fest. Nach gut dreieinhalb Sekunden taucht der Wurm von selbst auf.
- Mit gedrückter Maustaste festhalten und lenken. Den Zeiger nach unten ziehen zum Abtauchen. Am Handy mit dem linken Daumen steuern und rechts „Halten“ drücken. Zum Tauchen den linken Daumen nach unten schieben.
- Mit P oder Escape pausieren oder weiterspielen. Der Lautsprecher schaltet den Ton um.

Die Einstellung für den Ton bleibt lokal im Browser.

## Bildvergleich

Der Staub im ersten Tor weicht zur Seite. Zwischen den Pfeilern taucht ein größerer Wurm auf. Beide Aufnahmen zeigen denselben Spielschritt 391 bei gleicher Eingabe und 1152 × 648 Pixeln.

| Vorher | Nachher |
| --- | --- |
| [![Erste Fassung](bilder/vorher.jpg)](bilder/vorher.jpg) | [![Geprüfte Fassung](bilder/nachher.jpg)](bilder/nachher.jpg) |

### Erster Durchgang

1. Das Licht machte alle Flächen orange. Kühles Himmelslicht trennt die Schatten vom Sand.
2. Der Berg sah wie eine senkrechte Wand aus. Eine breite Silhouette hebt sich jetzt in der zunehmend violetten Luft ab.
3. Die Steinpfeiler wirkten weich. Die Schichten brechen jetzt an einzelnen Flächen.
4. Der Tunnel hatte eine Naht und ein quer hineinragendes Stück Fels. Die Wand schließt jetzt rund und der Riegel bleibt oberhalb der Höhle.
5. Der Kamerablick zeigte viel Boden. Die tiefere Kamera folgt dem Rücken und blickt weiter nach vorn.

### Drei weitere Durchgänge

**Runde 1**

- Das große Tier wirkte wie eine Brücke. Es hat einen eigenen Kopf und taucht in einem Bogen wieder unter.
- Die tief stehende Sonne blieb beim Weiterreiten zurück. Ihr Schimmer wandert jetzt mit dem Blick.
- Der Reiter ging im Panzer unter. Ein längeres, leuchtendes Tuch zeigt die Windrichtung.

**Runde 2**

- Die Panzerplatten verschluckten die Kratzer. Hellere Kanten und räumliche Schrammen unterscheiden die Ringe.
- Wolken schwebten in der letzten Schlucht auf Bodenhöhe. Sie liegen jetzt über den Türmen.
- Der Tunnel war zu hell und schien stillzustehen. Die körnige Wand läuft vorbei, das Licht ist gedimmt.

**Runde 3**

- Dem Fels fehlten feine Risse. Schmale, versetzte Linien ziehen sich jetzt durch die Schichten.
- Die Staubfahne verdeckte den Kopf. Sie setzt etwas weiter hinten an. Am Tor rieselt Sand herab.
- Ein Griffverlust blieb ohne sichtbare Folge am Reiter. Die Figur hebt kurz ab und kippt zurück.

## Prüfung und Grenzen

Der Test erreicht das Ziel in 2.477 Schritten mit zwei Tauchgängen und knapp einer Sekunde Restzeit. Weitere Fahrten prüfen den fehlenden Griff und die Kollision mit dem ersten niedrigen Felsriegel. Für die erste Sichtung, die drei Verbesserungsrunden und die Schlusskontrolle entstanden je zwölf Bilder in Chrome, davon jeweils mindestens zwei im beschriebenen Moment. Die Bildfolge lässt sich mit Node.js, Playwright und installiertem Google Chrome erneut erzeugen. Der Test steuert den Animationstakt und verwendet die Eingaben des Spiels.

```sh
npm install --no-save --package-lock=false playwright
node test.cjs /tmp/sandkoloss-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 59,7 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,7 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Kleine Felsstücke werden gemeinsam gezeichnet und die Staubwolken bestehen aus wiederverwendeten Partikeln.

Die Tunnel sind eine mitlaufende Ansicht des Untergrunds. Die Kollision folgt der Öffnung jedes Tors, einzelne kleine Steine sind Dekoration. Der große zweite Wurm kreuzt den Weg nur einmal.
