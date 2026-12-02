import type { DestinationL10n } from './index';

/** German destination prose. Viewspot names and travel times stay as-is. */
export const de: Record<string, DestinationL10n> = {
  tromso: {
    tagline: 'Die Polarlicht-Hauptstadt der Arktis',
    intro:
      'Tromsø liegt direkt unter dem Polarlichtoval, 350 km nördlich des Polarkreises. Selbst in geomagnetisch ruhigen Nächten tanzen die Lichter hier oft im Zenit — die eigentliche Frage ist fast immer die Bewölkung, nicht die Sonne.',
    viewspotDescriptions: {
      Telegrafbukta: 'Südlich ausgerichteter Strandpark auf Tromsøya mit wenig Lichtverschmutzung, 10 Minuten vom Zentrum.',
      'Fjellheisen (Cable Car) upper station': 'Aussichtspunkt auf 421 m über den Lichtern der Stadt, mit Panorama über die Fjorde.',
      'Kvaløya (Whale Island)': 'Dunkle Fjordlandschaften fern des Stadtlichts; Favorit der lokalen Fotografen.',
      Sommarøy: 'Weiße Sandstrände und offener Meereshorizont — einer der dunkelsten leicht erreichbaren Orte.',
    },
    faq: [
      { q: 'Brauche ich in Tromsø einen starken Sonnensturm?', a: 'Nein. Tromsø liegt unter dem Polarlichtoval, daher liefern schon Kp-1-bis-2-Nächte regelmäßig Displays im Zenit. Wolken sind weit häufiger der begrenzende Faktor als die Sonnenaktivität.' },
      { q: 'Wann ist Polarlicht-Saison in Tromsø?', a: 'Etwa vom 10. September bis zum 10. April. Von Mitte Mai bis Ende Juli macht die Mitternachtssonne den Himmel zu hell für jedes Polarlicht.' },
      { q: 'Lohnt sich eine Jagd-Tour statt der Stadt?', a: 'In bewölkten Nächten ja — Guides fahren Wolkenlücken hinterher, oft landeinwärts Richtung finnischer Grenze, wo der Himmel statistisch klarer ist.' },
    ],
  },
  yellowknife: {
    tagline: 'Die höchsten Polarlicht-Quoten Nordamerikas',
    intro:
      'Yellowknifes geomagnetische Breite ist die höchste aller gut erreichbaren Polarlicht-Städte — das Oval steht fast jede Nacht direkt darüber. Dazu das flache, trockene subarktische Binnenland Kanadas: legendäre Sichtungsraten.',
    viewspotDescriptions: {
      'Aurora Village': 'Eigens gebautes Tipi-Camp nordöstlich der Stadt mit beheizter Beobachtung.',
      'Prelude Lake Territorial Park': 'Dunkler Seepark am Ingraham Trail, ein Favorit für Selbstfahrer.',
      'Pilots Monument': 'Felskuppe über der Old Town für Beobachtung in der Stadt bei starken Nächten.',
    },
    faq: [
      { q: 'Wie oft sieht man in Yellowknife Polarlichter?', a: 'Lokale Anbieter nennen Sichtungen in über 90 % der klaren Winternächte bei drei Übernachtungen — das Oval steht praktisch im Zenit, schon Kp 0–1 erzeugt Displays.' },
      { q: 'Warum schlägt Yellowknife Orte weiter nördlich?', a: 'Das Polarlichtoval ist ein Ring um den geomagnetischen Pol, nicht um den geografischen — Yellowknife liegt fast direkt darunter, während große Teile der Hocharktis tatsächlich zu weit nördlich liegen.' },
      { q: 'Herbst oder Winter?', a: 'Zwei Saisons: Ende August bis September (milder, Seen offen) und Mitte November bis Anfang April (kalt, trockenster Himmel). Der Oktober ist während des Zufrierens wolkiger.' },
    ],
  },
  abisko: {
    tagline: 'Statistisch der klarste Himmel der Polarlichtzone',
    intro:
      'Abisko liegt im Regenschatten der skandinavischen Berge, in einem Mikroklima, das für sein „blaues Loch" aus klarem Himmel berühmt ist. Zusammen mit der Lage unter dem Polarlichtoval ergibt das eine der höchsten Erfolgsraten der Welt.',
    viewspotDescriptions: {
      'Aurora Sky Station, Mount Nuolja': 'Per Sessellift erreichbarer Aussichtspunkt auf 900 m, über dem meisten Restgewölk und Licht.',
      'Torneträsk lakeshore': 'Riesiger offener Horizont über Schwedens sechstgrößtem See, direkt beim Ort.',
      'Abisko canyon': 'Dramatische Fluss-Schlucht, zwei Minuten vom Nationalpark-Eingang.',
    },
    faq: [
      { q: 'Warum gilt Abisko als bester Ort Europas?', a: 'Sein Regenschatten hält den Himmel klar, wenn die gesamte norwegische Küste bedeckt ist, und es liegt unter dem Oval — selbst ruhige Nächte (Kp 1–2) liefern.' },
      { q: 'Wie komme ich hin?', a: 'Zug oder Auto 1,5 h westlich von Kiruna; auch der Nachtzug aus Stockholm hält an der Abisko Turiststation.' },
      { q: 'Brauche ich das Sky-Station-Ticket?', a: 'Nein — Seeufer und Schlucht sind hervorragend und gratis. Die Sky Station kauft dir Höhe über tiefen Wolken und ein beheiztes Café.' },
    ],
  },
  fairbanks: {
    tagline: 'Nordamerikas Polarlicht-Basislager',
    intro:
      'Fairbanks liegt unter dem Polarlichtoval im trockenen Landesinneren Alaskas — fern der Küstenwolken, mit langen, kalten, klaren Winternächten. Die University of Alaska erforscht das Polarlicht hier seit über einem Jahrhundert.',
    viewspotDescriptions: {
      'Cleary Summit': 'Haltebuchten auf dem Bergkamm des Steese Highway über dem Eisnebel — der Klassiker.',
      'Murphy Dome': 'Kuppe auf 880 m mit 360°-Horizont westlich der Stadt.',
      'Chena Lakes Recreation Area': 'Dunkle Seeblicke 25 km südöstlich, gut wenn die Hügel diesig sind.',
    },
    faq: [
      { q: 'Warum Fairbanks statt Anchorage?', a: 'Fairbanks liegt 6 Breitengrade näher am Oval und im trockenen Landesinneren — mehr Polarlicht und deutlich weniger Wolken als an Alaskas Südküste.' },
      { q: 'Wie kalt wird die Saison?', a: 'Januarnächte im Schnitt um −25 °C, bis −40 möglich. Touren mit beheizten Hütten gibt es aus gutem Grund; zieh dich entsprechend an.' },
      { q: 'Wann ist die beste Zeit?', a: 'Ende August bis Mitte April. Der März ist der lokale Favorit — längere, mildere Nächte, statistisch klarerer Himmel und der Äquinoktium-Schub.' },
    ],
  },
  lofoten: {
    tagline: 'Polarlicht über Fischerdörfern und Granitgipfeln',
    intro:
      'Die Lofoten (Zentrum: Svolvær) bieten Europas fotogenste Polarlicht-Vordergründe — rote Rorbu-Hütten, Fjorde, schroffe Gipfel. Der Golfstrom hält die Winter mild, bringt aber auch Atlantikwolken; Timing zählt.',
    viewspotDescriptions: {
      'Hauklandstranda beach': 'Weißer arktischer Sandstrand ohne Lichtverschmutzung, Pilgerstätte für Fotografen.',
      'Henningsvær': 'Ikonisches Fischerdorf auf eigenen Inselchen; hinterm Stadion wird es dunkel.',
      'Gimsøya': 'Flache offene Insel mit 360°-Horizont, beliebt für Panoramen.',
    },
    faq: [
      { q: 'Sind die Lofoten wolkiger als Tromsø?', a: 'Beide sind Küste und wolkenanfällig, aber auf den Lofoten wechselst du in 30 Minuten das Mikroklima — ein kurzer Standortwechsel findet oft eine Lücke.' },
      { q: 'Warum ausgerechnet die Lofoten?', a: 'Die Vordergründe. Nirgendwo sonst treffen Strände, alpine Gipfel und Fischerdörfer unter dem Oval zusammen — fürs Fotografieren die erste Wahl.' },
    ],
  },
  reykjavik: {
    tagline: 'Polarlicht über dem Land aus Feuer und Eis',
    intro:
      'Reykjavík liegt knapp südlich des Polarlichtovals — Displays brauchen etwas mehr geomagnetische Aktivität als in Arktis-Norwegen. Dafür belohnt Island mit vulkanischen Vordergründen und einfachen Selbstfahrer-Fluchten aus dem Stadtlicht.',
    viewspotDescriptions: {
      'Grótta lighthouse': 'Der Klassiker in der Stadt an der Spitze der Halbinsel Seltjarnarnes, dunkel Richtung Meer.',
      'Þingvellir National Park': 'UNESCO-Grabenbruch mit nahezu null Lichtverschmutzung und dramatischen Kulissen.',
      'Kleifarvatn lake': 'Schwarze Sandufer auf Reykjanes, oft klarer als die Stadt.',
    },
    faq: [
      { q: 'Sieht man Polarlichter aus Reykjavík selbst?', a: 'Ja, in aktiven Nächten (Kp 3+) — geh nach Grótta oder in einen dunklen Park. Bei moderater Aktivität lohnt sich die Fahrt 30–45 Minuten aus dem Stadtlicht.' },
      { q: 'Welche Monate sind in Island am besten?', a: 'Ende August bis Mitte April. September und März kombinieren statistisch dunklen Himmel, milderes Wetter und den Äquinoktium-Schub.' },
      { q: 'Warum ändern sich die Vorhersagen hier so schnell?', a: 'Island liegt in der Zugbahn der Nordatlantik-Tiefs — Wolkensysteme ziehen schnell durch. Genau deshalb schlägt eine flexible Autosuche oft das Warten an einem festen Ort.' },
    ],
  },
  rovaniemi: {
    tagline: 'Die Heimatstadt des Weihnachtsmanns unter den Lichtern',
    intro:
      'Rovaniemi liegt direkt am Polarkreis, etwas südlich des üblichen Ovalbandes — Displays brauchen moderate Aktivität (Kp 2–3), aber Lapplands Kontinentalklima bringt klarere, ruhigere Winternächte als die norwegische Küste.',
    viewspotDescriptions: {
      'Arktikum beach': 'Flussufer hinter dem Arktikum-Museum mit Blick nach Norden über den Ounasjoki.',
      'Ounasvaara hill': 'Bewaldeter Hügel über der Stadt mit offenem Nordblick von den Skipisten.',
      'Vikaköngäs rapids': 'Dunkles Flusswildnis-Gebiet an der E75, ein Guide-Favorit.',
    },
    faq: [
      { q: 'Liegt Rovaniemi zu weit südlich?', a: 'Nein — in der Saison gibt es im Schnitt etwa jede zweite klare Nacht sichtbares Polarlicht, auch wenn du etwas mehr Aktivität (Kp 2–3) brauchst als in Tromsø oder Abisko.' },
      { q: 'Wann sollte ich kommen?', a: 'September bis März. Der Hochwinter bietet lange Nächte und Schneekulissen; der September Polarlicht, das sich in offenen Seen spiegelt.' },
      { q: 'Lässt sich das mit dem Santa Claus Village verbinden?', a: 'Ja — das Dorf liegt 8 km nördlich, und seine Umgebung wird in aktiven Nächten dunkel genug für Polarlicht.' },
    ],
  },
  saariselka: {
    tagline: 'Fjell-Resort bei Ivalo, tief im dunklen finnischen Lappland',
    intro:
      'Saariselkä ist ein kleiner Ferienort am Rand des Urho-Kekkonen-Nationalparks, 25 Minuten vom Flughafen Ivalo. Er liegt etwa so weit nördlich wie Abisko, im dunklen Binnenland, daher zeigt sich das Polarlicht in den meisten klaren Nächten. In Glasdach-Hütten kann man vom Bett aus zuschauen.',
    viewspotDescriptions: {
      'Kaunispää fell': 'Baumloser Gipfel auf 438 m mit 360°-Horizont, per Straße erreichbar.',
      'Lake Inari shore (Ivalo)': 'Zugefrorener See mit offenem Nordhorizont, fern der Ortslichter.',
      'Urho Kekkonen National Park trails': 'Mit Schneeschuhen oder Ski ein paar hundert Meter in den Wald – völlige Dunkelheit.',
    },
    faq: [
      { q: 'Saariselkä oder Ivalo: Wo übernachten?', a: 'Ivalo ist der Flughafenort; Saariselkä, 25 Minuten südlich, hat die Hotels, Glasiglus und Fjells. Fürs Polarlicht in Saariselkä oder in einer Hütte außerhalb übernachten.' },
      { q: 'Ist Saariselkä besser als Rovaniemi?', a: 'Ja, aus zwei Gründen: Es liegt rund 200 km nördlicher, braucht also einen niedrigeren Kp, und es ist viel dunkler als eine Stadt mit 65.000 Einwohnern.' },
      { q: 'Wann ist Saison?', a: 'Ende August bis Mitte April. Im Hochwinter sind die Nächte am längsten, der Spätwinter (Februar–März) bringt aber meist mehr klares Wetter.' },
    ],
  },
  levi: {
    tagline: 'Finnlands größtes Skigebiet, mit Polarlichtern über den Pisten',
    intro:
      'Levi ist ein Skiort 15 Minuten vom Flughafen Kittilä, auf der Höhe von Kiruna. Hier verbindet sich ein komplettes Resort (Ski, Huskys, Restaurants) mit dunklen Fjells und offenen Mooren in kurzer Fahrtzeit – von Ende August bis April bringen die meisten klaren Nächte Polarlicht.',
    viewspotDescriptions: {
      'Levi fell summit': 'Der 531 m hohe Gipfel überragt die Lichter des Resorts und bietet Sicht in alle Richtungen.',
      'Immeljärvi lake': 'Kleiner zugefrorener See direkt südlich des Resorts, dunkel und nach Norden offen.',
      'Aakenus fell road': 'Ruhige Straße durch Wald und Moor mit Haltebuchten fern jeder Beleuchtung.',
    },
    faq: [
      { q: 'Sieht man das Polarlicht vom Ort Levi aus?', a: 'In stärkeren Nächten ja, aber die Pistenbeleuchtung überstrahlt schwache Displays. 5–10 Minuten aus dem Zentrum heraus ist der Kontrast viel besser.' },
      { q: 'Levi oder Rovaniemi?', a: 'Levi liegt rund 150 km nördlicher und ist viel dunkler, die Chancen sind also besser. Rovaniemi punktet mit Weihnachtsmann-Attraktionen und Bahnanschluss.' },
      { q: 'Welchen Kp brauche ich in Levi?', a: 'Etwa Kp 2 bringt das Polarlicht in den Zenit oder hoch an den Nordhimmel; ab Kp 3 kann es den ganzen Himmel füllen.' },
    ],
  },
  whitehorse: {
    tagline: 'Polarlicht in der Wildnis des Yukon, einen Flug von Vancouver entfernt',
    intro:
      'Whitehorse ist die Hauptstadt des kanadischen Yukon, eine kleine Stadt zwischen Bergen, Seen und fast menschenleerer Wildnis. Sie liegt knapp südlich des Polarlichtovals, schon mäßige Aktivität bringt die Lichter hoch an den Nordhimmel. Das trockene Binnenklima hält den Winterhimmel recht klar.',
    viewspotDescriptions: {
      'Fish Lake Road': 'Führt aus der Stadt hinauf zu einem zugefrorenen See im Kranz der Berge – der Favorit der Einheimischen.',
      'Long Lake': 'Dunkler, gut erreichbarer See am Stadtrand mit Blick nach Norden.',
      'Takhini Hot Springs': 'In klaren Nächten aus den heißen Becken zuschauen, weit weg vom Stadtlicht.',
    },
    faq: [
      { q: 'Whitehorse oder Yellowknife?', a: 'Yellowknife liegt direkt unter dem Oval und ist flacher und klarer, die reinen Chancen sind höher. Whitehorse hat die schönere Landschaft (Berge, heiße Quellen) und braucht einen etwas höheren Kp, etwa 2–3.' },
      { q: 'Wie kalt ist es?', a: 'Januarnächte haben oft −20 °C bis −30 °C. Ende August bis September und der März sind milder und trotzdem dunkel genug.' },
      { q: 'Brauche ich ein Auto?', a: 'Es hilft sehr. Die besten Plätze liegen 10–30 Minuten außerhalb; sonst eine geführte Tour mit beheizten Hütten buchen.' },
    ],
  },
};
