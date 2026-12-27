# Sandkoloss

[**Spielen**](https://godmodeai2025.github.io/sandkoloss/)

[**Spielszene als GIF** · 3,0 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

Reite 770 Meter durch die Felsentore, bevor nach 42 Sekunden die Nacht einbricht. Die dunklen Ringe folgen einander mit Verzögerung. Unter dem Sand macht der Wurm deutlich mehr Strecke. Zwei niedrige Riegel zwingen zum Tauchen.

## Start und Steuerung

„Aufsteigen“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Three.js 0.180.0 ist eingebettet. Alleine kannst du auch ohne Netz spielen. Fels und Sand stammen von Poly Haven und stecken verkleinert in der Datei. Alles andere entsteht im Browser.

- Links und rechts oder A und D lenken. Richte den Kopf früh auf die Öffnung aus.
- Halte Leertaste oder Umschalt zum Festhalten. Halte zusätzlich Unten oder S zum Tauchen. Lass die Richtung zum Auftauchen los und halte dich weiter fest. Nach gut dreieinhalb Sekunden taucht der Wurm von selbst auf.
- Mit gedrückter Maustaste festhalten und lenken. Den Zeiger nach unten ziehen zum Abtauchen. Am Handy mit dem linken Daumen steuern und rechts „Halten“ drücken. Zum Tauchen den linken Daumen nach unten schieben.
- Im Einzelspiel mit P oder Escape pausieren oder weiterspielen.
- Der Lautsprecher schaltet den Ton um.

## Online zu zweit

Wer den Berg mit der meisten Restzeit erreicht, gewinnt. Sonst zählt der weitere Weg.

1. Auf der Startseite „Online zu zweit“ wählen. „Raum erstellen“ anklicken und den Link an eine Person schicken. Den Tab geöffnet lassen.
2. Link auf dem zweiten Gerät öffnen und „Beitreten“ wählen. Sobald beide da sind, startet die erste Person die Runde.
3. Die Online-Anzeige öffnet die gemeinsame Pause. Nach einer kurzen Unterbrechung auf „Fortsetzen“ drücken. Für eine Revanche stimmen beide zu.

Die Leitung startet und pausiert die Runde. Beide Browser führen einen eigenen Lauf nach denselben Regeln aus. Der geglättete türkisfarbene Schatten zeigt den empfangenen Standort in der Nähe. Er hat keinen Einfluss auf Kollisionen oder Punkte. Die Wertung beruht auf gegenseitigem Vertrauen.

Den Link privat behandeln. Er öffnet den freien Platz. Für den Verbindungsaufbau werden PeerJS Cloud und Google STUN verwendet. Beim direkten Spielen kann die andere Person deine IP-Adresse sehen. Bei gesperrten Verbindungen hilft gegebenenfalls ein eigener TURN-Server. Einstellungen dafür bleiben im Tab. Wird der Tab mit dem Spielstand geschlossen, ist die Runde beendet. [Technik und Datenschutz](docs/ARCHITEKTUR.md)

Die Einstellung für den Ton bleibt lokal im Browser.

## Fahrhinweise und Kameraführung

Vor dem Felsriegel wechselt die Entfernung rechtzeitig auf „Tauchen + halten“. Unter dem Sand siehst du die restliche Tauchzeit. Beim Sprung erinnert das Spiel daran, den Griff noch zu halten.

Bei reduzierter Bewegung in den Systemeinstellungen bleibt der Horizont waagerecht. Die Einstellung wird beim Laden gelesen. [Fahrvergleich und Prüfung](docs/RENNTEST.md)

| Vorher | Jetzt |
| --- | --- |
| ![Sandkoloss, frühere Fahrt](bilder/fahrt-alt.jpg) | ![Sandkoloss, optimierte Fahrt](bilder/fahrt-neu.jpg) |

524 m vor dem Berg unter dem ersten Felsriegel, jeweils bei Spielschritt 823.

## Echte Oberflächen · 27. Dezember 2026

Fels und Sand beruhen jetzt auf fotografierten Vorlagen von Poly Haven: [Schichtfels](https://polyhaven.com/a/cliff_side) und [Sand](https://polyhaven.com/a/gravelly_sand). Sie stehen unter [CC0](https://polyhaven.com/license). Die gezeichneten Windwellen liegen weiter über dem Sand. Regeln, Strecke und Fahrverhalten sind gleich geblieben.

| Vorher | Jetzt |
| --- | --- |
| ![Gezeichnete Oberflächen](bilder/polyhaven-vorher.jpg) | ![Oberflächen aus Vorlagen](bilder/polyhaven-nachher.jpg) |

658 m vor dem Berg, jeweils Spielschritt 391. Die Datei wächst von 0,65 auf 1,32 MB. Abwechselnd gemessen, in Chrome auf einem ausgelasteten Mac mit M5 Max bei 1600 × 900 und ohne Bildbegrenzung: vorher 474 und 446 Bilder pro Sekunde, jetzt 476 und 464. Der Start dauert bis zu 90 ms länger.

Geprüft in Chrome mit Spielablauf, Touchgrößen, axe-core und einer Runde zu zweit über eine nachgebildete Vermittlung. Firefox und Safari liefen mit dieser Fassung noch nicht.

`node werkzeug/bilder.cjs <Ordner mit den Vorlagen>` rechnet die Bilder neu.

## Erster Bildvergleich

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
npm ci --ignore-scripts
node test.cjs sandkoloss-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,8 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Kleine Felsstücke werden gemeinsam gezeichnet und die Staubwolken bestehen aus wiederverwendeten Partikeln.

Die Tunnel sind eine mitlaufende Ansicht des Untergrunds. Die Kollision folgt der Öffnung jedes Tors, einzelne kleine Steine sind Dekoration. Der große zweite Wurm kreuzt den Weg nur einmal.

## Nachbauen und prüfen

Für die Entwicklung braucht es Node.js, npm und Google Chrome. Firefox und WebKit werden für die zusätzliche Browserprüfung über Playwright installiert.

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm test
npx playwright install firefox webkit
npm run test:browser
npm run test:online
```

Die Browserprüfung startet die Datei und eine lokale Website jeweils in Chrome, Firefox und WebKit. Sie kontrolliert in Chrome zusätzlich ausgewählte Hinweise zur Barrierefreiheit mit axe-core. Die Online-Prüfung ersetzt die Vermittlung durch eine Nachbildung, `ECHT=1` nimmt PeerJS Cloud. Zwei getrennte Chrome-Prozesse öffnen einen Raum, unterbrechen die Verbindung und prüfen Fortsetzen, Ergebnis, Revanche und Verlassen. Das ist keine Prüfung an zwei physischen Geräten in verschiedenen Netzen.

[Projektauftrag und Erkenntnisse](PROMPT.md) · [Architektur](docs/ARCHITEKTUR.md)
