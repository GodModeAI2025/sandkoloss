# Sichtprüfung und Fahrvergleich

Für jede Serie wurde derselbe Ablauf mit zwölf Bildern wiederholt. Die erste Fahrt zeigt den Stand vor der Überarbeitung. Die letzte zeigt, was sich bei gleichen Eingaben geändert hat.

## 1 · Ausgangslage

1. Der dunkle Panzer verschluckt den kleinen Reiter.
2. Fels und Horizont besitzen beim nächsten Durchlass beinahe dieselbe Farbe.
3. Im Tunnel lässt sich die Tiefe schwer abschätzen.
4. Die Schrift für das nächste Tor ist beim Fahren sehr klein.
5. Bei hohem Tempo verdeckt der Rücken des Wurms den unmittelbaren Weg.
## 2 · Sichtung und nächste Änderungen

1. Die Meter bis zum Felsriegel sagen nicht, wann man untertauchen sollte.
2. Unter dem Sand fehlt eine Anzeige, wie lange die Luft noch reicht.
3. Die Bewegung nach dem Auftauchen verlangt kurz weiter Halt. Der bisherige Hinweis endet dafür zu früh.
## 3 · Sichtung und nächste Änderungen

1. Im Querformat mit 568 × 320 liegt die Hilfe auf der Tauchtaste.
2. Beim Loslassen nach der Landung darf der verbliebene Griff der anderen Hand nicht mitgelöst werden.
3. Nach dem Tor enthält die ausgeblendete Anzeige noch die alte Entfernung.
## 4 · Sichtung und nächste Änderungen

1. Die Tauchzeit liest sich wie eine Zielzeit. Die verbleibende Zeit ausdrücklich benennen.
2. Beim Schräglenken schwenkt auch die Kamera. Bei reduzierter Bewegung den Horizont halten.
3. Die Referenzfahrt soll den Wechsel vom angekündigten Riegel zur laufenden Tauchzeit prüfen.

## 5 · Schlusskontrolle

Die Referenzfahrt zeigt die Torentfernung, den Riegel in 42 Metern und 2,1 Sekunden verbleibende Tauchzeit. Nach zwei Tauchgängen erreicht sie den Berg mit 0,7 Sekunden Restzeit.

Die Schlussfahrt stimmt an allen zwölf Punkten bei Spielschritt, Spielphase, markiertem Moment und den bisherigen Messwerten mit der Ausgangsfahrt überein. Die zusätzliche Anzeige wird separat geprüft.

| Ausgangsfahrt | Überarbeitete Fassung |
| --- | --- |
| ![Vorher](../bilder/fahrt-alt.jpg) | ![Jetzt](../bilder/fahrt-neu.jpg) |

524 m vor dem Berg unter dem ersten Felsriegel, Bild 7, Schritt 823, jeweils 1152 × 648 Pixel. Der Test gibt den Browser-Takt vor und steuert die regulären Tasten. Wiederholen mit `node test.cjs bilder-test Serie-5` in einer vorbereiteten Entwicklungsumgebung. Die [Anleitung](../README.md) beschreibt den Bau.

In Chrome 159.0.8154.113 auf dem Mac mit M5 Max ergaben neun Sekunden Fahrt bei 1440 × 810 mit normalem Takt 60 Bilder pro Sekunde. 95 Prozent der Abstände lagen bei höchstens 16,8 ms. In der Stichprobe gab es keinen Abstand über 25 ms. Der gleiche Rechner erreichte bereits in der Ausgangsfahrt 60 Bilder pro Sekunde.

Ein eigener Test mit reduzierter Bewegung zählte in der ruhenden Startansicht und während einer Pause jeweils null weitere WebGL-Zeichenaufrufe über drei Browserbilder. Nach dem Wechsel von Quer- auf Hochformat und beim Fortsetzen wurde wieder gezeichnet.

Die Layoutprüfung lief auf 15 emulierten Bildschirmgrößen zwischen 320 × 568 und 1920 × 1080. Start und Fahrt blieben in diesen Stichproben ohne gemessene Überschneidungen der geprüften Anzeigen und Tasten. Chrome, Firefox und WebKit öffneten die Datei und die HTTP-Fassung. Im Online-Duell wurden Beitritt, Pause, Trennung, Wiederaufnahme, Ergebnis, Revanche und Verlassen mit zwei Chrome-Prozessen erprobt.

Ein zu früher Tauchgang kann vor dem Felsriegel enden. Die Hilfe greift weder in die Geschwindigkeit noch in den Griff ein. Eine Prüfung auf zwei physischen Geräten in unabhängigen Netzen steht aus.
