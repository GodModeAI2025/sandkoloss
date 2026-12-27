# Projektauftrag für Sandkoloss

## Spielidee und Umsetzung

3. Ride a giant sandworm

Build me a 3D browser game where I ride a giant worm through a desert.
What I do: I stand on its back. I steer it left and right, I make it dive under the sand and come up again, and I must hold on when it does.
The moment: we go through a gate of red rock, the dust opens, and something bigger than us moves ahead.
The worm: long, made of dark rings that slide into each other, with hard edges and old scars. The front follows my keys, every ring follows the ring before it. Its back fills the lower half of the picture.
The world: orange sand, tall red rocks, evening sun from the side, clouds of dust that glow in the light.
The feeling: heavy. It turns slowly, the ground shakes, sand runs down its sides.
The goal: reach the far mountain before night. The sand falls away behind us, so I can not stop.

How to build it:
- Make one page, index.html, in this folder. Use three.js from a CDN. Build every model, picture and sound in code. Nothing to download, nothing to pay for.
- Light comes first, and it fits the weather and the time of day: soft shadows, a real sky that also lights the world, fog that gets thicker far away, film colours and a little glow.
- Nothing may look like clean plastic. Every surface gets small bumps, dirt and a change of colour. No boxes and balls as bodies: round shapes that grow into each other, with joints that move.
- The camera follows softly, gets wider with speed and shakes for a moment on a hit.
- Sound from code: the thing we ride or hold, the wind, every hit.
- It starts with one click and shows the keys for a few seconds. It works with a keyboard and a mouse, and with a finger on a phone.
- 60 pictures a second on a normal laptop. Draw grass, trees and stones as instances, and lower the resolution if it gets slow.
- Now play it yourself. Open it in a hidden Chrome window, press the keys, take 12 screenshots from start to end, two of them exactly in the moment I described, and look at them. Name the three ugliest things and fix them. Do this three times.
- At the end tell me how to start the game and what is still weak.

## Ergänzender Grafikauftrag

17. Make my game look good

Make my browser game look much better. The game is in this folder.
What must stay: how it plays, the keys, the speed, the levels and all rules. Do not make the world bigger and do not add new modes.
First look: start the game, play it and take 12 screenshots. Write down the five things that make it look cheap, the worst first.
Then fix them in this order: light and shadows, the sky and the air far away, the surfaces, the colours of the picture, the camera. Small things like grass, dust and sparks come last.
Show me one picture from before and one from after, from the same place in the game.
If something would make the game slower than 60 pictures a second on a normal laptop, leave it out and tell me.

## Ergänzungen zum Einzelspiel

Veröffentliche das Spiel in einem eigenen öffentlichen Git-Repository mit GitHub Pages. Die gesamte Anwendung öffnet sich direkt als `index.html`. Behalte beim Verbessern der Grafik die ursprünglichen Regeln und Eingaben bei. Ergänze ausdrücklich den Online-Modus für zwei getrennte Geräte per Einladungslink.

Wer den Berg mit der meisten Restzeit erreicht, gewinnt. Sonst zählt der weitere Weg.

Prüfe vor eigener Physik, Gelände, Navigation oder Effekten geeignete Bibliotheken. Bewerte Jolt Physics, Godot, Terrain3D, Godot Voxel, Recast Navigation und Effekseer nach der konkreten Aufgabe und der Browserplattform. Nutze eine festgelegte Three.js-Fassung vom CDN und bette sie beim Bau mit der Lizenz ein. Die Entscheidung und ihre Kosten stehen im [Bauplan](docs/ARCHITEKTUR.md).

## Erkenntnisse aus den Proben

Three.js verbindet die Körperringe über Quaternionen und eine gemeinsame Spur. Ein Höhenfeld steuert Sandoberfläche und Eintauchen. Der Sand wird nach dem Durchgang wieder geschlossen, ein bleibendes Voxelvolumen ist nicht erforderlich.

- Das Licht machte alle Flächen orange. Kühles Himmelslicht trennt die Schatten vom Sand.
- Der Berg sah wie eine senkrechte Wand aus. Eine breite Silhouette hebt sich jetzt in der zunehmend violetten Luft ab.
- Die Steinpfeiler wirkten weich. Die Schichten brechen jetzt an einzelnen Flächen.
- Der Tunnel hatte eine Naht und ein quer hineinragendes Stück Fels. Die Wand schließt jetzt rund und der Riegel bleibt oberhalb der Höhle.
- Der Kamerablick zeigte viel Boden. Die tiefere Kamera folgt dem Rücken und blickt weiter nach vorn.

**Sichtung 1**

- Das große Tier wirkte wie eine Brücke. Es hat einen eigenen Kopf und taucht in einem Bogen wieder unter.
- Die tief stehende Sonne blieb beim Weiterreiten zurück. Ihr Schimmer wandert jetzt mit dem Blick.
- Der Reiter ging im Panzer unter. Ein längeres, leuchtendes Tuch zeigt die Windrichtung.

**Sichtung 2**

- Die Panzerplatten verschluckten die Kratzer. Hellere Kanten und räumliche Schrammen unterscheiden die Ringe.
- Wolken schwebten in der letzten Schlucht auf Bodenhöhe. Sie liegen jetzt über den Türmen.
- Der Tunnel war zu hell und schien stillzustehen. Die körnige Wand läuft vorbei, das Licht ist gedimmt.

**Sichtung 3**

- Dem Fels fehlten feine Risse. Schmale, versetzte Linien ziehen sich jetzt durch die Schichten.
- Die Staubfahne verdeckte den Kopf. Sie setzt etwas weiter hinten an. Am Tor rieselt Sand herab.
- Ein Griffverlust blieb ohne sichtbare Folge am Reiter. Die Figur hebt kurz ab und kippt zurück.

## Erneute Abnahme

Der Test erreicht das Ziel in 2.477 Schritten mit zwei Tauchgängen und knapp einer Sekunde Restzeit. Weitere Fahrten prüfen den fehlenden Griff und die Kollision mit dem ersten niedrigen Felsriegel. Der Staub im ersten Tor weicht zur Seite. Zwischen den Pfeilern taucht ein größerer Wurm auf. Prüfe den Vergleich bei identischer Eingabefolge. Miss die Bildrate mit laufender Uhr. Prüfe Start und Steuerung bei 320 Pixeln Breite, Hoch- und Querformat. Spiele zu zweit bis zur Wertung, trenne den Datenkanal und prüfe Wiederaufnahme und Revanche. Protokolliere, was wirklich auf Geräten und was in Browserprozessen geprüft wurde.

Die Tunnel sind eine mitlaufende Ansicht des Untergrunds. Die Kollision folgt der Öffnung jedes Tors, einzelne kleine Steine sind Dekoration. Der große zweite Wurm kreuzt den Weg nur einmal.

## Auftrag für die Überarbeitung nach Passregen

Übertrage die Erkenntnisse zur vorausschauenden Kamera, lesbaren Fahrhinweisen und ruckelfreien Bedienung auf Sandkoloss. Die Fahrregeln, Strecken, Tasten, Geschwindigkeiten, Bestleistungen und das Online-Duell bleiben erhalten. Die Hilfe darf keine Eingabe übernehmen.

Die Mitte des Hindernisses allein ist als Bezug zu spät. Den Sicherheitsabstand und die Zeit zum Abtauchen vorziehen. Die Hand am Griff braucht beim Auftauchen eine andere Rückmeldung als der Tauchbefehl.

Pflege die [Technikentscheidung](docs/ARCHITEKTUR.md) und den [neuen Bildvergleich](docs/RENNTEST.md). Halte denselben Moment vor und nach den Änderungen fest. Prüfe mit mindestens zwei getrennten Browserprofilen und teste mehrere Bildschirmgrößen sowie reduzierte Bewegung. Die Messung der Bildrate braucht eine echte Uhr.

## Grafik und Steuerung · 26. Dezember 2026

Reite vor Einbruch der Nacht durch die Felsentore. Richte den Kopf früh aus und halte dich beim Tauchen fest. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung. Bewahre das Solospiel ohne Netz und den zweiten Platz per Einladungslink.

### Bedienung

← → – Lenken · ↓ halten – Tauchen · Leertaste halten – Bis zum Auftauchen festhalten · Maus ziehen – Halten und steuern, unten tauchen

Links lenken. „Halten“ drücken, dann „Tauchen“. Erst nach dem Auftauchen loslassen.

### Was sich im Spiel gezeigt hat

Tauchen und Festhalten enden zu verschiedenen Zeiten. Deshalb darf das Loslassen der Tauchtaste den Halt nicht mit aufheben.

Das Licht schimmert auf den gerillten Panzerplatten. Die Sandoberfläche streut es breiter. Dunkle Flächen hinter den Zeitangaben halten die Zahlen im Staub lesbar.

### Wiederholbare Prüfung

Prüfe das Querformat auch mit eingeblendeter Safari-Leiste. Bei 852 × 283 Pixeln bleiben links und rechts je 59 Pixel und unten 20 Pixel für den Geräterand frei. Kontrolliere die Bildschirme in beiden Drehrichtungen.

Drehe das Gerät nach dem Start. Prüfe, dass der Spielhinweis und im Duell die Anzeige für den zweiten Platz die Steuerung frei lassen.

Festhalten, abtauchen und die Tauchtaste zuerst lösen. Bei der Rückkehr an die Oberfläche weiterlenken und erst danach loslassen.

Mit eingerichteter Testumgebung laufen `npm test`, `npm run test:browser`, `npm run test:online`. Für die letzte Prüfung brauchen die beiden Browser eine Netzverbindung. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

### Bildvergleich

Bild 5 von 12, Spielschritt 437 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![Sandkoloss vor der Änderung](bilder/steuerung-vorher.jpg) | ![Sandkoloss nach der Änderung](bilder/steuerung-nachher.jpg) |

## Echte Oberflächen · 27. Dezember 2026

Ersetze Fels und Sand durch CC0-Vorlagen von Poly Haven: [Schichtfels](https://polyhaven.com/a/cliff_side) und [Sand](https://polyhaven.com/a/gravelly_sand). Die gezeichneten Windwellen liegen weiter über dem Sand. Verkleinere die Vorlagen mit einem Skript im Projekt und bette sie in die HTML-Datei ein. Regeln, Strecke, Steuerung und Online-Modus bleiben unverändert. Vergleiche denselben Spielschritt und übernimm nur, was besser aussieht.
