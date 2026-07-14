import React, { useState, useEffect, useMemo } from "react";

/* ============================================================
   B1 GRAMMATIK — Prüfungstrainer
   27 Themen · Auffrischung A1–A2 / Fundament / Kern / Feinschliff
   Blocktypen: regel · tabelle · liste · bsp
   Aufgabentypen: mc (Kreis) · luecke (Quadrat) · satzbau (Dreieck)
   ============================================================ */

const TOPICS = [
  /* ══════════════ AUFFRISCHUNG A1–A2 ══════════════ */
  {
    id: "praesens",
    tier: 0,
    n: "A1",
    titel: "Präsens & Konjugation",
    unter: "Verbendungen, Vokalwechsel, sein & haben",
    kern: "Sechs Endungen, drei Vokalwechsel-Gruppen und zwei unregelmäßige Verben. Das ist das ganze Präsens.",
    bloecke: [
      {
        t: "tabelle",
        h: "Regelmäßige Endungen",
        kopf: ["", "lernen", "arbeiten (-t/-d)", "heißen (-ß/-s/-z)"],
        zeilen: [
          ["ich", "lerne", "arbeite", "heiße"],
          ["du", "lernst", "arbeit**e**st", "heißt"],
          ["er/sie/es", "lernt", "arbeit**e**t", "heißt"],
          ["wir", "lernen", "arbeiten", "heißen"],
          ["ihr", "lernt", "arbeit**e**t", "heißt"],
          ["sie/Sie", "lernen", "arbeiten", "heißen"],
        ],
        hinweis:
          "Endet der Stamm auf -t oder -d (arbeiten, finden, reden), schiebt sich bei du/er/ihr ein e ein. Endet er auf -s, -ß, -z, -x, verliert du das s: du heißt, du tanzt.",
      },
      {
        t: "tabelle",
        h: "Vokalwechsel — nur bei du und er/sie/es",
        kopf: ["Wechsel", "Infinitiv", "du", "er/sie/es"],
        zeilen: [
          ["e → i", "sprechen", "sprichst", "spricht"],
          ["e → i", "essen", "isst", "isst"],
          ["e → i", "geben", "gibst", "gibt"],
          ["e → i", "helfen", "hilfst", "hilft"],
          ["e → i", "nehmen", "nimmst", "nimmt"],
          ["e → ie", "sehen", "siehst", "sieht"],
          ["e → ie", "lesen", "liest", "liest"],
          ["a → ä", "fahren", "fährst", "fährt"],
          ["a → ä", "schlafen", "schläfst", "schläft"],
          ["a → ä", "tragen", "trägst", "trägt"],
          ["au → äu", "laufen", "läufst", "läuft"],
          ["unregelmäßig", "wissen", "weißt", "weiß"],
        ],
        hinweis:
          "wir, ihr und sie bleiben immer regelmäßig: wir sprechen, ihr sprecht, sie sprechen.",
      },
      {
        t: "tabelle",
        h: "sein & haben — auswendig",
        kopf: ["", "sein", "haben", "werden"],
        zeilen: [
          ["ich", "bin", "habe", "werde"],
          ["du", "bist", "hast", "wirst"],
          ["er/sie/es", "ist", "hat", "wird"],
          ["wir", "sind", "haben", "werden"],
          ["ihr", "seid", "habt", "werdet"],
          ["sie/Sie", "sind", "haben", "werden"],
        ],
      },
      {
        t: "regel",
        h: "Was es im Deutschen nicht gibt",
        punkte: [
          "**Keine Verlaufsform.** _Ich lerne Deutsch._ heißt sowohl *I learn* als auch *I am learning*. Es gibt kein *„Ich bin lernend“*.",
          "Willst du „gerade jetzt“ betonen, nimmst du ein Wort dazu: _Ich lerne **gerade** Deutsch._",
          "**Präsens für die Zukunft:** _**Morgen** fahre ich nach Berlin._ — mit Zeitangabe ist das die normale Form.",
        ],
      },
    ],
    en: "The vowel change only ever hits du and er/sie/es. If you're conjugating wir/ihr/sie, you can stop worrying about it entirely.",
    fallen: [
      "*nehmen* ist besonders unregelmäßig: **du nimmst, er nimmt** (doppeltes m, kein h).",
      "Der Vokalwechsel gilt **nicht** für *wir/ihr/sie*: _wir fahren_, nicht *wir fähren*.",
      "*werden* heißt „to become“ — nicht „will“. _Ich werde Lehrer._ = Ich **werde** Lehrer sein.",
    ],
    pruefung:
      "Wird nie direkt abgefragt, aber ein falsch konjugiertes Verb in Sprechen fällt sofort auf und kostet in „Korrektheit“.",
    ue: [
      {
        t: "luecke",
        f: "Du ___ (sprechen) sehr gut Deutsch.",
        a: ["sprichst"],
        w: "*sprechen* wechselt e → i bei *du*: **sprichst**.",
      },
      {
        t: "mc",
        f: "Er ___ jeden Tag mit dem Auto zur Arbeit.",
        o: ["fahrt", "fährt", "fahrst"],
        a: 1,
        w: "*fahren* wechselt a → ä bei *er*: **fährt**.",
      },
      {
        t: "luecke",
        f: "Wir ___ (arbeiten) seit drei Jahren zusammen.",
        a: ["arbeiten"],
        w: "*wir* ist immer regelmäßig — kein eingeschobenes e nötig: **arbeiten**.",
      },
      {
        t: "luecke",
        f: "Du ___ (arbeiten) zu viel!",
        a: ["arbeitest"],
        w: "Stamm auf -t → bei *du* schiebt sich ein **e** ein: **arbeitest**.",
      },
      {
        t: "mc",
        f: "___ ihr Zeit am Wochenende?",
        o: ["Habt", "Habet", "Hast"],
        a: 0,
        w: "*ihr* + *haben* → **habt**.",
      },
      {
        t: "mc",
        f: "Sie ___ ein Buch. (er/sie/es + nehmen)",
        o: ["nehmt", "nimmt", "nehmst"],
        a: 1,
        w: "*nehmen* → **nimmt** (unregelmäßig, doppeltes m).",
      },
    ],
  },

  {
    id: "genus",
    tier: 0,
    n: "A2",
    titel: "Artikel, Genus & Plural",
    unter: "der, die, das — und wie man rät",
    kern: "Das Genus ist nicht logisch, aber es ist zu 80 % vorhersagbar — an der Endung des Wortes.",
    bloecke: [
      {
        t: "tabelle",
        h: "Endungen, die das Genus verraten",
        kopf: ["Artikel", "Endungen", "Beispiele"],
        zeilen: [
          [
            "die",
            "-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ur, -ei, -enz",
            "die Wohnung, die Gesundheit, die Möglichkeit, die Freundschaft, die Situation, die Universität",
          ],
          [
            "der",
            "-er, -ling, -ismus, -or; Tage, Monate, Jahreszeiten, Wetter",
            "der Lehrer, der Motor, der Montag, der Sommer, der Regen",
          ],
          [
            "das",
            "-chen, -lein, -ment, -um, -tum; Ge-; Verben als Nomen",
            "das Mädchen, das Dokument, das Zentrum, das Gebäude, das Essen",
          ],
        ],
        hinweis:
          "das Mädchen ist neutral, obwohl es ein Mädchen ist — die Endung -chen gewinnt immer gegen die Bedeutung.",
      },
      {
        t: "tabelle",
        h: "Pluralformen",
        kopf: ["Typ", "Muster", "Beispiel"],
        zeilen: [
          ["-e (oft + Umlaut)", "viele maskuline Nomen", "der Tisch → die Tische; der Stuhl → die Stühle"],
          ["-(e)n", "fast alle femininen Nomen", "die Frau → die Frauen; die Wohnung → die Wohnungen"],
          ["-er (+ Umlaut)", "viele neutrale Nomen", "das Kind → die Kinder; das Haus → die Häuser"],
          ["-s", "Fremdwörter, Abkürzungen", "das Auto → die Autos; der Chef → die Chefs"],
          ["keine Endung (evtl. Umlaut)", "Nomen auf -er, -en, -el", "der Lehrer → die Lehrer; der Vater → die Väter"],
          ["-nen", "feminine Berufe auf -in", "die Ärztin → die Ärztinnen"],
        ],
        hinweis:
          "Im Plural heißt der Artikel immer die — egal welches Genus das Nomen im Singular hatte.",
      },
      {
        t: "regel",
        h: "Der wichtigste Lerntipp",
        punkte: [
          "Lerne **niemals** ein Nomen allein. Lerne immer **Artikel + Nomen + Plural**: _**die** Wohnung, **die** Wohnung**en**_.",
          "Ein falsches Genus zieht **alles** mit: Adjektivendung, Relativpronomen, Präposition. Ein Fehler wird zu vier.",
          "**Komposita** übernehmen den Artikel vom **letzten** Wort: die Arbeit + der Platz = **der** Arbeitsplatz.",
        ],
      },
    ],
    en: "Learning a noun without its article is learning it wrong. The article is part of the word, not decoration on top of it.",
    fallen: [
      "**das** Mädchen, **das** Brötchen — die Endung *-chen* macht alles neutral, auch Personen.",
      "Im **Dativ Plural** bekommt das Nomen ein zusätzliches **-n**: _mit den Kinder**n**, in den Häuser**n**._",
      "Komposita: **der** Arbeit**splatz** (nicht *die*), weil *Platz* am Ende steht.",
    ],
    pruefung:
      "Indirekt überall. Ein falsches Genus produziert automatisch falsche Adjektivendungen — und die stehen in den Bewertungskriterien für Schreiben.",
    ue: [
      {
        t: "mc",
        f: "___ Wohnung ist sehr hell.",
        o: ["Der", "Die", "Das"],
        a: 1,
        w: "Endung *-ung* → immer **die**.",
      },
      {
        t: "mc",
        f: "___ Mädchen spielt im Garten.",
        o: ["Der", "Die", "Das"],
        a: 2,
        w: "Endung *-chen* → immer **das**, auch bei Personen.",
      },
      {
        t: "luecke",
        f: "___ (Artikel) Möglichkeit gefällt mir.",
        a: ["die"],
        w: "*-keit* → **die**.",
      },
      {
        t: "luecke",
        f: "Plural von „das Haus“: die ___",
        a: ["häuser"],
        w: "Neutrum → oft **-er + Umlaut**: die **Häuser**.",
      },
      {
        t: "mc",
        f: "Wie heißt der Plural von „der Lehrer“?",
        o: ["die Lehrers", "die Lehrer", "die Lehreren"],
        a: 1,
        w: "Nomen auf *-er* bleiben im Plural meist **unverändert**: die Lehrer.",
      },
      {
        t: "mc",
        f: "Welcher Artikel? ___ Arbeitsplatz",
        o: ["der", "die", "das"],
        a: 0,
        w: "Komposita nehmen den Artikel vom **letzten** Wort: der Platz → **der** Arbeitsplatz.",
      },
    ],
  },

  {
    id: "trennbar",
    tier: 0,
    n: "A3",
    titel: "Trennbare Verben",
    unter: "aufstehen, einkaufen, anrufen",
    kern: "Das Präfix fliegt im Hauptsatz ans Satzende — und kehrt überall sonst zurück.",
    bloecke: [
      {
        t: "liste",
        h: "Trennbare Präfixe (betont)",
        items: [
          ["an-", "anrufen, ankommen, anfangen"],
          ["auf-", "aufstehen, aufhören, aufmachen"],
          ["aus-", "ausgehen, aussehen, ausfüllen"],
          ["ein-", "einkaufen, einladen, einsteigen"],
          ["mit-", "mitkommen, mitbringen, mitmachen"],
          ["ab-", "abfahren, abholen, abgeben"],
          ["zu-", "zumachen, zuhören, zunehmen"],
          ["vor-", "vorstellen, vorhaben, vorbereiten"],
          ["zurück-", "zurückkommen, zurückgeben"],
          ["weg-", "weggehen, wegfahren"],
          ["fern-", "fernsehen"],
          ["teil-", "teilnehmen"],
        ],
      },
      {
        t: "liste",
        h: "Untrennbare Präfixe (unbetont) — bleiben immer dran",
        items: [
          ["be-", "besuchen, bezahlen, bekommen"],
          ["ver-", "verstehen, verkaufen, vergessen"],
          ["er-", "erklären, erzählen, erreichen"],
          ["ent-", "entscheiden, entschuldigen"],
          ["emp-", "empfehlen, empfangen"],
          ["ge-", "gefallen, gehören, gewinnen"],
          ["zer-", "zerstören"],
          ["miss-", "missverstehen"],
        ],
      },
      {
        t: "tabelle",
        h: "Wo steht das Präfix?",
        kopf: ["Situation", "Beispiel (anrufen)"],
        zeilen: [
          ["Hauptsatz", "Ich **rufe** dich morgen **an**."],
          ["Nebensatz", "…, weil ich dich morgen **anrufe**."],
          ["mit Modalverb", "Ich muss dich morgen **anrufen**."],
          ["Perfekt", "Ich habe dich **angerufen**."],
          ["Infinitiv mit zu", "Ich vergesse, dich **anzurufen**."],
          ["Imperativ", "**Ruf** mich **an**!"],
        ],
        hinweis:
          "Das Präfix trennt sich nur im Hauptsatz und im Imperativ. In allen anderen Fällen bleibt das Verb zusammen.",
      },
      {
        t: "regel",
        h: "Der Hörtest",
        punkte: [
          "**Betonung entscheidet.** _**AN**rufen_ → betont auf dem Präfix → **trennbar**.",
          "_be**SU**chen_ → betont auf dem Stamm → **untrennbar**.",
          "Untrennbare Verben haben im Perfekt **kein ge-**: _besucht, verstanden, bekommen_.",
        ],
      },
    ],
    en: "The prefix separates in exactly two places: main clauses and imperatives. Everywhere else the verb stays whole.",
    fallen: [
      "Im **Nebensatz** bleibt das Verb zusammen: _..., weil ich früh **aufstehe**._ — nicht *„weil ich stehe früh auf“*.",
      "Perfekt: das *ge-* schiebt sich **in die Mitte**: **ein**ge**kauft**, **an**ge**rufen**.",
      "*zu* schiebt sich ebenfalls in die Mitte: **anzurufen**, nicht *zu anrufen*.",
    ],
    pruefung:
      "Hören Teil 1 (Ansagen: *Der Zug fährt ab*), Lesen Teil 5 (Anweisungen: *Füllen Sie das Formular aus*).",
    ue: [
      {
        t: "mc",
        f: "Ich ___ jeden Morgen um sechs Uhr ___.",
        o: ["aufstehe / —", "stehe / auf", "stehe auf / —"],
        a: 1,
        w: "Im Hauptsatz trennt sich das Präfix: *Ich **stehe** um sechs **auf**.*",
      },
      {
        t: "mc",
        f: "Ich bin müde, weil ich so früh ___.",
        o: ["stehe auf", "aufstehe", "auf stehe"],
        a: 1,
        w: "Im Nebensatz bleibt das Verb **zusammen**: *aufstehe*.",
      },
      {
        t: "luecke",
        f: "Gestern habe ich im Supermarkt ___ (einkaufen).",
        a: ["eingekauft"],
        w: "Perfekt: *ge-* rutscht in die Mitte → **eingekauft**.",
      },
      {
        t: "luecke",
        f: "Ich habe meine Freundin gestern ___ (besuchen).",
        a: ["besucht"],
        w: "*be-* ist untrennbar → **kein ge-**: *besucht*.",
      },
      {
        t: "mc",
        f: "Kannst du mich später ___?",
        o: ["an rufen", "anrufen", "rufst an"],
        a: 1,
        w: "Nach einem Modalverb steht der ganze Infinitiv: **anrufen**.",
      },
      {
        t: "satzbau",
        f: "Bau den Hauptsatz:",
        chips: ["ich", "kaufe", "heute", "im Supermarkt", "ein"],
        a: "ich kaufe heute im supermarkt ein",
        w: "Verb auf Position 2, Präfix ganz ans Ende.",
      },
    ],
  },

  {
    id: "possessiv",
    tier: 0,
    n: "A4",
    titel: "Possessivartikel",
    unter: "mein, dein, sein, ihr …",
    kern: "Wem gehört es? Das entscheidet den Stamm. Was ist das Nomen? Das entscheidet die Endung.",
    bloecke: [
      {
        t: "tabelle",
        h: "Die Stämme",
        kopf: ["Person", "Possessivartikel", "Beispiel"],
        zeilen: [
          ["ich", "mein-", "mein Auto"],
          ["du", "dein-", "dein Auto"],
          ["er / es", "sein-", "sein Auto"],
          ["sie (sg.)", "ihr-", "ihr Auto"],
          ["wir", "unser-", "unser Auto"],
          ["ihr", "euer- / eur-", "euer Auto / eure Wohnung"],
          ["sie (pl.)", "ihr-", "ihr Auto"],
          ["Sie (formell)", "Ihr-", "Ihr Auto"],
        ],
        hinweis:
          "euer verliert das e, sobald eine Endung kommt: euer Auto → eure Wohnung, euren Freund.",
      },
      {
        t: "tabelle",
        h: "Die Endungen — genau wie bei ein / kein",
        kopf: ["", "maskulin", "feminin", "neutral", "Plural"],
        zeilen: [
          ["Nominativ", "mein Bruder", "meine Schwester", "mein Kind", "meine Eltern"],
          ["Akkusativ", "meinen Bruder", "meine Schwester", "mein Kind", "meine Eltern"],
          ["Dativ", "meinem Bruder", "meiner Schwester", "meinem Kind", "meinen Eltern"],
          ["Genitiv", "meines Bruders", "meiner Schwester", "meines Kindes", "meiner Eltern"],
        ],
      },
      {
        t: "regel",
        h: "Die zwei Fragen",
        punkte: [
          "**Frage 1 — wem gehört es?** _Anna und **ihr** Bruder._ (Anna = sie → **ihr**) / _Max und **sein** Bruder._ (Max = er → **sein**)",
          "**Frage 2 — was ist das Nomen im Satz?** _Ich sehe **ihren** Bruder._ (Bruder = maskulin Akkusativ → **-en**)",
          "Die zwei Fragen sind **unabhängig**. Der Besitzer bestimmt den Stamm, das besessene Nomen bestimmt die Endung.",
        ],
      },
      {
        t: "regel",
        h: "ihr ist dreideutig",
        punkte: [
          "**ihr** = ihr (sie, Singular): _Anna und **ihr** Hund._",
          "**ihr** = ihr (sie, Plural): _Die Kinder und **ihre** Eltern._",
          "**Ihr** (groß) = Ihr (Sie, formell): _Ist das **Ihr** Mantel, Herr Schmidt?_",
          "Nur der Kontext — und die Großschreibung — unterscheiden sie.",
        ],
      },
    ],
    en: "Two independent decisions: whose (stem) and what (ending). Most learners get the stem right and the ending wrong.",
    fallen: [
      "**euer** → **eure**, **euren**, **eurem** — das zweite *e* fällt weg, sobald eine Endung kommt.",
      "*sein* gehört zu **er** und **es**, nicht zu *sie*. _Das Kind und **sein** Spielzeug._",
      "Die höfliche Form **Ihr** wird **großgeschrieben** — in einer formellen Mail ist das Pflicht.",
    ],
    pruefung:
      "Schreiben Aufgabe 3 (formelle Mail): *Vielen Dank für **Ihre** Nachricht.* Kleinschreibung ist dort ein echter Fehler.",
    ue: [
      {
        t: "mc",
        f: "Anna fährt mit ___ Bruder in den Urlaub.",
        o: ["ihrem", "ihren", "seinem"],
        a: 0,
        w: "Anna = *sie* → Stamm **ihr-**. *mit* + Dativ, *Bruder* maskulin → **ihrem**.",
      },
      {
        t: "luecke",
        f: "Max und ___ (sein) Schwester wohnen in Köln.",
        a: ["seine"],
        w: "Max = *er* → **sein-**. *Schwester* feminin Nominativ → **seine**.",
      },
      {
        t: "mc",
        f: "Habt ihr ___ Tickets dabei?",
        o: ["euer", "eure", "euren"],
        a: 1,
        w: "*euer* + Plural Akkusativ → das e fällt weg: **eure**.",
      },
      {
        t: "luecke",
        f: "Sehr geehrte Frau Meier, vielen Dank für ___ Nachricht. (formell)",
        a: ["ihre"],
        w: "Formelle Anrede → **Ihre** (großgeschrieben).",
      },
      {
        t: "mc",
        f: "Ich habe ___ Schlüssel verloren.",
        o: ["mein", "meinen", "meinem"],
        a: 1,
        w: "*Schlüssel* ist maskulin, *verlieren* + Akkusativ → **meinen**.",
      },
      {
        t: "satzbau",
        f: "Bau den Satz:",
        chips: ["ich", "habe", "meiner", "Schwester", "geholfen"],
        a: "ich habe meiner schwester geholfen",
        w: "*helfen* + Dativ, *Schwester* feminin → **meiner**.",
      },
    ],
  },

  {
    id: "imperativ",
    tier: 0,
    n: "A5",
    titel: "Imperativ",
    unter: "Komm! Kommt! Kommen Sie!",
    kern: "Drei Formen für drei Anreden. Die du-Form ist die einzige, die tricky ist.",
    bloecke: [
      {
        t: "tabelle",
        h: "Die drei Formen",
        kopf: ["Anrede", "Bildung", "Beispiel"],
        zeilen: [
          ["du", "Verbstamm, **ohne** Endung, **ohne** du", "**Komm!** / **Warte!** / **Hör** zu!"],
          ["ihr", "wie das Präsens, **ohne** ihr", "**Kommt!** / **Wartet!** / **Hört** zu!"],
          ["Sie", "Infinitiv + **Sie**", "**Kommen Sie!** / **Warten Sie!**"],
        ],
      },
      {
        t: "tabelle",
        h: "Vokalwechsel im Imperativ",
        kopf: ["Wechsel", "Infinitiv", "du-Imperativ", "Regel"],
        zeilen: [
          ["e → i", "sprechen", "**Sprich!**", "bleibt erhalten ✓"],
          ["e → i", "nehmen", "**Nimm!**", "bleibt erhalten ✓"],
          ["e → ie", "lesen", "**Lies!**", "bleibt erhalten ✓"],
          ["e → i", "geben", "**Gib!**", "bleibt erhalten ✓"],
          ["a → ä", "fahren", "**Fahr!**", "fällt weg ✗ (nicht *Fähr!*)"],
          ["a → ä", "schlafen", "**Schlaf!**", "fällt weg ✗"],
        ],
        hinweis:
          "Merke: e-Wechsel bleibt, a-Umlaut verschwindet. Das ist der einzige Trick beim Imperativ.",
      },
      {
        t: "liste",
        h: "Sonderformen",
        items: [
          ["sein", "**Sei** ruhig! / **Seid** ruhig! / **Seien Sie** ruhig!"],
          ["haben", "**Hab** keine Angst! / **Habt** … / **Haben Sie** …"],
          ["Stamm auf -t/-d", "**Arbeite!** / **Warte!** (ein e wird angehängt)"],
          ["trennbare Verben", "**Ruf** mich **an**! / **Steh** früher **auf**!"],
        ],
      },
      {
        t: "regel",
        h: "Höflicher klingen",
        punkte: [
          "**bitte** entschärft jeden Imperativ: _**Warte bitte** kurz!_",
          "**mal** macht ihn beiläufig: _**Guck mal!** / **Hör mal!**_",
          "Noch höflicher: gar kein Imperativ, sondern **Konjunktiv II** — _**Könnten Sie** mir bitte helfen?_ Das ist die Prüfungsform.",
        ],
      },
    ],
    en: "The du-imperative drops the -st and the pronoun. Sprich! not Sprichst du! — but a-umlauts (fahren) revert: Fahr!",
    fallen: [
      "Beim **du**-Imperativ steht **kein** *du*: _**Komm!**_, nicht *„Komm du!“*",
      "**Fahr!** — nicht *Fähr!*. Der a-Umlaut verschwindet im Imperativ.",
      "In der Prüfung ist ein direkter Imperativ gegenüber Fremden oft **zu direkt**. Nimm *Könnten Sie …?*",
    ],
    pruefung:
      "Lesen Teil 5 und Hören Teil 1 (Anweisungen, Durchsagen: *Steigen Sie bitte ein*). In Schreiben eher vermeiden — höflicher formulieren.",
    ue: [
      {
        t: "mc",
        f: "___ bitte lauter! (du + sprechen)",
        o: ["Sprech", "Sprich", "Sprichst"],
        a: 1,
        w: "e → i bleibt im Imperativ erhalten: **Sprich!**",
      },
      {
        t: "mc",
        f: "___ nicht so schnell! (du + fahren)",
        o: ["Fähr", "Fahr", "Fahrst"],
        a: 1,
        w: "Der a-Umlaut **verschwindet** im Imperativ: **Fahr!**",
      },
      {
        t: "luecke",
        f: "___ Sie bitte einen Moment! (warten, formell)",
        a: ["warten"],
        w: "Sie-Form = Infinitiv + Sie: **Warten Sie**.",
      },
      {
        t: "luecke",
        f: "___ bitte ruhig! (du + sein)",
        a: ["sei"],
        w: "*sein* ist unregelmäßig: **Sei!**",
      },
      {
        t: "mc",
        f: "___ mich morgen ___! (du + anrufen)",
        o: ["Ruf / an", "Anruf / —", "Rufst / an"],
        a: 0,
        w: "Trennbares Verb im Imperativ: **Ruf** mich **an!**",
      },
      {
        t: "mc",
        f: "Wie fragst du höflich einen Fremden nach dem Weg?",
        o: [
          "Sag mir den Weg zum Bahnhof!",
          "Könnten Sie mir bitte sagen, wie ich zum Bahnhof komme?",
        ],
        a: 1,
        w: "Bei Fremden nimm **Konjunktiv II**, nicht den Imperativ. Genau das wird in Sprechen bewertet.",
      },
    ],
  },

  {
    id: "zeitangaben",
    tier: 0,
    n: "A6",
    titel: "Zahlen, Uhrzeit & Datum",
    unter: "um, am, im — halb drei",
    kern: "Die Zahlen laufen rückwärts, „halb drei“ heißt 2:30, und am/im/um sind nicht austauschbar.",
    bloecke: [
      {
        t: "regel",
        h: "Zahlen laufen rückwärts",
        punkte: [
          "**21** = **einundzwanzig** — erst die Einer, dann die Zehner. Wörtlich: „eins-und-zwanzig“.",
          "**76** = sechsundsiebzig · **99** = neunundneunzig · **345** = dreihundertfünfundvierzig",
          "Das ist beim **Hören** die häufigste Fehlerquelle: Preise, Hausnummern, Telefonnummern.",
        ],
      },
      {
        t: "tabelle",
        h: "Uhrzeit — offiziell und umgangssprachlich",
        kopf: ["Uhr", "Offiziell (Bahn, Radio)", "Umgangssprachlich"],
        zeilen: [
          ["14:00", "vierzehn Uhr", "zwei"],
          ["14:15", "vierzehn Uhr fünfzehn", "**Viertel nach zwei**"],
          ["14:30", "vierzehn Uhr dreißig", "**halb drei**"],
          ["14:45", "vierzehn Uhr fünfundvierzig", "**Viertel vor drei**"],
          ["14:10", "vierzehn Uhr zehn", "zehn nach zwei"],
          ["14:50", "vierzehn Uhr fünfzig", "zehn vor drei"],
          ["14:25", "vierzehn Uhr fünfundzwanzig", "fünf vor halb drei"],
        ],
        hinweis:
          "halb drei = 2:30, nicht 3:30! Die Deutschen zählen zur nächsten vollen Stunde hin. Das ist der klassische Hörfehler.",
      },
      {
        t: "tabelle",
        h: "um, am, im — welche Präposition?",
        kopf: ["Präposition", "Wofür", "Beispiel"],
        zeilen: [
          ["**um**", "Uhrzeit", "um acht Uhr, um halb drei"],
          ["**am**", "Tage, Tageszeiten, Datum", "am Montag, am Abend, am 3. Mai"],
          ["**im**", "Monate, Jahreszeiten", "im Januar, im Sommer"],
          ["**in**", "Zeitraum in der Zukunft", "in zwei Wochen, in einem Jahr"],
          ["**von … bis**", "Zeitspanne", "von acht bis fünf"],
          ["**seit**", "Beginn in der Vergangenheit, dauert an", "seit drei Jahren"],
          ["**vor**", "vor einer Zeit", "vor zwei Tagen"],
          ["(nichts)", "nächste/letzte + Zeitwort", "nächste Woche, letzten Monat"],
        ],
        hinweis:
          "Ausnahme: in der Nacht (nicht am). Und: nächste Woche steht ohne Präposition.",
      },
      {
        t: "regel",
        h: "Datum — Ordnungszahlen",
        punkte: [
          "**1.–19.** → Endung **-te**: der ers**te**, drit**te** (unregelmäßig!), vier**te**, siebt**e** (unregelmäßig!)",
          "**ab 20.** → Endung **-ste**: der zwanzig**ste**, einunddreißig**ste**",
          "Frage: _**Der Wievielte** ist heute?_ → _Heute ist **der** 5. Mai. (der fünfte Mai)_",
          "Mit *am*: _Ich habe **am** 3. Mai Geburtstag. (am dritten Mai)_ — Achtung, Dativ: **-ten**.",
        ],
      },
    ],
    en: "Two things trip everyone up in Hören: numbers run backwards (einundzwanzig = 21) and halb drei means 2:30, not 3:30.",
    fallen: [
      "**halb drei** = **2:30**. Deutsche zählen vorwärts zur nächsten Stunde, nicht rückwärts von der letzten.",
      "**am** Montag, aber **im** Januar, aber **um** acht Uhr. Nicht austauschbar.",
      "Ordinalzahlen: **der dritte** und **der siebte** sind unregelmäßig (nicht *dreite*, *siebente*).",
    ],
    pruefung:
      "Hören Teil 1 lebt davon: Durchsagen mit Uhrzeiten, Gleisnummern, Preisen. Ein falsch gehörtes *halb drei* kostet direkt einen Punkt.",
    ue: [
      {
        t: "mc",
        f: "„Der Zug fährt um halb drei.“ Wann fährt er?",
        o: ["2:30", "3:30", "3:00"],
        a: 0,
        w: "**halb drei** = 2:30. Man zählt zur nächsten vollen Stunde hin.",
      },
      {
        t: "luecke",
        f: "Ich habe ___ Montag einen Termin.",
        a: ["am"],
        w: "Wochentage → **am**.",
      },
      {
        t: "luecke",
        f: "___ Sommer fahren wir immer ans Meer.",
        a: ["im"],
        w: "Jahreszeiten und Monate → **im**.",
      },
      {
        t: "mc",
        f: "Der Kurs beginnt ___ neun Uhr.",
        o: ["am", "im", "um"],
        a: 2,
        w: "Uhrzeiten → **um**.",
      },
      {
        t: "mc",
        f: "Wie schreibt man 47 aus?",
        o: ["vierzigsieben", "siebenundvierzig", "vierzigundsieben"],
        a: 1,
        w: "Erst die Einer, dann die Zehner: **siebenundvierzig**.",
      },
      {
        t: "luecke",
        f: "Ich habe am ___ (3.) Mai Geburtstag. (Wort ausschreiben)",
        a: ["dritten"],
        w: "*am* + Dativ → **am dritten Mai** (unregelmäßig: nicht *dreiten*).",
      },
    ],
  },

  {
    id: "fragen",
    tier: 0,
    n: "A7",
    titel: "Fragen",
    unter: "W-Fragen, Ja/Nein-Fragen, doch",
    kern: "W-Frage: Fragewort, dann Verb. Ja/Nein-Frage: Verb ganz nach vorne.",
    bloecke: [
      {
        t: "tabelle",
        h: "Die Fragewörter",
        kopf: ["Fragewort", "Fragt nach", "Beispiel"],
        zeilen: [
          ["wer / wen / wem", "Person (Nom. / Akk. / Dat.)", "Wer kommt? Wen siehst du? Wem hilfst du?"],
          ["was", "Sache", "Was machst du?"],
          ["wo", "Ort (wo?)", "Wo wohnst du?"],
          ["wohin", "Richtung (wohin?)", "Wohin fährst du?"],
          ["woher", "Herkunft", "Woher kommst du?"],
          ["wann", "Zeit", "Wann beginnt der Kurs?"],
          ["wie", "Art und Weise", "Wie geht es dir?"],
          ["wie lange / wie oft", "Dauer / Häufigkeit", "Wie lange bleibst du?"],
          ["wie viel / wie viele", "Menge (nicht zählbar / zählbar)", "Wie viel kostet das? Wie viele Leute kommen?"],
          ["warum / wieso / weshalb", "Grund", "Warum kommst du nicht?"],
          ["welch- (welcher/welche/welches)", "Auswahl aus bekannten Optionen", "Welche Wohnung nimmst du?"],
          ["was für ein-", "Art / Eigenschaft", "Was für eine Wohnung suchst du?"],
        ],
        hinweis:
          "wer wird dekliniert wie der: wer (Nom.), wen (Akk.), wem (Dat.). Das wird oft vergessen.",
      },
      {
        t: "tabelle",
        h: "Die drei Fragetypen",
        kopf: ["Typ", "Wortstellung", "Beispiel"],
        zeilen: [
          ["W-Frage", "W-Wort – Verb – Subjekt", "**Wann kommst du**?"],
          ["Ja/Nein-Frage", "Verb – Subjekt", "**Kommst du** morgen?"],
          ["indirekte Frage", "Nebensatz — Verb ans Ende", "Ich weiß nicht, **wann er kommt**."],
        ],
        hinweis:
          "Bei der indirekten Ja/Nein-Frage steht ob: Ich weiß nicht, ob er kommt.",
      },
      {
        t: "regel",
        h: "welcher oder was für ein?",
        punkte: [
          "**welch-** = **Auswahl** aus bekannten Möglichkeiten. _Hier sind drei Wohnungen. **Welche** nimmst du?_ Es wird wie *der/die/das* dekliniert.",
          "**was für ein-** = Frage nach der **Art / Eigenschaft**. _**Was für eine** Wohnung suchst du? — Eine helle mit Balkon._",
          "Das *ein* in *was für ein* richtet sich nach dem Nomen, nicht nach *für*: _**Was für einen** Wagen fährst du?_ (Akkusativ)",
        ],
      },
      {
        t: "regel",
        h: "doch — die vierte Antwort",
        punkte: [
          "Auf eine **verneinte Frage** antwortet man mit **doch**, wenn man widerspricht.",
          "_Kommst du **nicht** mit? — **Doch!** (= Ja, ich komme.)_ / _— **Nein.** (= Ich komme nicht.)_",
          "Ein *ja* wäre hier missverständlich. **doch** hat im Englischen keine Entsprechung — und wird in Hören genau deshalb gern geprüft.",
        ],
      },
    ],
    en: "'doch' is the answer English doesn't have: it contradicts a negative question. 'Kommst du nicht?' — 'Doch!' means yes, I am coming.",
    fallen: [
      "**wer** wird dekliniert: _**Wem** gehört das?_ (nicht *Wer gehört das?*)",
      "**wo** = Ort, **wohin** = Richtung. _**Wo** bist du?_ vs. _**Wohin** gehst du?_",
      "In der **indirekten Frage** steht das Verb **am Ende**: _Ich weiß nicht, wann er **kommt**._",
    ],
    pruefung:
      "Sprechen Teil 3 verlangt, dass du deinem Partner **Fragen stellst** — das wird explizit bewertet. Wer nicht fragt, verliert Punkte, auch wenn alles andere stimmt.",
    ue: [
      {
        t: "mc",
        f: "___ hast du das Buch gegeben?",
        o: ["Wer", "Wen", "Wem"],
        a: 2,
        w: "*geben* + Dativ (der Person) → **Wem**.",
      },
      {
        t: "mc",
        f: "___ fährst du im Urlaub? — Nach Italien.",
        o: ["Wo", "Wohin", "Woher"],
        a: 1,
        w: "Richtung → **Wohin**. (*Wo* wäre der Ort, *woher* die Herkunft.)",
      },
      {
        t: "luecke",
        f: "Ich weiß nicht, wann der Kurs ___ (beginnen). (indirekte Frage)",
        a: ["beginnt"],
        w: "Indirekte Frage = Nebensatz → Verb **ans Ende**: *beginnt*.",
      },
      {
        t: "luecke",
        f: "Ich weiß nicht, ___ er heute kommt. (indirekte Ja/Nein-Frage)",
        a: ["ob"],
        w: "Indirekte Ja/Nein-Frage → **ob**.",
      },
      {
        t: "mc",
        f: "„Magst du keinen Kaffee?“ — „___, ich trinke ihn sehr gern!“",
        o: ["Ja", "Doch", "Nein"],
        a: 1,
        w: "Verneinte Frage + Widerspruch → **Doch**.",
      },
      {
        t: "mc",
        f: "___ Wohnung suchst du? — Eine helle mit Balkon.",
        o: ["Welche", "Was für eine", "Wie viele"],
        a: 1,
        w: "Gefragt ist nach der **Art**, nicht nach einer Auswahl → **Was für eine**.",
      },
    ],
  },

  /* ══════════════ FUNDAMENT ══════════════ */
  {
    id: "hauptsatz",
    tier: 1,
    n: "01",
    titel: "Satzbau im Hauptsatz",
    unter: "Verb auf Position 2 — immer",
    kern: "Das konjugierte Verb steht auf Position 2. Was auf Position 1 steht, ist frei.",
    bloecke: [
      {
        t: "regel",
        h: "Die Grundregel",
        punkte: [
          "**Position 2** heißt: das zweite **Satzglied**, nicht das zweite Wort. _**Mein alter Freund aus Berlin** | **kommt** | morgen._ — „Mein alter Freund aus Berlin“ ist **ein** Satzglied.",
          "Steht auf Position 1 **nicht** das Subjekt, folgt das Subjekt **direkt nach dem Verb**. Das nennt man **Inversion**.",
          "**Satzklammer:** Ist das Verb zweiteilig (Perfekt, Modalverb, trennbares Verb, Futur, Passiv), steht der zweite Teil **ganz am Ende**. Alles andere steht dazwischen.",
        ],
      },
      {
        t: "tabelle",
        h: "Die Satzklammer",
        kopf: ["Position 1", "Verb (P2)", "Mittelfeld", "Verb-Ende"],
        zeilen: [
          ["Ich", "habe", "gestern einen Brief", "geschrieben."],
          ["Gestern", "habe", "ich einen Brief", "geschrieben."],
          ["Einen Brief", "habe", "ich gestern", "geschrieben."],
          ["Morgen", "muss", "ich sehr früh", "aufstehen."],
          ["Der Vertrag", "wird", "morgen", "unterschrieben."],
          ["—", "Kommst", "du morgen mit", "?"],
          ["Wann", "fängt", "der Kurs", "an?"],
        ],
        hinweis:
          "Ja/Nein-Frage: Verb auf Position 1. W-Frage: W-Wort auf Position 1, Verb auf Position 2.",
      },
      {
        t: "regel",
        h: "TeKaMoLo — die Reihenfolge im Mittelfeld",
        punkte: [
          "**Te**mporal (wann?) → **Ka**usal (warum?) → **Mo**dal (wie?) → **Lo**kal (wo/wohin?)",
          "_Ich fahre **morgen** (Te) **wegen der Prüfung** (Ka) **mit dem Zug** (Mo) **nach Berlin** (Lo)._",
          "Das ist keine eiserne Regel, aber ein sicherer Standard — und in der Prüfung fällt sie nie negativ auf.",
        ],
      },
      {
        t: "regel",
        h: "Objekte und Pronomen",
        punkte: [
          "**Zwei Nomen:** Dativ vor Akkusativ. _Ich gebe **dem Kind** (D) **das Buch** (A)._",
          "**Zwei Pronomen:** Akkusativ vor Dativ. _Ich gebe **es** (A) **ihm** (D)._",
          "**Gemischt:** Das **Pronomen kommt zuerst**. _Ich gebe **ihm** das Buch._ / _Ich gebe **es** dem Kind._",
          "Merksatz: **Pronomen sind ungeduldig** — sie drängeln nach vorne.",
        ],
      },
    ],
    en: "Everything else in German word order is a variation on this. If Position 2 isn't secure, every other rule collapses on top of it.",
    fallen: [
      "„**Gestern ich habe** gearbeitet“ ist falsch. Position 1 ist besetzt (*gestern*), also muss das Verb sofort folgen: „Gestern **habe ich** gearbeitet.“",
      "Ein Nebensatz am Satzanfang zählt als **Position 1**. Danach kommt sofort das Verb: _**Weil ich krank bin**, **bleibe** ich zu Hause._",
    ],
    pruefung:
      "Betrifft jede Zeile, die du in Schreiben produzierst, und jede Antwort in Sprechen. Es gibt keine Aufgabe, die das nicht prüft.",
    ue: [
      {
        t: "mc",
        f: "Nächste Woche ___ ich einen Deutschkurs.",
        o: ["ich beginne", "beginne ich", "beginnen ich"],
        a: 1,
        w: "*Nächste Woche* besetzt Position 1 → das Verb muss sofort folgen, dann das Subjekt: **beginne ich**.",
      },
      {
        t: "mc",
        f: "Wo steht das Subjekt hier: „Weil das Wetter schlecht war, ___ zu Hause.“",
        o: ["wir blieben", "blieben wir", "wir sind geblieben"],
        a: 1,
        w: "Der Nebensatz ist Position 1. Danach kommt das Verb, dann das Subjekt: **blieben wir**.",
      },
      {
        t: "luecke",
        f: "Ordne richtig: Ich gebe ___ (es / meinem Bruder). Zwei Wörter, richtige Reihenfolge.",
        a: ["es meinem bruder"],
        w: "Pronomen zuerst: **es meinem Bruder**.",
      },
      {
        t: "luecke",
        f: "Ordne richtig: Ich schenke ___ (ihm / es). Zwei Wörter.",
        a: ["es ihm"],
        w: "Zwei Pronomen → **Akkusativ vor Dativ**: *es ihm*.",
      },
      {
        t: "satzbau",
        f: "Bau den Satz nach TeKaMoLo:",
        chips: ["ich", "fahre", "morgen", "mit dem Bus", "zur Arbeit"],
        a: "ich fahre morgen mit dem Bus zur Arbeit",
        w: "Temporal (*morgen*) → Modal (*mit dem Bus*) → Lokal (*zur Arbeit*).",
      },
      {
        t: "satzbau",
        f: "Bau den Satz mit Satzklammer (Perfekt):",
        chips: ["gestern", "habe", "ich", "meine Hausaufgaben", "gemacht"],
        a: "gestern habe ich meine hausaufgaben gemacht",
        w: "*habe* auf Position 2, Partizip II schließt die Klammer am Ende.",
      },
    ],
  },

  {
    id: "nebensaetze",
    tier: 1,
    n: "02",
    titel: "Nebensätze",
    unter: "Verb ans Ende",
    kern: "Nach einer Nebensatz-Konjunktion wandert das konjugierte Verb ans Satzende.",
    bloecke: [
      {
        t: "tabelle",
        h: "Die B1-Konjunktionen",
        kopf: ["Konjunktion", "Bedeutung", "Beispiel"],
        zeilen: [
          ["weil / da", "Grund", "Ich bleibe zu Hause, weil ich krank bin."],
          ["dass", "Inhalt", "Ich hoffe, dass du kommst."],
          ["ob", "indirekte Ja/Nein-Frage", "Ich weiß nicht, ob er kommt."],
          ["wenn", "Bedingung / wiederholt", "Wenn es regnet, bleibe ich zu Hause."],
          ["als", "einmalig, Vergangenheit", "Als ich Kind war, wohnte ich in Rom."],
          ["obwohl", "Gegensatz", "Obwohl es regnet, gehe ich raus."],
          ["damit", "Ziel", "Ich spare, damit wir reisen können."],
          ["während", "Gleichzeitigkeit", "Während ich koche, deckt er den Tisch."],
          ["bevor", "davor", "Bevor ich gehe, rufe ich an."],
          ["nachdem", "danach", "Nachdem ich gegessen hatte, ging ich."],
          ["seitdem", "seit wann", "Seitdem ich hier wohne, bin ich glücklich."],
          ["falls", "wenn (Bedingung)", "Falls du Zeit hast, komm vorbei."],
          ["sobald", "sofort danach", "Sobald ich ankomme, melde ich mich."],
          ["solange", "Zeitraum", "Solange es regnet, bleiben wir hier."],
          ["sodass", "Folge", "Er sprach leise, sodass ich nichts verstand."],
        ],
      },
      {
        t: "regel",
        h: "Was am Ende steht",
        punkte: [
          "**Einfaches Verb:** _..., weil ich müde **bin**._",
          "**Trennbares Verb:** bleibt zusammen. _..., weil ich früh **aufstehe**._",
          "**Modalverb:** Infinitiv + Modalverb. _..., weil ich arbeiten **muss**._",
          "**Perfekt:** Partizip + *haben/sein*. _..., weil ich geschlafen **habe**._",
          "**Perfekt + Modalverb:** doppelter Infinitiv, *haben* springt **davor**. _..., weil ich **hat** arbeiten müssen._ → korrekt: _..., weil ich **habe** arbeiten **müssen**._",
        ],
      },
      {
        t: "regel",
        h: "wenn oder als?",
        punkte: [
          "**als** = **einmal** in der **Vergangenheit**. _**Als** ich 18 wurde, zog ich aus._",
          "**wenn** = **jedes Mal** (Vergangenheit oder Gegenwart) oder eine **Bedingung**. _Immer **wenn** ich sie sah, lachte sie._ / _**Wenn** du willst, helfe ich._",
          "Fauststregel: einmalig + Vergangenheit → immer **als**.",
        ],
      },
      {
        t: "regel",
        h: "Nebensatz zuerst",
        punkte: [
          "Steht der Nebensatz **vorne**, ist er **Position 1** — dann folgt sofort das Verb des Hauptsatzes.",
          "_**Weil ich krank bin**, **bleibe** ich zu Hause._",
          "Merke die Kollision in der Mitte: **…bin, bleibe…** — zwei Verben nebeneinander, getrennt durch das Komma. Das ist ein gutes Kontrollzeichen.",
        ],
      },
    ],
    en: "The most-tested structure at B1, and the one that most visibly separates A2 from B1 in the Sprechen exam.",
    fallen: [
      "**weil** schickt das Verb ans Ende, **denn** nicht. _..., weil ich müde **bin**._ / _..., denn ich **bin** müde._",
      "Bei doppeltem Infinitiv (Perfekt + Modalverb) steht *haben* **vor** den beiden Infinitiven, nicht dahinter.",
    ],
    pruefung:
      "Schreiben: jede Begründung braucht einen Nebensatz. Sprechen Teil 3: Rückfragen und Kommentare hängen an *dass* und *ob*.",
    ue: [
      {
        t: "mc",
        f: "Ich komme später, weil ich noch zum Arzt ___.",
        o: ["muss gehen", "gehen muss", "gehe müssen"],
        a: 1,
        w: "Im Nebensatz: Infinitiv + Modalverb am Ende → **gehen muss**.",
      },
      {
        t: "mc",
        f: "___ ich klein war, hatten wir einen Hund.",
        o: ["Wenn", "Als", "Ob"],
        a: 1,
        w: "Einmaliger Zeitraum in der Vergangenheit → **als**.",
      },
      {
        t: "luecke",
        f: "Meine Vermieterin sagt, dass die Heizung morgen repariert ___.",
        a: ["wird"],
        w: "Passiv im Nebensatz: das konjugierte *wird* geht ans Ende.",
      },
      {
        t: "luecke",
        f: "Ich weiß noch nicht, ob der Kurs am Montag ___ (stattfinden).",
        a: ["stattfindet"],
        w: "Trennbares Verb bleibt im Nebensatz zusammen: **stattfindet**.",
      },
      {
        t: "mc",
        f: "Obwohl das Wetter schlecht ___, sind wir spazieren gegangen.",
        o: ["war", "ist gewesen war", "wäre"],
        a: 0,
        w: "*obwohl* → Verb ans Ende: *schlecht war*.",
      },
      {
        t: "satzbau",
        f: "Bau den Nebensatz: „Ich konnte nicht kommen, …“",
        chips: ["weil", "ich", "meinen Zug", "verpasst", "habe"],
        a: "weil ich meinen zug verpasst habe",
        w: "Perfekt im Nebensatz: Partizip II, dann *habe* ganz am Ende.",
      },
      {
        t: "satzbau",
        f: "Nebensatz zuerst — bau den ganzen Satz:",
        chips: ["wenn", "ich", "Zeit", "habe,", "rufe", "ich", "dich", "an"],
        a: "wenn ich zeit habe, rufe ich dich an",
        w: "Der Nebensatz ist Position 1 → danach sofort das Verb *rufe*, dann das Subjekt.",
      },
    ],
  },

  {
    id: "konnektoren",
    tier: 1,
    n: "03",
    titel: "Konnektoren",
    unter: "weil / denn / deshalb / obwohl / trotzdem",
    kern: "Gleiche Bedeutung, drei völlig verschiedene Wortstellungen. Das ist der ganze Test.",
    bloecke: [
      {
        t: "tabelle",
        h: "Drei Bautypen",
        kopf: ["Typ", "Wörter", "Wortstellung"],
        zeilen: [
          [
            "Position 0",
            "und, aber, oder, denn, sondern",
            "danach ganz normaler Hauptsatz: Subjekt – Verb",
          ],
          [
            "Position 1 (Adverb)",
            "deshalb, deswegen, darum, daher, trotzdem, dann, außerdem, sonst, sowieso",
            "besetzt Position 1 → Verb – Subjekt (Inversion)",
          ],
          [
            "Nebensatz",
            "weil, obwohl, wenn, dass, damit, …",
            "Verb ans Ende",
          ],
        ],
      },
      {
        t: "bsp",
        h: "Ein Gedanke, drei Bauformen",
        paare: [
          ["Ich bleibe zu Hause, **weil** ich krank **bin**.", "Nebensatz — Verb ans Ende"],
          ["Ich bleibe zu Hause, **denn** ich **bin** krank.", "Position 0 — normale Stellung"],
          ["Ich bin krank, **deshalb bleibe ich** zu Hause.", "Adverb — Inversion"],
          ["**Obwohl** ich krank **bin**, gehe ich zur Arbeit.", "Gegensatz als Nebensatz"],
          ["Ich bin krank. **Trotzdem gehe ich** zur Arbeit.", "Gegensatz als Adverb"],
        ],
      },
      {
        t: "liste",
        h: "Zweiteilige Konnektoren (B1-Niveau)",
        items: [
          ["entweder … oder", "Entweder wir fahren, oder wir bleiben."],
          ["weder … noch", "Ich habe weder Zeit noch Geld."],
          ["nicht nur … sondern auch", "Er spricht nicht nur Deutsch, sondern auch Spanisch."],
          ["sowohl … als auch", "Sowohl die Miete als auch die Nebenkosten sind gestiegen."],
          ["zwar … aber", "Die Wohnung ist zwar klein, aber sehr hell."],
          ["je … desto", "Je mehr ich übe, desto besser werde ich."],
          ["einerseits … andererseits", "Einerseits ist es teuer, andererseits sehr bequem."],
        ],
      },
      {
        t: "regel",
        h: "aber vs. sondern",
        punkte: [
          "**sondern** braucht **vorher eine Verneinung** und **korrigiert** sie. _Er kommt **nicht** heute, **sondern** morgen._",
          "**aber** schränkt nur ein. _Die Wohnung ist klein, **aber** günstig._",
        ],
      },
    ],
    en: "German has a 'because' for every syntactic slot. Learn which slot each word occupies and the meaning takes care of itself.",
    fallen: [
      "**trotzdem** ist **kein** *obwohl*. _**Obwohl** es regnet, gehe ich._ = _Es regnet. **Trotzdem gehe ich**._",
      "**deshalb** ist keine Konjunktion — es verlangt Inversion. Nicht *„deshalb ich gehe“*, sondern *„deshalb **gehe ich**“*.",
    ],
    pruefung:
      "Lesen Teil 4 (Meinungstexte) lebt von diesen Wörtern. In Schreiben zeigen sie, dass du Argumente verbinden kannst — das steht direkt in den Bewertungskriterien.",
    ue: [
      {
        t: "mc",
        f: "Ich nehme das Fahrrad, denn ___ kaputt.",
        o: ["mein Auto ist", "ist mein Auto", "mein Auto kaputt ist"],
        a: 0,
        w: "Nach *denn* folgt ein normaler Hauptsatz: **mein Auto ist kaputt**.",
      },
      {
        t: "mc",
        f: "Die Miete ist hoch. Deshalb ___ eine kleinere Wohnung.",
        o: ["ich suche", "suche ich", "ich zu suchen"],
        a: 1,
        w: "*Deshalb* steht auf Position 1 → Inversion: **suche ich**.",
      },
      {
        t: "luecke",
        f: "Er hat wenig Erfahrung. ___ (obwohl / trotzdem) hat er die Stelle bekommen.",
        a: ["trotzdem"],
        w: "Zwei Hauptsätze → das Adverb **trotzdem**.",
      },
      {
        t: "luecke",
        f: "___ (obwohl / trotzdem) er wenig Erfahrung hat, hat er die Stelle bekommen.",
        a: ["obwohl"],
        w: "Das Verb *hat* steht am Ende → Nebensatz → **obwohl**.",
      },
      {
        t: "mc",
        f: "Er kommt nicht am Montag, ___ am Dienstag.",
        o: ["aber", "sondern", "denn"],
        a: 1,
        w: "Vorher steht eine Verneinung, die korrigiert wird → **sondern**.",
      },
      {
        t: "mc",
        f: "___ die Wohnung teuer ist, nehme ich sie — sie ist perfekt.",
        o: ["Trotzdem", "Deshalb", "Obwohl"],
        a: 2,
        w: "*ist* steht am Ende → Nebensatz → **Obwohl**.",
      },
      {
        t: "satzbau",
        f: "Bau den Satz mit „deshalb“:",
        chips: ["deshalb", "fahre", "ich", "lieber", "mit dem Zug"],
        a: "deshalb fahre ich lieber mit dem zug",
        w: "Adverb auf Position 1 → Verb auf Position 2 → Subjekt.",
      },
    ],
  },

  {
    id: "kasus",
    tier: 1,
    n: "04",
    titel: "Kasus, Artikel & Pronomen",
    unter: "Nominativ, Akkusativ, Dativ, Genitiv",
    kern: "Der Kasus kommt vom Verb oder von der Präposition — nie von der Bedeutung.",
    bloecke: [
      {
        t: "tabelle",
        h: "Bestimmter Artikel",
        kopf: ["", "maskulin", "feminin", "neutral", "Plural"],
        zeilen: [
          ["Nominativ", "der", "die", "das", "die"],
          ["Akkusativ", "den", "die", "das", "die"],
          ["Dativ", "dem", "der", "dem", "den + -n"],
          ["Genitiv", "des + -(e)s", "der", "des + -(e)s", "der"],
        ],
        hinweis:
          "Im Dativ Plural bekommt das Nomen ein zusätzliches -n: mit den Kinder**n**, mit den Freund**en**.",
      },
      {
        t: "tabelle",
        h: "Unbestimmter Artikel / kein / mein",
        kopf: ["", "maskulin", "feminin", "neutral", "Plural"],
        zeilen: [
          ["Nominativ", "ein", "eine", "ein", "keine / meine"],
          ["Akkusativ", "einen", "eine", "ein", "keine / meine"],
          ["Dativ", "einem", "einer", "einem", "keinen / meinen"],
          ["Genitiv", "eines", "einer", "eines", "keiner / meiner"],
        ],
        hinweis:
          "kein-, mein-, dein-, sein-, ihr-, unser-, euer- folgen exakt diesem Muster.",
      },
      {
        t: "tabelle",
        h: "Personalpronomen",
        kopf: ["Nominativ", "Akkusativ", "Dativ"],
        zeilen: [
          ["ich", "mich", "mir"],
          ["du", "dich", "dir"],
          ["er", "ihn", "ihm"],
          ["sie", "sie", "ihr"],
          ["es", "es", "ihm"],
          ["wir", "uns", "uns"],
          ["ihr", "euch", "euch"],
          ["sie / Sie", "sie / Sie", "ihnen / Ihnen"],
        ],
      },
      {
        t: "liste",
        h: "Verben mit Dativ — auswendig lernen",
        items: [
          ["helfen", "Ich helfe dir."],
          ["danken", "Ich danke Ihnen."],
          ["gefallen", "Die Wohnung gefällt mir."],
          ["gehören", "Das Buch gehört meinem Bruder."],
          ["passen", "Der Termin passt mir nicht."],
          ["schmecken", "Das Essen schmeckt uns."],
          ["antworten", "Er antwortet mir nicht."],
          ["folgen", "Folgen Sie mir bitte."],
          ["gratulieren", "Ich gratuliere dir!"],
          ["zuhören", "Hör mir zu!"],
          ["glauben", "Ich glaube dir."],
          ["fehlen", "Du fehlst mir."],
          ["raten", "Ich rate dir, früher zu gehen."],
          ["begegnen", "Ich bin ihm gestern begegnet."],
        ],
      },
      {
        t: "regel",
        h: "n-Deklination (die „schwachen“ Nomen)",
        punkte: [
          "Eine kleine Gruppe **maskuliner** Nomen bekommt in **allen Fällen außer Nominativ** ein **-n / -en**.",
          "_der Student → den Student**en**, dem Student**en**_ · ebenso: **Kollege, Kunde, Junge, Mensch, Nachbar, Herr, Praktikant, Polizist, Journalist, Tourist, Experte, Name**.",
          "_Ich habe mit meinem **Kollegen** gesprochen._ / _Kennst du diesen **Herrn**?_",
        ],
      },
    ],
    en: "Cases are the load-bearing wall. Adjective endings, relative pronouns, prepositions and reflexives all sit on top of this table — learning it once pays for itself four times.",
    fallen: [
      "*helfen, danken, gefallen* nehmen **Dativ**, obwohl sie im Englischen ein direktes Objekt haben. Nicht *„Ich helfe dich“*.",
      "Dativ Plural: das **-n** am Nomen wird ständig vergessen. _mit den Kollegen, in den Häusern._",
    ],
    pruefung:
      "Wird nie direkt gefragt — aber jeder Fehler hier ist in Schreiben sichtbar und kostet Punkte in der Kategorie „Korrektheit“.",
    ue: [
      {
        t: "mc",
        f: "Kannst du ___ bitte helfen?",
        o: ["mich", "mir", "ich"],
        a: 1,
        w: "*helfen* + **Dativ** → *mir*.",
      },
      {
        t: "luecke",
        f: "Ich habe ___ (mein Kollege) das Dokument geschickt. (Dativ)",
        a: ["meinem kollegen"],
        w: "Dativ + n-Deklination: **meinem Kollegen**.",
      },
      {
        t: "mc",
        f: "Die neue Wohnung gefällt ___ sehr gut.",
        o: ["uns", "unser", "wir"],
        a: 0,
        w: "*gefallen* + Dativ → **uns**.",
      },
      {
        t: "luecke",
        f: "Ich fahre mit ___ (die Kinder) in den Urlaub. (Dativ Plural)",
        a: ["den kindern"],
        w: "Dativ Plural: Artikel *den* **und** ein -n am Nomen: **den Kindern**.",
      },
      {
        t: "mc",
        f: "Ich habe ___ Termin beim Arzt.",
        o: ["ein", "einen", "einem"],
        a: 1,
        w: "*haben* + Akkusativ, maskulin → **einen**.",
      },
      {
        t: "mc",
        f: "Kennst du diesen ___? (Herr)",
        o: ["Herr", "Herrn", "Herres"],
        a: 1,
        w: "n-Deklination: im Akkusativ **Herrn**.",
      },
      {
        t: "satzbau",
        f: "Bau den Satz (Dativ vor Akkusativ):",
        chips: ["ich", "zeige", "dem Kunden", "die Wohnung"],
        a: "ich zeige dem kunden die wohnung",
        w: "Zwei Nomen → **Dativ vor Akkusativ**.",
      },
    ],
  },

  {
    id: "adjektive",
    tier: 1,
    n: "05",
    titel: "Adjektivdeklination",
    unter: "der gute / ein guter / guter",
    kern: "Zeigt der Artikel das Geschlecht? Wenn ja, wird das Adjektiv schwach. Wenn nein, muss das Adjektiv einspringen.",
    bloecke: [
      {
        t: "tabelle",
        h: "① Nach bestimmtem Artikel (der, die, das, dieser, jeder, welcher, alle)",
        kopf: ["", "maskulin", "feminin", "neutral", "Plural"],
        zeilen: [
          ["Nom.", "der gute Wein", "die gute Idee", "das gute Bier", "die guten Weine"],
          ["Akk.", "den guten Wein", "die gute Idee", "das gute Bier", "die guten Weine"],
          ["Dat.", "dem guten Wein", "der guten Idee", "dem guten Bier", "den guten Weinen"],
          ["Gen.", "des guten Weines", "der guten Idee", "des guten Bieres", "der guten Weine"],
        ],
        hinweis:
          "Nur zwei Endungen existieren hier: -e und -en. Die -e steht nur in fünf Feldern (Nom. Sg. alle drei + Akk. fem. + Akk. neutr.) — überall sonst -en.",
      },
      {
        t: "tabelle",
        h: "② Nach unbestimmtem Artikel (ein, kein, mein, dein …)",
        kopf: ["", "maskulin", "feminin", "neutral", "Plural"],
        zeilen: [
          ["Nom.", "ein guter Wein", "eine gute Idee", "ein gutes Bier", "keine guten Weine"],
          ["Akk.", "einen guten Wein", "eine gute Idee", "ein gutes Bier", "keine guten Weine"],
          ["Dat.", "einem guten Wein", "einer guten Idee", "einem guten Bier", "keinen guten Weinen"],
          ["Gen.", "eines guten Weines", "einer guten Idee", "eines guten Bieres", "keiner guten Weine"],
        ],
        hinweis:
          "Drei Felder weichen von Tabelle ① ab: ein gut**er** (mask. Nom.), ein gut**es** (neutr. Nom.), ein gut**es** (neutr. Akk.). Genau dort zeigt „ein“ das Geschlecht nicht — also übernimmt das Adjektiv.",
      },
      {
        t: "tabelle",
        h: "③ Ohne Artikel (Nullartikel)",
        kopf: ["", "maskulin", "feminin", "neutral", "Plural"],
        zeilen: [
          ["Nom.", "guter Wein", "gute Milch", "kaltes Wasser", "gute Weine"],
          ["Akk.", "guten Wein", "gute Milch", "kaltes Wasser", "gute Weine"],
          ["Dat.", "gutem Wein", "guter Milch", "kaltem Wasser", "guten Weinen"],
          ["Gen.", "guten Weines", "guter Milch", "guten Wassers", "guter Weine"],
        ],
        hinweis:
          "Hier übernimmt das Adjektiv einfach die Endung des bestimmten Artikels: de**r** → gute**r**, da**s** → kalte**s**, de**m** → gute**m**.",
      },
      {
        t: "regel",
        h: "Der Trick, wenn du in der Prüfung zögerst",
        punkte: [
          "Frage dich: **Sieht man am Artikel, welches Geschlecht und welcher Kasus?**",
          "**Ja** (der, die, das, den, dem…) → Adjektiv nimmt **-e** oder **-en**. Im Zweifel **-en**, das ist statistisch fast immer richtig.",
          "**Nein** (ein, kein Artikel) → das Adjektiv **muss** das Signal tragen: **-er, -es, -e, -em, -en**.",
        ],
      },
      {
        t: "liste",
        h: "Partizipien als Adjektive",
        items: [
          ["Partizip I (-end) = aktiv, gleichzeitig", "das **weinende** Kind (= das Kind weint)"],
          ["Partizip II = passiv, abgeschlossen", "das **gekochte** Ei (= das Ei wurde gekocht)"],
          ["dekliniert wie jedes Adjektiv", "mit dem **reparierten** Auto"],
        ],
      },
    ],
    en: "Nobody enjoys these tables — but this is the single most visible marker in Schreiben. Correct endings read as control; wrong ones read as A2.",
    fallen: [
      "Nach **alle**, **diese**, **jede**, **welche** gilt Tabelle ① (wie *der/die/das*), nicht Tabelle ②.",
      "Nach **viele, einige, mehrere, wenige** im Plural gilt Tabelle ③: _viele **junge** Leute_, _mit mehreren **guten** Freunden_.",
      "**etwas / nichts / viel / wenig** + Adjektiv → großgeschrieben und mit **-es**: _etwas **Neues**, nichts **Besonderes**_.",
    ],
    pruefung:
      "Direkt in der Bewertungskategorie „Korrektheit“ des Moduls SCHREIBEN. Auch in Lesen Teil 2, wo Endungen Bedeutungsunterschiede tragen.",
    ue: [
      {
        t: "luecke",
        f: "Ich suche eine ___ (günstig) Wohnung in der Nähe vom Zentrum.",
        a: ["günstige"],
        w: "*eine* zeigt Femininum → schwache Endung **-e**.",
      },
      {
        t: "luecke",
        f: "Er ist ein sehr ___ (zuverlässig) Kollege.",
        a: ["zuverlässiger"],
        w: "*ein* zeigt Maskulinum **nicht** → das Adjektiv springt ein: **-er**.",
      },
      {
        t: "mc",
        f: "Wir wohnen in einem ___ Haus am Stadtrand.",
        o: ["altes", "alten", "alter"],
        a: 1,
        w: "Dativ nach *einem* → **-en**.",
      },
      {
        t: "mc",
        f: "___ Wasser ist gut für die Gesundheit.",
        o: ["Frisches", "Frische", "Frischer"],
        a: 0,
        w: "Nullartikel, Neutrum → das Adjektiv nimmt die Artikelendung: **-es** (wie *das*).",
      },
      {
        t: "luecke",
        f: "Ich habe mit meinem ___ (alt) Chef telefoniert.",
        a: ["alten"],
        w: "Dativ nach *meinem* → **-en**.",
      },
      {
        t: "luecke",
        f: "Auf der Party waren viele ___ (interessant) Leute.",
        a: ["interessante"],
        w: "Nach *viele* gilt der Nullartikel-Typ → Plural Nominativ/Akkusativ: **-e**.",
      },
      {
        t: "mc",
        f: "Ich möchte etwas ___ probieren.",
        o: ["Neues", "neue", "Neuen"],
        a: 0,
        w: "*etwas* + Adjektiv → großgeschrieben, Endung **-es**: **etwas Neues**.",
      },
      {
        t: "satzbau",
        f: "Bau den Satz:",
        chips: ["ich", "habe", "einen", "interessanten", "Artikel", "gelesen"],
        a: "ich habe einen interessanten artikel gelesen",
        w: "Akkusativ maskulin nach *einen* → **-en**.",
      },
    ],
  },

  {
    id: "praepositionen",
    tier: 1,
    n: "06",
    titel: "Präpositionen",
    unter: "Kasus & Wechselpräpositionen",
    kern: "Jede Präposition regiert einen festen Kasus. Neun davon regieren zwei — und dann entscheidet Bewegung.",
    bloecke: [
      {
        t: "tabelle",
        h: "Feste Präpositionen",
        kopf: ["Kasus", "Präpositionen", "Beispiel"],
        zeilen: [
          [
            "Akkusativ",
            "für, um, durch, gegen, ohne, bis, entlang",
            "Ich kaufe es für meinen Bruder.",
          ],
          [
            "Dativ",
            "aus, außer, bei, mit, nach, seit, von, zu, gegenüber, ab",
            "Ich wohne bei meiner Tante.",
          ],
          [
            "Genitiv",
            "wegen, während, trotz, statt, innerhalb, außerhalb",
            "Wegen des Streiks fiel der Zug aus.",
          ],
        ],
        hinweis:
          "Eselsbrücke Akkusativ: FUDGOB — Für, Um, Durch, Gegen, Ohne, Bis.",
      },
      {
        t: "tabelle",
        h: "Wechselpräpositionen — die neun",
        kopf: ["Präposition", "Wohin? → Akkusativ", "Wo? → Dativ"],
        zeilen: [
          ["in", "Ich gehe in den Park.", "Ich bin im Park."],
          ["an", "Ich hänge es an die Wand.", "Es hängt an der Wand."],
          ["auf", "Ich lege es auf den Tisch.", "Es liegt auf dem Tisch."],
          ["über", "Ich hänge die Lampe über den Tisch.", "Die Lampe hängt über dem Tisch."],
          ["unter", "Die Katze läuft unter das Bett.", "Die Katze schläft unter dem Bett."],
          ["vor", "Ich stelle das Auto vor das Haus.", "Das Auto steht vor dem Haus."],
          ["hinter", "Er geht hinter das Haus.", "Er wartet hinter dem Haus."],
          ["neben", "Setz dich neben mich.", "Er sitzt neben mir."],
          ["zwischen", "Ich stelle es zwischen die Bücher.", "Es steht zwischen den Büchern."],
        ],
      },
      {
        t: "liste",
        h: "Das Verb verrät den Kasus",
        items: [
          ["Bewegung → Akkusativ", "stellen, legen, hängen, setzen, gehen, fahren, kommen"],
          ["Position → Dativ", "stehen, liegen, hängen, sitzen, sein, bleiben, wohnen"],
        ],
      },
      {
        t: "liste",
        h: "Verschmelzungen — im Alltag Pflicht",
        items: [
          ["in dem → **im**", "Ich bin im Büro."],
          ["in das → **ins**", "Ich gehe ins Büro."],
          ["an dem → **am**", "Am Montag habe ich frei."],
          ["an das → **ans**", "Wir fahren ans Meer."],
          ["zu dem → **zum**", "Ich gehe zum Arzt."],
          ["zu der → **zur**", "Ich fahre zur Arbeit."],
          ["bei dem → **beim**", "Beim Essen spricht man nicht."],
          ["von dem → **vom**", "Ich komme vom Bahnhof."],
          ["auf das → **aufs**", "Er geht aufs Dach."],
        ],
      },
      {
        t: "regel",
        h: "nach / zu / in — wohin genau?",
        punkte: [
          "**nach** + Städte, Länder ohne Artikel, Himmelsrichtungen: _nach München, nach Italien, nach Hause_",
          "**in** + Länder **mit** Artikel, Gebäude: _in die Schweiz, in die Türkei, in die Stadt, ins Kino_",
          "**zu** + Personen und Institutionen: _zum Arzt, zu meiner Freundin, zur Post_",
          "Achtung: _**nach** Hause_ (wohin) vs. _**zu** Hause_ (wo).",
        ],
      },
    ],
    en: "The two-way preposition test is one question: is something moving to a new place, or is it already sitting somewhere?",
    fallen: [
      "*hängen* gibt es zweimal: _Ich hänge das Bild **an die** Wand_ (Akk., Bewegung) — _Das Bild hängt **an der** Wand_ (Dat., Position).",
      "**seit** + Dativ und immer mit **Präsens**: _Ich lerne **seit einem Jahr** Deutsch._ (nicht *lernte*).",
      "**wegen** + Genitiv in der Schriftsprache. Im Alltag hört man Dativ, aber in Schreiben besser Genitiv.",
    ],
    pruefung:
      "Lesen Teil 3 und Teil 5 (Anzeigen, Regeln) hängen an Präpositionen. In Schreiben sind sie in jedem zweiten Satz.",
    ue: [
      {
        t: "mc",
        f: "Ich stelle die Flaschen ___ Kühlschrank.",
        o: ["in dem", "in den", "in der"],
        a: 1,
        w: "*stellen* = Bewegung, wohin? → Akkusativ: **in den**.",
      },
      {
        t: "mc",
        f: "Die Milch steht ___ Kühlschrank.",
        o: ["im", "in den", "in die"],
        a: 0,
        w: "*stehen* = Position, wo? → Dativ: **im** (= in dem).",
      },
      {
        t: "luecke",
        f: "Wegen ___ (das schlechte Wetter) fiel der Ausflug aus. (Genitiv)",
        a: ["des schlechten wetters"],
        w: "*wegen* + Genitiv: **des schlechten Wetters**.",
      },
      {
        t: "luecke",
        f: "Seit ___ (ein Jahr) lerne ich Deutsch.",
        a: ["einem jahr"],
        w: "*seit* + Dativ: **einem Jahr**.",
      },
      {
        t: "mc",
        f: "Nächsten Sommer fahren wir ___ Schweiz.",
        o: ["nach", "in die", "zu der"],
        a: 1,
        w: "Länder **mit Artikel** brauchen *in*: **in die Schweiz**.",
      },
      {
        t: "mc",
        f: "Ich muss noch schnell ___ Arzt.",
        o: ["nach dem", "in den", "zum"],
        a: 2,
        w: "Institutionen und Personen → *zu*: **zum Arzt**.",
      },
      {
        t: "satzbau",
        f: "Bau den Satz (wohin?):",
        chips: ["ich", "lege", "das Buch", "auf den Tisch"],
        a: "ich lege das buch auf den tisch",
        w: "*legen* = Bewegung → Akkusativ: *auf den Tisch*.",
      },
      {
        t: "satzbau",
        f: "Bau den Satz (wo?):",
        chips: ["das Buch", "liegt", "auf dem Tisch"],
        a: "das buch liegt auf dem tisch",
        w: "*liegen* = Position → Dativ: *auf dem Tisch*.",
      },
    ],
  },

  /* ══════════════ KERN ══════════════ */
  {
    id: "konjunktiv2",
    tier: 2,
    n: "07",
    titel: "Konjunktiv II",
    unter: "würde, hätte, wäre, könnte",
    kern: "Höflichkeit, Vorschläge, Irreales. Der schnellste Weg, in Sprechen nach B1 zu klingen.",
    bloecke: [
      {
        t: "tabelle",
        h: "Die Formen, die du wirklich brauchst",
        kopf: ["Verb", "Konjunktiv II", "Beispiel"],
        zeilen: [
          ["sein", "wäre", "Das wäre super."],
          ["haben", "hätte", "Ich hätte gern einen Kaffee."],
          ["werden", "würde", "Ich würde gern mitkommen."],
          ["können", "könnte", "Könnten Sie mir helfen?"],
          ["müssen", "müsste", "Ich müsste eigentlich lernen."],
          ["sollen", "sollte", "Du solltest mehr schlafen."],
          ["dürfen", "dürfte", "Dürfte ich Sie kurz stören?"],
          ["wissen", "wüsste", "Ich wüsste gern mehr."],
          ["es gibt", "es gäbe", "Es gäbe eine bessere Lösung."],
          ["kommen", "käme", "Er käme gern, hat aber keine Zeit."],
          ["alle anderen", "würde + Infinitiv", "Ich würde ein Auto kaufen."],
        ],
        hinweis:
          "Faustregel: sein, haben, werden und die Modalverben haben eigene Formen. Alles andere bildest du mit würde + Infinitiv.",
      },
      {
        t: "liste",
        h: "Wofür man ihn benutzt",
        items: [
          ["Höfliche Bitte", "**Könnten** Sie mir bitte sagen, wo der Ausgang ist?"],
          ["Höflicher Wunsch", "Ich **hätte** gern die Rechnung."],
          ["Vorschlag", "Wir **könnten** uns um sieben treffen."],
          ["Ratschlag", "An deiner Stelle **würde** ich mit dem Chef sprechen."],
          ["Irreale Bedingung", "**Wenn** ich Zeit **hätte**, **würde** ich einen Kurs machen."],
          ["Irrealer Wunsch", "**Wenn** ich nur mehr Zeit **hätte**!"],
          ["Vorsichtige Meinung", "Ich **würde sagen**, dass das keine gute Idee ist."],
        ],
      },
      {
        t: "regel",
        h: "Konjunktiv II der Vergangenheit",
        punkte: [
          "Nur **eine** Form für alles: **hätte / wäre + Partizip II**.",
          "_**Wenn** ich früher **gelernt hätte**, **hätte** ich die Prüfung bestanden._",
          "_**Wenn** ich nicht so spät **losgefahren wäre**, **wäre** ich pünktlich **angekommen**._",
          "Mit Modalverb: _Ich **hätte** früher **kommen sollen**._ (doppelter Infinitiv)",
        ],
      },
      {
        t: "liste",
        h: "Redemittel für Sprechen Teil 1 (gemeinsam planen)",
        items: [
          ["Vorschlag machen", "Wir **könnten** ja … / Wie **wäre es**, wenn wir …?"],
          ["Zustimmen", "Das **wäre** super. / Damit **wäre** ich einverstanden."],
          ["Ablehnen (höflich)", "Ehrlich gesagt **würde** ich lieber …"],
          ["Alternative", "**Hättest** du auch Lust, …?"],
        ],
      },
    ],
    en: "Sprechen Teil 1 is functionally a Konjunktiv II exam: you plan something together, and every polite suggestion runs through könnte / wäre / würde.",
    fallen: [
      "Niemals *„würde haben“* oder *„würde sein“* — es heißt **hätte** und **wäre**.",
      "**könnte** (Konjunktiv II, höflich) ≠ **konnte** (Präteritum, Vergangenheit). Ein Umlaut entscheidet.",
      "In der Vergangenheit gibt es **kein** *würde*: nicht *„würde gelernt haben“*, sondern **hätte gelernt**.",
    ],
    pruefung:
      "Sprechen Teil 1 und Teil 3 direkt. In Schreiben Aufgabe 3 (formelle Mail) ist er Pflicht: *Ich würde mich freuen, wenn …*, *Könnten Sie mir bitte …*",
    ue: [
      {
        t: "mc",
        f: "___ Sie mir bitte sagen, wo der Bahnhof ist?",
        o: ["Können", "Könnten", "Konnten"],
        a: 1,
        w: "**Könnten** = Konjunktiv II, die höfliche Form. *Konnten* wäre Vergangenheit.",
      },
      {
        t: "luecke",
        f: "Wenn ich reich ___ (sein), würde ich um die Welt reisen.",
        a: ["wäre"],
        w: "*sein* hat eine eigene Form: **wäre**. Nie *würde sein*.",
      },
      {
        t: "luecke",
        f: "Wenn wir mehr Zeit ___ (haben), könnten wir noch ins Museum gehen.",
        a: ["hätten"],
        w: "*haben* → **hätten**.",
      },
      {
        t: "mc",
        f: "Sprechen Teil 1 — welcher Vorschlag ist am besten bewertet?",
        o: [
          "Wir machen das am Samstag.",
          "Wir könnten das am Samstag machen. Was meinst du?",
          "Ihr müsst am Samstag kommen.",
        ],
        a: 1,
        w: "Bewertet wird höfliches, kooperatives Vorschlagen: *Wir könnten …* + Rückfrage.",
      },
      {
        t: "luecke",
        f: "An deiner Stelle ___ ich mit dem Chef sprechen.",
        a: ["würde"],
        w: "Ratschlag: *An deiner Stelle* + **würde** + Infinitiv.",
      },
      {
        t: "luecke",
        f: "Ich ___ (haben) gern noch einen Kaffee, bitte.",
        a: ["hätte"],
        w: "Höflicher Wunsch im Restaurant: **hätte gern**.",
      },
      {
        t: "satzbau",
        f: "Bau den irrealen Wunsch (Vergangenheit):",
        chips: ["wenn", "ich", "mehr", "geübt", "hätte"],
        a: "wenn ich mehr geübt hätte",
        w: "Vergangenheit: Partizip II + *hätte* am Ende des Nebensatzes.",
      },
      {
        t: "mc",
        f: "Ich ___ früher kommen sollen.",
        o: ["habe", "hätte", "würde"],
        a: 1,
        w: "Irreales in der Vergangenheit mit Modalverb: **hätte** + doppelter Infinitiv.",
      },
    ],
  },

  {
    id: "relativsaetze",
    tier: 2,
    n: "08",
    titel: "Relativsätze",
    unter: "der, den, dem, dessen",
    kern: "Genus kommt vom Bezugswort. Kasus kommt vom Verb im Relativsatz. Zwei getrennte Fragen.",
    bloecke: [
      {
        t: "tabelle",
        h: "Relativpronomen",
        kopf: ["", "maskulin", "feminin", "neutral", "Plural"],
        zeilen: [
          ["Nominativ", "der", "die", "das", "die"],
          ["Akkusativ", "den", "die", "das", "die"],
          ["Dativ", "dem", "der", "dem", "denen"],
          ["Genitiv", "dessen", "deren", "dessen", "deren"],
        ],
        hinweis:
          "Identisch mit dem bestimmten Artikel — außer in drei Feldern: Dativ Plural **denen** und der ganze Genitiv (**dessen / deren**).",
      },
      {
        t: "bsp",
        h: "Der Kasus kommt vom Verb",
        paare: [
          ["Der Kollege, **der** neben mir sitzt.", "*sitzen* → Subjekt → Nominativ"],
          ["Der Kollege, **den** ich gestern traf.", "*treffen* → Akkusativobjekt"],
          ["Der Kollege, **dem** ich oft helfe.", "*helfen* → Dativ"],
          ["Der Kollege, **dessen** Frau Ärztin ist.", "Besitz → Genitiv"],
          ["Der Kollege, **mit dem** ich arbeite.", "*mit* → Dativ, Präposition steht vorne"],
        ],
      },
      {
        t: "regel",
        h: "Mit Präposition",
        punkte: [
          "Die Präposition steht **vor** dem Relativpronomen und bestimmt seinen Kasus.",
          "_Die Firma, **bei der** ich mich beworben habe._ (bei + Dativ)",
          "_Das Projekt, **an dem** wir arbeiten._ (arbeiten an + Dativ)",
          "_Der Termin, **auf den** ich warte._ (warten auf + Akkusativ)",
        ],
      },
      {
        t: "regel",
        h: "wo und was",
        punkte: [
          "**wo** für Orte — einfacher als *in dem / in der*. _Die Stadt, **wo** ich geboren bin._",
          "**was** nach *alles, etwas, nichts, vieles, das* und nach einem ganzen Satz. _**Alles**, **was** du sagst, stimmt._ / _Er kam zu spät, **was** mich geärgert hat._",
        ],
      },
    ],
    en: "The fastest way to make a Schreiben text look B1 instead of A2: two short sentences become one relative clause.",
    fallen: [
      "Auch im Relativsatz gilt: **Verb ans Ende**.",
      "Dativ Plural ist **denen**, nicht *den*: _die Kinder, **denen** ich geholfen habe_.",
      "Verwechsle nicht **das** (Relativpronomen) mit **dass** (Konjunktion). Test: Kannst du *welches* einsetzen? Dann **das**.",
    ],
    pruefung:
      "In Lesen Teil 2 und 4 ständig. In Schreiben ein sichtbares Qualitätsmerkmal — ein korrekter Relativsatz pro Text lohnt sich.",
    ue: [
      {
        t: "mc",
        f: "Das ist die Kollegin, ___ mir bei dem Projekt geholfen hat.",
        o: ["die", "der", "den"],
        a: 0,
        w: "Sie ist **Subjekt** von *geholfen hat* → Nominativ feminin: **die**.",
      },
      {
        t: "mc",
        f: "Das ist der Film, ___ ich dir empfohlen habe.",
        o: ["der", "den", "dem"],
        a: 1,
        w: "*empfehlen* + Akkusativ (den Film) → **den**.",
      },
      {
        t: "luecke",
        f: "Der Nachbar, ___ ich oft helfe, ist über achtzig.",
        a: ["dem"],
        w: "*helfen* + **Dativ** → *dem*. Der Kasus kommt vom Verb.",
      },
      {
        t: "luecke",
        f: "Die Firma, bei ___ ich mich beworben habe, ist in München.",
        a: ["der"],
        w: "*bei* + Dativ, feminin → **bei der**.",
      },
      {
        t: "mc",
        f: "Die Kinder, ___ ich das Buch geschenkt habe, waren begeistert.",
        o: ["die", "denen", "deren"],
        a: 1,
        w: "Dativ Plural ist die Ausnahme: **denen**.",
      },
      {
        t: "mc",
        f: "Alles, ___ er sagt, ist richtig.",
        o: ["das", "was", "dass"],
        a: 1,
        w: "Nach *alles, etwas, nichts* steht **was**.",
      },
      {
        t: "satzbau",
        f: "Verbinde: „Das ist mein Freund. Sein Bruder wohnt in Berlin.“",
        chips: ["das ist", "mein Freund,", "dessen", "Bruder", "in Berlin", "wohnt"],
        a: "das ist mein freund, dessen bruder in berlin wohnt",
        w: "Besitz → Genitiv: **dessen** (mask./neutr.), **deren** (fem./Plural).",
      },
      {
        t: "satzbau",
        f: "Bau den Relativsatz mit Präposition:",
        chips: ["das Projekt,", "an dem", "wir", "gerade", "arbeiten"],
        a: "das projekt, an dem wir gerade arbeiten",
        w: "*arbeiten an* + Dativ → *an dem*; Verb ans Ende.",
      },
    ],
  },

  {
    id: "passiv",
    tier: 2,
    n: "09",
    titel: "Passiv",
    unter: "werden + Partizip II",
    kern: "Die Handlung zählt, nicht der Täter. Formal: werden + Partizip II.",
    bloecke: [
      {
        t: "tabelle",
        h: "Alle B1-Zeitformen",
        kopf: ["Zeit", "Form", "Beispiel"],
        zeilen: [
          ["Präsens", "wird + Partizip II", "Das Formular wird ausgefüllt."],
          ["Präteritum", "wurde + Partizip II", "Das Formular wurde ausgefüllt."],
          ["Perfekt", "ist + Partizip II + worden", "Das Formular ist ausgefüllt worden."],
          ["Plusquamperfekt", "war + Partizip II + worden", "Das Formular war ausgefüllt worden."],
          ["mit Modalverb", "muss + Partizip II + werden", "Das Formular muss ausgefüllt werden."],
          ["Futur", "wird + Partizip II + werden", "Das Formular wird ausgefüllt werden."],
        ],
        hinweis:
          "Im Perfekt heißt es worden, nicht geworden. Das ist der klassische Fehler.",
      },
      {
        t: "regel",
        h: "Vom Aktiv zum Passiv",
        punkte: [
          "Das **Akkusativobjekt** des Aktivsatzes wird zum **Subjekt** des Passivsatzes.",
          "_Aktiv: **Der Techniker** repariert **die Heizung**._",
          "_Passiv: **Die Heizung** wird (**vom Techniker**) repariert._",
          "Der Täter darf **weggelassen** werden — genau das ist oft der Zweck.",
        ],
      },
      {
        t: "liste",
        h: "Wer oder was handelt?",
        items: [
          ["**von** + Dativ (Person)", "Die Heizung wird **vom Techniker** repariert."],
          ["**durch** + Akkusativ (Mittel/Ursache)", "Das Haus wurde **durch ein Feuer** zerstört."],
        ],
      },
      {
        t: "regel",
        h: "Zustandspassiv — sein + Partizip II",
        punkte: [
          "**werden** = der **Vorgang**. _Das Geschäft **wird** um 20 Uhr **geschlossen**._ (jetzt passiert es)",
          "**sein** = das **Ergebnis**. _Das Geschäft **ist** seit 20 Uhr **geschlossen**._ (jetzt ist es zu)",
        ],
      },
      {
        t: "regel",
        h: "Passiv-Alternativen (in Lesen häufig)",
        punkte: [
          "**man** + Aktiv: _**Man** repariert die Heizung morgen._",
          "**sein + zu + Infinitiv**: _Das Formular **ist** bis Freitag **auszufüllen**._ (= muss ausgefüllt werden)",
          "**sich lassen**: _Das Problem **lässt sich** leicht **lösen**._ (= kann gelöst werden)",
        ],
      },
    ],
    en: "Passive dominates official German — notices, instructions, news, Behördenbriefe. You mainly need to recognise it in Lesen, but producing one clean passive sentence lifts your Schreiben.",
    fallen: [
      "Perfekt Passiv: **worden**, nicht *geworden*. _Das Paket ist gestern zugestellt **worden**._",
      "Bei Personen **von**, bei Ursachen **durch**. _vom Chef_ / _durch den Sturm_.",
      "Verben ohne Akkusativobjekt (*helfen, gratulieren*) können kein normales Passiv bilden: _Mir **wird** geholfen._ (unpersönlich)",
    ],
    pruefung:
      "Lesen Teil 3 und 5 (Regeln, Anzeigen, Hausordnungen) sind voll davon. In Hören bei Durchsagen: *Der Zug wird umgeleitet.*",
    ue: [
      {
        t: "mc",
        f: "Die neue Straße ___ letztes Jahr gebaut.",
        o: ["wird", "wurde", "ist geworden"],
        a: 1,
        w: "Präteritum Passiv: **wurde** + Partizip II.",
      },
      {
        t: "luecke",
        f: "Der Vertrag muss bis Freitag unterschrieben ___.",
        a: ["werden"],
        w: "Passiv mit Modalverb: Partizip II + **werden** (Infinitiv) am Ende.",
      },
      {
        t: "luecke",
        f: "Das Paket ist gestern zugestellt ___.",
        a: ["worden"],
        w: "Perfekt Passiv: *sein* + Partizip II + **worden** (nicht *geworden*).",
      },
      {
        t: "mc",
        f: "Formuliere im Passiv: „Der Techniker repariert die Heizung.“",
        o: [
          "Die Heizung wird vom Techniker repariert.",
          "Die Heizung wird durch den Techniker repariert.",
          "Die Heizung ist vom Techniker repariert.",
        ],
        a: 0,
        w: "Person → **von** + Dativ: *vom Techniker*.",
      },
      {
        t: "mc",
        f: "Welcher Satz beschreibt einen **Zustand**?",
        o: [
          "Das Geschäft wird um 20 Uhr geschlossen.",
          "Das Geschäft ist seit 20 Uhr geschlossen.",
        ],
        a: 1,
        w: "*sein* + Partizip II = Zustandspassiv (das Ergebnis). *werden* = der Vorgang.",
      },
      {
        t: "mc",
        f: "Das Dach wurde ___ den Sturm beschädigt.",
        o: ["von", "durch", "mit"],
        a: 1,
        w: "Ursache, keine Person → **durch** + Akkusativ.",
      },
      {
        t: "satzbau",
        f: "Bau den Passivsatz (Präsens):",
        chips: ["die Prüfung", "wird", "in vier Modulen", "abgelegt"],
        a: "die prüfung wird in vier modulen abgelegt",
        w: "*wird* auf Position 2, Partizip II ganz am Ende.",
      },
      {
        t: "satzbau",
        f: "Bau den Passivsatz mit Modalverb:",
        chips: ["das Formular", "muss", "bis Montag", "abgegeben", "werden"],
        a: "das formular muss bis montag abgegeben werden",
        w: "Reihenfolge am Ende: Partizip II + *werden*.",
      },
    ],
  },

  {
    id: "vergangenheit",
    tier: 2,
    n: "10",
    titel: "Perfekt & Präteritum",
    unter: "Welche Vergangenheit wann?",
    kern: "Sprechen: Perfekt für alles — außer sein, haben und Modalverben. Die stehen im Präteritum.",
    bloecke: [
      {
        t: "regel",
        h: "Die Arbeitsteilung",
        punkte: [
          "**Perfekt** = gesprochene Sprache, informelle Mails, Alltag. _Ich **habe** gestern **eingekauft**._",
          "**Präteritum** = geschriebene Erzählung, Zeitungen, Literatur.",
          "**Aber:** *sein* (**war**), *haben* (**hatte**) und die **Modalverben** (**konnte, musste, wollte, durfte, sollte**) stehen **auch im Gespräch** im Präteritum.",
        ],
      },
      {
        t: "tabelle",
        h: "Partizip II bilden",
        kopf: ["Verbtyp", "Muster", "Beispiel"],
        zeilen: [
          ["regelmäßig", "ge- + Stamm + -t", "machen → **gemacht**"],
          ["unregelmäßig", "ge- + Stamm(änderung) + -en", "sprechen → **gesprochen**"],
          ["trennbar", "Präfix + ge- + …", "einkaufen → **eingekauft**"],
          ["untrennbar (be-, ver-, er-, ent-, emp-, miss-, zer-, ge-)", "**kein ge-**", "besuchen → **besucht**"],
          ["auf -ieren", "**kein ge-**", "studieren → **studiert**"],
        ],
      },
      {
        t: "liste",
        h: "Perfekt mit sein — die Gruppen",
        items: [
          ["Bewegung von A nach B", "gehen, fahren, fliegen, kommen, laufen, reisen, umziehen"],
          ["Zustandswechsel", "aufstehen, einschlafen, aufwachen, wachsen, sterben, werden"],
          ["Drei Sonderfälle", "**sein** (ist gewesen), **bleiben** (ist geblieben), **passieren** (ist passiert)"],
          ["Alles andere", "**haben**"],
        ],
      },
      {
        t: "tabelle",
        h: "Präteritum: die Formen, die du im Gespräch brauchst",
        kopf: ["", "sein", "haben", "können", "müssen", "wollen"],
        zeilen: [
          ["ich", "war", "hatte", "konnte", "musste", "wollte"],
          ["du", "warst", "hattest", "konntest", "musstest", "wolltest"],
          ["er/sie/es", "war", "hatte", "konnte", "musste", "wollte"],
          ["wir", "waren", "hatten", "konnten", "mussten", "wollten"],
          ["ihr", "wart", "hattet", "konntet", "musstet", "wolltet"],
          ["sie/Sie", "waren", "hatten", "konnten", "mussten", "wollten"],
        ],
        hinweis:
          "Modalverben verlieren im Präteritum den Umlaut: müssen → musste, können → konnte.",
      },
      {
        t: "liste",
        h: "Häufige unregelmäßige Partizipien",
        items: [
          ["gehen", "ist gegangen"],
          ["fahren", "ist gefahren"],
          ["kommen", "ist gekommen"],
          ["essen", "hat gegessen"],
          ["trinken", "hat getrunken"],
          ["sprechen", "hat gesprochen"],
          ["schreiben", "hat geschrieben"],
          ["lesen", "hat gelesen"],
          ["nehmen", "hat genommen"],
          ["finden", "hat gefunden"],
          ["helfen", "hat geholfen"],
          ["bleiben", "ist geblieben"],
          ["werden", "ist geworden"],
          ["bringen", "hat gebracht"],
          ["denken", "hat gedacht"],
          ["kennen", "hat gekannt"],
          ["verstehen", "hat verstanden"],
          ["vergessen", "hat vergessen"],
        ],
      },
    ],
    en: "One rule covers almost all of speaking: Perfekt for everything, Präteritum for sein/haben/modals. Don't overthink the rest.",
    fallen: [
      "_Ich **bin** nach Hause **gegangen**._ — nicht *habe gegangen*. Bewegung → **sein**.",
      "Verben auf **-ieren** und mit untrennbarem Präfix bekommen **kein ge-**: *studiert*, *besucht*, *verstanden*, *bekommen*.",
      "*bekommen* heißt **nicht** „become“ — es heißt **erhalten**. _Ich habe ein Paket bekommen._",
    ],
    pruefung:
      "Schreiben Aufgabe 1 (informelle Mail über ein Erlebnis) verlangt fast nur Perfekt. Sprechen Teil 2, wenn du über eigene Erfahrungen berichtest.",
    ue: [
      {
        t: "mc",
        f: "Ich ___ gestern zum Arzt gegangen.",
        o: ["habe", "bin", "war"],
        a: 1,
        w: "*gehen* = Bewegung → Perfekt mit **sein**.",
      },
      {
        t: "luecke",
        f: "Als Kind ___ (haben) ich einen Hund.",
        a: ["hatte"],
        w: "*haben* benutzt man im Alltag im Präteritum: **hatte**.",
      },
      {
        t: "luecke",
        f: "Ich ___ (müssen) gestern leider länger arbeiten.",
        a: ["musste"],
        w: "Modalverben stehen fast immer im Präteritum: **musste** (ohne Umlaut).",
      },
      {
        t: "mc",
        f: "Sie hat zwei Jahre in Berlin ___.",
        o: ["gestudiert", "studiert", "gestudieren"],
        a: 1,
        w: "Verben auf *-ieren* bekommen **kein ge-**: **studiert**.",
      },
      {
        t: "mc",
        f: "Wir ___ letzten Sommer in Italien ___.",
        o: ["haben / geblieben", "sind / geblieben", "sind / gebleibt"],
        a: 1,
        w: "*bleiben* gehört zu den drei Sonderfällen mit **sein**: *ist geblieben*.",
      },
      {
        t: "luecke",
        f: "Gestern ___ ich meine Großeltern besucht. (haben oder sein?)",
        a: ["habe"],
        w: "*besuchen* ist keine Bewegung von A nach B → **haben**.",
      },
      {
        t: "mc",
        f: "Welche Form passt in eine informelle Mail an eine Freundin?",
        o: [
          "Ich kaufte gestern ein neues Fahrrad.",
          "Ich habe gestern ein neues Fahrrad gekauft.",
        ],
        a: 1,
        w: "Informell → **Perfekt**. *kaufte* klingt literarisch.",
      },
      {
        t: "satzbau",
        f: "Bau den Perfektsatz:",
        chips: ["wir", "sind", "im Sommer", "nach Italien", "gefahren"],
        a: "wir sind im sommer nach italien gefahren",
        w: "*fahren* = Bewegung → **sein**; Partizip II ans Ende.",
      },
    ],
  },
  {
    id: "plusquamperfekt",
    tier: 2,
    n: "11",
    titel: "Plusquamperfekt",
    unter: "nachdem — was war zuerst?",
    kern: "Die Vorvergangenheit. Du brauchst sie im Grunde für ein einziges Wort: nachdem.",
    bloecke: [
      {
        t: "regel",
        h: "Bildung",
        punkte: [
          "**hatte / war + Partizip II** — also Perfekt, aber mit *hatte* statt *habe*.",
          "_Ich **hatte** schon **gegessen**._ / _Er **war** schon **gegangen**._",
          "Welches Hilfsverb? **Genau dasselbe wie im Perfekt.** Wer *ist gefahren* sagt, sagt *war gefahren*.",
        ],
      },
      {
        t: "tabelle",
        h: "Die Zeitenfolge",
        kopf: ["Konjunktion", "Nebensatz", "Hauptsatz"],
        zeilen: [
          ["nachdem", "Plusquamperfekt (früher)", "Präteritum / Perfekt (später)"],
          ["bevor", "Präteritum / Perfekt (später)", "Präteritum / Perfekt (früher)"],
        ],
        hinweis:
          "Nur bei nachdem verschieben sich die Zeiten. Bei bevor bleiben beide Teile in derselben Zeit.",
      },
      {
        t: "bsp",
        h: "Dieselbe Reihenfolge, zwei Formulierungen",
        paare: [
          ["**Nachdem** ich gefrühstückt **hatte**, **fuhr** ich zur Arbeit.", "erst frühstücken, dann fahren"],
          ["**Bevor** ich zur Arbeit **fuhr**, **frühstückte** ich.", "dieselbe Reihenfolge, beide im Präteritum"],
          ["**Nachdem** er angekommen **war**, **rief** er seine Mutter **an**.", "*ankommen* → Bewegung → *war*"],
        ],
      },
    ],
    en: "Low-frequency in speaking, but examiners notice it. One correct nachdem-sentence in Schreiben is worth having ready.",
    fallen: [
      "Nicht umdrehen: das **frühere** Ereignis steht im **Plusquamperfekt**, das spätere im Präteritum.",
      "Im Nebensatz steht *hatte / war* **ganz am Ende**: _..., nachdem ich gegessen **hatte**._",
    ],
    pruefung:
      "Erscheint in Lesen (Erzähltexte) und lohnt sich in Schreiben Aufgabe 1, wenn du einen Ablauf schilderst.",
    ue: [
      {
        t: "luecke",
        f: "Nachdem ich die Prüfung bestanden ___, feierte ich mit Freunden.",
        a: ["hatte"],
        w: "*nachdem* → Plusquamperfekt: **hatte** + Partizip II, ganz am Ende.",
      },
      {
        t: "mc",
        f: "Nachdem er nach Hause ___, rief er seine Mutter an.",
        o: ["gekommen war", "kam", "ist gekommen"],
        a: 0,
        w: "*kommen* = Bewegung → Plusquamperfekt mit **war**.",
      },
      {
        t: "luecke",
        f: "Wir gingen erst essen, nachdem der Film zu Ende ___ (sein: Plusquamperfekt).",
        a: ["gewesen war"],
        w: "Plusquamperfekt von *sein*: **war gewesen** → im Nebensatz *gewesen war*.",
      },
      {
        t: "mc",
        f: "Welcher Satz ist korrekt?",
        o: [
          "Nachdem ich aufgestanden bin, hatte ich geduscht.",
          "Nachdem ich aufgestanden war, duschte ich.",
        ],
        a: 1,
        w: "Das **frühere** Ereignis (aufstehen) steht im Plusquamperfekt, das spätere im Präteritum.",
      },
      {
        t: "mc",
        f: "___ ich das Formular abgeschickt hatte, bekam ich sofort eine Antwort.",
        o: ["Bevor", "Nachdem", "Während"],
        a: 1,
        w: "Plusquamperfekt im Nebensatz → das signalisiert **nachdem**.",
      },
      {
        t: "satzbau",
        f: "Bau den Nebensatz:",
        chips: ["nachdem", "sie", "den Vertrag", "unterschrieben", "hatte"],
        a: "nachdem sie den vertrag unterschrieben hatte",
        w: "Partizip II + *hatte* am Ende.",
      },
    ],
  },

  {
    id: "modalverben",
    tier: 2,
    n: "12",
    titel: "Modalverben",
    unter: "können, müssen, dürfen, sollen, wollen, mögen",
    kern: "Sechs Verben, die die Haltung des Sprechers tragen. Ohne sie klingt jeder Satz wie ein Befehl.",
    bloecke: [
      {
        t: "tabelle",
        h: "Bedeutung",
        kopf: ["Verb", "Bedeutung", "Beispiel"],
        zeilen: [
          ["können", "Fähigkeit, Möglichkeit", "Ich kann Deutsch sprechen."],
          ["müssen", "Notwendigkeit, Pflicht", "Ich muss morgen arbeiten."],
          ["dürfen", "Erlaubnis", "Hier darf man nicht rauchen."],
          ["sollen", "Auftrag von außen, Rat", "Der Arzt sagt, ich soll mehr schlafen."],
          ["wollen", "eigener Wille", "Ich will nach Berlin ziehen."],
          ["möchten", "höflicher Wunsch", "Ich möchte einen Kaffee, bitte."],
          ["mögen", "gern haben", "Ich mag klassische Musik."],
        ],
      },
      {
        t: "tabelle",
        h: "Präsens — die unregelmäßigen Singularformen",
        kopf: ["", "können", "müssen", "dürfen", "sollen", "wollen", "möchten"],
        zeilen: [
          ["ich", "kann", "muss", "darf", "soll", "will", "möchte"],
          ["du", "kannst", "musst", "darfst", "sollst", "willst", "möchtest"],
          ["er/sie/es", "kann", "muss", "darf", "soll", "will", "möchte"],
          ["wir", "können", "müssen", "dürfen", "sollen", "wollen", "möchten"],
          ["ihr", "könnt", "müsst", "dürft", "sollt", "wollt", "möchtet"],
          ["sie/Sie", "können", "müssen", "dürfen", "sollen", "wollen", "möchten"],
        ],
        hinweis:
          "ich und er/sie/es sind identisch und haben keine Endung. Der Vokal ändert sich im Singular (außer bei sollen).",
      },
      {
        t: "tabelle",
        h: "Präteritum — Umlaut fällt weg",
        kopf: ["Präsens", "Präteritum"],
        zeilen: [
          ["ich kann", "ich konnte"],
          ["ich muss", "ich musste"],
          ["ich darf", "ich durfte"],
          ["ich soll", "ich sollte"],
          ["ich will", "ich wollte"],
          ["ich mag", "ich mochte"],
        ],
      },
      {
        t: "regel",
        h: "Verneinung — der wichtigste Unterschied",
        punkte: [
          "**nicht müssen** = es ist **nicht nötig**. _Du **musst nicht** kommen._ (aber du darfst)",
          "**nicht dürfen** = es ist **verboten**. _Du **darfst nicht** kommen._ (Verbot!)",
          "Diese zwei zu verwechseln ändert die Bedeutung komplett — und das wird in Hören gern geprüft.",
        ],
      },
      {
        t: "regel",
        h: "Perfekt mit Modalverb",
        punkte: [
          "**Doppelter Infinitiv:** _Ich **habe** arbeiten **müssen**._ — nicht *gemusst*.",
          "Im Alltag benutzt man aber lieber das **Präteritum**: _Ich **musste** arbeiten._ Das ist immer sicher.",
          "Ohne zweites Verb geht das Partizip: _Ich **habe** es nicht **gekonnt**._",
        ],
      },
    ],
    en: "The müssen/dürfen negation trap is real and it's tested. 'Du musst nicht' means you don't have to; 'du darfst nicht' means you're forbidden.",
    fallen: [
      "Nach Modalverben steht der **reine Infinitiv** — nie *zu*. _Ich muss **arbeiten**._",
      "**möchten** ist höflicher als **wollen**. In der Prüfung (Restaurant, Amt, Bewerbung) immer *möchten*.",
      "**sollen** ist keine eigene Meinung — es überbringt den Wunsch eines anderen.",
    ],
    pruefung:
      "Hören Teil 1 (Ansagen, Regeln) prüft *dürfen* vs. *müssen* systematisch. Sprechen: höfliche Formulierungen brauchen *könnte* und *möchte*.",
    ue: [
      {
        t: "mc",
        f: "Hier ___ man nicht rauchen — es ist verboten.",
        o: ["muss", "darf", "soll"],
        a: 1,
        w: "Verbot → **darf nicht**.",
      },
      {
        t: "mc",
        f: "Du ___ nicht kommen, wenn du keine Zeit hast. Es ist kein Problem.",
        o: ["darfst", "musst", "kannst"],
        a: 1,
        w: "„Es ist nicht nötig“ → **musst nicht**. *darfst nicht* wäre ein Verbot.",
      },
      {
        t: "luecke",
        f: "Der Arzt sagt, ich ___ mehr Sport machen. (Rat von außen)",
        a: ["soll"],
        w: "Ein Auftrag oder Rat von einer anderen Person → **sollen**.",
      },
      {
        t: "luecke",
        f: "Ich ___ (möchten) bitte ein Glas Wasser.",
        a: ["möchte"],
        w: "Höflicher Wunsch → **möchte**.",
      },
      {
        t: "mc",
        f: "Gestern ___ ich leider länger arbeiten.",
        o: ["habe gemusst", "musste", "muss"],
        a: 1,
        w: "Im Alltag steht das Modalverb in der Vergangenheit im **Präteritum**: *musste*.",
      },
      {
        t: "mc",
        f: "Ich ___ die ganze Nacht arbeiten ___.",
        o: ["habe / gemusst", "habe / müssen", "bin / müssen"],
        a: 1,
        w: "Perfekt mit Modalverb → **doppelter Infinitiv**: *habe arbeiten müssen*.",
      },
      {
        t: "satzbau",
        f: "Bau den Satz:",
        chips: ["ich", "kann", "leider", "nicht", "zur Party", "kommen"],
        a: "ich kann leider nicht zur party kommen",
        w: "Modalverb auf Position 2, Infinitiv ganz ans Ende.",
      },
    ],
  },

  {
    id: "verbpraep",
    tier: 2,
    n: "13",
    titel: "Verben mit Präposition",
    unter: "darauf, worauf, auf wen",
    kern: "Feste Paare, die man auswendig lernt. Und dann drei Regeln für da-, wo- und die Personenform.",
    bloecke: [
      {
        t: "liste",
        h: "Die B1-Liste — Verb + Präposition (+ Kasus)",
        items: [
          ["sich freuen **auf** (Akk)", "Zukunft: Ich freue mich auf den Urlaub."],
          ["sich freuen **über** (Akk)", "Jetzt/Vergangenheit: Ich freue mich über dein Geschenk."],
          ["warten **auf** (Akk)", "Ich warte auf den Bus."],
          ["achten **auf** (Akk)", "Achte auf deine Gesundheit."],
          ["sich vorbereiten **auf** (Akk)", "Ich bereite mich auf die Prüfung vor."],
          ["denken **an** (Akk)", "Ich denke oft an dich."],
          ["sich erinnern **an** (Akk)", "Erinnerst du dich an den Sommer?"],
          ["sich gewöhnen **an** (Akk)", "Ich habe mich an das Wetter gewöhnt."],
          ["teilnehmen **an** (Dat)", "Sie nimmt an dem Kurs teil."],
          ["arbeiten **an** (Dat)", "Wir arbeiten an einem Projekt."],
          ["sich interessieren **für** (Akk)", "Ich interessiere mich für Politik."],
          ["sich entscheiden **für** (Akk)", "Wir haben uns für die Wohnung entschieden."],
          ["sich bedanken **für** (Akk)", "Ich bedanke mich für Ihre Hilfe."],
          ["sich ärgern **über** (Akk)", "Ich ärgere mich über den Lärm."],
          ["sich beschweren **über** (Akk)", "Er beschwert sich über die Nachbarn."],
          ["sprechen / reden **über** (Akk)", "Wir sprechen über das Problem."],
          ["nachdenken **über** (Akk)", "Ich denke über einen Umzug nach."],
          ["sich kümmern **um** (Akk)", "Sie kümmert sich um die Kinder."],
          ["sich bewerben **um** (Akk) / **bei** (Dat)", "Ich bewerbe mich um die Stelle bei einer Firma."],
          ["bitten **um** (Akk)", "Ich bitte Sie um Verständnis."],
          ["abhängen **von** (Dat)", "Das hängt vom Wetter ab."],
          ["träumen **von** (Dat)", "Ich träume von einem Haus."],
          ["gehören **zu** (Dat)", "Das gehört zu meinen Aufgaben."],
          ["einladen **zu** (Dat)", "Ich lade dich zu meiner Party ein."],
          ["Angst haben **vor** (Dat)", "Ich habe Angst vor Spinnen."],
          ["sich treffen **mit** (Dat)", "Ich treffe mich mit Freunden."],
          ["sich streiten **mit** (Dat)", "Er streitet sich mit seinem Bruder."],
          ["helfen **bei** (Dat)", "Kannst du mir beim Umzug helfen?"],
        ],
      },
      {
        t: "tabelle",
        h: "Sache oder Person? Drei Formen",
        kopf: ["", "Sache", "Person"],
        zeilen: [
          ["Aussage", "Ich warte **darauf**.", "Ich warte **auf ihn**."],
          ["Frage", "**Worauf** wartest du?", "**Auf wen** wartest du?"],
          ["mit Nebensatz", "Ich freue mich **darauf**, dass du kommst.", "—"],
        ],
        hinweis:
          "Bei Vokalanfang schiebt sich ein r ein: da**r**auf, da**r**an, da**r**über, wo**r**auf, wo**r**über.",
      },
      {
        t: "regel",
        h: "Das Präpositionaladverb als Brücke",
        punkte: [
          "Folgt ein **Nebensatz** oder ein **Infinitivsatz**, kündigt **da(r)-** ihn an.",
          "_Ich freue mich **darauf**, **dich zu sehen**._",
          "_Ich denke **daran**, **dass ich morgen früh raus muss**._",
          "_Es hängt **davon** ab, **ob es regnet**._",
        ],
      },
    ],
    en: "There is no logic here — auf/an/über are not translatable one-to-one. This is a memorisation list, and the da-/wo- forms are the mechanics you bolt on top.",
    fallen: [
      "**sich freuen auf** = Vorfreude (Zukunft). **sich freuen über** = Freude über etwas, das schon da ist.",
      "**teilnehmen an** und **arbeiten an** nehmen **Dativ**, obwohl *an* auch Akkusativ kann. Bei festen Verben ist der Kasus fix.",
      "Für Personen niemals *darauf/daran* — dort steht **Präposition + Pronomen**: _Ich denke **an sie**._",
    ],
    pruefung:
      "Hören Teil 2 und 3 sind voll davon. In Schreiben braucht die formelle Mail *Ich bedanke mich für …*, *Ich bitte Sie um …*, *Ich würde mich freuen über …*",
    ue: [
      {
        t: "luecke",
        f: "Ich warte schon seit einer Stunde ___ den Bus.",
        a: ["auf"],
        w: "*warten* **auf** + Akkusativ.",
      },
      {
        t: "mc",
        f: "Interessierst du dich ___ Politik?",
        o: ["an", "für", "über"],
        a: 1,
        w: "*sich interessieren* **für** + Akkusativ.",
      },
      {
        t: "mc",
        f: "— Ich fahre morgen in den Urlaub! — Schön, ich freue mich ___ für dich!",
        o: ["darauf", "darüber", "davon"],
        a: 1,
        w: "Freude über etwas, das jetzt schon der Fall ist → **darüber**.",
      },
      {
        t: "luecke",
        f: "___ denkst du gerade? (Frage nach einer Sache)",
        a: ["woran"],
        w: "*denken an* + Sache → **woran**. Bei einer Person: *An wen denkst du?*",
      },
      {
        t: "luecke",
        f: "Der Kurs beginnt bald. Ich freue mich schon sehr ___. (Sache, Zukunft)",
        a: ["darauf"],
        w: "*sich freuen auf* + Sache → **darauf**.",
      },
      {
        t: "mc",
        f: "___ hast du dich beworben? (nach der Firma gefragt)",
        o: ["Wobei", "Bei wem", "Worauf"],
        a: 1,
        w: "Nach einer Person oder Institution → Präposition + Fragewort: **Bei wem**.",
      },
      {
        t: "mc",
        f: "Ob wir grillen, hängt ___ Wetter ab.",
        o: ["von dem", "vom", "über das"],
        a: 1,
        w: "*abhängen von* + Dativ → **vom Wetter**.",
      },
      {
        t: "satzbau",
        f: "Bau den Satz mit da-Brücke:",
        chips: ["ich", "freue mich", "darauf,", "dich", "zu sehen"],
        a: "ich freue mich darauf, dich zu sehen",
        w: "*darauf* kündigt den Infinitivsatz an.",
      },
    ],
  },

  {
    id: "reflexiv",
    tier: 2,
    n: "14",
    titel: "Reflexive Verben",
    unter: "mich oder mir?",
    kern: "Nur ich und du unterscheiden Akkusativ und Dativ. Alles andere ist identisch — es ist ein Zwei-Formen-Problem, keine Tabelle.",
    bloecke: [
      {
        t: "tabelle",
        h: "Reflexivpronomen",
        kopf: ["", "Akkusativ", "Dativ"],
        zeilen: [
          ["ich", "mich", "mir"],
          ["du", "dich", "dir"],
          ["er/sie/es", "sich", "sich"],
          ["wir", "uns", "uns"],
          ["ihr", "euch", "euch"],
          ["sie/Sie", "sich", "sich"],
        ],
        hinweis:
          "Nur zwei Zeilen unterscheiden sich. Wenn du mich/mir und dich/dir beherrschst, beherrschst du die ganze Tabelle.",
      },
      {
        t: "regel",
        h: "Die Entscheidungsregel",
        punkte: [
          "Es gibt nur **einen Akkusativ pro Satz**.",
          "**Kein weiteres Objekt** → Reflexivpronomen im **Akkusativ**. _Ich wasche **mich**._",
          "**Ein Akkusativobjekt kommt dazu** → Reflexivpronomen rutscht in den **Dativ**. _Ich wasche **mir die Hände**._",
        ],
      },
      {
        t: "liste",
        h: "Häufige reflexive Verben (Akkusativ)",
        items: [
          ["sich freuen", "Ich freue mich sehr."],
          ["sich beeilen", "Beeil dich!"],
          ["sich erinnern an", "Ich erinnere mich an ihn."],
          ["sich entscheiden für", "Wir haben uns entschieden."],
          ["sich bewerben bei", "Ich bewerbe mich bei einer Firma."],
          ["sich ärgern über", "Er ärgert sich über den Lärm."],
          ["sich fühlen", "Ich fühle mich nicht gut."],
          ["sich treffen mit", "Wir treffen uns um acht."],
          ["sich setzen", "Setzen Sie sich bitte."],
          ["sich interessieren für", "Sie interessiert sich für Kunst."],
          ["sich vorbereiten auf", "Ich bereite mich auf die Prüfung vor."],
          ["sich kümmern um", "Er kümmert sich um alles."],
          ["sich verspäten", "Der Zug hat sich verspätet."],
          ["sich unterhalten", "Wir haben uns lange unterhalten."],
        ],
      },
      {
        t: "liste",
        h: "Immer Dativ",
        items: [
          ["sich etwas vorstellen", "Ich kann **mir** das nicht vorstellen."],
          ["sich etwas überlegen", "Ich überlege **mir** das noch."],
          ["sich etwas ansehen", "Sieh **dir** das mal an!"],
          ["sich etwas merken", "Ich kann **mir** keine Namen merken."],
          ["sich etwas wünschen", "Was wünschst du **dir**?"],
          ["sich die Zähne putzen", "Ich putze **mir** die Zähne."],
          ["sich Sorgen machen", "Mach **dir** keine Sorgen."],
          ["sich wehtun", "Ich habe **mir** wehgetan."],
        ],
      },
    ],
    en: "The mich/mir decision is easier than it looks: is there already an accusative object in the sentence? If yes, you go dative.",
    fallen: [
      "*sich etwas vorstellen* (= imagine) ist **Dativ**: _Ich kann **mir** das vorstellen._ Aber *sich vorstellen* (= introduce oneself) ist **Akkusativ**: _Darf ich **mich** vorstellen?_",
      "Im Nebensatz und bei Inversion rutscht das Reflexivpronomen nach vorne: _Gestern habe ich **mich** verspätet._",
    ],
    pruefung:
      "Sprechen Teil 2 (Präsentation) lebt von *ich interessiere mich für*, *ich fühle mich*, *ich erinnere mich an*.",
    ue: [
      {
        t: "luecke",
        f: "Ich muss ___ beeilen, sonst verpasse ich den Zug.",
        a: ["mich"],
        w: "*sich beeilen* — kein weiteres Objekt → Akkusativ: **mich**.",
      },
      {
        t: "luecke",
        f: "Nach dem Essen putze ich ___ immer die Zähne.",
        a: ["mir"],
        w: "*die Zähne* ist schon Akkusativ → Reflexivpronomen in den Dativ: **mir**.",
      },
      {
        t: "mc",
        f: "Kannst du ___ vorstellen, im Ausland zu arbeiten?",
        o: ["dich", "dir", "du"],
        a: 1,
        w: "*sich etwas vorstellen* (= imagine) → Dativ: **dir**.",
      },
      {
        t: "mc",
        f: "Darf ich ___ kurz vorstellen? Mein Name ist Anna.",
        o: ["mich", "mir", "meiner"],
        a: 0,
        w: "*sich vorstellen* (= introduce oneself) → Akkusativ: **mich**. Dasselbe Verb, andere Bedeutung, anderer Kasus.",
      },
      {
        t: "mc",
        f: "Erinnerst du ___ noch an unseren ersten Urlaub?",
        o: ["dich", "dir", "sich"],
        a: 0,
        w: "*sich erinnern an* + Akkusativ → **dich**.",
      },
      {
        t: "luecke",
        f: "Wir haben ___ für die günstigere Wohnung entschieden.",
        a: ["uns"],
        w: "*sich entscheiden für* → **uns** (im Plural sowieso identisch).",
      },
      {
        t: "satzbau",
        f: "Bau den Satz:",
        chips: ["ich", "habe", "mich", "bei einer Firma", "in München", "beworben"],
        a: "ich habe mich bei einer firma in münchen beworben",
        w: "*sich bewerben bei* + Dativ; das Reflexivpronomen steht im Akkusativ.",
      },
    ],
  },

  /* ══════════════ FEINSCHLIFF ══════════════ */
  {
    id: "finalsaetze",
    tier: 3,
    n: "15",
    titel: "um … zu / damit",
    unter: "Wozu? Mit welchem Ziel?",
    kern: "Eine einzige Frage entscheidet: Ist das Subjekt in beiden Teilen dasselbe?",
    bloecke: [
      {
        t: "tabelle",
        h: "Die Entscheidung",
        kopf: ["Subjekte", "Form", "Beispiel"],
        zeilen: [
          [
            "gleich",
            "um … zu + Infinitiv",
            "Ich lerne, **um** die Prüfung **zu bestehen**. (ich lerne, ich bestehe)",
          ],
          [
            "verschieden",
            "damit + Nebensatz",
            "Ich erkläre es langsam, **damit** alle mich **verstehen**. (ich erkläre, alle verstehen)",
          ],
          [
            "gleich (auch möglich)",
            "damit",
            "Ich lerne, **damit** ich die Prüfung bestehe. (geht, klingt aber schwerfälliger)",
          ],
        ],
        hinweis:
          "damit geht immer. um … zu nur bei gleichem Subjekt. Im Zweifel also damit — aber um … zu klingt besser.",
      },
      {
        t: "regel",
        h: "Wortstellung",
        punkte: [
          "**um … zu:** *um* am Anfang, *zu* + Infinitiv **ganz am Ende**. _Ich spare Geld, **um** ein Auto **zu kaufen**._",
          "Trennbare Verben: *zu* rutscht **in die Mitte**. _..., um früher **anzufangen**._",
          "**damit:** ganz normaler Nebensatz, konjugiertes Verb ans Ende.",
        ],
      },
      {
        t: "liste",
        h: "Verwandte Konstruktionen",
        items: [
          ["**ohne … zu** (= und nicht)", "Er ging weg, **ohne** sich **zu verabschieden**."],
          ["**anstatt … zu** (= statt)", "**Anstatt zu lernen**, hat er ferngesehen."],
          ["**zu + Infinitiv nach Adjektiv**", "Es ist wichtig, pünktlich **zu sein**."],
        ],
      },
    ],
    en: "Same subject → um…zu. Different subjects → damit. That's the whole rule, and it's tested exactly that way.",
    fallen: [
      "Bei **verschiedenen Subjekten** ist *um … zu* schlicht falsch. _Ich rufe an, **damit** du Bescheid weißt._ — nicht *um du Bescheid zu wissen*.",
      "Nach *um* steht **kein** Subjekt. Das Subjekt ist automatisch dasselbe wie im Hauptsatz.",
    ],
    pruefung:
      "Schreiben: begründet, warum du etwas willst. Sprechen Teil 1: *Wir sollten früher losfahren, um pünktlich zu sein.*",
    ue: [
      {
        t: "mc",
        f: "Ich spare Geld, ___ eine Reise nach Japan zu machen.",
        o: ["damit", "um", "dass"],
        a: 1,
        w: "Gleiches Subjekt (ich spare / ich mache) → **um … zu**.",
      },
      {
        t: "mc",
        f: "Ich schreibe alles auf, ___ mein Kollege es später nachlesen kann.",
        o: ["um", "damit", "weil"],
        a: 1,
        w: "Verschiedene Subjekte (ich / mein Kollege) → **damit**.",
      },
      {
        t: "luecke",
        f: "Wir treffen uns um acht, um rechtzeitig ___ (anfangen).",
        a: ["anzufangen"],
        w: "Trennbares Verb: *zu* wandert in die Mitte → **anzufangen**.",
      },
      {
        t: "luecke",
        f: "Er verließ das Haus, ohne sich ___ (verabschieden).",
        a: ["zu verabschieden"],
        w: "*ohne … zu* + Infinitiv am Ende.",
      },
      {
        t: "mc",
        f: "Welcher Satz ist korrekt?",
        o: [
          "Ich rufe an, um du mir hilfst.",
          "Ich rufe an, damit du mir hilfst.",
          "Ich rufe an, um mir zu helfen.",
        ],
        a: 1,
        w: "Verschiedene Subjekte (ich / du) → nur **damit** ist möglich.",
      },
      {
        t: "satzbau",
        f: "Bau den Finalsatz:",
        chips: ["um", "gesünder", "zu", "leben"],
        a: "um gesünder zu leben",
        w: "*zu* direkt vor dem Infinitiv am Ende.",
      },
    ],
  },

  {
    id: "infinitivzu",
    tier: 3,
    n: "16",
    titel: "Infinitiv mit zu",
    unter: "Ich habe vor, … zu …",
    kern: "Nach bestimmten Verben und Ausdrücken. Und ganz sicher nicht nach Modalverben.",
    bloecke: [
      {
        t: "liste",
        h: "Verben, die zu + Infinitiv verlangen",
        items: [
          ["versuchen", "Ich versuche, früher aufzustehen."],
          ["vergessen", "Ich habe vergessen, die Rechnung zu bezahlen."],
          ["anfangen / beginnen", "Er fängt an, Deutsch zu lernen."],
          ["aufhören", "Sie hat aufgehört zu rauchen."],
          ["hoffen", "Ich hoffe, dich bald zu sehen."],
          ["vorhaben", "Ich habe vor, nach Berlin zu ziehen."],
          ["beschließen", "Wir haben beschlossen umzuziehen."],
          ["sich freuen", "Ich freue mich, Sie kennenzulernen."],
          ["planen", "Sie plant, ein Jahr im Ausland zu leben."],
          ["empfehlen", "Ich empfehle dir, früher zu buchen."],
          ["erlauben / verbieten", "Er erlaubt mir nicht, länger zu bleiben."],
          ["bitten", "Ich bitte Sie, das Formular auszufüllen."],
        ],
      },
      {
        t: "liste",
        h: "Ausdrücke mit zu + Infinitiv",
        items: [
          ["Lust haben", "Hast du Lust, ins Kino zu gehen?"],
          ["Zeit haben", "Ich habe keine Zeit, das zu machen."],
          ["Angst haben", "Sie hat Angst, allein zu fliegen."],
          ["Es ist wichtig / schwer / leicht / möglich", "Es ist wichtig, jeden Tag zu üben."],
          ["Es macht Spaß", "Es macht Spaß, mit dir zu reden."],
        ],
      },
      {
        t: "regel",
        h: "Kein zu!",
        punkte: [
          "**Modalverben:** _Ich muss **arbeiten**._ — nie *zu arbeiten*.",
          "**sehen, hören, lassen, gehen, bleiben, fahren:** _Ich höre die Kinder **spielen**._ / _Ich gehe **einkaufen**._ / _Lass mich **helfen**._",
          "**werden** (Futur): _Ich werde **kommen**._",
        ],
      },
      {
        t: "regel",
        h: "Trennbare Verben",
        punkte: [
          "*zu* schiebt sich **zwischen Präfix und Stamm** und alles wird zusammengeschrieben.",
          "einkaufen → **einzukaufen** · anrufen → **anzurufen** · mitkommen → **mitzukommen** · umziehen → **umzuziehen** · aufhören → **aufzuhören**",
        ],
      },
    ],
    en: "The tell of a B1 writer: 'Ich habe vor, …' and 'Ich versuche, …' instead of 'Ich will' on repeat.",
    fallen: [
      "Nach Modalverben **niemals** *zu*. Das ist der häufigste Fehler bei dieser Struktur.",
      "Bei trennbaren Verben steht *zu* **in der Mitte**, nicht davor: *anzurufen*, nicht *zu anrufen*.",
    ],
    pruefung:
      "Schreiben Aufgabe 2 (Forumsbeitrag): *Ich finde es wichtig, dass …* / *Es ist schwer, … zu …* sind Standardbausteine.",
    ue: [
      {
        t: "luecke",
        f: "Ich habe vor, nächstes Jahr nach Berlin ___ (umziehen).",
        a: ["umzuziehen"],
        w: "Trennbares Verb: *zu* in die Mitte → **umzuziehen**.",
      },
      {
        t: "mc",
        f: "Ich kann heute leider nicht ___.",
        o: ["zu kommen", "kommen", "kommen zu"],
        a: 1,
        w: "Nach Modalverben steht der **reine Infinitiv** — kein *zu*.",
      },
      {
        t: "luecke",
        f: "Hast du Lust, am Wochenende ins Kino ___ (gehen)?",
        a: ["zu gehen"],
        w: "*Lust haben* + **zu** + Infinitiv.",
      },
      {
        t: "mc",
        f: "Es ist wichtig, jeden Tag ein bisschen ___.",
        o: ["üben", "zu üben", "geübt"],
        a: 1,
        w: "*Es ist wichtig,* … + **zu** + Infinitiv.",
      },
      {
        t: "mc",
        f: "Welcher Satz ist korrekt?",
        o: ["Ich höre die Kinder zu spielen.", "Ich höre die Kinder spielen."],
        a: 1,
        w: "Nach *hören, sehen, lassen* steht der reine Infinitiv ohne *zu*.",
      },
      {
        t: "luecke",
        f: "Vergiss nicht, mich später ___ (anrufen)!",
        a: ["anzurufen"],
        w: "*vergessen* + *zu*; trennbares Verb → **anzurufen**.",
      },
      {
        t: "satzbau",
        f: "Bau den Satz:",
        chips: ["ich", "versuche,", "früher", "einzuschlafen"],
        a: "ich versuche, früher einzuschlafen",
        w: "*versuchen* + Infinitiv mit *zu*; trennbares Verb → *zu* in der Mitte.",
      },
    ],
  },

  {
    id: "komparativ",
    tier: 3,
    n: "17",
    titel: "Komparativ & Superlativ",
    unter: "als, wie, je … desto",
    kern: "Vergleich mit als. Gleichheit mit wie. Diese beiden zu vertauschen ist der häufigste Fehler überhaupt.",
    bloecke: [
      {
        t: "tabelle",
        h: "Die drei Stufen",
        kopf: ["Positiv", "Komparativ", "Superlativ"],
        zeilen: [
          ["schnell", "schneller", "am schnellsten"],
          ["billig", "billiger", "am billigsten"],
          ["alt", "älter", "am ältesten"],
          ["groß", "größer", "am größten"],
          ["jung", "jünger", "am jüngsten"],
          ["warm", "wärmer", "am wärmsten"],
          ["gut", "besser", "am besten"],
          ["viel", "mehr", "am meisten"],
          ["gern", "lieber", "am liebsten"],
          ["hoch", "höher", "am höchsten"],
          ["nah", "näher", "am nächsten"],
          ["teuer", "teurer", "am teuersten"],
          ["dunkel", "dunkler", "am dunkelsten"],
        ],
        hinweis:
          "Kurze Adjektive bekommen oft einen Umlaut: alt, jung, groß, warm, kalt, lang, stark, kurz, hart, dumm. Die letzten fünf Zeilen sind unregelmäßig — auswendig lernen.",
      },
      {
        t: "regel",
        h: "Vergleichswörter",
        punkte: [
          "**Ungleich → als.** _Berlin ist **größer als** München._",
          "**Gleich → so … wie.** _München ist **so teuer wie** Hamburg._",
          "Verstärkung: _**viel** größer_, _**etwas** teurer_, _**genauso** teuer wie_, _**nicht so** teuer wie_.",
        ],
      },
      {
        t: "regel",
        h: "Superlativ: zwei Formen",
        punkte: [
          "**Nach dem Verb → am …sten:** _Sie läuft **am schnellsten**._",
          "**Vor dem Nomen → der/die/das …ste** (mit Adjektivendung!): _der **schnellste** Läufer_, _die **beste** Lösung_, _mit dem **günstigsten** Angebot_.",
          "Nach *-d, -t, -s, -ß, -z* schiebt sich ein **e** ein: alt → am **ältesten**, kurz → am **kürzesten**.",
        ],
      },
      {
        t: "regel",
        h: "je … desto",
        punkte: [
          "**je** + Komparativ + Nebensatz (Verb ans Ende), dann **desto** + Komparativ + Verb + Subjekt.",
          "_**Je** mehr ich **übe**, **desto** sicherer **werde ich**._",
          "_**Je** früher du **buchst**, **desto** billiger **wird** es._",
          "*desto* kann auch durch *umso* ersetzt werden.",
        ],
      },
    ],
    en: "'größer wie' is wrong — even though you'll hear Germans say it. In the exam, comparison is always als.",
    fallen: [
      "**als** für Unterschiede, **wie** für Gleichheit. Nie *„größer wie“*.",
      "Vor einem Nomen braucht der Superlativ eine **Adjektivendung**: *die beste Lösung*, nicht *die am besten Lösung*.",
      "*teuer* verliert das e: **teurer**, nicht *teuerer*.",
    ],
    pruefung:
      "Sprechen Teil 1, wenn ihr zwei Optionen vergleicht. Lesen Teil 3 (Anzeigen vergleichen). Schreiben Aufgabe 2 beim Abwägen.",
    ue: [
      {
        t: "mc",
        f: "Der Zug ist ___ das Auto.",
        o: ["schneller wie", "schneller als", "so schneller wie"],
        a: 1,
        w: "Unterschied → Komparativ + **als**.",
      },
      {
        t: "luecke",
        f: "Meine neue Wohnung ist ___ (groß) als die alte.",
        a: ["größer"],
        w: "*groß* bekommt einen Umlaut: **größer**.",
      },
      {
        t: "luecke",
        f: "Von allen Sportarten schwimme ich ___ (gern, Superlativ).",
        a: ["am liebsten"],
        w: "gern → lieber → **am liebsten** (unregelmäßig).",
      },
      {
        t: "mc",
        f: "Diese Lösung ist ___ als die andere.",
        o: ["gut", "besser", "am besten"],
        a: 1,
        w: "Komparativ von *gut* ist **besser**.",
      },
      {
        t: "mc",
        f: "Mein Bruder ist ___ ich.",
        o: ["so alt wie", "so alt als", "älter wie"],
        a: 0,
        w: "Gleichheit → **so … wie**.",
      },
      {
        t: "mc",
        f: "Das war die ___ Entscheidung meines Lebens.",
        o: ["am besten", "beste", "bester"],
        a: 1,
        w: "Superlativ vor dem Nomen → **die beste** (mit Adjektivendung).",
      },
      {
        t: "satzbau",
        f: "Bau den je-desto-Satz:",
        chips: ["je", "mehr", "man", "übt,", "desto", "leichter", "wird", "es"],
        a: "je mehr man übt, desto leichter wird es",
        w: "*je* + Nebensatz (Verb am Ende), *desto* + Komparativ + Verb + Subjekt.",
      },
    ],
  },

  {
    id: "negation",
    tier: 3,
    n: "18",
    titel: "Negation",
    unter: "nicht oder kein?",
    kern: "kein verneint Nomen. nicht verneint alles andere. Und die Position von nicht ist nicht frei.",
    bloecke: [
      {
        t: "regel",
        h: "kein oder nicht?",
        punkte: [
          "**kein** verneint ein Nomen mit **unbestimmtem Artikel** oder **ohne Artikel**. _Ich habe **kein** Auto._ / _Ich trinke **keinen** Kaffee._",
          "**nicht** verneint alles andere: Verben, Adjektive, Adverbien und Nomen mit **bestimmtem Artikel** oder **Possessivartikel**. _Das ist **nicht** mein Auto._",
          "*kein* wird dekliniert wie *ein*: kein**en**, kein**e**, kein**em** …",
        ],
      },
      {
        t: "tabelle",
        h: "Wo steht nicht?",
        kopf: ["Situation", "Position", "Beispiel"],
        zeilen: [
          ["ganzer Satz verneint", "so weit hinten wie möglich", "Ich kenne ihn **nicht**."],
          ["vor dem zweiten Verbteil", "vor Infinitiv / Partizip / Präfix", "Ich kann heute **nicht** kommen."],
          ["vor Adjektiv", "direkt davor", "Der Film war **nicht** gut."],
          ["vor Präpositionalangabe", "direkt davor", "Ich fahre **nicht** nach Berlin."],
          ["ein Teil verneint", "direkt vor diesem Teil", "**Nicht** ich habe angerufen, sondern er."],
        ],
      },
      {
        t: "liste",
        h: "Weitere Verneinungswörter",
        items: [
          ["nie / niemals", "Ich war **nie** in Japan."],
          ["nichts", "Ich habe **nichts** gehört."],
          ["niemand", "**Niemand** war zu Hause."],
          ["nirgends / nirgendwo", "Ich finde ihn **nirgends**."],
          ["noch nicht", "Er ist **noch nicht** da."],
          ["nicht mehr", "Ich rauche **nicht mehr**."],
          ["kein … mehr", "Ich habe **kein** Geld **mehr**."],
        ],
      },
    ],
    en: "Two rules: kein for nouns, nicht for everything else. Then one placement rule: nicht goes as far right as it can, but always before the second verb part.",
    fallen: [
      "Nicht *„Ich habe nicht ein Auto“*, sondern **Ich habe kein Auto**.",
      "*nicht* steht **vor** dem Infinitiv, nicht dahinter: _Ich kann **nicht kommen**._",
      "Gegenteil von *schon* ist **noch nicht**; Gegenteil von *noch* ist **nicht mehr**.",
    ],
    pruefung:
      "Hören: eine falsch verstandene Verneinung dreht die Antwort komplett um. Die Distraktoren in Hören Teil 2 arbeiten genau damit.",
    ue: [
      {
        t: "mc",
        f: "Ich habe leider ___ Zeit.",
        o: ["nicht", "keine", "kein"],
        a: 1,
        w: "*Zeit* ist ein Nomen ohne Artikel → **keine** (feminin).",
      },
      {
        t: "mc",
        f: "Das ist ___ mein Fahrrad.",
        o: ["kein", "nicht", "keine"],
        a: 1,
        w: "*mein* ist ein Possessivartikel → **nicht**.",
      },
      {
        t: "luecke",
        f: "Ich kann heute leider ___ kommen. (nicht / kein)",
        a: ["nicht"],
        w: "Verneint wird das Verb → **nicht**, und zwar vor dem Infinitiv.",
      },
      {
        t: "mc",
        f: "Ich rauche seit einem Jahr ___.",
        o: ["nicht mehr", "noch nicht", "kein mehr"],
        a: 0,
        w: "Früher ja, jetzt nicht → **nicht mehr**.",
      },
      {
        t: "mc",
        f: "Wo steht *nicht*? „Ich habe den Film ___ gesehen ___.“",
        o: ["nicht / —", "— / nicht", "nicht / nicht"],
        a: 0,
        w: "*nicht* steht **vor** dem Partizip: *Ich habe den Film **nicht** gesehen.*",
      },
      {
        t: "satzbau",
        f: "Bau den verneinten Satz:",
        chips: ["ich", "möchte", "heute", "nicht", "ins Kino", "gehen"],
        a: "ich möchte heute nicht ins kino gehen",
        w: "*nicht* steht vor der Präpositionalangabe und dem Infinitiv.",
      },
    ],
  },

  {
    id: "indirekterede",
    tier: 3,
    n: "19",
    titel: "Indirekte Rede",
    unter: "Konjunktiv I — erkennen reicht",
    kern: "Du musst ihn kaum produzieren. Aber in Zeitungstexten in Lesen steht er überall, und wer ihn nicht erkennt, missversteht den Text.",
    bloecke: [
      {
        t: "tabelle",
        h: "Konjunktiv I — die Formen, die wirklich vorkommen",
        kopf: ["Indikativ", "Konjunktiv I", "Beispiel"],
        zeilen: [
          ["er ist", "er **sei**", "Er sagte, er sei krank."],
          ["sie sind", "sie **seien**", "Sie sagten, sie seien zufrieden."],
          ["er hat", "er **habe**", "Der Minister sagte, er habe nichts gewusst."],
          ["er kann", "er **könne**", "Sie meinte, sie könne nicht kommen."],
          ["er muss", "er **müsse**", "Er sagte, er müsse arbeiten."],
          ["er wird", "er **werde**", "Sie sagte, sie werde später kommen."],
          ["er kommt", "er **komme**", "Er sagte, er komme morgen."],
        ],
        hinweis:
          "Erkennungszeichen: die Endung -e in der 3. Person Singular (er komme, er habe) — dort, wo der Indikativ -t hätte (er kommt, er hat).",
      },
      {
        t: "regel",
        h: "Wenn Konjunktiv I nicht funktioniert",
        punkte: [
          "Sieht Konjunktiv I **genauso aus wie der Indikativ** (typisch im Plural: *sie haben* → *sie haben*), weicht man auf **Konjunktiv II** aus.",
          "_Sie sagten, sie **hätten** keine Zeit._ (statt *haben*)",
          "Im gesprochenen Alltag benutzt man ohnehin fast immer **Indikativ** oder **Konjunktiv II**: _Er sagt, dass er krank **ist**._",
        ],
      },
      {
        t: "regel",
        h: "Was du wirklich produzieren musst",
        punkte: [
          "Für B1 reicht die **einfache Variante mit dass** + Indikativ: _Sie hat gesagt, **dass** sie später **kommt**._",
          "Das ist korrekt, natürlich und wird nicht abgewertet.",
          "Passe die **Pronomen und Zeitangaben** an: _„Ich komme morgen.“_ → _Er sagte, **dass er am nächsten Tag kommt**._",
        ],
      },
      {
        t: "regel",
        h: "Vergangenheit in der indirekten Rede",
        punkte: [
          "Immer **habe / sei + Partizip II** — egal, welche Vergangenheit im Original stand.",
          "_„Ich war krank.“ / „Ich bin krank gewesen.“_ → _Er sagte, er **sei** krank **gewesen**._",
          "_„Ich habe nichts gesagt.“_ → _Er behauptete, er **habe** nichts **gesagt**._",
        ],
      },
    ],
    en: "This is a recognition skill, not a production skill. Newspapers in Lesen Teil 2 use it constantly — 'er habe' signals a reported claim, not a fact.",
    fallen: [
      "*er **habe*** ≠ *er hat*. Der Konjunktiv I markiert: **das behauptet jemand**, der Autor macht es sich nicht zu eigen.",
      "In der Prüfung verlangt niemand von dir aktiven Konjunktiv I. Nutze **dass** + Indikativ und konzentriere dich auf die Pronomen.",
    ],
    pruefung:
      "Lesen Teil 2 (Zeitungsartikel) — hier entscheidet das Erkennen darüber, ob du eine Aussage dem Autor oder einer zitierten Person zuordnest. Genau darauf zielen die Distraktoren.",
    ue: [
      {
        t: "mc",
        f: "Was bedeutet: „Der Minister sagte, er habe von nichts gewusst.“?",
        o: [
          "Der Autor bestätigt: Der Minister wusste nichts.",
          "Der Minister behauptet das — der Autor sagt nicht, ob es stimmt.",
        ],
        a: 1,
        w: "Konjunktiv I markiert eine **wiedergegebene Behauptung**. Das ist in Lesen Teil 2 prüfungsrelevant.",
      },
      {
        t: "luecke",
        f: "Direkt: „Ich bin müde.“ → Indirekt: Er sagt, er ___ müde. (Konjunktiv I)",
        a: ["sei"],
        w: "*ist* → **sei**.",
      },
      {
        t: "luecke",
        f: "Direkt: „Ich kann nicht kommen.“ → Sie sagt, sie ___ nicht kommen.",
        a: ["könne"],
        w: "*kann* → **könne**.",
      },
      {
        t: "mc",
        f: "Formuliere für die Prüfung (Schreiben) am sichersten:",
        o: [
          "Sie sagte, sie komme später.",
          "Sie hat gesagt, dass sie später kommt.",
        ],
        a: 1,
        w: "Beides ist korrekt — aber **dass + Indikativ** ist die natürliche B1-Variante und fehleranfälliger ist die andere.",
      },
      {
        t: "mc",
        f: "„Sie sagten, sie ___ keine Zeit.“ Welche Form?",
        o: ["haben", "hätten", "habe"],
        a: 1,
        w: "Konjunktiv I wäre *haben* — identisch mit dem Indikativ. Also weicht man auf Konjunktiv II aus: **hätten**.",
      },
      {
        t: "luecke",
        f: "Direkt: „Ich habe nichts gesagt.“ → Er behauptete, er ___ nichts gesagt.",
        a: ["habe"],
        w: "Vergangenheit in der indirekten Rede: **habe** + Partizip II.",
      },
    ],
  },

  {
    id: "futur",
    tier: 3,
    n: "20",
    titel: "Futur I",
    unter: "werden + Infinitiv",
    kern: "Für Zukunft brauchst du meistens gar kein Futur — Präsens plus Zeitangabe reicht.",
    bloecke: [
      {
        t: "regel",
        h: "Bildung",
        punkte: [
          "**werden** (konjugiert) + **Infinitiv** am Ende.",
          "_Ich **werde** morgen **anrufen**._ / _Sie **wird** bald **umziehen**._",
          "*werden*: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden.",
        ],
      },
      {
        t: "tabelle",
        h: "Wann benutzt man was?",
        kopf: ["Bedeutung", "Form", "Beispiel"],
        zeilen: [
          ["Zukunft mit Zeitangabe", "**Präsens** (Standard!)", "Morgen fahre ich nach Berlin."],
          ["Vorhersage / Prognose", "Futur I", "Es wird morgen regnen."],
          ["Versprechen / feste Absicht", "Futur I", "Ich werde dich nicht enttäuschen."],
          ["Vermutung über die Gegenwart", "Futur I + wohl", "Er wird wohl im Stau stehen."],
        ],
        hinweis:
          "Im Alltag benutzen Deutsche für die Zukunft fast immer das Präsens. Futur I klingt formeller oder betont.",
      },
      {
        t: "regel",
        h: "Vorsicht: werden hat drei Jobs",
        punkte: [
          "**Futur:** _Ich **werde** morgen **kommen**._ (werden + Infinitiv)",
          "**Passiv:** _Das Auto **wird repariert**._ (werden + Partizip II)",
          "**Vollverb (= to become):** _Er **wird** Arzt._ / _Es **wird** kalt._",
          "Am Verb am Satzende erkennst du, welcher Fall vorliegt: Infinitiv → Futur, Partizip → Passiv, nichts → Vollverb.",
        ],
      },
    ],
    en: "German mostly does the future with the present tense. Futur I earns its keep for predictions, promises and speculation — and for telling werden's three jobs apart.",
    fallen: [
      "Verwechsle **Futur** (*wird kommen*) nicht mit **Passiv** (*wird repariert*). Der Unterschied steckt im letzten Wort: Infinitiv oder Partizip II.",
      "Perfekt von *werden* als Vollverb: _Er **ist** Arzt **geworden**._ — im Passiv dagegen: _Es **ist** repariert **worden**._",
    ],
    pruefung:
      "Selten direkt geprüft. Wichtig ist, *werden* im Text richtig zuzuordnen — sonst liest du ein Passiv als Zukunft.",
    ue: [
      {
        t: "mc",
        f: "Welcher Satz steht im **Passiv**?",
        o: ["Das Auto wird repariert.", "Das Auto wird fahren.", "Er wird Mechaniker."],
        a: 0,
        w: "*repariert* ist ein **Partizip II** → Passiv. *fahren* wäre Infinitiv → Futur.",
      },
      {
        t: "luecke",
        f: "Es ___ morgen wahrscheinlich regnen. (Futur)",
        a: ["wird"],
        w: "Vorhersage → Futur I: **wird** + Infinitiv.",
      },
      {
        t: "mc",
        f: "Wie sagt man Zukunft im Alltag am natürlichsten?",
        o: [
          "Ich werde morgen nach Berlin fahren.",
          "Morgen fahre ich nach Berlin.",
        ],
        a: 1,
        w: "Mit Zeitangabe reicht das **Präsens** — so sprechen Deutsche tatsächlich.",
      },
      {
        t: "mc",
        f: "„Meine Schwester wird Ärztin.“ Was für ein *werden* ist das?",
        o: ["Futur", "Passiv", "Vollverb (= to become)"],
        a: 2,
        w: "Kein Infinitiv, kein Partizip am Ende → **Vollverb**: sie wird Ärztin.",
      },
      {
        t: "luecke",
        f: "Keine Sorge, ich ___ dich nicht enttäuschen. (Versprechen)",
        a: ["werde"],
        w: "Festes Versprechen → Futur I: **werde**.",
      },
      {
        t: "satzbau",
        f: "Bau den Futursatz:",
        chips: ["ich", "werde", "dich", "morgen", "anrufen"],
        a: "ich werde dich morgen anrufen",
        w: "*werde* auf Position 2, Infinitiv ganz ans Ende.",
      },
    ],
  },
];

/* ---------- helpers ---------- */

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[.,!?;:]/g, "")
    .replace(/\s+/g, " ")
    .trim();

function Rich({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|_[^_]+_)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**"))
          return (
            <strong key={i} className="hl">
              {p.slice(2, -2)}
            </strong>
          );
        if (p.startsWith("_") && p.endsWith("_"))
          return (
            <em key={i} className="bsp">
              {p.slice(1, -1)}
            </em>
          );
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

const MARKS = { mc: "circle", luecke: "square", satzbau: "triangle" };
const MARK_LABEL = { mc: "Wahl", luecke: "Lücke", satzbau: "Satzbau" };
const TIERS = {
  0: {
    name: "Auffrischung A1–A2",
    note: "Die Basis. Ein Fehler hier produziert automatisch drei Fehler auf B1-Niveau.",
  },
  1: {
    name: "Fundament B1",
    note: "Ohne diese Themen bricht alles andere zusammen.",
  },
  2: { name: "Kern B1", note: "Das eigentliche Prüfungsniveau." },
  3: {
    name: "Feinschliff",
    note: "Der Unterschied zwischen bestanden und gut bestanden.",
  },
};

function Mark({ type, size = 12 }) {
  const shape = MARKS[type];
  if (shape === "circle")
    return (
      <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
        <circle cx="6" cy="6" r="6" fill="currentColor" />
      </svg>
    );
  if (shape === "square")
    return (
      <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
        <rect width="12" height="12" fill="currentColor" />
      </svg>
    );
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
      <polygon points="6,0 12,12 0,12" fill="currentColor" />
    </svg>
  );
}

/* ---------- study blocks ---------- */

function Block({ b }) {
  if (b.t === "regel")
    return (
      <section className="blk">
        <h3 className="blk-h">{b.h}</h3>
        <ul className="regel-list">
          {b.punkte.map((p, i) => (
            <li key={i}>
              <Rich text={p} />
            </li>
          ))}
        </ul>
      </section>
    );

  if (b.t === "tabelle")
    return (
      <section className="blk">
        <h3 className="blk-h">{b.h}</h3>
        <div className="tab-scroll">
          <table className="tab">
            <thead>
              <tr>
                {b.kopf.map((k, i) => (
                  <th key={i}>{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.zeilen.map((z, i) => (
                <tr key={i}>
                  {z.map((c, j) => (
                    <td key={j} className={j === 0 ? "tab-first" : ""}>
                      <Rich text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {b.hinweis && <p className="tab-note">{b.hinweis}</p>}
      </section>
    );

  if (b.t === "liste")
    return (
      <section className="blk">
        <h3 className="blk-h">{b.h}</h3>
        <dl className="dl">
          {b.items.map(([l, r], i) => (
            <div className="dl-row" key={i}>
              <dt>
                <Rich text={l} />
              </dt>
              <dd>
                <Rich text={r} />
              </dd>
            </div>
          ))}
        </dl>
      </section>
    );

  if (b.t === "bsp")
    return (
      <section className="blk">
        <h3 className="blk-h">{b.h}</h3>
        <div className="bsp-list">
          {b.paare.map(([de, note], i) => (
            <div className="bsp-row" key={i}>
              <div className="bsp-de">
                <Rich text={de} />
              </div>
              <div className="bsp-note">{note}</div>
            </div>
          ))}
        </div>
      </section>
    );

  return null;
}

/* ---------- exercises ---------- */

function MC({ ex, state, onAnswer }) {
  return (
    <div className="opts">
      {ex.o.map((o, i) => {
        let cls = "opt";
        if (state) {
          if (i === ex.a) cls += " opt-right";
          else if (i === state.picked) cls += " opt-wrong";
          else cls += " opt-dim";
        }
        return (
          <button
            key={i}
            className={cls}
            disabled={!!state}
            onClick={() => onAnswer(i === ex.a, { picked: i })}
          >
            <span className="opt-key">{String.fromCharCode(65 + i)}</span>
            <span>{o}</span>
          </button>
        );
      })}
    </div>
  );
}

function Luecke({ ex, state, onAnswer }) {
  const [v, setV] = useState("");
  const check = () => {
    if (!v.trim()) return;
    const ok = ex.a.some((a) => norm(a) === norm(v));
    onAnswer(ok, { typed: v });
  };
  return (
    <div className="fill">
      <input
        className={
          "fill-in" + (state ? (state.correct ? " fill-right" : " fill-wrong") : "")
        }
        value={state ? state.typed : v}
        disabled={!!state}
        placeholder="Antwort eintippen…"
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && check()}
        aria-label="Antwort"
      />
      {!state && (
        <button className="btn btn-solid" onClick={check}>
          Prüfen
        </button>
      )}
      {state && !state.correct && (
        <div className="fill-answer">
          Richtig: <strong>{ex.a[0]}</strong>
        </div>
      )}
    </div>
  );
}

function Satzbau({ ex, state, onAnswer }) {
  const [pool, setPool] = useState(() =>
    [...ex.chips].sort(() => Math.random() - 0.5)
  );
  const [built, setBuilt] = useState([]);
  const check = () => onAnswer(norm(built.join(" ")) === norm(ex.a), {
    built: built.join(" "),
  });
  const reset = () => {
    setBuilt([]);
    setPool([...ex.chips].sort(() => Math.random() - 0.5));
  };
  return (
    <div className="build">
      <div
        className={
          "build-line" +
          (state ? (state.correct ? " build-right" : " build-wrong") : "")
        }
      >
        {state ? (
          <span>{state.built}</span>
        ) : built.length === 0 ? (
          <span className="build-ghost">Wörter unten antippen →</span>
        ) : (
          built.map((w, i) => (
            <button
              key={i}
              className="chip chip-placed"
              onClick={() => {
                setBuilt(built.filter((_, j) => j !== i));
                setPool([...pool, w]);
              }}
            >
              {w}
            </button>
          ))
        )}
      </div>

      {!state && (
        <>
          <div className="pool">
            {pool.map((w, i) => (
              <button
                key={i}
                className="chip"
                onClick={() => {
                  setBuilt([...built, w]);
                  setPool(pool.filter((_, j) => j !== i));
                }}
              >
                {w}
              </button>
            ))}
          </div>
          <div className="build-actions">
            <button className="btn btn-ghost" onClick={reset}>
              Zurücksetzen
            </button>
            <button className="btn btn-solid" disabled={pool.length > 0} onClick={check}>
              Prüfen
            </button>
          </div>
        </>
      )}

      {state && !state.correct && (
        <div className="fill-answer">
          Richtig: <strong>{ex.a}</strong>
        </div>
      )}
    </div>
  );
}

/* ---------- app ---------- */

/* Goethe-Wortlisten A1/A2/B1 — Quelle: DWDS (dwds.de), kompakt kodiert.
   Zeile = lemma|artikel|wortart(+* = nur Plural) */
const WORTART = {n:'Nomen',v:'Verb',a:'Adjektiv',d:'Adverb',p:'Präposition',k:'Konjunktion',z:'Zahl',r:'Pronomen',t:'Artikel',i:'Partikel',j:'Ausruf',x:'Ausdruck',s:'Sonstiges'};

const ROH_A1 = `ab||p
Abend|der|n
aber||k
abfahren||v
Abfahrt|die|n
abfliegen||v
Abflug|der|n
abgeben||v
abholen||v
Absender|der|n
acht||z
Achtung|die|n
achtzehn||z
achtzig||z
Adresse|die|n
all||s
alle||r
allein||s
alleine||s
alles||r
also||k
alt||a
Alter|das|n
am||p
an||p
anbieten||v
ander||r
Anfang|der|n
anfangen||v
Angebot|das|n
anklicken||v
ankommen||v
ankreuzen||v
Ankunft|die|n
anmachen||v
anmelden||v
Anmeldung|die|n
Anrede|die|n
Anruf|der|n
Anrufbeantworter|der|n
anrufen||v
Ansage|die|n
Anschluss|der|n
Antwort|die|n
antworten||v
Anzeige|die|n
anziehen||v
Apartment|das|n
Apfel|der|n
Appartement|das|n
Appetit|der|n
April|der|n
Arbeit|die|n
arbeiten||v
arbeitslos||a
Arbeitsplatz|der|n
Arm|der|n
Arzt|der|n
auch||k
auf||p
auf sein||v
Aufgabe|die|n
aufhören||v
aufstehen||v
Aufzug|der|n
Auge|das|n
August|der|n
aus||p
aus sein||v
Ausflug|der|n
ausfüllen||v
Ausgang|der|n
Auskunft|die|n
Ausland|das|n
Ausländer|der|n
ausländisch||a
ausmachen||v
Aussage|die|n
aussehen||v
aussteigen||v
Ausweis|der|n
ausziehen||v
Auto|das|n
Autobahn|die|n
Automat|der|n
automatisch||a
Baby|das|n
Bäckerei|die|n
Bad|das|n
baden||v
Bahn|die|n
Bahnhof|der|n
Bahnsteig|der|n
bald||d
Balkon|der|n
Banane|die|n
Bank|die|n
bar||a
Bauch|der|n
Baum|der|n
Beamte|der|n
bedeuten||v
beginnen||v
bei||p
beide||s
Bein|das|n
Beispiel|das|n
bekannt||a
Bekannte|die|n
bekommen||v
benutzen||v
Beruf|der|n
besetzt||a
besichtigen||v
besser||a
best||a
bestellen||v
besuchen||v
Bett|das|n
bezahlen||v
Bier|das|n
Bild|das|n
billig||a
Birne|die|n
bis||s
bisschen||d
bitte||i
bitten||v
bitter||a
blau||a
bleiben||v
Bleistift|der|n
Blick|der|n
Blume|die|n
Bogen|der|n
bös||a
böse||a
brauchen||v
braun||a
breit||a
Brief|der|n
Briefmarke|die|n
bringen||v
Brot|das|n
Brötchen|das|n
Bruder|der|n
Buch|das|n
Buchstabe|der|n
buchstabieren||v
Bus|der|n
Butter|die|n
Café|das|n
CD|die|n
Cent|der|n
Chef|der|n
Computer|der|n
da||d
daneben||d
Dank|der|n
danke||i
danken||v
dann||d
das||t
Datum|das|n
dauern||v
dein||r
deine||r
denn||k
der||t
deutsch||a
Deutsche|die|n
Deutschland|das|n
Dezember|der|n
dich||r
die||t
Dienstag|der|n
dir||r
Doktor|der|n
Donnerstag|der|n
Doppelzimmer|das|n
Dorf|das|n
dort||d
draußen||d
drei||z
dreißig||z
dreizehn||z
dritte||z
drucken||v
drücken||v
Drucker|der|n
durch||p
Durchsage|die|n
dürfen||v
Durst|der|n
Dusche|die|n
duschen||v
E-Mail|die|n
Ecke|die|n
Ehefrau|die|n
Ehemann|der|n
Ei|das|n
eilig||a
ein||t
eine||t
einfach||a
Eingang|der|n
einhundert||z
einkaufen||v
einladen||v
Einladung|die|n
eins||z
einsteigen||v
eintausend||z
Eintritt|der|n
Einzelzimmer|das|n
elf||z
Eltern|die|n*
Empfänger|der|n
empfehlen||v
Ende|das|n
enden||v
entschuldigen||v
Entschuldigung|die|n
er||r
Ergebnis|das|n
erklären||v
erlauben||v
erste||z
Erwachsene|die|n
erzählen||v
es||r
Essen|das|n
euer||r
eure||r
Euro|der|n
Europa|das|n
Europäer|der|n
europäisch||a
fahren||v
Fahrer|der|n
Fahrkarte|die|n
Fahrrad|das|n
falsch||a
Familie|die|n
Familienname|der|n
Familienstand|der|n
Farbe|die|n
Fax|das|n
Februar|der|n
fehlen||v
Fehler|der|n
Feierabend|der|n
feiern||v
Feiertag|der|n
fernsehen||v
fertig||a
Feuer|das|n
Fieber|das|n
Film|der|n
finden||v
Firma|die|n
Fisch|der|n
Flasche|die|n
Fleisch|das|n
fliegen||v
Flughafen|der|n
Flugzeug|das|n
Formular|das|n
Foto|das|n
Frage|die|n
fragen||v
Frau|die|n
frei||a
Freitag|der|n
Freizeit|die|n
fremd||a
freuen||v
Freund|der|n
Freundin|die|n
früher||a
Frühjahr|das|n
Frühling|der|n
Frühstück|das|n
frühstücken||v
Führung|die|n
fünf||z
fünfzehn||z
fünfzig||z
für||p
Fuß|der|n
Fußball|der|n
Garten|der|n
Gast|der|n
geben||v
geboren||a
Geburtsjahr|das|n
Geburtsort|der|n
Geburtstag|der|n
gefallen||v
gegen||p
gehen||v
gehören||v
gelb||a
Geld|das|n
Gemüse|das|n
Gepäck|das|n
gerade||d
geradeaus||d
gern||d
gerne||d
Geschäft|das|n
Geschenk|das|n
geschlossen||a
Geschwister|das|n
Gespräch|das|n
gestern||d
Getränk|das|n
Gewicht|das|n
gewinnen||v
Glas|das|n
glauben||v
gleich||a
Gleis|das|n
Glück|das|n
glücklich||a
Glückwunsch|der|n
Grad|der|n
grade||d
gradeaus||d
Gramm|das|n
gratulieren||v
grau||a
grillen||v
groß||a
Größe|die|n
Großeltern|die|n*
Großmutter|die|n
Großvater|der|n
grün||a
Gruppe|die|n
Gruß|der|n
gültig||a
günstig||a
gut||a
Haar|das|n
haben||v
Hähnchen|das|n
halb||a
Halbpension|die|n
Halle|die|n
hallo||j
halten||v
Haltestelle|die|n
Hand|die|n
Handy|das|n
Haus|das|n
Hausaufgabe|die|n
Hausfrau|die|n
Hausmann|der|n
Heimat|die|n
heiraten||v
heißen||v
helfen||v
hell||a
Herbst|der|n
Herd|der|n
Herr|der|n
herzlich||a
heut||d
heute||d
hier||d
Hilfe|die|n
hinten||d
Hobby|das|n
hoch||a
Hochzeit|die|n
holen||v
hören||v
Hotel|das|n
Hund|der|n
hundert||z
Hunger|der|n
ich||r
ihm||r
ihn||r
Ihr||r
Ihre||r
immer||d
in||p
Information|die|n
ins||p
international||a
Internet|das|n
ja||s
Jacke|die|n
Jahr|das|n
Januar|der|n
jede||r
jeder||r
jedes||r
jetzt||d
Job|der|n
Jugendliche|die|n
Juli|der|n
jung||a
Junge|der|n
Juni|der|n
Kaffee|der|n
kaputt||a
Karte|die|n
Kartoffel|die|n
Kasse|die|n
kaufen||v
kein||r
kennen||v
kennenlernen||v
Kilo|das|n
Kilogramm|das|n
Kilometer|der|n
Kind|das|n
Kindergarten|der|n
Kino|das|n
Kiosk|der|n
klar||a
Klasse|die|n
Kleidung|die|n
klein||a
kochen||v
Koffer|der|n
Kollege|der|n
kommen||v
können||v
Konto|das|n
Kopf|der|n
kosten||v
krank||a
Kreditkarte|die|n
kriegen||v
Küche|die|n
Kuchen|der|n
Kugelschreiber|der|n
Kühlschrank|der|n
kulturell||a
kümmern||v
Kunde|der|n
Kundin|die|n
Kurs|der|n
kurz||a
lachen||v
Laden|der|n
Land|das|n
lang||a
lange||d
langsam||a
laufen||v
laut||a
leben||v
Lebensmittel|das|n
ledig||a
legen||v
Lehrer|der|n
leicht||a
leider||d
leise||a
lernen||v
lesen||v
letzt||a
Leute|die|n*
Licht|das|n
lieb||a
lieben||v
lieber||a
Lieblingslied|das|n
Lied|das|n
liegen||v
links||d
Liter|der|n
Lkw|der|n
Lokal|das|n
Lösung|die|n
lustig||a
machen||v
Mädchen|das|n
Mai|der|n
man||r
Mann|der|n
männlich||a
März|der|n
Maschine|die|n
Meer|das|n
mehr||a
mein||r
meine||r
meist||a
Mensch|der|n
Meter|der|n
Miete|die|n
mieten||v
Milch|die|n
Milliarde|die|n
Million|die|n
Minute|die|n
mit||p
mitbringen||v
mitkommen||v
mitmachen||v
mitnehmen||v
Mittag|der|n
Mitte|die|n
Mittwoch|der|n
Möbel|das|n
mögen||v
möglich||a
Moment|der|n
Montag|der|n
morgen||d
müde||a
Mund|der|n
müssen||v
Mutter|die|n
nach||p
Nachmittag|der|n
nächst||a
Name|der|n
Namen|der|n
nehmen||v
nein||i
neu||a
neun||z
neunzehn||z
neunzig||z
nicht||d
nichts||r
nie||d
noch||d
Norden|der|n
normal||a
November|der|n
Nummer|die|n
nur||d
oben||d
Obst|das|n
oder||k
öffnen||v
oft||d
ohne||s
Oktober|der|n
Öl|das|n
Oma|die|n
Opa|der|n
Ordnung|die|n
Ort|der|n
Osten|der|n
Papier|das|n
Partner|der|n
Partnerin|die|n
Party|die|n
Pass|der|n
Pause|die|n
Pfund|das|n
Plan|der|n
Platz|der|n
Polizei|die|n
Pommes frites||x*
Post|die|n
Postleitzahl|die|n
Praktikum|das|n
Praxis|die|n
Preis|der|n
Problem|das|n
Prospekt|der|n
Prozent|das|n
Prüfung|die|n
pünktlich||a
Quadratmeter|der|n
Rad fahren||x
rauchen||v
Raum|der|n
Rechnung|die|n
rechts||d
Regen|der|n
regnen||v
Reis|der|n
Reise|die|n
Reisebüro|das|n
Reiseführer|der|n
reisen||v
Reparatur|die|n
reparieren||v
Restaurant|das|n
Rezeption|die|n
richtig||a
riechen||v
rot||a
ruhig||a
S-Bahn|die|n
Saft|der|n
sagen||v
Salat|der|n
Salz|das|n
Samstag|der|n
Satz|der|n
Schalter|der|n
scheinen||v
schicken||v
Schild|das|n
Schinken|der|n
schlafen||v
schlecht||a
schließen||v
Schluss|der|n
Schlüssel|der|n
schmecken||v
schnell||a
schon||d
schön||a
Schrank|der|n
schreiben||v
Schuh|der|n
Schule|die|n
Schüler|der|n
schwarz||a
schwer||a
Schwester|die|n
Schwimmbad|das|n
schwimmen||v
sechs||z
sechzehn||z
sechzig||z
See|der|n
sehen||v
Sehenswürdigkeit|die|n
sehr||d
sein||r
seine||r
seit||s
Sekunde|die|n
selbständig||a
selbstständig||a
September|der|n
sich||r
sie||r
sieben||z
siebenzig||z
siebzehn||z
siebzig||z
sitzen||v
so||s
Sofa|das|n
sofort||d
Sohn|der|n
sollen||v
Sommer|der|n
Sonnabend|der|n
Sonne|die|n
Sonntag|der|n
spät||a
später||a
Speisekarte|die|n
Speisenkarte|die|n
spielen||v
Sport|der|n
Sprache|die|n
sprechen||v
Stadt|die|n
stehen||v
Stelle|die|n
stellen||v
Stock|der|n
Straße|die|n
Straßenbahn|die|n
Student|der|n
studieren||v
Studium|das|n
Stunde|die|n
suchen||v
Süden|der|n
Tag|der|n
tanzen||v
Tasche|die|n
tausend||z
Taxi|das|n
Tee|der|n
Teil|der|n
Telefon|das|n
telefonieren||v
Termin|der|n
Test|der|n
teuer||a
Text|der|n
Thema|das|n
Ticket|das|n
Tisch|der|n
Tochter|die|n
Toilette|die|n
Tomate|die|n
tot||a
treffen||v
Treppe|die|n
trinken||v
Tschüss||j
tun||v
über||p
übernachten||v
überweisen||v
Uhr|die|n
um||p
umziehen||v
und||k
unser||r
unsere||r
unsre||r
unten||d
unter||p
Unterricht|der|n
unterschreiben||v
Unterschrift|die|n
Urlaub|der|n
Vater|der|n
verboten||a
verdienen||v
Verein|der|n
verheiratet||a
verkaufen||v
Verkäufer|der|n
vermieten||v
Vermieter|der|n
verstehen||v
Verwandte|die|n
viel||a
vielleicht||d
vier||z
vierte||z
Viertel|das|n
vierzehn||z
vierzig||z
von||p
vor||p
Vormittag|der|n
Vorname|der|n
Vorsicht|die|n
vorstellen||v
Vorwahl|die|n
Wagen|der|n
wandern||v
wann||d
warten||v
warum||d
was||r
was für ein||x
was für eine||x
waschen||v
Wasser|das|n
weg sein||v
wehtun||v
weiblich||a
Wein|der|n
weiß||a
weit||a
welche||r
welcher||r
welches||r
Welt|die|n
wenig||a
wer||r
werden||v
Westen|der|n
Wetter|das|n
wichtig||a
wie||d
wie viel||d
wieder||d
wieder holen||v
wiederholen||v
Wiederhören|das|n
Wiedersehen|das|n
willkommen||a
Wind|der|n
Winter|der|n
wir||r
wissen||v
wo||d
Woche|die|n
Wochenende|das|n
Wochentag|der|n
woher||d
wohin||d
wohnen||v
Wohnung|die|n
wollen||v
Wort|das|n
wunderbar||a
zahlen||v
zehn||z
Zeit|die|n
Zeitung|die|n
Zentimeter|der|n
Zigarette|die|n
Zimmer|das|n
zirka||d
Zoll|der|n
zu||p
zu sein||v
zufrieden||a
Zug|der|n
zurück||d
zurzeit||d
zusammen||d
zwanzig||z
zwei||z
zweihundert||z
zweite||z
zwischen||p
zwölf||z
’s||r`;

const ROH_A2 = `abschließen||v
Ahnung|die|n
aktiv||a
aktuell||a
als||k
Ampel|die|n
ändern||v
anders||d
Angst|die|n
ansehen||v
Anzug|der|n
Apotheke|die|n
Apparat|der|n
ärgern||v
Artikel|der|n
auf jeden Fall||x
auf keinen Fall||x
aufmachen||v
aufpassen||v
aufräumen||v
aufregen||v
Ausbildung|die|n
ausgeben||v
ausgehen||v
auspacken||v
ausruhen||v
außer||p
außerdem||d
außerhalb||d
aussprechen||v
Ausstellung|die|n
austauschen||v
austragen||v
Babysitter|der|n
backen||v
Ball|der|n
Band|die|n
Basketball|der|n
basteln||v
bauen||v
Baustelle|die|n
beantworten||v
bedanken||v
beeilen||v
beenden||v
begründen||v
beliebt||a
bequem||a
beraten||v
Berg|der|n
berichten||v
berühmt||a
Bescheid|der|n
beschreiben||v
beschweren||v
besonders||d
bestätigen||v
bestehen||v
Besuch|der|n
besucht||a
bewerben||v
Bewerbung|die|n
bewölkt||a
Bibliothek|die|n
Blatt|das|n
blöd||a
blöde||a
Blog|das|n
blond||a
Bluse|die|n
Bohne|die|n
braten||v
Brille|die|n
Brücke|die|n
buchen||v
bunt||a
Büro|das|n
Cafeteria|die|n
chatten||v
Chefin|die|n
Club|der|n
Comic|der|n
Creme|die|n
dabei||d
dafür||d
dagegen||d
damals||d
Dame|die|n
darauf||d
darüber||d
dass||k
Datei|die|n
denken||v
deshalb||k
deutlich||a
dick||a
Ding|das|n
direkt||a
Disco|die|n
diskutieren||v
doch||d
dorther||d
dorthin||d
dringend||a
drinnen||d
drüben||d
dumm||a
dunkel||a
dünn||a
E-Book|das|n
echt||a
egal||a
Ehepartner|der|n
eigen||a
eigentlich||a
ein Mal||d
einige||r
Einkaufszentrum|das|n
einpacken||v
eintragen||v
einverstanden||a
einzeln||a
einziehen||v
Eis|das|n
endlich||d
eng||a
Erdgeschoss|das|n
Erfahrung|die|n
erinnern||v
Erlaubnis|die|n
Ermäßigung|die|n
erreichen||v
erst||d
etwas||r
Fach|das|n
Fahrplan|der|n
fallen||v
Fan|der|n
fantastisch||a
fast||d
faul||a
Feier|die|n
Fenster|das|n
Ferien|die|n*
Fest|das|n
Festival|das|n
fett||a
fit||a
fleißig||a
Flohmarkt|der|n
Flug|der|n
Fluss|der|n
Fotoapparat|der|n
fotografieren||v
freiwillig||a
freundlich||a
frisch||a
froh||a
früh||a
fühlen||v
Führerschein|der|n
Fundsache|die|n
furchtbar||a
Gabel|die|n
ganz||a
Garage|die|n
gefährlich||a
Gegenteil|das|n
gegenüber||p
Gehalt|das|n
Geldbörse|die|n
genau||a
genug||r
Gerät|das|n
Gericht|das|n
Geschichte|die|n
Geschirr|das|n
gesund||a
Gesundheit|die|n
Gewitter|das|n
Gitarre|die|n
Grippe|die|n
Hals|der|n
Hamburger|der|n
Händetuch|das|n
Handtuch|das|n
hängen||v
hart||a
hässlich||a
Hauptstadt|die|n
Haushalt|der|n
Heft|das|n
heiß||a
Heizung|die|n
Hemd|das|n
her||d
heraus||d
herein||d
herstellen||v
herunterladen||v
Himmel|der|n
hin||d
hinter||p
hoffen||v
hoffentlich||d
Homepage|die|n
Hose|die|n
husten||v
Idee|die|n
informieren||v
Insel|die|n
Instrument|das|n
intelligent||a
Interesse|das|n
interessieren||v
Interview|das|n
Jeans|die|n
jemand||r
joggen||v
Jugendherberge|die|n
Kalender|der|n
kalt||a
Kamera|die|n
Käse|der|n
Katze|die|n
Kaufhaus|das|n
Keller|der|n
Kenntnis|die|n
Kette|die|n
Kirche|die|n
klappen||v
Klavier|das|n
Kleid|das|n
klug||a
Kollegin|die|n
komisch||a
Kontakt|der|n
kontrollieren||v
Konzert|das|n
Körper|der|n
Kosmetik|die|n
kostenlos||a
Krankenhaus|das|n
Krankenkasse|die|n
Krankheit|die|n
Kredit|der|n
Kreuzung|die|n
Krimi|der|n
kühl||a
Kultur|die|n
kündigen||v
Kunst|die|n
Lampe|die|n
Landschaft|die|n
langweilig||a
Laptop|der|n
lassen||v
leer||a
leidtun||v
leihen||v
Liebe|die|n
liefern||v
Link|der|n
Löffel|der|n
Lüge|die|n
lügen||v
Lust|die|n
Magen|der|n
Mail|die|n
Mailbox|die|n
mal||d
malen||v
manch||r
manchmal||d
Mannschaft|die|n
Mantel|der|n
Markt|der|n
Medikament|das|n
meinen||v
Meinung|die|n
meistens||d
Menge|die|n
merken||v
Messe|die|n
Messer|das|n
mindestens||d
Mineralwasser|das|n
Mitarbeiter|der|n
Mittagessen|das|n
Mittel|das|n
Mobiltelefon|das|n
Mode|die|n
modern||a
Motor|der|n
Motorroller|der|n
Müll|der|n
Museum|das|n
Musik|die|n
Mütze|die|n
Nachbar|der|n
Nachbarin|die|n
Nachricht|die|n
Nächste|der|n
Nähe|die|n
nass||a
Natur|die|n
natürlich||a
nebelig||a
neben||p
nebenan||d
neblig||a
nennen||v
nervös||a
nett||a
niemand||r
nirgends||d
Note|die|n
notieren||v
Notiz|die|n
notwendig||a
Nudel|die|n
nützlich||a
offen||a
Ohr|das|n
online||d
Orange|die|n
organisieren||v
paar||r
packen||v
Paket|das|n
Parfüm|das|n
Park|der|n
parken||v
passen||v
passieren||v
Passwort|das|n
Person|die|n
Pferd|das|n
Pflanze|die|n
Pizza|die|n
Plakat|das|n
planen||v
plötzlich||a
Portion|die|n
Poster|das|n
Postkarte|die|n
praktisch||a
preiswert||a
privat||a
pro||p
probieren||v
Produkt|das|n
Programm|das|n
Projekt|das|n
prüfen||v
Pullover|der|n
putzen||v
Qualität|die|n
Quiz|das|n
Rad|das|n
Radio|das|n
raten||v
Rathaus|das|n
Rätsel|das|n
raus||d
rechnen||v
recht||a
reden||v
reich||a
Reifen|der|n
Reihe|die|n
rein||d
Reinigung|die|n
reiten||v
renovieren||v
Rentner|der|n
Rentnerin|die|n
reservieren||v
Rest|der|n
Rezept|das|n
Rind|das|n
Ring|der|n
Rock|der|n
romantisch||a
Rose|die|n
Rücken|der|n
Rucksack|der|n
rufen||v
Ruhe|die|n
rund||a
Rundgang|der|n
Sache|die|n
sammeln||v
sauber||a
sauer||a
schade||a
schädlich||a
schaffen||v
scharf||a
schenken||v
Schere|die|n
Schiff|das|n
schimpfen||v
Schirm|der|n
Schlafzimmer|das|n
schlimm||a
Schloss|das|n
Schmerz|der|n
schmutzig||a
Schnee|der|n
schneiden||v
schneien||v
Schokolade|die|n
schrecklich||a
schriftlich||a
Schülerin|die|n
schwach||a
schwanger||a
Schwein|das|n
schwierig||a
Seife|die|n
Seite|die|n
selbst||r
Sendung|die|n
Service|der|n
setzen||v
singen||v
Situation|die|n
sogar||d
sonnig||a
sonst||d
spannend||a
sparen||v
Spass|der|n
Spaß|der|n
spazieren||v
Spaziergang|der|n
Spiel|das|n
sportlich||a
Sportplatz|der|n
Sprechstunde|die|n
Stadtplan|der|n
Star|der|n
stark||a
stattfinden||v
sterben||v
Stiefel|der|n
Stift|der|n
Stipendium|das|n
Stockwerk|das|n
stören||v
Strand|der|n
streiten||v
streng||a
Stress|der|n
stressig||a
Stück|das|n
Studentin|die|n
Stuhl|der|n
super||a
Supermarkt|der|n
Suppe|die|n
surfen||v
süß||a
Süßigkeit|die|n
sympathisch||a
T-Shirt|das|n
Tablet|das|n
Tablette|die|n
Tafel|die|n
Taschengeld|das|n
Tasse|die|n
tauschen||v
Team|das|n
teilen||v
teilnehmen||v
Teller|der|n
Tennis|das|n
Theater|das|n
tief||a
Tier|das|n
Tipp|der|n
Titel|der|n
toll||a
Topf|der|n
Torte|die|n
total||a
Tour|die|n
Tourist|der|n
Touristin|die|n
tragen||v
trainieren||v
Training|das|n
Traum|der|n
träumen||v
traurig||a
trocken||a
Tür|die|n
typisch||a
üben||v
überall||d
übermorgen||d
übersetzen||v
Übersetzung|die|n
umsteigen||v
Umzug|der|n
unbedingt||a
Unfall|der|n
Universität|die|n
unterhalten||v
Unterkunft|die|n
unternehmen||v
Unterschied|der|n
untersuchen||v
unterwegs||d
verabreden||v
Veranstaltung|die|n
verbieten||v
vereinbaren||v
vergessen||v
vergleichen||v
Verkehr|der|n
Verkehrsmittel|das|n
verletzen||v
verlieben||v
verlieren||v
Vermieterin|die|n
verpassen||v
verreisen||v
verschieben||v
verschieden||a
Verspätung|die|n
versuchen||v
Vertrag|der|n
Vogel|der|n
voll||a
Volleyball|der|n
vorbei||d
vorbereiten||v
vorgestern||d
vorher||d
vorn||d
vorne||d
Vorschlag|der|n
vorwärts||d
wach||a
wählen||v
wahr||a
wahrscheinlich||a
Wald|der|n
warm||a
Wäsche|die|n
Webseite|die|n
wechseln||v
wecken||v
Weg|der|n
wegen||p
weich||a
weil||k
weinen||v
wenigstens||d
wenn||k
Werkstatt|die|n
Wettbewerb|der|n
windig||a
wirklich||a
Witz|der|n
witzig||a
Wohnzimmer|das|n
Wolke|die|n
Workshop|der|n
Wunsch|der|n
wünschen||v
wurscht||a
Wurst|die|n
Zahl|die|n
Zahn|der|n
zeichnen||v
zeigen||v
Zeitschrift|die|n
Zelt|das|n
Zentrum|das|n
Zettel|der|n
Zeugnis|das|n
ziehen||v
Ziel|das|n
Zirkus|der|n
Zitrone|die|n
Zoo|der|n
Zucker|der|n
zuerst||d
zuhören||v
zuletzt||d
zum Beispiel||x
zumachen||v
zurückfahren||v
zurückgeben||v
zurückgehen||v
zurückkommen||v
zurücklaufen||v`;

const ROH_B1 = `abbiegen||v
Abbildung|die|n
Abenteuer|das|n
Abfall|der|n
Abfalleimer|der|n
Abgas|das|n
abhangen||v
abhängen||v
abhängig||a
abheben||v
Abitur|das|n
ablehnen||v
abmachen||v
abnehmen||v
Abonnement|das|n
abonnieren||v
absagen||v
Abschied|der|n
Abschluss|der|n
Abschnitt|der|n
abschreiben||v
Absenderin|die|n
absolut||a
abstimmen||v
Abt|der|n
Abteilung|die|n
Abwart|der|n
Abwartin|die|n
abwärts||d
abwaschen||v
abwesend||a
achten||v
ähnlich||a
Aktion|die|n
Aktivität|die|n
akzeptieren||v
Alarm|der|n
Alkohol|der|n
allerbest||a
allerdings||d
allerschönst||a
allgemein||a
Alltag|der|n
alltäglich||a
Alphabet|das|n
Altenheim|das|n
alternativ||a
Alternative|die|n
Altersheim|das|n
Amt|das|n
amüsieren||v
analysieren||v
Anbieter|der|n
andererseits||d
anderseits||d
Änderung|die|n
andrerseits||d
anerkennen||v
anfangs||d
Angabe|die|n
angeben||v
Angehörige|die|n
angenehm||a
Angestellte|der|n
ängstlich||a
anhaben||v
ankündigen||v
Anlage|die|n
Anleitung|die|n
annehmen||v
Annonce|die|n
anschaffen||v
anschließen||v
anschnallen||v
ansprechen||v
Anspruch|der|n
anstellen||v
anstrengen||v
anstrengend||a
Antrag|der|n
Anwalt|der|n
Anwältin|die|n
anwenden||v
anwesend||a
Anzahl|die|n
anzeigen||v
Aprikose|die|n
Arbeiter|der|n
Arbeiterin|die|n
Arbeitserlaubnis|die|n
Arbeitslosigkeit|die|n
Arbeitsstelle|die|n
Architekt|der|n
Architektin|die|n
Ärger|der|n
ärgerlich||a
Art|die|n
Ärztin|die|n
Asyl|das|n
Atem|der|n
atmen||v
Aufenthalt|der|n
auffallen||v
auffordern||v
Aufforderung|die|n
aufführen||v
aufgeben||v
aufhalten||v
aufheben||v
aufladen||v
auflösen||v
aufmerksam||a
Aufnahme|die|n
aufnehmen||v
aufschreiben||v
Auftrag|der|n
auftreten||v
Auftritt|der|n
aufwachen||v
aufwärts||d
Augenblick|der|n
ausbilden||v
Ausdruck|der|n
ausdrucken||v
auseinander||d
Ausfahrt|die|n
ausfallen||v
Ausgabe|die|n
ausgezeichnet||a
Aushilfe|die|n
Ausnahme|die|n
ausreichen||v
ausrichten||v
ausschließen||v
ausschließlich||d
außen||d
äußerlich||a
Aussprache|die|n
ausstellen||v
aussuchen||v
Auswahl|die|n
auswählen||v
Autor|der|n
Autorin|die|n
Backofen|der|n
Backrohr|das|n
Badewanne|die|n
Ballett|das|n
Bancomat|der|n
Bancomatkarte|die|n
Bankleitzahl|die|n
Bankomat|der|n
Bankomatkarte|die|n
Bargeld|das|n
Bart|der|n
Batterie|die|n
Bau|der|n
Bauer|der|n
Bauernhof|der|n
beachten||v
Beamtin|die|n
beantragen||v
Bedarf|der|n
Bedeutung|die|n
bedienen||v
Bedienungsanleitung|die|n
Bedingung|die|n
beeinflussen||v
befinden||v
befreit||a
befriedigend||a
begegnen||v
begeistert||a
Beginn|der|n
begleiten||v
begrenzt||a
Begründung|die|n
begrüßen||v
behalten||v
behandeln||v
behaupten||v
behindern||v
Behörde|die|n
beinah||d
beinahe||d
beißen||v
Beitrag|der|n
bekanntgeben||v
Beleg|der|n
beleidigen||v
bemerken||v
bemühen||v
benötigen||v
Benzin|das|n
beobachten||v
Beratung|die|n
berechnen||v
Bereich|der|n
bereit||a
bereits||d
Bericht|der|n
beruflich||a
berufstätig||a
beruhigen||v
beschädigen||v
beschäftigen||v
Beschäftigung|die|n
beschließen||v
beschränken||v
Beschreibung|die|n
besetzen||v
besonder||a
besorgen||v
besprechen||v
Besprechung|die|n
Besserung|die|n
Bestätigung|die|n
bestimmt||a
bestrafen||v
beteiligen||v
Betrag|der|n
betreuen||v
Betreuer|der|n
Betreuerin|die|n
Betreuung|die|n
Betrieb|der|n
Betriebsrat|der|n
Betriebsrätin|die|n
betrügen||v
betrunken||a
Bevölkerung|die|n
bevor||k
Beweis|der|n
beweisen||v
Bewohner|der|n
Bewohnerin|die|n
Beziehung|die|n
bieten||v
Bildschirm|der|n
Billett|das|n
bio||a
Biologie|die|n
biologisch||a
bisher||d
blass||a
blind||a
Blitz|der|n
blitzen||v
bloß||d
blühen||v
bluten||v
Boden|der|n
Boot|das|n
Botschaft|die|n
brechen||v
Bremse|die|n
bremsen||v
brennen||v
Briefkasten|der|n
Brieftasche|die|n
Briefträger|der|n
Briefträgerin|die|n
Briefumschlag|der|n
Broschüre|die|n
Brötli|das|n
Brust|die|n
Bub|der|n
Buchhandlung|die|n
Büchse|die|n
Büfett|das|n
Buffet|das|n
Bühne|die|n
Burg|die|n
Bürger|der|n
Bürgerin|die|n
Bürste|die|n
Chance|die|n
Chipkarte|die|n
Coiffeur|der|n
Coiffeuse|die|n
Couch|die|n
Cousin|der|n
Cousine|die|n
Dach|das|n
daher||d
dahin||d
damit||d
danach||d
dankbar||a
darstellen||v
Darstellung|die|n
dasselbe||s
Daten|die|n*
Dauer|die|n
dauernd||a
Decke|die|n
dekorieren||v
Denkmal|das|n
derselbe||s
Dessert|das|n
desto||k
deswegen||d
Detail|das|n
Dialekt|der|n
Dialog|der|n
Diät|die|n
dicht||a
Dieb|der|n
dienen||v
Dienst|der|n
dies||s
diese||s
dieselbe||s
dieser||s
dieses||s
diesmal||d
digital||a
Diplom|das|n
Direktor|der|n
Direktorin|die|n
Diskothek|die|n
Diskussion|die|n
Distanz|die|n
Doktorin|die|n
Dokument|das|n
Donner|der|n
donnern||v
doppelt||a
Dose|die|n
Dreck|der|n
drehen||v
drin||d
Droge|die|n
Drogerie|die|n
Druck|der|n
durcheinander||d
Durchschnitt|der|n
durchschnittlich||a
durstig||a
duzen||v
eben||d
ebenfalls||k
ebenso||d
EC-Karte|die|n
Eck|das|n
eckig||a
Ehe|die|n
Ehepaar|das|n
eher||a
ehrlich||a
eignen||v
Eile|die|n
eilen||v
ein paar||r
Einbahnstraße|die|n
einbrechen||v
Einbrecher|der|n
Einbrecherin|die|n
Einbruch|der|n
eindeutig||a
Eindruck|der|n
einerseits||d
Einfahrt|die|n
Einfall|der|n
einfallen||v
Einfluss|der|n
einfügen||v
einführen||v
Einführung|die|n
einheitlich||a
einigen||v
Einkauf|der|n
Einkommen|das|n
Einnahme|die|n
einnehmen||v
einrichten||v
Einrichtung|die|n
einsam||a
einschalten||v
einschließlich||p
Einschreiben|das|n
einsetzen||v
einstellen||v
eintreten||v
Einwohner|der|n
Einwohnerin|die|n
einzahlen||v
Einzahlung|die|n
Einzelheit|die|n
einzig||a
Eisenbahn|die|n
elegant||a
elektrisch||a
elektronisch||a
Empfang|der|n
empfangen||v
Empfehlung|die|n
endgültig||a
Energie|die|n
Enkel|der|n
Enkelin|die|n
entdecken||v
entfernen||v
Entfernung|die|n
entgegenkommen||v
enthalten||v
entlang||s
entlassen||v
Entlassung|die|n
entscheiden||v
Entscheidung|die|n
entschließen||v
entschlossen||a
entsorgen||v
entspannen||v
entstehen||v
enttäuschen||v
Enttäuschung|die|n
entweder||k
entwickeln||v
Entwickelung|die|n
Entwicklung|die|n
Erdapfel|der|n
Erde|die|n
ereignen||v
Ereignis|das|n
erfahren||v
erfinden||v
Erfindung|die|n
Erfolg|der|n
erfolgreich||a
erforderlich||a
erfordern||v
erfüllen||v
ergänzen||v
erhalten||v
erhöhen||v
Erhöhung|die|n
erholen||v
Erholung|die|n
Erinnerung|die|n
erkälten||v
Erkältung|die|n
erkennen||v
Erklärung|die|n
erkundigen||v
erleben||v
Erlebnis|das|n
erledigen||v
erleichtern||v
ernähren||v
Ernährung|die|n
ernst||a
ernsthaft||a
Ernte|die|n
eröffnen||v
Eröffnung|die|n
Ersatz|der|n
erschöpft||a
erschrecken||v
ersetzen||v
erstellen||v
erwachsen||a
erwarten||v
Erzählung|die|n
erziehen||v
Erziehung|die|n
Essig|der|n
Etage|die|n
etwa||d
eventuell||a
ewig||a
Experte|der|n
Export|der|n
extra||d
extrem||a
Fabrik|die|n
Fachfrau|die|n
Fachleute|die|n*
Fachmann|der|n
Fähigkeit|die|n
Fahrbahn|die|n
Fähre|die|n
Fahrzeug|das|n
fair||a
Faktor|der|n
Fall|der|n
fällig||a
falls||k
fangen||v
Fantasie|die|n
farbig||a
färbig||a
Faschierte|das|n
Fasching|der|n
Fasnacht|die|n
fassen||v
faulenzen||v
Fauteuil|der|n
Feber|der|n
Feld|das|n
Fernbedienung|die|n
Fernseher|der|n
festhalten||v
festlegen||v
festnehmen||v
Festplatte|die|n
festsetzen||v
feststehen||v
feststellen||v
feucht||a
Feuerwehr|die|n
Feuerzeug|das|n
Figur|die|n
finanziell||a
finanzieren||v
Finger|der|n
flach||a
Fläche|die|n
Fleck|der|n
Fleischhauer|der|n
flexibel||a
fliehen||v
fließen||v
fließend||a
Flöte|die|n
Flucht|die|n
Flur|der|n
Flüssigkeit|die|n
Folge|die|n
folgen||v
folgend||a
fordern||v
fördern||v
Forderung|die|n
Form|die|n
Forschung|die|n
Fortbildung|die|n
Fortschritt|der|n
fortsetzen||v
Fortsetzung|die|n
Forum|das|n
Fotograf|der|n
Fotografie|die|n
frech||a
Freiheit|die|n
Fremdsprache|die|n
fressen||v
Freude|die|n
Freundschaft|die|n
Friede|der|n
Frieden|der|n
frieren||v
Friseur|der|n
Frist|die|n
Frisur|die|n
fröhlich||a
Frucht|die|n
führen||v
Führerausweis|der|n
Fundbüro|das|n
funktionieren||v
fürchten||v
Fußgänger|der|n
Fußgängerin|die|n
Fußgängerzone|die|n
füttern||v
Galerie|die|n
Gang|der|n
gar||a
Garantie|die|n
garantieren||v
Garderobe|die|n
Gas|das|n
Gasthaus|das|n
Gaststätte|die|n
Gebäck|das|n
Gebäude|das|n
Gebiet|das|n
Gebirge|das|n
gebrauchen||v
Gebrauchsanweisung|die|n
Gebühr|die|n
Geburt|die|n
Gedanke|der|n
Gedicht|das|n
Geduld|die|n
geeignet||a
Gefahr|die|n
Gefängnis|das|n
Gefühl|das|n
Gegend|die|n
Gegensatz|der|n
Gegenstand|der|n
Gegner|der|n
geheim||a
Geheimnis|das|n
Gehsteig|der|n
Geldautomat|der|n
Gelegenheit|die|n
gelingen||v
gelten||v
gemeinsam||a
Gemeinschaft|die|n
gemütlich||a
genauso||d
genehmigen||v
Generation|die|n
genießen||v
genügen||v
gerecht||a
gering||a
gesamt||a
geschehen||v
geschieden||a
Geschlecht|das|n
Geschmack|der|n
Geschwindigkeit|die|n
Geschwindigkeitsbeschränkung|die|n
Gesellschaft|die|n
Gesetz|das|n
gespannt||a
getrennt||a
Gewalt|die|n
Gewerkschaft|die|n
Gewinn|der|n
Gewissen|das|n
gewöhnen||v
Gewohnheit|die|n
gewöhnlich||a
gewohnt||a
Gewürz|das|n
gießen||v
Gift|das|n
giftig||a
Girokonto|das|n
Glace|die|n
glatt||a
gleichberechtigt||a
gleichfalls||k
gleichzeitig||a
Gold|das|n
Golf|das|n
Gott|der|n
Grafik|die|n
Gras|das|n
gratis||d
Gratulation|die|n
greifen||v
Grenze|die|n
Grill|der|n
grillieren||v
Grund|der|n
gründen||v
gründlich||a
Grundstück|das|n
grüßen||v
gucken||v
Gymnastik|die|n
Hackfleisch|das|n
Hafen|der|n
hageln||v
halbtags||d
Hälfte|die|n
Hallenbad|das|n
Halt|der|n
haltbar||a
Hammer|der|n
Handel|der|n
handeln||v
Händler|der|n
Händlerin|die|n
Handwerker|der|n
hassen||v
häufig||a
Hauptbahnhof|der|n
Hausmeister|der|n
Hausmeisterin|die|n
Haustier|das|n
Haut|die|n
heben||v
heim||d
heimlich||a
Heimweh|das|n
heizen||v
Held|der|n
Heldin|die|n
Henderl|das|n
Hendl|das|n
herausfinden||v
Herausforderung|die|n
Herkunft|die|n
Hersteller|der|n
herunterfahren||v
Herz|das|n
hieher||d
hierher||d
hinterher||d
hinterlassen||v
Hinweis|der|n
hinweisen||v
historisch||a
Hitze|die|n
hochladen||v
höchstens||d
Hof|der|n
Hoffnung|die|n
höflich||a
Höhe|die|n
Holz|das|n
Honig|der|n
Hörer|der|n
Hörerin|die|n
hübsch||a
Hügel|der|n
Hühnchen|das|n
Humor|der|n
hungrig||a
hupen||v
Hut|der|n
Hütte|die|n
ideal||a
illegal||a
Imbiss|der|n
Import|der|n
indem||k
individuell||a
Industrie|die|n
Infektion|die|n
Ingenieur|der|n
Inhalt|der|n
inklusive||p
innen||d
inner||a
innerhalb||p
Inserat|das|n
insgesamt||d
installieren||v
Institut|das|n
Integration|die|n
integrieren||v
Intelligenz|die|n
intensiv||a
Intensivkurs|der|n
interessant||a
interessiert||a
interkulturell||a
inzwischen||d
irgendein||r
irgendwann||d
irren||v
Jause|die|n
je||k
jederzeit||d
jedes Mal||d
jedoch||k
jemals||d
jeweils||d
Journalist|der|n
Journalistin|die|n
Jugend|die|n
Kabel|das|n
Kabine|die|n
Kaffeehaus|das|n
Kakao|der|n
Kälte|die|n
Kampf|der|n
kämpfen||v
Kanal|der|n
Kandidat|der|n
Kanne|die|n
Kantine|die|n
Kapitel|das|n
kaputtgehen||v
kaputtmachen||v
Karneval|der|n
Karotte|die|n
Karriere|die|n
Kassette|die|n
Kasten|der|n
Katalog|der|n
Katastrophe|die|n
Kauf|der|n
Käufer|der|n
Käuferin|die|n
kaum||d
Kellner|der|n
Kellnerin|die|n
Kennzeichen|das|n
Kerze|die|n
Kindheit|die|n
Kissen|das|n
Kiste|die|n
klagen||v
klären||v
Klassenarbeit|die|n
kleben||v
klettern||v
Klick|der|n
klicken||v
Klima|das|n
Klimaanlage|die|n
Klingel|die|n
klingeln||v
klingen||v
Klinik|die|n
klopfen||v
Kloß|der|n
knapp||a
Kneipe|die|n
Knie|das|n
Knochen|der|n
Knödel|der|n
Knopf|der|n
Koch|der|n
Köchin|die|n
Kommunikation|die|n
komplett||a
kompliziert||a
Kompromiss|der|n
Konferenz|die|n
Konfitüre|die|n
Konflikt|der|n
König|der|n
Konkurrenz|die|n
Konsulat|das|n
Konsum|der|n
konsumieren||v
Kontrolle|die|n
konzentrieren||v
Kopie|die|n
kopieren||v
Kopierer|der|n
körperlich||a
korrekt||a
Korridor|der|n
korrigieren||v
Kostüm|das|n
Kraft|die|n
Kraftfahrzeug|das|n
kräftig||a
Kraftwerk|das|n
Kranke|die|n
Krankenpfleger|der|n
Krankenschwester|die|n
Krankenwagen|der|n
kreativ||a
Kreis|der|n
Kreuz|das|n
Krieg|der|n
Kriminalpolizei|die|n
Krise|die|n
Kritik|die|n
kritisch||a
kritisieren||v
Kuli|der|n
Kündigung|die|n
Künstler|der|n
Künstlerin|die|n
künstlich||a
Kunststoff|der|n
Kursleiter|der|n
Kursleiterin|die|n
Kurve|die|n
kürzlich||a
Kuss|der|n
küssen||v
Küste|die|n
Kuvert|das|n
lächeln||v
Lage|die|n
Lager|das|n
landen||v
Landung|die|n
Landwirtschaft|die|n
Länge|die|n
Langeweile|die|n
längst||d
Langweile|die|n
langweilen||v
Lärm|der|n
Laster|der|n
Laufwerk|das|n
Laune|die|n
Lautsprecher|der|n
Lebenslauf|der|n
lecker||a
Leder|das|n
Lehre|die|n
Lehrerin|die|n
Lehrling|der|n
Lehrstelle|die|n
leiden||v
leisten||v
Leistung|die|n
leiten||v
Leiter|die|n
Leiterin|die|n
Leitung|die|n
Lerner|der|n
Lernerin|die|n
Leser|der|n
Leserin|die|n
Lexikon|das|n
Lieferung|die|n
Lift|der|n
Limonade|die|n
Linie|die|n
Lippe|die|n
Liste|die|n
Literatur|die|n
loben||v
Loch|das|n
locker||a
Lohn|der|n
lohnen||v
los||d
löschen||v
lösen||v
losfahren||v
Luft|die|n
Magazin|das|n
mager||a
Mahlzeit|die|n
Mahnung|die|n
Maler|der|n
Malerin|die|n
Mangel|der|n
Mappe|die|n
Märchen|das|n
Margarine|die|n
Marille|die|n
Marke|die|n
markieren||v
Marmelade|die|n
Material|das|n
Matura|die|n
Mauer|die|n
maximal||a
Mechaniker|der|n
Mechanikerin|die|n
Medium|das|n
Medizin|die|n
Mehl|das|n
mehrere||r
Mehrheit|die|n
Mehrwertsteuer|die|n
meinetwegen||d
Meister|der|n
melden||v
Meldung|die|n
Mensa|die|n
menschlich||a
Menü|das|n
merkwürdig||a
messen||v
Metall|das|n
Methode|die|n
Metropole|die|n
Metzger|der|n
Mieter|der|n
Mieterin|die|n
Migrant|der|n
Migrantin|die|n
Migration|die|n
mild||a
Minderheit|die|n
minimal||a
mischen||v
Mitarbeiterin|die|n
miteinander||d
Mitglied|das|n
mitteilen||v
mitten||d
mittler||a
mittlerweile||d
mobil||a
Mobilbox|die|n
Mobilität|die|n
möbliert||a
Modell|das|n
möglicherweise||d
Möglichkeit|die|n
möglichst||d
Möhre|die|n
Mond|der|n
Monitor|der|n
Motorrad|das|n
Müesli|das|n
Mühe|die|n
Müllabfuhr|die|n
Mülltonne|die|n
mündlich||a
Münze|die|n
musikalisch||a
Musiker|der|n
Musikerin|die|n
Muskel|der|n
Müsli|das|n
Mut|der|n
mutig||a
Muttersprache|die|n
nachdem||k
nachdenken||v
Nachfrage|die|n
nachher||d
Nachhilfe|die|n
nachschlagen||v
Nachspeise|die|n
Nacht|die|n
Nachteil|der|n
Nachwuchs|der|n
Nadel|die|n
Nagel|der|n
nah||a
nahe||a
nähen||v
nähern||v
Nahrungsmittel|das|n
nämlich||k
Nase|die|n
national||a
Nebel|der|n
nebenbei||d
Neffe|der|n
negativ||a
Nerv|der|n
Netz|das|n
Netzwerk|das|n
neugierig||a
Neuigkeit|die|n
neulich||d
Nichte|die|n
Nichtraucher|der|n
Nichtraucherin|die|n
niedrig||a
nirgendwo||d
noch mal||d
nochmals||d
Nordsee|die|s
normalerweise||d
Not|die|n
Notaufnahme|die|n
Notausgang|der|n
Notfall|der|n
nötig||a
Notruf|der|n
nun||d
nutzen||v
nützen||v
ob||k
Ober|der|n
Obers|das|n
obwohl||k
Ofen|der|n
offenbar||a
öffentlich||a
Öffentlichkeit|die|n
offiziell||a
öfter||a
ökologisch||a
Onkel|der|n
Oper|die|n
Operation|die|n
operieren||v
Opfer|das|n
optimistisch||a
Orchester|das|n
ordentlich||a
Ordination|die|n
ordnen||v
Ordner|der|n
Organisation|die|n
original||a
Ostsee|die|s
Ozean|der|n
Panne|die|n
Paradeiser|der|n
parallel||a
parkieren||v
Passagier|der|n
Passagierin|die|n
passiv||a
Patient|der|n
Patientin|die|n
pauschal||a
Pech|das|n
peinlich||a
Pension|die|n
pensionieren||v
Pensionist|der|n
Pensionistin|die|n
per||p
perfekt||a
Perron|der|n
Personal|das|n
Personalie|die|n
Personenstand|der|n
persönlich||a
Pfanne|die|n
Pfeffer|der|n
pflanzen||v
Pflaster|das|n
Pflaume|die|n
pflegen||v
Pfleger|der|n
Pflegerin|die|n
Pflicht|die|n
Picknick|das|n
Pille|die|n
Pilz|der|n
Planung|die|n
Plastik|das|n
Politik|die|n
Politiker|der|n
Politikerin|die|n
politisch||a
Polizist|der|n
Polizistin|die|n
populär||a
Portemonnaie|das|n
positiv||a
Poulet|das|n
Praktikant|der|n
Praktikantin|die|n
Präsentation|die|n
präsentieren||v
prima||a
Produktion|die|n
produzieren||v
Professor|der|n
Professorin|die|n
Profi|der|n
Profisportler|der|n
Profisportlerin|die|n
prost||j
Protest|der|n
protestieren||v
Prozess|der|n
Publikum|das|n
Punkt|der|n
Puppe|die|n
Qualifikation|die|n
Quartier|das|n
quer||d
Quittung|die|n
Rabatt|der|n
Radfahrer|der|n
Radfahrerin|die|n
Rahm|der|n
Rand|der|n
Rasen|der|n
rasieren||v
Rat|der|n
Ratschlag|der|n
Raucher|der|n
Raucherin|die|n
rauf||d
reagieren||v
Reaktion|die|n
realisieren||v
realistisch||a
Realität|die|n
Recherche|die|n
Rechner|der|n
rechtlich||a
rechtzeitig||a
Rede|die|n
reduzieren||v
Referat|das|n
Reform|die|n
Regal|das|n
Regel|die|n
regelmäßig||a
regeln||v
Region|die|n
regional||a
reichen||v
reif||a
Reihenfolge|die|n
reinigen||v
Reklame|die|n
Rekord|der|n
relativ||a
Religion|die|n
rennen||v
Rente|die|n
Reportage|die|n
Reporter|der|n
Reporterin|die|n
Reservierung|die|n
Respekt|der|n
retten||v
Richter|der|n
Richterin|die|n
Richtung|die|n
riesig||a
Risiko|das|n
roh||a
Rohr|das|n
Rolle|die|n
Roman|der|n
Rückfahrt|die|n
Rückkehr|die|n
rückwärts||d
Rufnummer|die|n
Runde|die|n
Rundfahrt|die|n
runterwerfen||v
Saal|der|n
Sack|der|n
Sahne|die|n
Saison|die|n
Salbe|die|n
Salon|der|n
salzig||a
sämtlich||r
Sand|der|n
Sänger|der|n
Sängerin|die|n
satt||a
Schachtel|die|n
Schaden|der|n
schalten||v
Schatten|der|n
schätzen||v
schauen||v
Schaufenster|das|n
Schauspieler|der|n
Schauspielerin|die|n
Scheibe|die|n
scheiden||v
Scheidung|die|n
schick||a
schieben||v
schief||a
schießen||v
Schlaf|der|n
Schlagobers|das|n
Schlagrahm|der|n
Schlagsahne|die|n
Schlange|die|n
schlank||a
schließlich||d
schmal||a
Schmerzmittel|das|n
schminken||v
Schmuck|der|n
Schmutz|der|n
Schnupfen|der|n
Schreck|der|n
Schrecken|der|n
schreien||v
Schrift|die|n
Schriftsteller|der|n
Schriftstellerin|die|n
Schritt|der|n
Schularbeit|die|n
Schuld|die|n
schuldig||a
Schulter|die|n
Schüssel|die|n
schütteln||v
Schutz|der|n
schützen||v
Schwammerl|der|n
Schwangerschaft|die|n
schweigen||v
Schwierigkeit|die|n
schwitzen||v
seitdem||s
Sekretär|der|n
Sekretärin|die|n
selb||s
selber||s
selbstverständlich||a
selten||a
seltsam||a
Semester|das|n
Seminar|das|n
Semmel|die|n
senden||v
Sender|der|n
Senior|der|n
Seniorin|die|n
senkrecht||a
Serie|die|n
Serviceangestellte|die|n
Sessel|der|n
sicher||a
Sicherheit|die|n
sichern||v
sichtbar||a
Sieg|der|n
siegen||v
Sieger|der|n
Siegerin|die|n
siezen||v
sinken||v
Sinn|der|n
sinnlos||a
sinnvoll||a
Sitz|der|n
Ski|der|n
sobald||k
Socke|die|n
sodass||k
sogenannt||a
solange||k
solch||s
Sonderangebot|das|n
sondern||k
Sorge|die|n
sorgen||v
Soße|die|n
Souvenir|das|n
soviel||k
sowieso||i
sowohl||k
sozial||a
Sozialarbeiter|der|n
Sozialarbeiterin|die|n
sparsam||a
spätestens||d
spazieren gehen||v
Speise|die|n
Speisewagen|der|n
Spezialist|der|n
Spezialistin|die|n
speziell||a
Spiegel|der|n
Spieler|der|n
Spielerin|die|n
Spielplatz|der|n
Spielzeug|das|n
spitz||a
Sportart|die|n
Sportler|der|n
Sportlerin|die|n
springen||v
Spritze|die|n
spülen||v
Spur|die|n
spüren||v
Stadion|das|n
städtisch||a
stammen||v
ständig||a
Standpunkt|der|n
Start|der|n
starten||v
Station|die|n
Statistik|die|n
statistisch||a
statt||p
Stau|der|n
Staub|der|n
Staub saugen||v
staubsaugen||v
stechen||v
Steckdose|die|n
stecken||v
Stecker|der|n
stehenbleiben||v
stehlen||v
steigen||v
steil||a
Stein|der|n
Stempel|der|n
Stern|der|n
Steuer|die|n
Steward|der|n
Stewardess|die|n
Stiege|die|n
Stiegenhaus|das|n
Stil|der|n
stilistisch||a
still||a
Stimme|die|n
stimmen||v
Stimmung|die|n
stinken||v
Stoff|der|n
stolz||a
stoppen||v
Störung|die|n
strafbar||a
Strafe|die|n
Strafzettel|der|n
Strecke|die|n
Streichholz|das|n
Streik|der|n
streiken||v
Streit|der|n
Strom|der|n
Strumpf|der|n
Studie|die|n
Studierende|die|n
Studio|das|n
Stufe|die|n
stumm||a
Sturm|der|n
stürzen||v
Sucht|die|n
süchtig||a
Suchtmittel|das|n
Summe|die|n
Symbol|das|n
System|das|n
Szene|die|n
Tabelle|die|n
Tagesablauf|der|n
Tal|das|n
Talent|das|n
tanken||v
Tankstelle|die|n
Tante|die|n
Tanz|der|n
Taschentuch|das|n
Tastatur|die|n
Taste|die|n
Tat|die|n
Täter|der|n
Täterin|die|n
Tätigkeit|die|n
Tatsache|die|n
tatsächlich||a
taub||a
tauchen||v
Technik|die|n
technisch||a
Technologie|die|n
Teilnahme|die|n
Teilnehmer|der|n
Teilnehmerin|die|n
teilweise||d
Teilzeit|die|n
Temperatur|die|n
Tempo|das|n
Teppich|der|n
Terminkalender|der|n
Terrasse|die|n
testen||v
theoretisch||a
Theorie|die|n
Therapie|die|n
Tierpark|der|n
tippen||v
Tod|der|n
tödlich||a
tolerant||a
Tor|das|n
Tote|die|n
Tourismus|der|n
Tradition|die|n
traditionell||a
Trainer|der|n
Trainerin|die|n
Tram|die|n
Träne|die|n
Transport|der|n
transportieren||v
Treffpunkt|der|n
treiben||v
trennen||v
Trennung|die|n
Treppenhaus|das|n
treten||v
treu||a
Trinkgeld|das|n
trocknen||v
Tropfen|der|n
Trottoir|das|n
trotz||p
trotzdem||k
Tuch|das|n
Turm|der|n
Tüte|die|n
twittern||v
Typ|der|n
U-Bahn|die|n
überfahren||v
überhaupt||d
überholen||v
überlegen||v
Übernachtung|die|n
übernehmen||v
überprüfen||v
überqueren||v
überraschen||v
Überraschung|die|n
überreden||v
Überschrift|die|n
Übersetzer|der|n
Übersetzerin|die|n
Überstunde|die|n
übertreiben||v
Überweisung|die|n
überzeugen||v
Überzeugung|die|n
üblich||a
übrig||a
übrigens||d
Übung|die|n
Ufer|das|n
umarmen||v
umdrehen||v
Umfrage|die|n
Umgebung|die|n
umgehen||v
umgekehrt||a
Umleitung|die|n
umso||k
umsonst||d
Umtausch|der|n
umtauschen||v
Umwelt|die|n
Umweltschutz|der|n
Umweltverschmutzung|die|n
unentschieden||a
ungefähr||a
ungewöhnlich||a
unglaublich||a
Unglück|das|n
unheimlich||a
Uniform|die|n
unterbrechen||v
Unterhaltung|die|n
Unterlage|die|n
unterlassen||v
Unternehmer|der|n
Unternehmerin|die|n
unterrichten||v
untersagt||a
unterscheiden||v
unterschiedlich||a
unterstreichen||v
unterstützen||v
Unterstützung|die|n
Untersuchung|die|n
Urkunde|die|n
Ursache|die|n
ursprünglich||a
Urteil|das|n
Vase|die|n
vegetarisch||a
Velo|das|n
Verabredung|die|n
verabschieden||v
verändern||v
verantwortlich||a
Verantwortung|die|n
verbessern||v
verbinden||v
Verbindung|die|n
Verbot|das|n
verbrauchen||v
Verbrecher|der|n
Verbrecherin|die|n
verbrennen||v
verbringen||v
Verdacht|der|n
verdächtig||a
Vergangenheit|die|n
vergeblich||a
Vergleich|der|n
Vergnügen|das|n
vergnügt||a
vergrößern||v
verhaften||v
Verhalten|das|n
Verhältnis|das|n
verhindern||v
Verkäuferin|die|n
Verkehrszeichen|das|n
Verlag|der|n
verlangen||v
verlängern||v
verlassen||v
verlaufen||v
Verletzung|die|n
verliebt||a
Verlierer|der|n
Verlust|der|n
vermeiden||v
Vermietung|die|n
vermissen||v
Vermittlung|die|n
vermuten||v
vermutlich||a
vernünftig||a
veröffentlichen||v
verpacken||v
verpflegen||v
verpflichten||v
verraten||v
verrückt||a
Versammlung|die|n
versäumen||v
verschmutzen||v
verschreiben||v
verschwinden||v
versichern||v
Versichertenkarte|die|n
Versicherung|die|n
versprechen||v
verständlich||a
Verständnis|das|n
verstecken||v
Versuch|der|n
verteilen||v
Vertrauen|das|n
vertreten||v
Vertreter|der|n
Vertreterin|die|n
Vertretung|die|n
verursachen||v
verurteilen||v
Verwaltung|die|n
verwandt||a
verwechseln||v
verwenden||v
verzeihen||v
Verzeihung|die|n
verzichten||v
Video|das|n
virtuell||a
Virus|das|n
Visitenkarte|die|n
Visum|das|n
Vitamin|das|n
völlig||a
Vollzeit|die|n
voneinander||d
vor allem||x
voraus||d
Voraussetzung|die|n
voraussichtlich||a
Vorbereitung|die|n
vorder||a
Vorfahrt|die|n
vorhaben||v
vorhin||d
vorkommen||v
vorläufig||a
vorlesen||v
Vorort|der|n
vorschlagen||v
Vorschrift|die|n
Vorspeise|die|n
Vorstellung|die|n
Vorstellungsgespräch|das|n
Vorteil|der|n
Vortrag|der|n
Vorwurf|der|n
waagerecht||a
waagrecht||a
wachsen||v
Wahl|die|n
wahnsinnig||a
während||s
Wahrheit|die|n
Wand|die|n
Wanderung|die|n
Wandrung|die|n
Ware|die|n
Wärme|die|n
warnen||v
Waschmittel|das|n
Wecker|der|n
weder||k
weigern||v
weiter||a
Weiterbildung|die|n
weltenweit||a
weltweit||a
wenden||v
Werbung|die|n
werfen||v
Werk|das|n
Werkzeug|das|n
wert||a
wertlos||a
wertvoll||a
weshalb||d
wetten||v
Wetterbericht|der|n
Wettervorhersage|die|n
widersprechen||v
Wiederholung|die|n
wiegen||v
Wiese|die|n
wieso||d
wild||a
winken||v
wirken||v
Wirklichkeit|die|n
Wirkung|die|n
Wirt|der|n
Wirtin|die|n
Wirtschaft|die|n
Wissenschaftler|der|n
Wissenschaftlerin|die|n
wohl||a
Wohnort|der|n
Wohnsitz|der|n
Wolle|die|n
Wörterbuch|das|n
worüber||d
worum||d
Wunde|die|n
Wunder|das|n
wundern||v
wunderschön||a
wütend||a
zählen||v
zahlreich||a
Zahlung|die|n
Zahnbürste|die|n
Zahncreme|die|n
Zahnpasta|die|n
Zange|die|n
Zeichen|das|n
Zeichnung|die|n
Zeile|die|n
Zeitpunkt|der|n
zelten||v
zentral||a
zerstören||v
Zertifikat|das|n
Zeug|das|n
Zeuge|der|n
Zeugin|die|n
ziemlich||a
Zins|der|n
Zivilstand|der|n
Znüni|das|n
Zone|die|n
zubereiten||v
Zufall|der|n
zufällig||a
Zugang|der|n
zugänglich||a
zugehen||v
Zuhause|das|n
Zuhörer|der|n
Zuhörerin|die|n
Zukunft|die|n
zukünftig||a
zumindest||d
zunächst||s
Zünder|der|n
Zündholz|das|n
zunehmen||v
zurechtkommen||v
zusagen||v
Zusammenarbeit|die|n
zusammenfassen||v
Zusammenhang|der|n
zusätzlich||a
zuschauen||v
Zuschauer|der|n
Zuschauerin|die|n
Zuschlag|der|n
Zustand|der|n
zuständig||a
zustimmen||v
Zustimmung|die|n
Zutat|die|n
zuverlässig||a
Zvieri|das|n
zwar||k
Zweck|der|n
Zweifel|der|n
zweifeln||v
Zweitsprache|die|n
Zwiebel|die|n
zwingen||v`;



/* ---------- Wortschatz: Datenaufbereitung ---------- */

/* A1-Übersetzungen (EN/TR) + Beispielsätze — von Claude verfasst.
   Format je Zeile: lemma\ten\ttr\tbeispiel\tbeispiel_en */
const UEB_A1 = `ab	from / off	itibaren / -den	Ab Montag arbeite ich in Berlin.	From Monday I'll work in Berlin.
Abend	evening	akşam	Am Abend lese ich gern ein Buch.	In the evening I like to read a book.
aber	but	ama / fakat	Ich komme, aber ich habe wenig Zeit.	I'll come, but I have little time.
abfahren	to depart	kalkmak / hareket etmek	Der Bus fährt um acht Uhr ab.	The bus departs at eight o'clock.
Abfahrt	departure	kalkış / hareket	Die Abfahrt ist auf Gleis drei.	The departure is on platform three.
abfliegen	to depart (by plane)	uçakla kalkmak	Das Flugzeug fliegt um zehn Uhr ab.	The plane takes off at ten o'clock.
Abflug	departure (flight)	kalkış (uçak)	Der Abflug verspätet sich um eine Stunde.	The departure is delayed by one hour.
abgeben	to hand in	teslim etmek	Ich muss das Formular morgen abgeben.	I have to hand in the form tomorrow.
abholen	to pick up	almak / karşılamak	Kannst du mich vom Bahnhof abholen?	Can you pick me up from the station?
Absender	sender	gönderen	Der Absender des Briefes ist unbekannt.	The sender of the letter is unknown.
acht	eight	sekiz	Es ist acht Uhr am Morgen.	It is eight o'clock in the morning.
Achtung	attention / caution	dikkat	Achtung, die Tür schließt automatisch!	Attention, the door closes automatically!
achtzehn	eighteen	on sekiz	Mein Bruder ist achtzehn Jahre alt.	My brother is eighteen years old.
achtzig	eighty	seksen	Meine Oma ist achtzig Jahre alt.	My grandma is eighty years old.
Adresse	address	adres	Wie lautet deine neue Adresse?	What is your new address?
all	all	bütün / hep	All das habe ich schon erledigt.	I've already taken care of all that.
alle	all / everyone	herkes / hepsi	Alle Freunde kommen zur Party.	All the friends are coming to the party.
allein	alone	yalnız	Ich wohne allein in einer kleinen Wohnung.	I live alone in a small apartment.
alleine	alone	yalnız başına	Sie reist gern alleine.	She likes to travel alone.
alles	everything	her şey	Alles ist heute sehr teuer.	Everything is very expensive today.
also	so / therefore	yani / öyleyse	Es regnet, also bleibe ich zu Hause.	It's raining, so I'll stay home.
alt	old	yaşlı / eski	Mein Vater ist fünfzig Jahre alt.	My father is fifty years old.
Alter	age	yaş	Das Alter spielt bei uns keine Rolle.	Age doesn't matter to us.
am	at the / on the	-de / -da (belirli zaman)	Am Montag habe ich frei.	On Monday I have the day off.
an	at / on	-de / -a	Das Bild hängt an der Wand.	The picture hangs on the wall.
anbieten	to offer	sunmak / teklif etmek	Das Hotel bietet kostenloses WLAN an.	The hotel offers free WiFi.
ander	other	diğer	Ich nehme das andere Zimmer.	I'll take the other room.
Anfang	beginning	başlangıç	Der Anfang des Films war spannend.	The beginning of the film was exciting.
anfangen	to begin	başlamak	Der Kurs fängt um neun Uhr an.	The course begins at nine o'clock.
Angebot	offer	teklif / kampanya	Der Supermarkt hat ein gutes Angebot.	The supermarket has a good offer.
anklicken	to click (on)	tıklamak	Bitte klicken Sie auf den blauen Button.	Please click on the blue button.
ankommen	to arrive	varmak	Der Zug kommt um sieben Uhr an.	The train arrives at seven o'clock.
ankreuzen	to tick / check off	işaretlemek	Bitte kreuzen Sie die richtige Antwort an.	Please tick the correct answer.
Ankunft	arrival	varış	Die Ankunft ist um zwölf Uhr.	The arrival is at twelve o'clock.
anmachen	to switch on	açmak (cihaz)	Kannst du bitte das Licht anmachen?	Can you please switch on the light?
anmelden	to register	kaydolmak	Ich muss mich für den Kurs anmelden.	I have to register for the course.
Anmeldung	registration	kayıt	Die Anmeldung ist ab morgen möglich.	Registration is possible from tomorrow.
Anrede	salutation	hitap / selamlama	Die Anrede in der E-Mail war sehr höflich.	The salutation in the email was very polite.
Anruf	phone call	telefon araması	Ich habe einen wichtigen Anruf bekommen.	I received an important phone call.
Anrufbeantworter	answering machine	telesekreter	Sprich bitte auf den Anrufbeantworter.	Please speak on the answering machine.
anrufen	to call (phone)	telefonla aramak	Ich rufe dich heute Abend an.	I'll call you this evening.
Ansage	announcement	anons / duyuru	Die Ansage im Bahnhof war leise.	The announcement at the station was quiet.
Anschluss	connection	bağlantı	Ich habe den Anschluss nach Köln verpasst.	I missed the connection to Cologne.
Antwort	answer	cevap	Ich warte noch auf deine Antwort.	I'm still waiting for your answer.
antworten	to answer	cevap vermek	Kannst du mir bitte schnell antworten?	Can you answer me quickly, please?
Anzeige	advertisement / ad	ilan	Ich habe eine Anzeige für die Wohnung aufgegeben.	I placed an ad for the apartment.
anziehen	to put on / dress	giymek	Zieh bitte eine warme Jacke an.	Please put on a warm jacket.
Apartment	apartment	apartman dairesi	Das Apartment hat einen kleinen Balkon.	The apartment has a small balcony.
Apfel	apple	elma	Ich esse jeden Tag einen Apfel.	I eat an apple every day.
Appartement	apartment	apartman dairesi	Wir mieten ein Appartement am Meer.	We're renting an apartment by the sea.
Appetit	appetite	iştah	Guten Appetit beim Essen!	Enjoy your meal!
April	April	Nisan	Im April wird es langsam warm.	In April it slowly gets warm.
Arbeit	work	iş	Meine Arbeit macht mir viel Spaß.	My work is a lot of fun for me.
arbeiten	to work	çalışmak	Ich arbeite von Montag bis Freitag.	I work from Monday to Friday.
arbeitslos	unemployed	işsiz	Er ist seit zwei Monaten arbeitslos.	He has been unemployed for two months.
Arbeitsplatz	workplace / job	işyeri	Mein Arbeitsplatz ist im Zentrum.	My workplace is in the city center.
Arm	arm	kol	Ich habe mir den Arm gebrochen.	I broke my arm.
Arzt	doctor	doktor	Ich muss morgen zum Arzt gehen.	I have to go to the doctor tomorrow.
auch	also / too	de / da	Ich komme auch zur Party.	I'm coming to the party too.
auf	on / open	üzerinde / açık	Das Buch liegt auf dem Tisch.	The book is on the table.
auf sein	to be open / awake	açık olmak / uyanık olmak	Ist der Laden noch auf?	Is the shop still open?
Aufgabe	task / exercise	görev / ödev	Die Aufgabe war nicht schwer.	The task wasn't difficult.
aufhören	to stop	durdurmak / bırakmak	Bitte hör auf zu rauchen.	Please stop smoking.
aufstehen	to get up	kalkmak (yataktan)	Ich stehe jeden Tag um sechs Uhr auf.	I get up at six o'clock every day.
Aufzug	elevator	asansör	Der Aufzug ist leider kaputt.	The elevator is unfortunately broken.
Auge	eye	göz	Sie hat wunderschöne blaue Augen.	She has beautiful blue eyes.
August	August	Ağustos	Im August fahren wir in den Urlaub.	In August we go on vacation.
aus	from / out of	-den / dışına	Ich komme aus der Türkei.	I come from Turkey.
aus sein	to be over / off	bitmiş olmak / kapalı olmak	Der Film ist schon aus.	The movie is already over.
Ausflug	excursion / trip	gezi	Am Wochenende machen wir einen Ausflug.	On the weekend we're going on an excursion.
ausfüllen	to fill out	doldurmak (form)	Bitte füllen Sie das Formular aus.	Please fill out the form.
Ausgang	exit	çıkış	Der Ausgang ist links neben der Kasse.	The exit is on the left next to the checkout.
Auskunft	information	bilgi / danışma	Ich brauche eine Auskunft über die Abfahrtszeiten.	I need information about the departure times.
Ausland	abroad	yurt dışı	Sie studiert ein Jahr im Ausland.	She's studying abroad for a year.
Ausländer	foreigner	yabancı	Viele Ausländer leben in dieser Stadt.	Many foreigners live in this city.
ausländisch	foreign	yabancı (sıfat)	Er spricht drei ausländische Sprachen.	He speaks three foreign languages.
ausmachen	to switch off	kapatmak (cihaz)	Mach bitte das Licht aus.	Please switch off the light.
Aussage	statement	ifade / beyan	Seine Aussage war sehr klar.	His statement was very clear.
aussehen	to look / appear	görünmek	Du siehst heute müde aus.	You look tired today.
aussteigen	to get off / out	inmek (araçtan)	Wir steigen an der nächsten Haltestelle aus.	We're getting off at the next stop.
Ausweis	ID card	kimlik	Zeigen Sie bitte Ihren Ausweis.	Please show your ID card.
ausziehen	to take off / move out	çıkarmak / taşınmak (evden)	Zieh bitte die Schuhe aus.	Please take off your shoes.
Auto	car	araba	Ich fahre mit dem Auto zur Arbeit.	I drive to work by car.
Autobahn	highway	otoyol	Auf der Autobahn gibt es einen Stau.	There's a traffic jam on the highway.
Automat	vending machine	otomat	Am Automaten kann man Tickets kaufen.	You can buy tickets at the machine.
automatisch	automatic	otomatik	Die Tür öffnet sich automatisch.	The door opens automatically.
Baby	baby	bebek	Das Baby schläft den ganzen Tag.	The baby sleeps all day.
Bäckerei	bakery	fırın	Ich kaufe Brot in der Bäckerei.	I buy bread at the bakery.
Bad	bathroom	banyo	Das Bad ist leider sehr klein.	The bathroom is unfortunately very small.
baden	to bathe	yıkanmak / banyo yapmak	Die Kinder baden gern im See.	The children like to bathe in the lake.
Bahn	train / railway	tren	Ich fahre lieber mit der Bahn.	I prefer to travel by train.
Bahnhof	train station	tren istasyonu	Der Bahnhof liegt im Zentrum.	The train station is in the city center.
Bahnsteig	platform	peron	Der Zug fährt von Bahnsteig zwei ab.	The train departs from platform two.
bald	soon	yakında	Wir sehen uns bald wieder.	We'll see each other again soon.
Balkon	balcony	balkon	Wir frühstücken oft auf dem Balkon.	We often have breakfast on the balcony.
Banane	banana	muz	Ich esse morgens gern eine Banane.	I like to eat a banana in the morning.
Bank	bank / bench	banka / bank	Ich hebe Geld bei der Bank ab.	I withdraw money at the bank.
bar	in cash	nakit	Ich zahle lieber bar als mit Karte.	I prefer to pay in cash rather than by card.
Bauch	belly / stomach	karın	Mir tut der Bauch weh.	My stomach hurts.
Baum	tree	ağaç	Vor dem Haus steht ein großer Baum.	There's a big tree in front of the house.
Beamte	official / civil servant	memur	Der Beamte hat meinen Ausweis kontrolliert.	The official checked my ID.
bedeuten	to mean	anlamına gelmek	Was bedeutet dieses Wort auf Deutsch?	What does this word mean in German?
beginnen	to begin	başlamak	Der Film beginnt um acht Uhr.	The film begins at eight o'clock.
bei	at / with / near	yanında / -de	Ich wohne bei meinen Eltern.	I live with my parents.
beide	both	her ikisi de	Beide Kinder gehen zur Schule.	Both children go to school.
Bein	leg	bacak	Er hat sich beim Sport das Bein verletzt.	He injured his leg while doing sports.
Beispiel	example	örnek	Kannst du mir ein Beispiel geben?	Can you give me an example?
bekannt	known / familiar	tanınmış / bilinen	Dieses Restaurant ist sehr bekannt.	This restaurant is very well-known.
Bekannte	acquaintance	tanıdık	Ich habe eine Bekannte in Berlin.	I have an acquaintance in Berlin.
bekommen	to get / receive	almak (elde etmek)	Ich habe ein Paket bekommen.	I received a package.
benutzen	to use	kullanmak	Darf ich Ihr Telefon benutzen?	May I use your phone?
Beruf	profession	meslek	Was sind Sie von Beruf?	What is your profession?
besetzt	occupied / busy	dolu / meşgul	Der Tisch am Fenster ist besetzt.	The table by the window is occupied.
besichtigen	to visit / tour	ziyaret etmek / gezmek	Wir möchten das Schloss besichtigen.	We would like to tour the castle.
besser	better	daha iyi	Mir geht es heute besser.	I feel better today.
best	best	en iyi	Das ist das beste Restaurant der Stadt.	That's the best restaurant in the city.
bestellen	to order	sipariş etmek	Ich möchte eine Pizza bestellen.	I would like to order a pizza.
besuchen	to visit	ziyaret etmek	Ich besuche meine Großeltern am Sonntag.	I'm visiting my grandparents on Sunday.
Bett	bed	yatak	Ich gehe früh ins Bett.	I'm going to bed early.
bezahlen	to pay	ödemek	Kann ich mit Karte bezahlen?	Can I pay by card?
Bier	beer	bira	Er trinkt gern ein kaltes Bier.	He likes to drink a cold beer.
Bild	picture	resim	Das Bild hängt im Wohnzimmer.	The picture hangs in the living room.
billig	cheap	ucuz	Dieses Hotel ist sehr billig.	This hotel is very cheap.
Birne	pear / light bulb	armut / ampul	Ich esse gern eine reife Birne.	I like to eat a ripe pear.
bis	until	kadar	Ich arbeite bis fünf Uhr.	I work until five o'clock.
bisschen	a little / a bit	biraz	Ich spreche ein bisschen Deutsch.	I speak a little German.
bitte	please	lütfen	Kannst du mir bitte helfen?	Can you please help me?
bitten	to ask / request	rica etmek	Ich bitte Sie um Verständnis.	I ask for your understanding.
bitter	bitter	acı	Der Kaffee schmeckt sehr bitter.	The coffee tastes very bitter.
blau	blue	mavi	Der Himmel ist heute blau.	The sky is blue today.
bleiben	to stay / remain	kalmak	Ich bleibe heute zu Hause.	I'm staying home today.
Bleistift	pencil	kurşun kalem	Hast du einen Bleistift für mich?	Do you have a pencil for me?
Blick	view / glance	bakış / manzara	Von hier hat man einen schönen Blick.	From here you have a beautiful view.
Blume	flower	çiçek	Ich kaufe meiner Mutter Blumen.	I'm buying flowers for my mother.
Bogen	sheet (of paper) / arch	tabaka / kemer	Ich brauche noch einen Bogen Papier.	I still need a sheet of paper.
bös	angry / bad	kızgın / kötü	Sei mir nicht bös, ich habe es vergessen.	Don't be angry with me, I forgot.
böse	angry / evil	kızgın / kötü	Warum bist du so böse auf mich?	Why are you so angry with me?
brauchen	to need	ihtiyaç duymak	Ich brauche noch etwas Zeit.	I still need some time.
braun	brown	kahverengi	Sie hat schöne braune Augen.	She has beautiful brown eyes.
breit	wide	geniş	Die Straße ist sehr breit.	The street is very wide.
Brief	letter	mektup	Ich habe einen Brief von meiner Freundin bekommen.	I received a letter from my friend.
Briefmarke	stamp	pul	Ich brauche eine Briefmarke für den Brief.	I need a stamp for the letter.
bringen	to bring	getirmek	Kannst du mir bitte Wasser bringen?	Can you please bring me water?
Brot	bread	ekmek	Wir kaufen frisches Brot beim Bäcker.	We buy fresh bread at the bakery.
Brötchen	bread roll	küçük ekmek / sandviç ekmeği	Zum Frühstück gibt es Brötchen.	There are bread rolls for breakfast.
Bruder	brother	erkek kardeş	Mein Bruder wohnt in München.	My brother lives in Munich.
Buch	book	kitap	Ich lese gerade ein spannendes Buch.	I'm currently reading an exciting book.
Buchstabe	letter (of alphabet)	harf	Das Wort beginnt mit dem Buchstaben A.	The word begins with the letter A.
buchstabieren	to spell	harflemek / hecelemek	Können Sie Ihren Namen buchstabieren?	Can you spell your name?
Bus	bus	otobüs	Ich fahre mit dem Bus zur Schule.	I take the bus to school.
Butter	butter	tereyağı	Ich streiche Butter aufs Brot.	I spread butter on the bread.
Café	café	kafe	Wir treffen uns im Café um drei Uhr.	We're meeting at the café at three o'clock.
CD	CD	CD	Ich habe die neue CD von meiner Lieblingsband.	I have the new CD from my favorite band.
Cent	cent	sent	Das kostet nur fünfzig Cent.	That only costs fifty cents.
Chef	boss	patron	Mein Chef ist sehr freundlich.	My boss is very friendly.
Computer	computer	bilgisayar	Ich arbeite jeden Tag am Computer.	I work on the computer every day.
da	there / since	orada / çünkü	Da ist mein Auto, direkt vor dem Haus.	There is my car, right in front of the house.
daneben	next to it	yanında	Der Supermarkt ist da, und daneben ist die Bank.	The supermarket is there, and next to it is the bank.
Dank	thanks	teşekkür	Vielen Dank für deine Hilfe!	Thank you very much for your help!
danke	thank you	teşekkürler	Danke, das war sehr nett von dir.	Thanks, that was very kind of you.
danken	to thank	teşekkür etmek	Ich danke dir für das schöne Geschenk.	I thank you for the lovely gift.
dann	then	sonra / o zaman	Zuerst esse ich, dann gehe ich schlafen.	First I eat, then I go to sleep.
das	the / that	o / bu (nötr)	Das ist mein neues Fahrrad.	That is my new bicycle.
Datum	date	tarih	Welches Datum haben wir heute?	What is today's date?
dauern	to take (time) / last	sürmek (zaman)	Die Fahrt dauert zwei Stunden.	The journey takes two hours.
dein	your	senin	Ist das dein Auto?	Is that your car?
deine	your	senin	Wie heißt deine Schwester?	What's your sister's name?
denn	because / for	çünkü	Ich bleibe zu Hause, denn ich bin krank.	I'm staying home, because I'm sick.
der	the	o (eril)	Der Mann steht vor der Tür.	The man is standing in front of the door.
deutsch	German	Almanca / Alman	Ich lerne seit zwei Jahren deutsch.	I've been learning German for two years.
Deutsche	German (person)	Alman (kişi)	Meine Nachbarin ist eine Deutsche.	My neighbor is a German.
Deutschland	Germany	Almanya	Ich lebe seit fünf Jahren in Deutschland.	I've been living in Germany for five years.
Dezember	December	Aralık	Im Dezember feiern wir Weihnachten.	In December we celebrate Christmas.
dich	you (accusative)	seni	Ich liebe dich sehr.	I love you very much.
die	the	o (dişil/çoğul)	Die Frau kauft Brot beim Bäcker.	The woman buys bread at the bakery.
Dienstag	Tuesday	Salı	Am Dienstag habe ich einen Termin.	On Tuesday I have an appointment.
dir	to you (dative)	sana	Ich gebe dir mein Buch.	I'll give you my book.
Doktor	doctor	doktor	Herr Doktor, ich habe starke Kopfschmerzen.	Doctor, I have a bad headache.
Donnerstag	Thursday	Perşembe	Der Kurs findet jeden Donnerstag statt.	The course takes place every Thursday.
Doppelzimmer	double room	çift kişilik oda	Wir buchen ein Doppelzimmer im Hotel.	We're booking a double room at the hotel.
Dorf	village	köy	Meine Großeltern wohnen in einem kleinen Dorf.	My grandparents live in a small village.
dort	there	orada	Dort drüben ist die Bushaltestelle.	Over there is the bus stop.
draußen	outside	dışarıda	Die Kinder spielen draußen im Garten.	The children are playing outside in the garden.
drei	three	üç	Ich habe drei Geschwister.	I have three siblings.
dreißig	thirty	otuz	Sie ist dreißig Jahre alt.	She is thirty years old.
dreizehn	thirteen	on üç	Das Kind ist dreizehn Jahre alt.	The child is thirteen years old.
dritte	third	üçüncü	Wir wohnen im dritten Stock.	We live on the third floor.
drucken	to print	yazdırmak	Ich muss noch ein Dokument drucken.	I still need to print a document.
drücken	to push / press	basmak / itmek	Drücken Sie bitte den grünen Knopf.	Please press the green button.
Drucker	printer	yazıcı	Mein Drucker funktioniert leider nicht.	My printer unfortunately doesn't work.
durch	through	içinden / aracılığıyla	Wir gehen durch den Park.	We're walking through the park.
Durchsage	announcement	anons	Hast du die Durchsage im Zug gehört?	Did you hear the announcement on the train?
dürfen	to be allowed to	izin sahibi olmak	Hier darf man nicht rauchen.	You are not allowed to smoke here.
Durst	thirst	susuzluk	Ich habe großen Durst nach dem Sport.	I'm very thirsty after doing sports.
Dusche	shower	duş	Das Zimmer hat eine eigene Dusche.	The room has its own shower.
duschen	to shower	duş almak	Ich dusche jeden Morgen.	I shower every morning.
E-Mail	email	e-posta	Ich schreibe dir später eine E-Mail.	I'll write you an email later.
Ecke	corner	köşe	Der Laden ist gleich um die Ecke.	The shop is just around the corner.
Ehefrau	wife	eş (kadın)	Seine Ehefrau arbeitet als Lehrerin.	His wife works as a teacher.
Ehemann	husband	eş (erkek)	Ihr Ehemann kocht sehr gern.	Her husband likes to cook very much.
Ei	egg	yumurta	Zum Frühstück esse ich ein Ei.	For breakfast I eat an egg.
eilig	urgent / in a hurry	acele	Ich habe es heute sehr eilig.	I'm in a big hurry today.
ein	a / one	bir	Ich hätte gern ein Glas Wasser.	I would like a glass of water.
eine	a / one	bir	Ich habe eine Frage an dich.	I have a question for you.
einfach	simple / one-way	basit / tek yön	Diese Aufgabe ist wirklich einfach.	This task is really simple.
Eingang	entrance	giriş	Der Eingang ist auf der linken Seite.	The entrance is on the left side.
einhundert	one hundred	yüz	Das Buch kostet einhundert Euro.	The book costs one hundred euros.
einkaufen	to shop	alışveriş yapmak	Ich gehe samstags immer einkaufen.	I always go shopping on Saturdays.
einladen	to invite	davet etmek	Ich lade dich zu meiner Party ein.	I'm inviting you to my party.
Einladung	invitation	davet	Vielen Dank für die Einladung!	Thank you very much for the invitation!
eins	one	bir	Es ist eins Uhr mittags.	It's one o'clock in the afternoon.
einsteigen	to get in / board	binmek (araca)	Wir steigen gleich in den Zug ein.	We're about to board the train.
eintausend	one thousand	bin	Das Auto kostet eintausend Euro.	The car costs one thousand euros.
Eintritt	admission / entry	giriş ücreti	Der Eintritt kostet zehn Euro.	Admission costs ten euros.
Einzelzimmer	single room	tek kişilik oda	Ich möchte ein Einzelzimmer buchen.	I would like to book a single room.
elf	eleven	on bir	Der Kurs beginnt um elf Uhr.	The course begins at eleven o'clock.
Eltern	parents	ebeveynler	Meine Eltern wohnen in Hamburg.	My parents live in Hamburg.
Empfänger	recipient	alıcı	Der Empfänger des Pakets ist nicht zu Hause.	The recipient of the package isn't home.
empfehlen	to recommend	tavsiye etmek	Können Sie mir ein gutes Restaurant empfehlen?	Can you recommend a good restaurant?
Ende	end	son	Am Ende des Films war ich sehr überrascht.	At the end of the film I was very surprised.
enden	to end	bitmek / sona ermek	Der Film endet um zehn Uhr.	The film ends at ten o'clock.
entschuldigen	to excuse / apologize	özür dilemek	Entschuldigen Sie bitte die Verspätung.	Please excuse the delay.
Entschuldigung	excuse me / apology	özür / affedersiniz	Entschuldigung, wo ist der Bahnhof?	Excuse me, where is the train station?
er	he	o (erkek)	Er kommt aus Spanien.	He comes from Spain.
Ergebnis	result	sonuç	Das Ergebnis der Prüfung war gut.	The result of the exam was good.
erklären	to explain	açıklamak	Kannst du mir die Regel erklären?	Can you explain the rule to me?
erlauben	to allow	izin vermek	Meine Eltern erlauben mir das nicht.	My parents don't allow me to do that.
erste	first	birinci	Das ist mein erster Tag im neuen Job.	This is my first day at the new job.
Erwachsene	adult	yetişkin	Der Eintritt für Erwachsene kostet zehn Euro.	Admission for adults costs ten euros.
erzählen	to tell / narrate	anlatmak	Erzähl mir bitte von deinem Urlaub.	Please tell me about your vacation.
es	it	o (nötr)	Es regnet heute den ganzen Tag.	It rains all day today.
Essen	food / meal	yemek	Das Essen im Restaurant war lecker.	The food at the restaurant was delicious.
euer	your (pl.)	sizin	Ist das euer Haus?	Is that your house?
eure	your (pl.)	sizin	Wie heißt eure Lehrerin?	What's your teacher's name?
Euro	euro	euro	Das kostet fünf Euro.	That costs five euros.
Europa	Europe	Avrupa	Wir reisen diesen Sommer durch Europa.	We're traveling through Europe this summer.
Europäer	European (person)	Avrupalı	Viele Europäer sprechen mehrere Sprachen.	Many Europeans speak several languages.
europäisch	European	Avrupa'ya ait	Die europäische Union hat viele Mitglieder.	The European Union has many members.
fahren	to drive / go	gitmek (araçla)	Wir fahren morgen nach Berlin.	We're driving to Berlin tomorrow.
Fahrer	driver	şoför	Der Fahrer des Busses war sehr freundlich.	The bus driver was very friendly.
Fahrkarte	ticket (travel)	bilet (ulaşım)	Ich kaufe eine Fahrkarte nach München.	I'm buying a ticket to Munich.
Fahrrad	bicycle	bisiklet	Ich fahre jeden Tag mit dem Fahrrad zur Arbeit.	I ride my bicycle to work every day.
falsch	wrong / false	yanlış	Diese Antwort ist leider falsch.	This answer is unfortunately wrong.
Familie	family	aile	Meine Familie ist sehr wichtig für mich.	My family is very important to me.
Familienname	surname	soyad	Wie lautet Ihr Familienname?	What is your surname?
Familienstand	marital status	medeni durum	Bitte geben Sie Ihren Familienstand an.	Please state your marital status.
Farbe	color	renk	Welche Farbe magst du am liebsten?	Which color do you like best?
Fax	fax	faks	Ich schicke Ihnen die Unterlagen per Fax.	I'll send you the documents by fax.
Februar	February	Şubat	Im Februar ist es meistens noch kalt.	In February it's usually still cold.
fehlen	to be missing / lacking	eksik olmak	In dem Formular fehlt eine Unterschrift.	A signature is missing on the form.
Fehler	mistake	hata	Ich habe einen Fehler in der Aufgabe gemacht.	I made a mistake in the exercise.
Feierabend	end of the workday	iş çıkışı	Endlich ist Feierabend!	Finally, the workday is over!
feiern	to celebrate	kutlamak	Wir feiern morgen meinen Geburtstag.	We're celebrating my birthday tomorrow.
Feiertag	public holiday	resmi tatil	Am Feiertag sind alle Geschäfte geschlossen.	On the public holiday all shops are closed.
fernsehen	to watch TV	televizyon izlemek	Abends sehen wir oft fern.	In the evening we often watch TV.
fertig	ready / finished	hazır / bitmiş	Bist du mit den Hausaufgaben fertig?	Are you finished with your homework?
Feuer	fire	ateş	Im Kamin brennt ein warmes Feuer.	A warm fire is burning in the fireplace.
Fieber	fever	ateş (hastalık)	Ich habe hohes Fieber und bleibe im Bett.	I have a high fever and I'm staying in bed.
Film	film / movie	film	Wir schauen heute Abend einen Film.	We're watching a movie tonight.
finden	to find	bulmak	Ich kann meinen Schlüssel nicht finden.	I can't find my key.
Firma	company	şirket	Er arbeitet für eine große Firma.	He works for a large company.
Fisch	fish	balık	Freitags essen wir oft Fisch.	On Fridays we often eat fish.
Flasche	bottle	şişe	Bring bitte eine Flasche Wasser mit.	Please bring a bottle of water.
Fleisch	meat	et	Sie isst kein Fleisch mehr.	She no longer eats meat.
fliegen	to fly	uçmak	Wir fliegen nächste Woche nach Italien.	We're flying to Italy next week.
Flughafen	airport	havalimanı	Der Flughafen ist eine Stunde entfernt.	The airport is an hour away.
Flugzeug	airplane	uçak	Das Flugzeug landet pünktlich.	The airplane lands on time.
Formular	form	form / belge	Bitte füllen Sie das Formular vollständig aus.	Please fill out the form completely.
Foto	photo	fotoğraf	Ich mache ein Foto von der Landschaft.	I'm taking a photo of the landscape.
Frage	question	soru	Ich habe noch eine Frage zur Prüfung.	I still have a question about the exam.
fragen	to ask	sormak	Darf ich dich etwas fragen?	May I ask you something?
Frau	woman / Mrs.	kadın / Bayan	Die Frau neben mir liest ein Buch.	The woman next to me is reading a book.
frei	free	boş / özgür	Ist dieser Platz noch frei?	Is this seat still free?
Freitag	Friday	Cuma	Am Freitag habe ich keine Zeit.	I don't have time on Friday.
Freizeit	free time	boş zaman	In meiner Freizeit lese ich gern.	In my free time I like to read.
fremd	foreign / strange	yabancı	Diese Stadt ist mir noch fremd.	This city is still strange to me.
freuen	to be glad / look forward to	sevinmek	Ich freue mich auf deinen Besuch.	I'm looking forward to your visit.
Freund	friend (male) / boyfriend	arkadaş / erkek arkadaş	Mein Freund kommt aus Frankreich.	My friend comes from France.
Freundin	friend (female) / girlfriend	arkadaş / kız arkadaş	Meine Freundin studiert in Berlin.	My friend is studying in Berlin.
früher	earlier / in the past	eskiden / önceden	Früher habe ich in Köln gewohnt.	I used to live in Cologne.
Frühjahr	spring	ilkbahar	Im Frühjahr blühen die Blumen.	In spring the flowers bloom.
Frühling	spring	ilkbahar	Der Frühling ist meine Lieblingsjahreszeit.	Spring is my favorite season.
Frühstück	breakfast	kahvaltı	Das Frühstück ist im Hotelpreis enthalten.	Breakfast is included in the hotel price.
frühstücken	to have breakfast	kahvaltı yapmak	Wir frühstücken heute später.	We're having breakfast later today.
Führung	guided tour / leadership	rehberli tur / liderlik	Die Führung durch das Museum war interessant.	The guided tour through the museum was interesting.
fünf	five	beş	Ich habe fünf Geschwister.	I have five siblings.
fünfzehn	fifteen	on beş	Der Kurs dauert fünfzehn Wochen.	The course lasts fifteen weeks.
fünfzig	fifty	elli	Mein Vater wird bald fünfzig.	My father will soon turn fifty.
für	for	için	Das Geschenk ist für dich.	The gift is for you.
Fuß	foot	ayak	Wir gehen zu Fuß zum Bahnhof.	We're walking to the train station.
Fußball	football / soccer	futbol	Er spielt jeden Samstag Fußball.	He plays football every Saturday.
Garten	garden	bahçe	Im Sommer sitzen wir oft im Garten.	In summer we often sit in the garden.
Gast	guest	misafir	Wir erwarten heute Abend Gäste.	We're expecting guests tonight.
geben	to give	vermek	Kannst du mir das Salz geben?	Can you give me the salt?
geboren	born	doğmuş	Ich bin in Istanbul geboren.	I was born in Istanbul.
Geburtsjahr	year of birth	doğum yılı	Bitte geben Sie Ihr Geburtsjahr an.	Please state your year of birth.
Geburtsort	place of birth	doğum yeri	Mein Geburtsort ist Ankara.	My place of birth is Ankara.
Geburtstag	birthday	doğum günü	Ich habe morgen Geburtstag.	Tomorrow is my birthday.
gefallen	to please / like	hoşuna gitmek	Die Wohnung gefällt mir sehr gut.	I like the apartment very much.
gegen	against / around (time)	karşı / civarında	Ich komme gegen acht Uhr an.	I'll arrive around eight o'clock.
gehen	to go / walk	gitmek	Ich gehe jetzt nach Hause.	I'm going home now.
gehören	to belong to	ait olmak	Dieses Auto gehört meinem Bruder.	This car belongs to my brother.
gelb	yellow	sarı	Die Sonne ist gelb.	The sun is yellow.
Geld	money	para	Ich habe nicht genug Geld dabei.	I don't have enough money with me.
Gemüse	vegetables	sebze	Ich esse jeden Tag frisches Gemüse.	I eat fresh vegetables every day.
Gepäck	luggage	bagaj	Mein Gepäck ist noch nicht angekommen.	My luggage hasn't arrived yet.
gerade	just / straight	tam şu anda / düz	Ich koche gerade das Abendessen.	I'm just cooking dinner right now.
geradeaus	straight ahead	düz ileri	Gehen Sie einfach geradeaus.	Just go straight ahead.
gern	gladly / like to	seve seve	Ich helfe dir gern.	I'm glad to help you.
gerne	gladly / like to	seve seve	Ich trinke gerne Tee am Morgen.	I like to drink tea in the morning.
Geschäft	shop / business	dükkan / iş	Das Geschäft schließt um acht Uhr.	The shop closes at eight o'clock.
Geschenk	gift	hediye	Das ist ein Geschenk für meine Mutter.	This is a gift for my mother.
geschlossen	closed	kapalı	Das Museum ist montags geschlossen.	The museum is closed on Mondays.
Geschwister	siblings	kardeşler	Hast du Geschwister?	Do you have siblings?
Gespräch	conversation	konuşma	Wir hatten ein langes Gespräch.	We had a long conversation.
gestern	yesterday	dün	Gestern war ich beim Arzt.	Yesterday I was at the doctor's.
Getränk	beverage	içecek	Welches Getränk möchten Sie?	Which beverage would you like?
Gewicht	weight	ağırlık	Das Gewicht des Koffers ist zu hoch.	The weight of the suitcase is too high.
gewinnen	to win	kazanmak	Unsere Mannschaft hat das Spiel gewonnen.	Our team won the game.
Glas	glass	bardak / cam	Ich hätte gern ein Glas Wasser.	I would like a glass of water.
glauben	to believe / think	inanmak / sanmak	Ich glaube, es regnet gleich.	I think it's about to rain.
gleich	same / soon	aynı / hemen	Ich komme gleich zu dir.	I'll come to you right away.
Gleis	platform / track	peron / ray	Der Zug fährt von Gleis fünf ab.	The train departs from platform five.
Glück	luck / happiness	şans / mutluluk	Ich wünsche dir viel Glück!	I wish you lots of luck!
glücklich	happy	mutlu	Ich bin sehr glücklich mit meinem Leben.	I'm very happy with my life.
Glückwunsch	congratulations	tebrik	Herzlichen Glückwunsch zum Geburtstag!	Happy birthday!
Grad	degree	derece	Heute sind es dreißig Grad.	Today it's thirty degrees.
grade	just (colloquial)	tam şu anda	Ich bin grade unterwegs.	I'm just on my way.
gradeaus	straight ahead (colloquial)	düz ileri	Fahren Sie gradeaus bis zur Ampel.	Drive straight ahead to the traffic light.
Gramm	gram	gram	Ich brauche fünfhundert Gramm Mehl.	I need five hundred grams of flour.
gratulieren	to congratulate	tebrik etmek	Ich gratuliere dir zur bestandenen Prüfung.	I congratulate you on passing the exam.
grau	gray	gri	Der Himmel ist heute grau.	The sky is gray today.
grillen	to grill / barbecue	mangal yapmak	Im Sommer grillen wir oft im Garten.	In summer we often barbecue in the garden.
groß	big / tall	büyük / uzun boylu	Mein Bruder ist sehr groß.	My brother is very tall.
Größe	size	beden / boyut	Welche Größe brauchen Sie?	What size do you need?
Großeltern	grandparents	büyükanne ve büyükbaba	Meine Großeltern wohnen auf dem Land.	My grandparents live in the countryside.
Großmutter	grandmother	büyükanne	Meine Großmutter kocht sehr gut.	My grandmother cooks very well.
Großvater	grandfather	büyükbaba	Mein Großvater erzählt gern Geschichten.	My grandfather likes to tell stories.
grün	green	yeşil	Der Wald ist im Sommer sehr grün.	The forest is very green in summer.
Gruppe	group	grup	Wir arbeiten heute in kleinen Gruppen.	Today we're working in small groups.
Gruß	greeting	selam	Viele Grüße an deine Familie!	Best regards to your family!
gültig	valid	geçerli	Der Ausweis ist noch fünf Jahre gültig.	The ID is valid for five more years.
günstig	cheap / favorable	uygun fiyatlı	Diese Wohnung ist sehr günstig.	This apartment is very cheap.
gut	good	iyi	Das Essen schmeckt sehr gut.	The food tastes very good.
Haar	hair	saç	Sie hat lange, blonde Haare.	She has long, blonde hair.
haben	to have	sahip olmak	Ich habe heute keine Zeit.	I don't have time today.
Hähnchen	chicken (food)	tavuk (yemek)	Ich esse gern gegrilltes Hähnchen.	I like to eat grilled chicken.
halb	half	yarım	Es ist halb neun.	It's half past eight.
Halbpension	half board	yarım pansiyon	Wir haben Halbpension im Hotel gebucht.	We booked half board at the hotel.
Halle	hall	salon	Das Konzert findet in der großen Halle statt.	The concert takes place in the big hall.
hallo	hello	merhaba	Hallo, wie geht es dir?	Hello, how are you?
halten	to hold / stop	tutmak / durmak	Der Bus hält an jeder Haltestelle.	The bus stops at every stop.
Haltestelle	stop (bus/tram)	durak	Die nächste Haltestelle ist der Marktplatz.	The next stop is the market square.
Hand	hand	el	Gib mir bitte deine Hand.	Please give me your hand.
Handy	mobile phone	cep telefonu	Mein Handy hat keinen Akku mehr.	My mobile phone is out of battery.
Haus	house	ev	Wir wohnen in einem kleinen Haus.	We live in a small house.
Hausaufgabe	homework	ev ödevi	Ich mache meine Hausaufgaben nach der Schule.	I do my homework after school.
Hausfrau	housewife	ev hanımı	Meine Nachbarin ist Hausfrau.	My neighbor is a housewife.
Hausmann	house husband	ev erkeği	Er ist seit einem Jahr Hausmann.	He has been a house husband for a year.
Heimat	homeland	vatan / anavatan	Meine Heimat ist die Türkei.	My homeland is Turkey.
heiraten	to marry	evlenmek	Sie heiraten nächsten Sommer.	They're getting married next summer.
heißen	to be called	adında olmak	Wie heißt du?	What is your name?
helfen	to help	yardım etmek	Kannst du mir bitte helfen?	Can you please help me?
hell	bright / light	aydınlık / açık renk	Das Zimmer ist sehr hell.	The room is very bright.
Herbst	autumn / fall	sonbahar	Im Herbst werden die Blätter bunt.	In autumn the leaves turn colorful.
Herd	stove	ocak	Der Herd in der Küche ist neu.	The stove in the kitchen is new.
Herr	Mr. / gentleman	Bay / bey	Herr Müller wartet vor der Tür.	Mr. Müller is waiting outside the door.
herzlich	cordial / warm	içten / samimi	Herzlichen Glückwunsch zur bestandenen Prüfung!	Warm congratulations on passing the exam!
heut	today (colloquial)	bugün	Heut habe ich leider keine Zeit.	I unfortunately don't have time today.
heute	today	bugün	Heute ist das Wetter sehr schön.	The weather is very nice today.
hier	here	burada	Ich wohne seit zwei Jahren hier.	I've been living here for two years.
Hilfe	help	yardım	Vielen Dank für deine Hilfe!	Thank you very much for your help!
hinten	at the back	arkada	Die Kinder sitzen hinten im Auto.	The children sit at the back of the car.
Hobby	hobby	hobi	Mein Hobby ist Fotografieren.	My hobby is photography.
hoch	high / tall	yüksek	Der Berg ist sehr hoch.	The mountain is very high.
Hochzeit	wedding	düğün	Ihre Hochzeit war wunderschön.	Their wedding was beautiful.
holen	to fetch / get	getirmek / almak	Ich hole schnell Brot vom Bäcker.	I'll quickly get bread from the bakery.
hören	to hear / listen	duymak / dinlemek	Ich höre gern Musik.	I like to listen to music.
Hotel	hotel	otel	Wir übernachten in einem kleinen Hotel.	We're staying at a small hotel.
Hund	dog	köpek	Unser Hund heißt Max.	Our dog's name is Max.
hundert	hundred	yüz	Das kostet ungefähr hundert Euro.	That costs about a hundred euros.
Hunger	hunger	açlık	Ich habe großen Hunger.	I'm very hungry.
ich	I	ben	Ich komme aus der Türkei.	I come from Turkey.
ihm	to him (dative)	ona (erkek)	Ich gebe ihm das Buch.	I'm giving him the book.
ihn	him (accusative)	onu (erkek)	Ich sehe ihn jeden Tag.	I see him every day.
Ihr	your (formal)	sizin	Ist das Ihr Auto?	Is that your car?
Ihre	your (formal)	sizin	Wie lautet Ihre Adresse?	What is your address?
immer	always	her zaman	Er kommt immer pünktlich.	He always arrives on time.
in	in	içinde	Ich wohne in Berlin.	I live in Berlin.
Information	information	bilgi	Ich brauche mehr Informationen dazu.	I need more information about that.
ins	into the	içine	Wir gehen ins Kino.	We're going to the cinema.
international	international	uluslararası	Die Firma ist international bekannt.	The company is internationally known.
Internet	internet	internet	Ich surfe gern im Internet.	I like to surf the internet.
ja	yes	evet	Ja, ich komme gern mit.	Yes, I'll gladly come along.
Jacke	jacket	ceket	Zieh eine warme Jacke an.	Put on a warm jacket.
Jahr	year	yıl	Ich lerne seit einem Jahr Deutsch.	I've been learning German for a year.
Januar	January	Ocak	Im Januar ist es meistens sehr kalt.	In January it's usually very cold.
jede	every / each	her	Jede Woche gehe ich einkaufen.	Every week I go shopping.
jeder	every / each	her	Jeder Mensch braucht Urlaub.	Every person needs a vacation.
jedes	every / each	her	Jedes Kind bekommt ein Geschenk.	Every child gets a present.
jetzt	now	şimdi	Ich muss jetzt leider gehen.	I unfortunately have to go now.
Job	job	iş	Ich suche einen neuen Job.	I'm looking for a new job.
Jugendliche	teenager / young person	genç	Viele Jugendliche nutzen soziale Medien.	Many teenagers use social media.
Juli	July	Temmuz	Im Juli fahren wir ans Meer.	In July we go to the seaside.
jung	young	genç	Sie ist noch sehr jung.	She is still very young.
Junge	boy	erkek çocuk	Der Junge spielt im Garten.	The boy is playing in the garden.
Juni	June	Haziran	Im Juni beginnen die Sommerferien.	Summer vacation starts in June.
Kaffee	coffee	kahve	Ich trinke morgens immer Kaffee.	I always drink coffee in the morning.
kaputt	broken	bozuk / kırık	Mein Handy ist leider kaputt.	My phone is unfortunately broken.
Karte	card / map / ticket	kart / harita / bilet	Ich zahle mit Karte.	I'll pay by card.
Kartoffel	potato	patates	Wir essen heute Kartoffeln mit Fleisch.	We're eating potatoes with meat today.
Kasse	cash register / checkout	kasa	Bitte gehen Sie zur Kasse.	Please go to the checkout.
kaufen	to buy	satın almak	Ich kaufe ein neues Fahrrad.	I'm buying a new bicycle.
kein	no / not any	hiç	Ich habe heute kein Geld dabei.	I don't have any money with me today.
kennen	to know (someone/something)	tanımak / bilmek	Ich kenne diese Stadt sehr gut.	I know this city very well.
kennenlernen	to get to know / meet	tanışmak	Ich möchte dich gern kennenlernen.	I would like to get to know you.
Kilo	kilo	kilo	Ich kaufe zwei Kilo Äpfel.	I'm buying two kilos of apples.
Kilogramm	kilogram	kilogram	Der Koffer wiegt fünfzehn Kilogramm.	The suitcase weighs fifteen kilograms.
Kilometer	kilometer	kilometre	Der Bahnhof ist zwei Kilometer entfernt.	The train station is two kilometers away.
Kind	child	çocuk	Das Kind spielt im Park.	The child is playing in the park.
Kindergarten	kindergarten	anaokulu	Mein Sohn geht in den Kindergarten.	My son goes to kindergarten.
Kino	cinema	sinema	Wir gehen heute ins Kino.	We're going to the cinema today.
Kiosk	kiosk	büfe	Am Kiosk kann man Zeitungen kaufen.	You can buy newspapers at the kiosk.
klar	clear / of course	açık / tabii ki	Klar, ich helfe dir gern!	Sure, I'll gladly help you!
Klasse	class	sınıf	Unsere Klasse hat zwanzig Schüler.	Our class has twenty students.
Kleidung	clothing	giysi	Ich kaufe neue Kleidung für den Winter.	I'm buying new clothing for winter.
klein	small	küçük	Unsere Wohnung ist ziemlich klein.	Our apartment is quite small.
kochen	to cook	yemek pişirmek	Ich koche heute Abend Pasta.	I'm cooking pasta tonight.
Koffer	suitcase	bavul	Mein Koffer ist sehr schwer.	My suitcase is very heavy.
Kollege	colleague	iş arkadaşı	Mein Kollege hilft mir oft.	My colleague often helps me.
kommen	to come	gelmek	Kommst du morgen zur Party?	Are you coming to the party tomorrow?
können	to be able to / can	yapabilmek	Ich kann sehr gut kochen.	I can cook very well.
Konto	bank account	hesap	Ich habe ein neues Konto eröffnet.	I opened a new bank account.
Kopf	head	kafa / baş	Mir tut der Kopf weh.	My head hurts.
kosten	to cost	mal olmak	Wie viel kostet dieses Buch?	How much does this book cost?
krank	sick / ill	hasta	Ich bin heute leider krank.	I'm unfortunately sick today.
Kreditkarte	credit card	kredi kartı	Ich zahle mit Kreditkarte.	I'll pay with my credit card.
kriegen	to get (colloquial)	almak (günlük dil)	Ich kriege morgen mein Zeugnis.	I'm getting my report card tomorrow.
Küche	kitchen	mutfak	Die Küche ist sehr modern.	The kitchen is very modern.
Kuchen	cake	kek / pasta	Meine Oma backt einen leckeren Kuchen.	My grandma bakes a delicious cake.
Kugelschreiber	ballpoint pen	tükenmez kalem	Hast du einen Kugelschreiber für mich?	Do you have a pen for me?
Kühlschrank	refrigerator	buzdolabı	Die Milch ist im Kühlschrank.	The milk is in the refrigerator.
kulturell	cultural	kültürel	Die Stadt bietet viele kulturelle Angebote.	The city offers many cultural activities.
kümmern	to take care of	ilgilenmek	Ich kümmere mich um meine kranke Oma.	I'm taking care of my sick grandma.
Kunde	customer (male)	müşteri	Der Kunde wartet an der Kasse.	The customer is waiting at the checkout.
Kundin	customer (female)	müşteri (kadın)	Die Kundin möchte das Kleid umtauschen.	The customer wants to exchange the dress.
Kurs	course	kurs	Ich besuche einen Deutschkurs.	I'm attending a German course.
kurz	short	kısa	Der Film war ziemlich kurz.	The film was quite short.
lachen	to laugh	gülmek	Wir haben den ganzen Abend gelacht.	We laughed all evening.
Laden	shop / store	dükkan	Der Laden hat bis acht Uhr geöffnet.	The shop is open until eight o'clock.
Land	country	ülke	Aus welchem Land kommst du?	Which country do you come from?
lang	long	uzun	Der Weg zur Arbeit ist sehr lang.	The way to work is very long.
lange	for a long time	uzun süre	Ich warte schon lange auf dich.	I've been waiting for you for a long time.
langsam	slow	yavaş	Bitte sprechen Sie langsamer.	Please speak more slowly.
laufen	to run / walk	koşmak / yürümek	Ich laufe jeden Morgen im Park.	I run in the park every morning.
laut	loud	gürültülü	Die Musik ist mir zu laut.	The music is too loud for me.
leben	to live	yaşamak	Ich lebe seit drei Jahren in Deutschland.	I have been living in Germany for three years.
Lebensmittel	groceries / food	gıda / market ürünleri	Ich kaufe Lebensmittel im Supermarkt.	I buy groceries at the supermarket.
ledig	single (unmarried)	bekar	Ich bin ledig und habe keine Kinder.	I am single and have no children.
legen	to lay / put	koymak / yatırmak	Ich lege das Buch auf den Tisch.	I'm putting the book on the table.
Lehrer	teacher	öğretmen	Mein Lehrer ist sehr geduldig.	My teacher is very patient.
leicht	easy / light	kolay / hafif	Die Prüfung war überraschend leicht.	The exam was surprisingly easy.
leider	unfortunately	maalesef	Ich kann leider nicht kommen.	I unfortunately can't come.
leise	quiet	sessiz	Bitte sei leise, das Baby schläft.	Please be quiet, the baby is sleeping.
lernen	to learn	öğrenmek	Ich lerne seit zwei Jahren Deutsch.	I've been learning German for two years.
lesen	to read	okumak	Ich lese jeden Abend ein Buch.	I read a book every evening.
letzt	last	son	Das war unser letzter Urlaubstag.	That was our last day of vacation.
Leute	people	insanlar	Viele Leute waren auf der Party.	Many people were at the party.
Licht	light	ışık	Mach bitte das Licht an.	Please turn on the light.
lieb	dear / kind	sevgili / tatlı	Sie ist eine sehr liebe Person.	She is a very kind person.
lieben	to love	sevmek	Ich liebe meine Familie sehr.	I love my family very much.
lieber	rather / preferably	tercihen	Ich trinke lieber Tee als Kaffee.	I prefer tea to coffee.
Lieblingslied	favorite song	en sevilen şarkı	Das ist mein Lieblingslied.	This is my favorite song.
Lied	song	şarkı	Sie singt ein trauriges Lied.	She's singing a sad song.
liegen	to lie / be located	yatmak / bulunmak	Das Buch liegt auf dem Tisch.	The book is lying on the table.
links	left	sol	Die Post ist links neben der Bank.	The post office is to the left of the bank.
Liter	liter	litre	Ich kaufe zwei Liter Milch.	I'm buying two liters of milk.
Lkw	truck	kamyon	Ein großer Lkw blockiert die Straße.	A big truck is blocking the road.
Lokal	restaurant / pub	lokanta / mekan	Wir treffen uns in einem gemütlichen Lokal.	We're meeting at a cozy restaurant.
Lösung	solution	çözüm	Ich habe eine gute Lösung für das Problem.	I have a good solution for the problem.
lustig	funny	komik / eğlenceli	Der Film war wirklich lustig.	The film was really funny.
machen	to do / make	yapmak	Was machst du heute Abend?	What are you doing tonight?
Mädchen	girl	kız çocuk	Das Mädchen spielt mit ihrer Puppe.	The girl is playing with her doll.
Mai	May	Mayıs	Im Mai wird das Wetter schon warm.	In May the weather already gets warm.
man	one / people (impersonal)	insan (genel)	Man kann hier gut parken.	You can park well here.
Mann	man / husband	erkek / koca	Der Mann trägt einen schwarzen Anzug.	The man is wearing a black suit.
männlich	male	erkek (cinsiyet)	Bitte kreuzen Sie an: männlich oder weiblich.	Please tick: male or female.
März	March	Mart	Im März beginnt der Frühling.	Spring begins in March.
Maschine	machine	makine	Die Maschine ist leider kaputt.	The machine is unfortunately broken.
Meer	sea	deniz	Wir fahren im Sommer ans Meer.	In summer we go to the sea.
mehr	more	daha fazla	Ich möchte mehr über dich wissen.	I would like to know more about you.
mein	my	benim	Das ist mein Auto.	That is my car.
meine	my	benim	Meine Schwester wohnt in Köln.	My sister lives in Cologne.
meist	most (of the time)	çoğunlukla	Meist arbeite ich von zu Hause aus.	Most of the time I work from home.
Mensch	human / person	insan	Jeder Mensch ist anders.	Every person is different.
Meter	meter	metre	Die Wohnung hat fünfzig Quadratmeter.	The apartment has fifty square meters.
Miete	rent	kira	Die Miete ist diesen Monat gestiegen.	The rent has increased this month.
mieten	to rent	kiralamak	Wir mieten ein Auto für den Urlaub.	We're renting a car for the vacation.
Milch	milk	süt	Ich trinke morgens gern Milch.	I like to drink milk in the morning.
Milliarde	billion	milyar	Die Firma macht Milliarden Umsatz.	The company makes billions in revenue.
Million	million	milyon	Die Stadt hat über eine Million Einwohner.	The city has over a million inhabitants.
Minute	minute	dakika	Ich komme in fünf Minuten.	I'll be there in five minutes.
mit	with	ile	Ich fahre mit dem Bus zur Arbeit.	I take the bus to work.
mitbringen	to bring along	beraberinde getirmek	Kannst du bitte Wein mitbringen?	Can you please bring wine along?
mitkommen	to come along	birlikte gelmek	Möchtest du zum Kino mitkommen?	Would you like to come to the cinema?
mitmachen	to take part / join in	katılmak	Ich möchte beim Wettbewerb mitmachen.	I would like to take part in the competition.
mitnehmen	to take along	yanına almak	Ich nehme einen Regenschirm mit.	I'm taking an umbrella with me.
Mittag	midday / noon	öğle	Wir essen um zwölf Uhr Mittag.	We have lunch at twelve noon.
Mitte	middle / center	orta	Das Hotel liegt in der Mitte der Stadt.	The hotel is in the center of the city.
Mittwoch	Wednesday	Çarşamba	Am Mittwoch habe ich einen Termin.	I have an appointment on Wednesday.
Möbel	furniture	mobilya	Wir kaufen neue Möbel für das Wohnzimmer.	We're buying new furniture for the living room.
mögen	to like	beğenmek / sevmek	Ich mag klassische Musik.	I like classical music.
möglich	possible	mümkün	Ist ein früherer Termin möglich?	Is an earlier appointment possible?
Moment	moment	an	Einen Moment bitte, ich komme gleich.	One moment please, I'll be right there.
Montag	Monday	Pazartesi	Am Montag beginnt die neue Woche.	The new week starts on Monday.
morgen	tomorrow	yarın	Morgen habe ich einen wichtigen Termin.	Tomorrow I have an important appointment.
müde	tired	yorgun	Ich bin heute sehr müde.	I'm very tired today.
Mund	mouth	ağız	Öffnen Sie bitte den Mund.	Please open your mouth.
müssen	to have to / must	zorunda olmak	Ich muss heute länger arbeiten.	I have to work longer today.
Mutter	mother	anne	Meine Mutter kocht sehr gut.	My mother cooks very well.
nach	after / to	sonra / -e doğru	Wir fahren nach Berlin.	We're going to Berlin.
Nachmittag	afternoon	öğleden sonra	Am Nachmittag trinke ich gern Kaffee.	In the afternoon I like to drink coffee.
nächst	next	sonraki	Der nächste Zug fährt in zehn Minuten.	The next train leaves in ten minutes.
Name	name	isim	Wie ist Ihr Name, bitte?	What is your name, please?
Namen	name (dative/acc.)	isim	Ich habe seinen Namen vergessen.	I forgot his name.
nehmen	to take	almak	Ich nehme den Bus zur Arbeit.	I take the bus to work.
nein	no	hayır	Nein, ich habe leider keine Zeit.	No, I unfortunately don't have time.
neu	new	yeni	Ich habe ein neues Auto gekauft.	I bought a new car.
neun	nine	dokuz	Der Kurs beginnt um neun Uhr.	The course begins at nine o'clock.
neunzehn	nineteen	on dokuz	Sie ist neunzehn Jahre alt.	She is nineteen years old.
neunzig	ninety	doksan	Mein Opa wird bald neunzig.	My grandpa will soon turn ninety.
nicht	not	değil	Ich verstehe das nicht.	I don't understand that.
nichts	nothing	hiçbir şey	Ich habe heute nichts gegessen.	I haven't eaten anything today.
nie	never	asla	Ich war noch nie in Japan.	I've never been to Japan.
noch	still / yet	hala / henüz	Ich bin noch nicht fertig.	I'm not finished yet.
Norden	north	kuzey	Hamburg liegt im Norden von Deutschland.	Hamburg is in the north of Germany.
normal	normal	normal	Das ist ein ganz normaler Tag.	That's a completely normal day.
November	November	Kasım	Im November wird es schon kalt.	In November it already gets cold.
Nummer	number	numara	Wie ist deine Telefonnummer?	What's your phone number?
nur	only	sadece	Ich habe nur zwei Euro dabei.	I only have two euros with me.
oben	up / upstairs	yukarıda	Mein Zimmer ist oben im ersten Stock.	My room is upstairs on the first floor.
Obst	fruit	meyve	Ich esse jeden Tag frisches Obst.	I eat fresh fruit every day.
oder	or	veya	Möchtest du Tee oder Kaffee?	Would you like tea or coffee?
öffnen	to open	açmak	Können Sie bitte das Fenster öffnen?	Can you please open the window?
oft	often	sık sık	Ich gehe oft ins Kino.	I often go to the cinema.
ohne	without	olmadan	Ich trinke Kaffee ohne Zucker.	I drink coffee without sugar.
Oktober	October	Ekim	Im Oktober beginnt das Semester.	The semester begins in October.
Öl	oil	yağ	Ich koche das Gemüse mit Olivenöl.	I'm cooking the vegetables with olive oil.
Oma	grandma	babaanne / anneanne	Meine Oma backt jeden Sonntag Kuchen.	My grandma bakes a cake every Sunday.
Opa	grandpa	dede	Mein Opa erzählt gern von früher.	My grandpa likes to talk about the past.
Ordnung	order	düzen	Alles ist in bester Ordnung.	Everything is in perfect order.
Ort	place / town	yer / kasaba	Das ist ein sehr schöner Ort.	This is a very beautiful place.
Osten	east	doğu	Die Sonne geht im Osten auf.	The sun rises in the east.
Papier	paper	kağıt	Ich brauche noch ein Blatt Papier.	I still need a sheet of paper.
Partner	partner (male)	partner (erkek)	Mein Partner arbeitet als Ingenieur.	My partner works as an engineer.
Partnerin	partner (female)	partner (kadın)	Meine Partnerin kommt aus Spanien.	My partner comes from Spain.
Party	party	parti	Wir feiern eine große Party.	We're having a big party.
Pass	passport	pasaport	Bitte zeigen Sie Ihren Pass.	Please show your passport.
Pause	break	mola / ara	Wir machen jetzt eine kurze Pause.	We're taking a short break now.
Pfund	pound	libre	Ich kaufe ein Pfund Butter.	I'm buying a pound of butter.
Plan	plan	plan	Hast du schon Pläne für morgen?	Do you already have plans for tomorrow?
Platz	place / seat / square	yer / meydan	Ist dieser Platz noch frei?	Is this seat still free?
Polizei	police	polis	Wir haben die Polizei angerufen.	We called the police.
Pommes frites	French fries	patates kızartması	Ich esse gern Pommes frites mit Ketchup.	I like to eat fries with ketchup.
Post	post office / mail	postane / posta	Ich gehe schnell zur Post.	I'm quickly going to the post office.
Postleitzahl	postal code	posta kodu	Wie lautet Ihre Postleitzahl?	What is your postal code?
Praktikum	internship	staj	Ich mache ein Praktikum bei einer Firma.	I'm doing an internship at a company.
Praxis	doctor's office / practice	klinik / muayenehane	Die Praxis ist bis achtzehn Uhr geöffnet.	The practice is open until six o'clock.
Preis	price	fiyat	Der Preis ist heute stark gesunken.	The price has dropped sharply today.
Problem	problem	sorun	Wir haben ein kleines Problem.	We have a small problem.
Prospekt	brochure	broşür	Ich habe einen Prospekt vom Reisebüro.	I have a brochure from the travel agency.
Prozent	percent	yüzde	Es gibt zwanzig Prozent Rabatt.	There's a twenty percent discount.
Prüfung	exam / test	sınav	Ich habe morgen eine wichtige Prüfung.	I have an important exam tomorrow.
pünktlich	punctual / on time	dakik / zamanında	Der Zug kam pünktlich an.	The train arrived on time.
Quadratmeter	square meter	metrekare	Die Wohnung hat sechzig Quadratmeter.	The apartment has sixty square meters.
Rad fahren	to cycle	bisiklete binmek	Wir fahren am Wochenende gern Rad.	We like to cycle on the weekend.
rauchen	to smoke	sigara içmek	Hier darf man nicht rauchen.	Smoking is not allowed here.
Raum	room / space	oda / alan	Der Raum ist für zwanzig Personen groß genug.	The room is big enough for twenty people.
Rechnung	bill / invoice	fatura	Können wir bitte die Rechnung haben?	Can we have the bill, please?
rechts	right	sağ	Die Bank ist rechts neben dem Supermarkt.	The bank is to the right of the supermarket.
Regen	rain	yağmur	Bei Regen bleiben wir zu Hause.	In case of rain we'll stay home.
regnen	to rain	yağmur yağmak	Es regnet schon seit dem Morgen.	It has been raining since morning.
Reis	rice	pirinç	Wir essen heute Reis mit Gemüse.	We're eating rice with vegetables today.
Reise	trip / journey	yolculuk	Die Reise nach Japan war unvergesslich.	The trip to Japan was unforgettable.
Reisebüro	travel agency	seyahat acentesi	Ich buche den Urlaub im Reisebüro.	I'm booking the vacation at the travel agency.
Reiseführer	travel guide	seyahat rehberi	Ich habe einen Reiseführer über Italien gekauft.	I bought a travel guide about Italy.
reisen	to travel	seyahat etmek	Ich reise sehr gern.	I really enjoy traveling.
Reparatur	repair	tamir	Die Reparatur des Autos dauert zwei Tage.	The car repair takes two days.
reparieren	to repair	tamir etmek	Kannst du mein Fahrrad reparieren?	Can you repair my bicycle?
Restaurant	restaurant	restoran	Wir essen heute im Restaurant.	We're eating at the restaurant today.
Rezeption	reception (hotel)	resepsiyon	Der Schlüssel ist an der Rezeption.	The key is at the reception.
richtig	correct / right	doğru	Deine Antwort war ganz richtig.	Your answer was quite correct.
riechen	to smell	koklamak / kokmak	Das Essen riecht sehr gut.	The food smells very good.
rot	red	kırmızı	Sie trägt ein rotes Kleid.	She's wearing a red dress.
ruhig	calm / quiet	sakin	Das Dorf ist sehr ruhig.	The village is very quiet.
S-Bahn	suburban train	banliyö treni	Ich fahre mit der S-Bahn zur Arbeit.	I take the suburban train to work.
Saft	juice	meyve suyu	Ich trinke morgens gern Orangensaft.	I like to drink orange juice in the morning.
sagen	to say	söylemek	Was hast du gerade gesagt?	What did you just say?
Salat	salad	salata	Ich esse zum Mittagessen einen Salat.	I'm having a salad for lunch.
Salz	salt	tuz	Kannst du mir das Salz geben?	Can you pass me the salt?
Samstag	Saturday	Cumartesi	Am Samstag gehen wir einkaufen.	On Saturday we're going shopping.
Satz	sentence	cümle	Bilde einen Satz mit diesem Wort.	Form a sentence with this word.
Schalter	counter / switch	gişe / anahtar	Am Schalter drei können Sie bezahlen.	You can pay at counter three.
scheinen	to shine / seem	parlamak / görünmek	Heute scheint die Sonne.	The sun is shining today.
schicken	to send	göndermek	Ich schicke dir die Dokumente per E-Mail.	I'll send you the documents by email.
Schild	sign	tabela / işaret	Das Schild zeigt den Weg zum Bahnhof.	The sign shows the way to the train station.
Schinken	ham	jambon	Ich esse gern ein Brötchen mit Schinken.	I like to eat a roll with ham.
schlafen	to sleep	uyumak	Ich schlafe meistens acht Stunden.	I usually sleep eight hours.
schlecht	bad	kötü	Mir geht es heute schlecht.	I feel bad today.
schließen	to close	kapatmak	Der Laden schließt um acht Uhr.	The shop closes at eight o'clock.
Schluss	end	son / bitiş	Zum Schluss möchte ich mich bedanken.	In conclusion, I would like to say thank you.
Schlüssel	key	anahtar	Ich habe meinen Schlüssel verloren.	I lost my key.
schmecken	to taste	tadı olmak	Der Kuchen schmeckt sehr lecker.	The cake tastes very delicious.
schnell	fast / quick	hızlı	Er läuft sehr schnell.	He runs very fast.
schon	already	zaten / çoktan	Ich habe das Buch schon gelesen.	I've already read the book.
schön	beautiful	güzel	Das Wetter ist heute sehr schön.	The weather is very beautiful today.
Schrank	cupboard / closet	dolap	Meine Kleidung ist im Schrank.	My clothes are in the closet.
schreiben	to write	yazmak	Ich schreibe meiner Freundin eine E-Mail.	I'm writing an email to my friend.
Schuh	shoe	ayakkabı	Diese Schuhe sind sehr bequem.	These shoes are very comfortable.
Schule	school	okul	Meine Tochter geht gern zur Schule.	My daughter likes going to school.
Schüler	pupil / student	öğrenci	Der Schüler lernt fleißig für die Prüfung.	The student is studying diligently for the exam.
schwarz	black	siyah	Er trägt einen schwarzen Anzug.	He's wearing a black suit.
schwer	heavy / difficult	ağır / zor	Der Koffer ist sehr schwer.	The suitcase is very heavy.
Schwester	sister	kız kardeş	Meine Schwester studiert in Hamburg.	My sister is studying in Hamburg.
Schwimmbad	swimming pool	yüzme havuzu	Wir gehen heute ins Schwimmbad.	We're going to the swimming pool today.
schwimmen	to swim	yüzmek	Ich schwimme gern im Sommer.	I like to swim in summer.
sechs	six	altı	Ich stehe um sechs Uhr auf.	I get up at six o'clock.
sechzehn	sixteen	on altı	Mein Bruder ist sechzehn Jahre alt.	My brother is sixteen years old.
sechzig	sixty	altmış	Mein Vater wird bald sechzig.	My father will soon turn sixty.
See	lake / sea	göl / deniz	Wir schwimmen im See.	We're swimming in the lake.
sehen	to see	görmek	Ich sehe dich morgen.	I'll see you tomorrow.
Sehenswürdigkeit	sight / attraction	turistik yer	Die Stadt hat viele Sehenswürdigkeiten.	The city has many attractions.
sehr	very	çok	Ich bin sehr müde heute.	I'm very tired today.
sein	to be / his	olmak / onun (erkek)	Er will Arzt sein.	He wants to be a doctor.
seine	his	onun (erkek)	Seine Schwester wohnt in Bremen.	His sister lives in Bremen.
seit	since / for	-den beri	Ich wohne seit drei Jahren hier.	I've been living here for three years.
Sekunde	second (time)	saniye	Warte bitte eine Sekunde.	Please wait a second.
selbständig	self-employed / independent	bağımsız / kendi işinin sahibi	Sie arbeitet selbständig als Designerin.	She works independently as a designer.
selbstständig	self-employed / independent	bağımsız / kendi işinin sahibi	Er ist seit einem Jahr selbstständig.	He has been self-employed for a year.
September	September	Eylül	Im September beginnt die Schule wieder.	School starts again in September.
sich	oneself / himself/herself	kendisi (dönüşlü)	Er wäscht sich jeden Morgen.	He washes himself every morning.
sie	she / they	o (kadın) / onlar	Sie kommt aus Italien.	She comes from Italy.
sieben	seven	yedi	Ich habe sieben Kollegen.	I have seven colleagues.
siebenzig	seventy	yetmiş	Meine Oma ist siebenzig Jahre alt.	My grandma is seventy years old.
siebzehn	seventeen	on yedi	Er ist siebzehn Jahre alt.	He is seventeen years old.
siebzig	seventy	yetmiş	Mein Opa wird bald siebzig.	My grandpa will soon turn seventy.
sitzen	to sit	oturmak	Wir sitzen gern im Garten.	We like to sit in the garden.
so	so / like this	böyle / bu kadar	So ein schönes Wetter heute!	Such nice weather today!
Sofa	sofa	kanepe	Ich sitze abends gern auf dem Sofa.	I like to sit on the sofa in the evening.
sofort	immediately	hemen	Ich komme sofort zu dir.	I'll come to you immediately.
Sohn	son	oğul	Mein Sohn geht in die Schule.	My son goes to school.
sollen	should / to be supposed to	-meli / -malı	Ich soll morgen früh aufstehen.	I'm supposed to get up early tomorrow.
Sommer	summer	yaz	Im Sommer fahren wir ans Meer.	In summer we go to the sea.
Sonnabend	Saturday	Cumartesi	Am Sonnabend haben wir frei.	We have the day off on Saturday.
Sonne	sun	güneş	Die Sonne scheint heute den ganzen Tag.	The sun is shining all day today.
Sonntag	Sunday	Pazar	Am Sonntag schlafen wir lange.	On Sunday we sleep in.
spät	late	geç	Es ist schon spät, ich muss gehen.	It's already late, I have to go.
später	later	sonra	Wir sehen uns später am Abend.	We'll see each other later this evening.
Speisekarte	menu	menü	Können wir die Speisekarte haben?	Can we have the menu?
Speisenkarte	menu	menü	Die Speisenkarte liegt auf dem Tisch.	The menu is on the table.
spielen	to play	oynamak	Die Kinder spielen im Garten.	The children are playing in the garden.
Sport	sport	spor	Ich mache dreimal die Woche Sport.	I do sports three times a week.
Sprache	language	dil	Deutsch ist eine schwierige Sprache.	German is a difficult language.
sprechen	to speak	konuşmak	Sprechen Sie Englisch?	Do you speak English?
Stadt	city	şehir	Ich wohne gern in einer großen Stadt.	I like living in a big city.
stehen	to stand	ayakta durmak	Er steht vor der Tür.	He is standing in front of the door.
Stelle	place / job position	yer / kadro	Ich habe eine neue Stelle gefunden.	I found a new job position.
stellen	to place / put	koymak (dik olarak)	Ich stelle die Vase auf den Tisch.	I'm putting the vase on the table.
Stock	floor / storey	kat	Wir wohnen im zweiten Stock.	We live on the second floor.
Straße	street	sokak	Die Straße ist heute sehr voll.	The street is very busy today.
Straßenbahn	tram	tramvay	Ich fahre mit der Straßenbahn zur Uni.	I take the tram to university.
Student	student (university)	üniversite öğrencisi	Er ist Student an der Universität Berlin.	He is a student at the University of Berlin.
studieren	to study (university)	üniversite okumak	Ich studiere Medizin in München.	I study medicine in Munich.
Studium	studies / degree	üniversite eğitimi	Mein Studium dauert noch zwei Jahre.	My studies will take two more years.
Stunde	hour	saat (süre)	Die Fahrt dauert eine Stunde.	The trip takes one hour.
suchen	to search / look for	aramak	Ich suche meine Schlüssel.	I'm looking for my keys.
Süden	south	güney	Im Süden ist es viel wärmer.	In the south it's much warmer.
Tag	day	gün	Heute ist ein schöner Tag.	Today is a beautiful day.
tanzen	to dance	dans etmek	Wir tanzen gern auf Partys.	We like to dance at parties.
Tasche	bag	çanta	Ich habe meine Tasche vergessen.	I forgot my bag.
tausend	thousand	bin	Das Auto kostet tausend Euro.	The car costs a thousand euros.
Taxi	taxi	taksi	Wir nehmen ein Taxi zum Flughafen.	We're taking a taxi to the airport.
Tee	tea	çay	Ich trinke abends gern Tee.	I like to drink tea in the evening.
Teil	part	parça / kısım	Das ist nur ein kleiner Teil des Problems.	That's only a small part of the problem.
Telefon	telephone	telefon	Das Telefon klingelt schon lange.	The telephone has been ringing for a while.
telefonieren	to make a phone call	telefonla konuşmak	Ich telefoniere gerade mit meiner Mutter.	I'm currently on the phone with my mother.
Termin	appointment	randevu	Ich habe morgen einen Termin beim Arzt.	I have an appointment at the doctor's tomorrow.
Test	test	test	Der Test war überraschend leicht.	The test was surprisingly easy.
teuer	expensive	pahalı	Diese Wohnung ist mir zu teuer.	This apartment is too expensive for me.
Text	text	metin	Bitte lesen Sie den Text laut vor.	Please read the text aloud.
Thema	topic	konu	Das ist ein wichtiges Thema für uns.	That's an important topic for us.
Ticket	ticket	bilet	Ich habe das Ticket online gekauft.	I bought the ticket online.
Tisch	table	masa	Das Essen steht auf dem Tisch.	The food is on the table.
Tochter	daughter	kız evlat	Meine Tochter geht in den Kindergarten.	My daughter goes to kindergarten.
Toilette	toilet	tuvalet	Wo ist bitte die Toilette?	Where is the toilet, please?
Tomate	tomato	domates	Ich brauche zwei Tomaten für den Salat.	I need two tomatoes for the salad.
tot	dead	ölü	Die Pflanze ist leider tot.	The plant is unfortunately dead.
treffen	to meet	buluşmak	Wir treffen uns um sieben Uhr.	We're meeting at seven o'clock.
Treppe	stairs	merdiven	Ich nehme lieber die Treppe als den Aufzug.	I prefer the stairs to the elevator.
trinken	to drink	içmek	Ich trinke morgens immer Kaffee.	I always drink coffee in the morning.
Tschüss	bye	hoşça kal	Tschüss, bis morgen!	Bye, see you tomorrow!
tun	to do	yapmak	Was kann ich für dich tun?	What can I do for you?
über	over / about	üzerinden / hakkında	Wir sprechen über das Wetter.	We're talking about the weather.
übernachten	to stay overnight	gecelemek	Wir übernachten in einem Hotel.	We're staying overnight at a hotel.
überweisen	to transfer (money)	havale etmek	Ich überweise dir das Geld morgen.	I'll transfer the money to you tomorrow.
Uhr	clock / o'clock	saat	Es ist jetzt acht Uhr.	It's eight o'clock now.
um	at / around	saat -de	Der Kurs beginnt um neun Uhr.	The course begins at nine o'clock.
umziehen	to move (house) / change clothes	taşınmak / üstünü değiştirmek	Wir ziehen nächsten Monat um.	We're moving next month.
und	and	ve	Ich trinke Tee und esse Kuchen.	I'm drinking tea and eating cake.
unser	our	bizim	Das ist unser neues Auto.	That is our new car.
unsere	our	bizim	Unsere Wohnung ist sehr hell.	Our apartment is very bright.
unsre	our (colloquial)	bizim	Unsre Nachbarn sind sehr nett.	Our neighbors are very nice.
unten	below / downstairs	aşağıda	Die Küche ist unten im Erdgeschoss.	The kitchen is downstairs on the ground floor.
unter	under	altında	Die Katze schläft unter dem Tisch.	The cat is sleeping under the table.
Unterricht	lesson / class	ders	Der Unterricht beginnt um acht Uhr.	Class begins at eight o'clock.
unterschreiben	to sign	imzalamak	Bitte unterschreiben Sie hier.	Please sign here.
Unterschrift	signature	imza	Ich brauche noch Ihre Unterschrift.	I still need your signature.
Urlaub	vacation / holiday	tatil	Wir fahren im Sommer in Urlaub.	We're going on vacation in summer.
Vater	father	baba	Mein Vater arbeitet als Lehrer.	My father works as a teacher.
verboten	forbidden	yasak	Rauchen ist hier verboten.	Smoking is forbidden here.
verdienen	to earn	kazanmak (para)	Sie verdient gut in ihrem neuen Job.	She earns well in her new job.
Verein	club / association	dernek / kulüp	Ich bin Mitglied in einem Sportverein.	I'm a member of a sports club.
verheiratet	married	evli	Meine Schwester ist seit zwei Jahren verheiratet.	My sister has been married for two years.
verkaufen	to sell	satmak	Ich verkaufe mein altes Fahrrad.	I'm selling my old bicycle.
Verkäufer	salesperson	satıcı	Der Verkäufer war sehr freundlich.	The salesperson was very friendly.
vermieten	to rent out	kiraya vermek	Wir vermieten unsere Wohnung.	We're renting out our apartment.
Vermieter	landlord	ev sahibi	Mein Vermieter ist sehr nett.	My landlord is very nice.
verstehen	to understand	anlamak	Ich verstehe die Aufgabe nicht.	I don't understand the task.
Verwandte	relative (family)	akraba	Meine Verwandten wohnen in der Türkei.	My relatives live in Turkey.
viel	much / a lot	çok	Ich habe heute viel zu tun.	I have a lot to do today.
vielleicht	maybe	belki	Vielleicht komme ich später vorbei.	Maybe I'll stop by later.
vier	four	dört	Ich habe vier Geschwister.	I have four siblings.
vierte	fourth	dördüncü	Das ist meine vierte Prüfung diesen Monat.	This is my fourth exam this month.
Viertel	quarter	çeyrek	Es ist Viertel nach acht.	It's a quarter past eight.
vierzehn	fourteen	on dört	Meine Tochter ist vierzehn Jahre alt.	My daughter is fourteen years old.
vierzig	forty	kırk	Meine Mutter wird bald vierzig.	My mother will soon turn forty.
von	from / of	-den	Das Geschenk ist von meiner Freundin.	The gift is from my friend.
vor	in front of / before	önünde / önce	Ich stehe vor der Tür.	I'm standing in front of the door.
Vormittag	morning (before noon)	öğleden önce	Ich arbeite am Vormittag im Büro.	I work in the office in the morning.
Vorname	first name	ad	Wie lautet Ihr Vorname?	What is your first name?
Vorsicht	caution	dikkat	Vorsicht, die Straße ist glatt!	Caution, the road is slippery!
vorstellen	to introduce / imagine	tanıtmak / hayal etmek	Darf ich Ihnen meine Kollegin vorstellen?	May I introduce my colleague to you?
Vorwahl	area code	alan kodu	Die Vorwahl für Berlin ist 030.	The area code for Berlin is 030.
Wagen	car / carriage	araba / vagon	Der Wagen steht vor dem Haus.	The car is parked in front of the house.
wandern	to hike	yürüyüş yapmak (doğada)	Wir wandern am Wochenende in den Bergen.	We're hiking in the mountains on the weekend.
wann	when	ne zaman	Wann beginnt der Kurs?	When does the course begin?
warten	to wait	beklemek	Ich warte schon seit einer Stunde.	I've been waiting for an hour.
warum	why	neden	Warum kommst du nicht mit?	Why aren't you coming along?
was	what	ne	Was machst du gerade?	What are you doing right now?
was für ein	what kind of	ne tür bir	Was für ein Auto fährst du?	What kind of car do you drive?
was für eine	what kind of	ne tür bir	Was für eine Wohnung suchst du?	What kind of apartment are you looking for?
waschen	to wash	yıkamak	Ich wasche meine Kleidung am Sonntag.	I wash my clothes on Sunday.
Wasser	water	su	Ich trinke viel Wasser am Tag.	I drink a lot of water during the day.
weg sein	to be gone / away	gitmiş olmak	Mein Schlüssel ist plötzlich weg.	My key is suddenly gone.
wehtun	to hurt	acımak (vücut)	Mir tut der Kopf weh.	My head hurts.
weiblich	female	kadın (cinsiyet)	Bitte kreuzen Sie an: männlich oder weiblich.	Please tick: male or female.
Wein	wine	şarap	Er trinkt gern ein Glas Rotwein.	He likes to drink a glass of red wine.
weiß	white	beyaz	Sie trägt ein weißes Kleid.	She's wearing a white dress.
weit	far	uzak	Der Bahnhof ist nicht weit von hier.	The train station is not far from here.
welche	which	hangi	Welche Farbe magst du?	Which color do you like?
welcher	which	hangi	Welcher Bus fährt zum Zentrum?	Which bus goes to the city center?
welches	which	hangi	Welches Buch möchtest du lesen?	Which book would you like to read?
Welt	world	dünya	Ich möchte die ganze Welt bereisen.	I would like to travel the whole world.
wenig	little / few	az	Ich habe heute wenig Zeit.	I have little time today.
wer	who	kim	Wer kommt heute Abend zur Party?	Who is coming to the party tonight?
werden	to become	olmak (hale gelmek)	Sie möchte Ärztin werden.	She wants to become a doctor.
Westen	west	batı	Die Sonne geht im Westen unter.	The sun sets in the west.
Wetter	weather	hava durumu	Das Wetter ist heute wunderschön.	The weather is beautiful today.
wichtig	important	önemli	Diese Prüfung ist sehr wichtig für mich.	This exam is very important to me.
wie	how / as	nasıl / gibi	Wie geht es dir?	How are you?
wie viel	how much	ne kadar	Wie viel kostet das Buch?	How much does the book cost?
wieder	again	tekrar	Ich sehe dich morgen wieder.	I'll see you again tomorrow.
wieder holen	to fetch again	tekrar getirmek	Ich muss das Paket wieder holen.	I have to fetch the package again.
wiederholen	to repeat	tekrarlamak	Können Sie das bitte wiederholen?	Can you please repeat that?
Wiederhören	goodbye (on phone)	telefonda hoşça kal	Auf Wiederhören, einen schönen Tag noch!	Goodbye, have a nice day!
Wiedersehen	goodbye	görüşmek üzere	Auf Wiedersehen, bis bald!	Goodbye, see you soon!
willkommen	welcome	hoş geldiniz	Herzlich willkommen in Deutschland!	Welcome to Germany!
Wind	wind	rüzgar	Heute weht ein starker Wind.	There's a strong wind blowing today.
Winter	winter	kış	Im Winter schneit es oft.	It often snows in winter.
wir	we	biz	Wir fahren morgen nach Berlin.	We're going to Berlin tomorrow.
wissen	to know (a fact)	bilmek (bilgi)	Ich weiß nicht, wo der Bahnhof ist.	I don't know where the train station is.
wo	where	nerede	Wo wohnst du?	Where do you live?
Woche	week	hafta	Ich arbeite fünf Tage die Woche.	I work five days a week.
Wochenende	weekend	hafta sonu	Was machst du am Wochenende?	What are you doing on the weekend?
Wochentag	weekday	hafta içi günü	An welchem Wochentag hast du Zeit?	On which weekday do you have time?
woher	from where	nereden	Woher kommst du?	Where do you come from?
wohin	where to	nereye	Wohin fährst du im Urlaub?	Where are you going on vacation?
wohnen	to live / reside	oturmak / yaşamak	Ich wohne in einer kleinen Wohnung.	I live in a small apartment.
Wohnung	apartment	daire	Meine Wohnung ist im dritten Stock.	My apartment is on the third floor.
wollen	to want	istemek	Ich will heute früh schlafen gehen.	I want to go to sleep early today.
Wort	word	kelime	Ich kenne dieses Wort noch nicht.	I don't know this word yet.
wunderbar	wonderful	harika	Der Urlaub war wirklich wunderbar.	The vacation was really wonderful.
zahlen	to pay	ödemek	Ich möchte bitte zahlen.	I would like to pay, please.
zehn	ten	on	Ich habe zehn Euro dabei.	I have ten euros with me.
Zeit	time	zaman	Ich habe heute leider keine Zeit.	I unfortunately don't have time today.
Zeitung	newspaper	gazete	Ich lese jeden Morgen die Zeitung.	I read the newspaper every morning.
Zentimeter	centimeter	santimetre	Der Tisch ist achtzig Zentimeter hoch.	The table is eighty centimeters high.
Zigarette	cigarette	sigara	Er raucht keine Zigaretten mehr.	He no longer smokes cigarettes.
Zimmer	room	oda	Mein Zimmer ist sehr gemütlich.	My room is very cozy.
zirka	approximately	yaklaşık	Die Fahrt dauert zirka eine Stunde.	The trip takes approximately one hour.
Zoll	customs	gümrük	Am Zoll mussten wir lange warten.	We had to wait a long time at customs.
zu	to / too	-e / çok fazla	Ich gehe zu meiner Freundin.	I'm going to my friend's place.
zu sein	to be closed	kapalı olmak	Der Laden ist sonntags zu.	The shop is closed on Sundays.
zufrieden	satisfied	memnun	Ich bin sehr zufrieden mit meiner Arbeit.	I'm very satisfied with my work.
Zug	train	tren	Der Zug kommt in zehn Minuten an.	The train arrives in ten minutes.
zurück	back	geri	Ich bin gleich wieder zurück.	I'll be right back.
zurzeit	currently	şu anda	Zurzeit arbeite ich viel.	I'm working a lot currently.
zusammen	together	birlikte	Wir wohnen seit einem Jahr zusammen.	We've been living together for a year.
zwanzig	twenty	yirmi	Sie ist zwanzig Jahre alt.	She is twenty years old.
zwei	two	iki	Ich habe zwei Brüder.	I have two brothers.
zweihundert	two hundred	iki yüz	Das Fahrrad kostet zweihundert Euro.	The bicycle costs two hundred euros.
zweite	second	ikinci	Das ist mein zweiter Besuch in Berlin.	This is my second visit to Berlin.
zwischen	between	arasında	Die Bank ist zwischen der Post und dem Café.	The bank is between the post office and the café.
zwölf	twelve	on iki	Es ist zwölf Uhr mittags.	It's twelve o'clock noon.
’s	it's / it (colloquial)	o (günlük dilde kısaltma)	Wie geht’s dir heute?	How's it going with you today?`;

function parseRoh(roh, level) {
  const out = [];
  for (const line of roh.split("\n")) {
    if (!line) continue;
    const [lemma, artikel, wa] = line.split("|");
    const nurPlural = wa.endsWith("*");
    const wortart = nurPlural ? wa.slice(0, -1) : wa;
    out.push({
      lemma,
      artikel: artikel || null,
      wortart,
      nurPlural,
      level,
    });
  }
  return out;
}

const ALLE_WOERTER = [
  ...parseRoh(ROH_A1, "A1"),
  ...parseRoh(ROH_A2, "A2"),
  ...parseRoh(ROH_B1, "B1"),
];

function parseUeb(blob) {
  const map = {};
  if (!blob) return map;
  for (const line of blob.split("\n")) {
    if (!line) continue;
    const [lemma, en, tr, bsp, bsp_en] = line.split("\t");
    map[lemma] = { en, tr, bsp, bsp_en };
  }
  return map;
}

const UEBERSETZUNGEN = {
  ...parseUeb(typeof UEB_A1 !== "undefined" ? UEB_A1 : ""),
};

const WA_GRUPPEN = {
  Alle: null,
  Nomen: ["n"],
  Verben: ["v"],
  Adjektive: ["a"],
  Adverbien: ["d"],
  Funktionswörter: ["p", "k", "r", "t", "i", "j"],
  Zahlen: ["z"],
};

const ART_FARBE = { der: "art-der", die: "art-die", das: "art-das" };

/* ---------- Wortschatz: Bildschirm ---------- */

function Wortschatz() {
  const [level, setLevel] = useState("A1");
  const [gruppe, setGruppe] = useState("Alle");
  const [suche, setSuche] = useState("");
  const [limit, setLimit] = useState(80);
  const [offen, setOffen] = useState(null);

  const zaehler = useMemo(() => {
    const c = { A1: 0, A2: 0, B1: 0 };
    ALLE_WOERTER.forEach((w) => c[w.level]++);
    return c;
  }, []);

  const uebSchon = useMemo(() => {
    const c = { A1: 0, A2: 0, B1: 0 };
    ALLE_WOERTER.forEach((w) => {
      if (UEBERSETZUNGEN[w.lemma]) c[w.level]++;
    });
    return c;
  }, []);

  const gefiltert = useMemo(() => {
    const q = suche.trim().toLowerCase();
    const waSet = WA_GRUPPEN[gruppe];
    return ALLE_WOERTER.filter((w) => {
      if (level !== "Alle" && w.level !== level) return false;
      if (waSet && !waSet.includes(w.wortart)) return false;
      if (q && !w.lemma.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [level, gruppe, suche]);

  useEffect(() => setLimit(80), [level, gruppe, suche]);

  const sichtbar = gefiltert.slice(0, limit);

  return (
    <>
      <div className="wl-bar">
        <div className="wl-tabs" role="tablist">
          {["A1", "A2", "B1", "Alle"].map((l) => (
            <button
              key={l}
              role="tab"
              aria-selected={level === l}
              className={"wl-tab" + (level === l ? " an" : "")}
              onClick={() => setLevel(l)}
            >
              {l}
              <small>{l === "Alle" ? ALLE_WOERTER.length : zaehler[l]}</small>
            </button>
          ))}
        </div>
        <input
          className="wl-suche"
          value={suche}
          onChange={(e) => setSuche(e.target.value)}
          placeholder="Wort suchen …"
          aria-label="Wort suchen"
        />
      </div>

      <div className="wl-chips">
        {Object.keys(WA_GRUPPEN).map((g) => (
          <button
            key={g}
            className={"wl-chip" + (gruppe === g ? " an" : "")}
            onClick={() => setGruppe(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="wl-meta">
        <span className="mono">
          {gefiltert.length} {gefiltert.length === 1 ? "Wort" : "Wörter"}
          {level !== "Alle" && uebSchon[level] > 0 && (
            <> · {uebSchon[level]} mit Übersetzung</>
          )}
        </span>
      </div>

      <div className="wl-list">
        {sichtbar.map((w) => {
          const d = UEBERSETZUNGEN[w.lemma];
          const auf = offen === (w.level + w.lemma);
          return (
            <div key={w.level + w.lemma} className={"wl-item" + (auf ? " auf" : "")}>
              <button
                className="wl-head"
                onClick={() => setOffen(auf ? null : w.level + w.lemma)}
              >
                <span className="wl-wort">
                  {w.artikel && (
                    <span className={"wl-art " + (ART_FARBE[w.artikel] || "")}>
                      {w.artikel}
                    </span>
                  )}
                  <span className="wl-lemma">
                    {w.lemma}
                    {w.nurPlural && <span className="wl-pl-tag"> pl.</span>}
                  </span>
                </span>
                <span className="wl-rechts">
                  {d && !auf && <span className="wl-vorschau">{d.en}</span>}
                  <span className="wl-pos">{WORTART[w.wortart] || w.wortart}</span>
                  <span className={"wl-lvl lvl-" + w.level}>{w.level}</span>
                </span>
              </button>

              {auf && (
                <div className="wl-body">
                  {d ? (
                    <>
                      <div className="wl-uebs">
                        <div className="wl-ueb">
                          <span className="wl-flag">EN</span>
                          {d.en}
                        </div>
                        <div className="wl-ueb">
                          <span className="wl-flag">TR</span>
                          {d.tr}
                        </div>
                      </div>
                      {d.bsp && (
                        <div className="wl-bsp">
                          <div className="wl-bsp-de">{d.bsp}</div>
                          <div className="wl-bsp-en">{d.bsp_en}</div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="wl-lade">
                      Für dieses Wort liegt noch keine Übersetzung vor.
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {limit < gefiltert.length && (
        <button className="wl-mehr" onClick={() => setLimit(limit + 80)}>
          Weitere {Math.min(80, gefiltert.length - limit)} von{" "}
          {gefiltert.length - limit} anzeigen
        </button>
      )}

      {gefiltert.length === 0 && <div className="wl-info">Kein Wort gefunden.</div>}

      <div className="wl-quelle">
        Wortlisten: Goethe-Zertifikat A1 · A2 · B1, Quelle: DWDS (dwds.de).{" "}
        {ALLE_WOERTER.length} Wörter, dedupliziert nach niedrigstem Niveau.
        Übersetzungen und Beispielsätze werden Wort für Wort ergänzt — aktuell
        vollständig für A1.
      </div>
    </>
  );
}

export default function B1Trainer() {
  const [seite, setSeite] = useState("grammatik"); // grammatik | wortschatz
  const [view, setView] = useState("home"); // home | lernen | ueben | fertig
  const [topicId, setTopicId] = useState(null);
  const [idx, setIdx] = useState(0);
  const [state, setState] = useState(null);
  const [progress, setProgress] = useState({});
  const [dark, setDark] = useState(true);
  const [saving, setSaving] = useState(false);

  const topic = TOPICS.find((t) => t.id === topicId) || null;

  useEffect(() => {
    (async () => {
      try {
        const raw = localStorage.getItem("b1:fortschritt");
        if (raw) setProgress(JSON.parse(raw));
      } catch (e) {
        /* erster Start — noch nichts gespeichert */
      }
    })();
  }, []);

  // Paint the host page behind the app, or short screens show a white gap below.
  useEffect(() => {
    const bg = dark ? "#101215" : "#FCFBF9";
    const prevBody = document.body.style.background;
    const prevHtml = document.documentElement.style.background;
    document.body.style.background = bg;
    document.body.style.margin = "0";
    document.documentElement.style.background = bg;
    return () => {
      document.body.style.background = prevBody;
      document.documentElement.style.background = prevHtml;
    };
  }, [dark]);

  const persist = async (next) => {
    setProgress(next);
    setSaving(true);
    try {
      localStorage.setItem("b1:fortschritt", JSON.stringify(next));
    } catch (e) {
      /* Schreiben fehlgeschlagen — Fortschritt bleibt in dieser Sitzung erhalten */
    }
    setSaving(false);
  };

  const scoreOf = (t) => {
    const p = progress[t.id] || {};
    const right = Object.values(p).filter(Boolean).length;
    return { right, total: t.ue.length, pct: right / t.ue.length };
  };

  const totals = useMemo(() => {
    let right = 0,
      total = 0;
    TOPICS.forEach((t) => {
      const s = scoreOf(t);
      right += s.right;
      total += s.total;
    });
    return { right, total };
  }, [progress]);

  const openTopic = (id) => {
    setTopicId(id);
    setIdx(0);
    setState(null);
    setView("lernen");
    window.scrollTo?.(0, 0);
  };

  const answer = (correct, meta) => {
    setState({ correct, ...meta });
    persist({
      ...progress,
      [topic.id]: { ...(progress[topic.id] || {}), [idx]: correct },
    });
  };

  const nextEx = () => {
    setState(null);
    if (idx + 1 < topic.ue.length) setIdx(idx + 1);
    else setView("fertig");
  };

  const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=Inter:wght@400;500;600&display=swap');

.b1 * { box-sizing:border-box; }
.b1 {
  font-family:'Inter',system-ui,-apple-system,sans-serif;
  line-height:1.6; color:var(--text); background:var(--bg);
  min-height:100vh; min-height:100dvh; width:100%;
  padding:0 0 max(64px, env(safe-area-inset-bottom));
  overflow-x:hidden;
  -webkit-tap-highlight-color:transparent;
  -webkit-text-size-adjust:100%;
  transition:background .25s ease, color .25s ease;
}
.b1 button { -webkit-tap-highlight-color:transparent; touch-action:manipulation; }
.b1.dark {
  --bg:#101215; --surface:#181B20; --surface-2:#1F2329;
  --text:#E7E5E0; --muted:#8A8F98; --line:#2A2F36;
  --accent:#7B9BFF; --accent-soft:#7B9BFF22;
  --wrong:#FF6B5A; --wrong-soft:#FF6B5A1F;
  --gold:#E8B349; --gold-soft:#E8B34922;
}
.b1.light {
  --bg:#FCFBF9; --surface:#FFFFFF; --surface-2:#F3F1EC;
  --text:#1B1D21; --muted:#767B84; --line:#E2E0DA;
  --accent:#2F4FD8; --accent-soft:#2F4FD810;
  --wrong:#CE3A2A; --wrong-soft:#CE3A2A10;
  --gold:#B07C14; --gold-soft:#B07C1416;
}
.b1 .wrap { max-width:760px; margin:0 auto; padding:0 22px; }
.b1 .mono {
  font-size:11px; font-weight:500; letter-spacing:.09em;
  text-transform:uppercase; color:var(--muted);
}

/* header */
.b1 .kopf { border-bottom:1px solid var(--line); margin-bottom:30px; padding:34px 0 22px; }
.b1 .kopf-in { display:flex; align-items:flex-end; justify-content:space-between; gap:20px; flex-wrap:wrap; }
.b1 h1 {
  font-family:'Newsreader',Georgia,serif; font-weight:500; font-size:40px;
  line-height:1.05; letter-spacing:-0.015em; margin:0;
}
.b1 h1 em { font-style:italic; color:var(--accent); }
.b1 .kopf-right { display:flex; align-items:center; gap:16px; }
.b1 .kopf-meta { text-align:right; }
.b1 .kopf-meta b {
  display:block; font-family:'Newsreader',serif; font-weight:500;
  font-size:24px; line-height:1.2; font-variant-numeric:tabular-nums;
}
.b1 .kopf-meta small {
  font-size:11px; font-weight:500; letter-spacing:.08em;
  text-transform:uppercase; color:var(--muted);
}
.b1 .theme {
  width:34px; height:34px; border-radius:50%; border:1px solid var(--line);
  background:var(--surface); color:var(--muted); cursor:pointer;
  display:grid; place-items:center; flex-shrink:0;
}
.b1 .theme:hover { color:var(--text); border-color:var(--muted); }
.b1 .theme:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }

/* topic list */

.b1 .stufe { margin:38px 0 6px; display:flex; align-items:baseline; gap:12px; }
.b1 .stufe::after { content:''; flex:1; height:1px; background:var(--line); }
.b1 .stufe-note { font-size:13px; color:var(--muted); margin:0 0 12px; }
.b1 .karte {
  position:relative; overflow:hidden;
  width:100%; text-align:left; background:var(--surface);
  border:1px solid var(--line); border-radius:9px;
  padding:15px 18px; margin-bottom:6px; cursor:pointer;
  display:flex; align-items:center; gap:18px; font:inherit; color:inherit;
  transition:border-color .14s, background .14s, transform .14s;
}
.b1 .karte-fill {
  position:absolute; left:0; top:0; bottom:0;
  background:var(--accent-soft); pointer-events:none;
  transition:width .35s ease;
}
.b1 .karte-voll { border-color:var(--gold); }
.b1 .karte-voll .karte-fill { background:var(--gold-soft); }
.b1 .karte > *:not(.karte-fill) { position:relative; }
.b1 .karte:hover { border-color:var(--accent); background:var(--surface-2); transform:translateX(3px); }
.b1 .karte:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.b1 .karte-n { font-size:12px; font-weight:600; color:var(--muted); font-variant-numeric:tabular-nums; }
.b1 .karte-txt { flex:1; min-width:0; }
.b1 .karte-t { display:block; font-family:'Newsreader',serif; font-weight:500; font-size:19px; line-height:1.3; }
.b1 .karte-u { display:block; font-size:13px; color:var(--muted); }
.b1 .karte-score {
  font-size:12px; font-weight:600; color:var(--muted); white-space:nowrap;
  font-variant-numeric:tabular-nums; padding:3px 9px; border-radius:99px; background:var(--surface-2);
}
.b1 .karte-score.voll { color:var(--gold); background:var(--gold-soft); }

/* study */
.b1 .zurueck {
  background:none; border:none; padding:0; margin:28px 0 18px; cursor:pointer;
  font-size:12px; font-weight:500; letter-spacing:.06em;
  text-transform:uppercase; color:var(--muted);
}
.b1 .zurueck:hover { color:var(--accent); }
.b1 h2 {
  font-family:'Newsreader',Georgia,serif; font-weight:500; font-size:34px;
  line-height:1.15; letter-spacing:-0.015em; margin:0 0 2px;
}
.b1 .h2sub { color:var(--muted); font-size:15px; }

.b1 .kern {
  margin:22px 0 8px; padding:18px 20px; border-radius:10px;
  background:var(--accent-soft); border-left:3px solid var(--accent);
  font-family:'Newsreader',serif; font-size:19px; line-height:1.5;
}

.b1 .blk { margin-top:30px; }
.b1 .blk-h {
  font-size:12px; font-weight:600; letter-spacing:.08em; text-transform:uppercase;
  color:var(--muted); margin:0 0 12px; padding-bottom:8px; border-bottom:1px solid var(--line);
}
.b1 .regel-list { margin:0; padding:0; list-style:none; }
.b1 .regel-list li {
  padding:9px 0 9px 18px; border-left:2px solid var(--line);
  margin-bottom:8px; font-size:15.5px;
}
.b1 .regel-list li:last-child { margin-bottom:0; }
.b1 .hl { font-weight:600; color:var(--text); background:var(--gold-soft); padding:1px 4px; border-radius:3px; }
.b1 .bsp { font-family:'Newsreader',serif; font-style:italic; font-size:17px; color:var(--accent); }

/* table */
.b1 .tab-scroll { overflow-x:auto; border:1px solid var(--line); border-radius:9px; }
.b1 .tab { width:100%; border-collapse:collapse; font-size:14.5px; min-width:min(100%,520px); }
.b1 .tab th {
  text-align:left; padding:10px 14px; background:var(--surface-2);
  font-size:11px; font-weight:600; letter-spacing:.07em; text-transform:uppercase;
  color:var(--muted); border-bottom:1px solid var(--line); white-space:nowrap;
}
.b1 .tab td { padding:10px 14px; border-bottom:1px solid var(--line); vertical-align:top; }
.b1 .tab tr:last-child td { border-bottom:none; }
.b1 .tab tbody tr:hover { background:var(--surface); }
.b1 .tab-first { font-weight:600; color:var(--accent); white-space:nowrap; }
.b1 .tab .hl { background:transparent; padding:0; color:var(--gold); }
.b1 .tab-note { margin:10px 2px 0; font-size:13.5px; color:var(--muted); line-height:1.5; }

/* definition list */
.b1 .dl { margin:0; border:1px solid var(--line); border-radius:9px; overflow:hidden; }
.b1 .dl-row {
  display:grid; grid-template-columns:minmax(150px,32%) 1fr; gap:16px;
  padding:10px 14px; border-bottom:1px solid var(--line);
}
.b1 .dl-row:last-child { border-bottom:none; }
.b1 .dl-row:hover { background:var(--surface); }
.b1 .dl dt { font-weight:600; font-size:14.5px; color:var(--accent); }
.b1 .dl dt .hl { background:transparent; padding:0; color:var(--accent); }
.b1 .dl dd { margin:0; font-size:14.5px; color:var(--text); }
.b1 .dl dd .hl { background:var(--gold-soft); }

/* examples */
.b1 .bsp-list { border:1px solid var(--line); border-radius:9px; overflow:hidden; }
.b1 .bsp-row { padding:12px 16px; border-bottom:1px solid var(--line); }
.b1 .bsp-row:last-child { border-bottom:none; }
.b1 .bsp-de { font-family:'Newsreader',serif; font-size:18px; line-height:1.45; }
.b1 .bsp-de .hl { background:var(--gold-soft); font-family:'Newsreader',serif; }
.b1 .bsp-note { font-size:13px; color:var(--muted); margin-top:2px; }

/* traps + english + exam */
.b1 .fallen { margin-top:30px; }
.b1 .falle-item {
  padding:12px 16px; border-radius:8px; background:var(--wrong-soft);
  margin-bottom:8px; font-size:14.5px; line-height:1.55;
}
.b1 .falle-item .hl { background:transparent; padding:0; color:var(--wrong); }
.b1 .notiz {
  margin-top:14px; padding:16px 18px; border-radius:10px;
  background:var(--surface-2); font-size:14.5px;
}
.b1 .notiz-l { display:block; margin-bottom:5px; }
.b1 .pruef {
  margin-top:10px; padding:16px 18px; border-radius:10px;
  background:var(--surface); border:1px solid var(--line);
  border-left:3px solid var(--gold); font-size:14.5px;
}
.b1 .pruef-l { display:block; margin-bottom:5px; color:var(--gold); }

.b1 .cta {
  width:100%; margin-top:26px; padding:15px; cursor:pointer;
  border:1px solid var(--accent); border-radius:8px;
  background:var(--accent); color:var(--bg);
  font-family:'Inter',sans-serif; font-weight:600; font-size:15px;
}
.b1.light .cta { color:#fff; }
.b1 .cta:hover { filter:brightness(1.1); }
.b1 .cta:focus-visible { outline:2px solid var(--text); outline-offset:2px; }

/* exercise */
.b1 .fortschritt { display:flex; gap:4px; margin:0 0 24px; }
.b1 .balken { flex:1; height:3px; border-radius:2px; background:var(--line); }
.b1 .balken.on { background:var(--accent); }
.b1 .balken.jetzt { background:var(--text); }
.b1 .typ { display:inline-flex; align-items:center; gap:8px; color:var(--accent); margin-bottom:14px; }
.b1 .frage {
  font-family:'Newsreader',Georgia,serif; font-size:24px; line-height:1.45;
  margin-bottom:24px; letter-spacing:-0.005em;
}
.b1 .opts { display:flex; flex-direction:column; gap:8px; }
.b1 .opt {
  display:flex; align-items:center; gap:14px; width:100%; text-align:left;
  padding:14px 18px; border:1px solid var(--line); border-radius:8px;
  background:var(--surface); font:inherit; font-size:15.5px; color:inherit; cursor:pointer;
}
.b1 .opt:hover:not(:disabled) { border-color:var(--accent); background:var(--surface-2); }
.b1 .opt:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.b1 .opt-key { font-size:12px; font-weight:600; color:var(--muted); }
.b1 .opt-right { border-color:var(--accent); background:var(--accent-soft); }
.b1 .opt-right .opt-key { color:var(--accent); }
.b1 .opt-wrong { border-color:var(--wrong); background:var(--wrong-soft); }
.b1 .opt-wrong .opt-key { color:var(--wrong); }
.b1 .opt-dim { opacity:.35; }

.b1 .fill { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
.b1 .fill-in {
  flex:1; min-width:200px; padding:14px 16px; border-radius:8px;
  border:1px solid var(--line); background:var(--surface);
  font-family:'Newsreader',serif; font-size:19px; color:var(--text);
}
.b1 .fill-in::placeholder { font-family:'Inter',sans-serif; font-size:15px; color:var(--muted); }
.b1 .fill-in:focus { outline:none; border-color:var(--accent); }
.b1 .fill-right { border-color:var(--accent); background:var(--accent-soft); }
.b1 .fill-wrong { border-color:var(--wrong); background:var(--wrong-soft); }
.b1 .fill-answer { width:100%; font-size:14px; margin-top:10px; color:var(--muted); }
.b1 .fill-answer strong {
  font-family:'Newsreader',serif; font-style:italic; font-size:17px;
  color:var(--accent); font-weight:500;
}

.b1 .build-line {
  min-height:58px; border:1px solid var(--line); border-radius:8px;
  background:var(--surface); padding:9px; margin-bottom:14px;
  display:flex; flex-wrap:wrap; gap:6px; align-items:center;
  font-family:'Newsreader',serif; font-size:19px;
}
.b1 .build-right { border-color:var(--accent); background:var(--accent-soft); padding:16px; }
.b1 .build-wrong { border-color:var(--wrong); background:var(--wrong-soft); padding:16px; }
.b1 .build-ghost { font-family:'Inter',sans-serif; color:var(--muted); font-size:14px; padding-left:6px; }
.b1 .pool { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:16px; }
.b1 .chip {
  padding:9px 14px; border:1px solid var(--line); border-radius:7px;
  background:var(--surface); font-family:'Newsreader',serif; font-size:18px;
  color:var(--text); cursor:pointer;
}
.b1 .chip:hover { border-color:var(--accent); background:var(--surface-2); }
.b1 .chip:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.b1 .chip-placed { background:var(--accent-soft); border-color:var(--accent); }
.b1 .build-actions { display:flex; gap:8px; justify-content:flex-end; }

.b1 .btn {
  padding:12px 20px; border-radius:8px; cursor:pointer;
  font-family:'Inter',sans-serif; font-size:14px; font-weight:500;
  border:1px solid var(--line); background:var(--surface); color:var(--text);
}
.b1 .btn:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.b1 .btn-solid { background:var(--accent); border-color:var(--accent); color:var(--bg); font-weight:600; }
.b1.light .btn-solid { color:#fff; }
.b1 .btn-solid:hover:not(:disabled) { filter:brightness(1.1); }
.b1 .btn-solid:disabled { opacity:.3; cursor:not-allowed; }
.b1 .btn-ghost:hover { border-color:var(--muted); }

.b1 .warum {
  margin-top:20px; padding:16px 18px; border-radius:9px;
  background:var(--surface); border:1px solid var(--line);
  border-left-width:3px; font-size:15px; line-height:1.6;
}
.b1 .warum.ja { border-left-color:var(--accent); }
.b1 .warum.nein { border-left-color:var(--wrong); }
.b1 .warum-l {
  display:block; margin-bottom:5px; font-size:11px; font-weight:600;
  letter-spacing:.09em; text-transform:uppercase;
}
.b1 .warum.ja .warum-l { color:var(--accent); }
.b1 .warum.nein .warum-l { color:var(--wrong); }
.b1 .warum .hl { background:transparent; padding:0; color:var(--accent); }

.b1 .fertig { text-align:center; padding:56px 0; }
.b1 .fertig-zahl {
  font-family:'Newsreader',serif; font-weight:500; font-size:80px; line-height:1;
  color:var(--accent); letter-spacing:-0.03em; font-variant-numeric:tabular-nums;
}
.b1 .fertig-txt { color:var(--muted); margin:10px 0 30px; font-size:15px; }
.b1 .fertig-btns { display:flex; gap:8px; justify-content:center; flex-wrap:wrap; }

.b1 .fuss {
  margin-top:48px; padding-top:18px; border-top:1px solid var(--line);
  display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;
  font-size:11px; font-weight:500; letter-spacing:.07em;
  text-transform:uppercase; color:var(--muted);
}
.b1 .fuss button {
  background:none; border:none; font:inherit; color:var(--muted);
  cursor:pointer; text-decoration:underline; text-underline-offset:3px;
}
.b1 .fuss button:hover { color:var(--wrong); }
.b1 .legende { display:flex; gap:16px; }
.b1 .legende span { display:inline-flex; align-items:center; gap:6px; }


/* ---------- Wortschatz ---------- */
.b1 .wl-bar { display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-bottom:12px; }
.b1 .wl-tabs { display:flex; gap:6px; background:var(--surface); border:1px solid var(--line); border-radius:9px; padding:4px; }
.b1 .wl-tab {
  border:none; background:none; cursor:pointer; padding:8px 14px; border-radius:6px;
  font-family:'Inter',sans-serif; font-size:14px; font-weight:600; color:var(--muted);
  display:flex; align-items:center; gap:6px;
}
.b1 .wl-tab.an { background:var(--accent); color:var(--bg); }
.b1.light .wl-tab.an { color:#fff; }
.b1 .wl-tab small { font-size:10.5px; font-weight:500; opacity:.75; font-variant-numeric:tabular-nums; }
.b1 .wl-tab:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }

.b1 .wl-suche {
  flex:1; min-width:160px; padding:11px 14px; border-radius:9px;
  border:1px solid var(--line); background:var(--surface); color:var(--text);
  font-family:'Inter',sans-serif; font-size:14.5px;
}
.b1 .wl-suche:focus { outline:none; border-color:var(--accent); }
.b1 .wl-suche::placeholder { color:var(--muted); }

.b1 .wl-chips { display:flex; flex-wrap:wrap; gap:7px; margin-bottom:16px; }
.b1 .wl-chip {
  padding:7px 13px; border-radius:99px; border:1px solid var(--line);
  background:var(--surface); color:var(--muted); font-size:13px; font-weight:500; cursor:pointer;
}
.b1 .wl-chip:hover { border-color:var(--accent); color:var(--text); }
.b1 .wl-chip.an { background:var(--accent-soft); border-color:var(--accent); color:var(--accent); }
.b1 .wl-chip:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }

.b1 .wl-meta { margin:2px 2px 10px; }

.b1 .wl-list { border:1px solid var(--line); border-radius:10px; overflow:hidden; }
.b1 .wl-item { border-bottom:1px solid var(--line); }
.b1 .wl-item:last-child { border-bottom:none; }
.b1 .wl-item.auf { background:var(--surface); }
.b1 .wl-head {
  display:flex; align-items:center; justify-content:space-between; gap:12px;
  width:100%; padding:12px 16px; border:none; background:none; cursor:pointer;
  text-align:left; font:inherit; color:inherit;
}
.b1 .wl-head:hover { background:var(--surface); }
.b1 .wl-head:focus-visible { outline:2px solid var(--accent); outline-offset:-2px; }

.b1 .wl-wort { display:flex; align-items:baseline; gap:9px; min-width:0; }
.b1 .wl-art {
  font-family:'Newsreader',serif; font-style:italic; font-size:14px;
  color:var(--muted); flex-shrink:0; width:28px;
}
.b1 .wl-art.art-der { color:var(--accent); }
.b1 .wl-art.art-die { color:var(--wrong); }
.b1 .wl-art.art-das { color:var(--gold); }
.b1 .wl-lemma { font-family:'Newsreader',serif; font-size:17.5px; }
.b1 .wl-pl-tag { font-family:'Inter',sans-serif; font-size:11px; color:var(--muted); }

.b1 .wl-rechts { display:flex; align-items:center; gap:8px; flex-shrink:0; }
.b1 .wl-vorschau {
  font-size:13px; color:var(--muted); max-width:140px; overflow:hidden;
  text-overflow:ellipsis; white-space:nowrap;
}
.b1 .wl-pos {
  font-size:11px; font-weight:500; color:var(--muted);
  padding:3px 9px; border-radius:99px; background:var(--surface-2); white-space:nowrap;
}
.b1 .wl-lvl {
  font-size:10.5px; font-weight:700; letter-spacing:.03em;
  padding:3px 8px; border-radius:6px; color:var(--bg);
}
.b1 .wl-lvl.lvl-A1 { background:var(--accent); }
.b1 .wl-lvl.lvl-A2 { background:var(--gold); }
.b1 .wl-lvl.lvl-B1 { background:var(--wrong); }
.b1.light .wl-lvl { color:#fff; }

.b1 .wl-body { padding:2px 16px 16px; }
.b1 .wl-uebs { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:10px; }
.b1 .wl-ueb {
  display:flex; align-items:center; gap:8px; padding:8px 12px; border-radius:8px;
  background:var(--accent-soft); font-size:14.5px;
}
.b1 .wl-flag {
  font-size:10px; font-weight:700; letter-spacing:.04em; color:var(--accent);
  background:var(--surface); padding:2px 6px; border-radius:5px;
}
.b1 .wl-bsp { padding:10px 12px; border-radius:8px; background:var(--surface-2); }
.b1 .wl-bsp-de { font-family:'Newsreader',serif; font-size:16px; }
.b1 .wl-bsp-en { font-size:13px; color:var(--muted); margin-top:3px; }
.b1 .wl-lade { font-size:13.5px; color:var(--muted); padding:6px 2px; }

.b1 .wl-mehr {
  width:100%; margin-top:14px; padding:14px; border-radius:9px;
  border:1px dashed var(--line); background:none; color:var(--muted);
  font:inherit; font-size:14px; cursor:pointer;
}
.b1 .wl-mehr:hover { border-color:var(--accent); color:var(--accent); }

.b1 .wl-info {
  text-align:center; padding:40px 20px; color:var(--muted); font-size:14.5px;
}
.b1 .wl-quelle {
  margin-top:22px; padding-top:16px; border-top:1px solid var(--line);
  font-size:12px; color:var(--muted); line-height:1.6;
}

/* nav between Grammatik and Wortschatz */
.b1 .haupt-nav {
  display:flex; gap:6px; background:var(--surface); border:1px solid var(--line);
  border-radius:10px; padding:4px; margin-bottom:26px;
}
.b1 .haupt-nav button {
  flex:1; border:none; background:none; cursor:pointer; padding:11px;
  border-radius:7px; font-family:'Inter',sans-serif; font-size:14px; font-weight:600;
  color:var(--muted);
}
.b1 .haupt-nav button.an { background:var(--accent); color:var(--bg); }
.b1.light .haupt-nav button.an { color:#fff; }
.b1 .haupt-nav button:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }

@media (max-width:430px) {
  .b1 .wl-tabs { flex:1; }
  .b1 .wl-tab { flex:1; justify-content:center; padding:8px 6px; }
  .b1 .wl-suche { flex-basis:100%; }
  .b1 .wl-art { width:24px; font-size:13px; }
  .b1 .wl-lemma { font-size:16px; }
  .b1 .wl-pos { display:none; }
}

/* ---------- tablet ---------- */
@media (max-width:900px) {
  .b1 .wrap { padding:0 20px; }
  .b1 h1 { font-size:36px; }
  .b1 h2 { font-size:30px; }
  .b1 .frage { font-size:22px; }
  .b1 .kern { font-size:18px; }
}

/* ---------- small tablet / large phone ---------- */
@media (max-width:700px) {
  .b1 .wrap { padding:0 16px; }
  .b1 .kopf { padding:26px 0 18px; margin-bottom:24px; }
  .b1 .kopf-in { flex-direction:row; align-items:center; }
  .b1 h1 { font-size:28px; }
  .b1 .kopf-meta { text-align:right; }
  .b1 .kopf-meta b { font-size:20px; }

  .b1 h2 { font-size:26px; }
  .b1 .h2sub { font-size:14px; }
  .b1 .kern { font-size:17px; padding:16px; }
  .b1 .blk { margin-top:26px; }

  .b1 .karte { padding:14px 15px; gap:13px; }
  .b1 .karte-t { font-size:17px; }
  .b1 .karte-u { font-size:12.5px; }

  .b1 .dl-row { grid-template-columns:1fr; gap:2px; padding:11px 14px; }
  .b1 .regel-list li { font-size:15px; }
  .b1 .bsp-de { font-size:17px; }

  .b1 .frage { font-size:20px; margin-bottom:20px; }
  .b1 .opt { padding:15px 16px; font-size:15px; }
  .b1 .chip { padding:11px 14px; font-size:17px; }
  .b1 .build-line { font-size:17px; }
  .b1 .fill-in { font-size:17px; padding:15px 14px; }
  .b1 .btn { padding:13px 18px; }
  .b1 .cta { padding:16px; }

  .b1 .fertig { padding:40px 0; }
  .b1 .fertig-zahl { font-size:64px; }
}

/* ---------- phone ---------- */
@media (max-width:430px) {
  .b1 .wrap { padding:0 14px; }
  .b1 h1 { font-size:24px; }
  .b1 h2 { font-size:23px; }
  .b1 .frage { font-size:19px; }
  .b1 .kern { font-size:16px; }

  .b1 .karte-n { display:none; }
  .b1 .karte { padding:13px 14px; gap:10px; }

  .b1 .tab { font-size:13.5px; }
  .b1 .tab th, .b1 .tab td { padding:9px 11px; }
  .b1 .tab-scroll { position:relative; }

  .b1 .fill { flex-direction:column; align-items:stretch; }
  .b1 .fill-in { min-width:0; width:100%; }
  .b1 .fill .btn { width:100%; }

  .b1 .build-actions { flex-direction:column-reverse; }
  .b1 .build-actions .btn { width:100%; }

  .b1 .fuss { flex-direction:column; align-items:flex-start; gap:14px; }
  .b1 .legende { gap:14px; flex-wrap:wrap; }
}

/* keep the input from triggering iOS zoom */
@media (hover:none) and (pointer:coarse) {
  .b1 .fill-in { font-size:17px; }
}

@media (prefers-reduced-motion:reduce) {
  .b1 *, .b1 *::before, .b1 *::after { transition:none !important; }
}
`;

  const Fuss = () => (
    <div className="fuss">
      <div className="legende">
        <span><Mark type="mc" size={9} /> Wahl</span>
        <span><Mark type="luecke" size={9} /> Lücke</span>
        <span><Mark type="satzbau" size={9} /> Satzbau</span>
      </div>
      <button onClick={() => persist({})}>Fortschritt löschen</button>
    </div>
  );

  return (
    <div className={"b1 " + (dark ? "dark" : "light")}>
      <style>{CSS}</style>

      <div className="kopf">
        <div className="wrap">
          <div className="kopf-in">
            <h1>
              B1 Grammatik
              <br />
              <em>Prüfungstrainer</em>
            </h1>
            <div className="kopf-right">
              <div className="kopf-meta">
                <b>{totals.right}/{totals.total}</b>
                <small>{saving ? "speichert…" : "gelöst"}</small>
              </div>
              <button
                className="theme"
                onClick={() => setDark(!dark)}
                aria-label={dark ? "Helles Design" : "Dunkles Design"}
              >
                {dark ? (
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="3.2" fill="currentColor" />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
                      <line key={d} x1="8" y1="1" x2="8" y2="2.8"
                        stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"
                        transform={`rotate(${d} 8 8)`} />
                    ))}
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 16 16">
                    <path d="M13.5 10.2A5.8 5.8 0 0 1 5.8 2.5a5.8 5.8 0 1 0 7.7 7.7Z" fill="currentColor" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="haupt-nav">
          <button
            className={seite === "grammatik" ? "an" : ""}
            onClick={() => setSeite("grammatik")}
          >
            Grammatik
          </button>
          <button
            className={seite === "wortschatz" ? "an" : ""}
            onClick={() => setSeite("wortschatz")}
          >
            Wortschatz
          </button>
        </div>
      </div>

      {seite === "wortschatz" && (
        <div className="wrap">
          <Wortschatz />
        </div>
      )}

      {seite === "grammatik" && (
      <div className="wrap">
        {view === "home" && (
          <>
            {[0, 1, 2, 3].map((tier) => (
              <div key={tier}>
                <div className="stufe">
                  <span className="mono">{TIERS[tier].name}</span>
                </div>
                <p className="stufe-note">{TIERS[tier].note}</p>
                {TOPICS.filter((t) => t.tier === tier).map((t) => {
                  const s = scoreOf(t);
                  return (
                    <button
                      key={t.id}
                      className={"karte" + (s.pct === 1 ? " karte-voll" : "")}
                      onClick={() => openTopic(t.id)}
                    >
                      <span
                        className="karte-fill"
                        style={{ width: `${s.pct * 100}%` }}
                        aria-hidden="true"
                      />
                      <span className="karte-n">{t.n}</span>
                      <span className="karte-txt">
                        <span className="karte-t">{t.titel}</span>
                        <span className="karte-u">{t.unter}</span>
                      </span>
                      <span className={"karte-score" + (s.pct === 1 ? " voll" : "")}>
                        {s.right}/{s.total}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
            <Fuss />
          </>
        )}

        {view === "lernen" && topic && (
          <>
            <button className="zurueck" onClick={() => setView("home")}>
              ← Alle Themen
            </button>
            <h2>{topic.titel}</h2>
            <div className="h2sub">{topic.unter}</div>

            <div className="kern">{topic.kern}</div>

            {topic.bloecke.map((b, i) => (
              <Block key={i} b={b} />
            ))}

            <div className="fallen">
              <h3 className="blk-h">Typische Fehler</h3>
              {topic.fallen.map((f, i) => (
                <div className="falle-item" key={i}>
                  <Rich text={f} />
                </div>
              ))}
            </div>

            <div className="notiz">
              <span className="notiz-l mono">In English</span>
              {topic.en}
            </div>

            <div className="pruef">
              <span className="pruef-l mono">In der Prüfung</span>
              {topic.pruefung}
            </div>

            <button
              className="cta"
              onClick={() => {
                setIdx(0);
                setState(null);
                setView("ueben");
                window.scrollTo?.(0, 0);
              }}
            >
              Üben — {topic.ue.length} Aufgaben
            </button>
            <Fuss />
          </>
        )}

        {view === "ueben" && topic && (
          <>
            <button className="zurueck" onClick={() => setView("lernen")}>
              ← Regel nochmal lesen
            </button>

            <div className="fortschritt">
              {topic.ue.map((_, i) => {
                const p = (progress[topic.id] || {})[i];
                return (
                  <div
                    key={i}
                    className={"balken" + (i === idx ? " jetzt" : p === true ? " on" : "")}
                  />
                );
              })}
            </div>

            {(() => {
              const ex = topic.ue[idx];
              return (
                <div key={topic.id + ":" + idx}>
                  <div className="typ mono">
                    <Mark type={ex.t} size={10} />
                    {MARK_LABEL[ex.t]} · {idx + 1} von {topic.ue.length}
                  </div>
                  <div className="frage">{ex.f}</div>

                  {ex.t === "mc" && <MC ex={ex} state={state} onAnswer={answer} />}
                  {ex.t === "luecke" && <Luecke ex={ex} state={state} onAnswer={answer} />}
                  {ex.t === "satzbau" && <Satzbau ex={ex} state={state} onAnswer={answer} />}

                  {state && (
                    <>
                      <div className={"warum " + (state.correct ? "ja" : "nein")}>
                        <span className="warum-l">
                          {state.correct ? "Richtig" : "Noch nicht"}
                        </span>
                        <Rich text={ex.w} />
                      </div>
                      <button className="cta" onClick={nextEx}>
                        {idx + 1 < topic.ue.length ? "Weiter →" : "Thema abschließen"}
                      </button>
                    </>
                  )}
                </div>
              );
            })()}
            <Fuss />
          </>
        )}

        {view === "fertig" && topic && (
          <div className="fertig">
            <div className="fertig-zahl">
              {scoreOf(topic).right}/{scoreOf(topic).total}
            </div>
            <div className="fertig-txt">
              {topic.titel} —{" "}
              {scoreOf(topic).pct === 1
                ? "alles richtig. Nächstes Thema."
                : "Die falschen Aufgaben lohnen einen zweiten Durchgang."}
            </div>
            <div className="fertig-btns">
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setIdx(0);
                  setState(null);
                  setView("ueben");
                }}
              >
                Nochmal üben
              </button>
              <button className="btn btn-solid" onClick={() => setView("home")}>
                Alle Themen
              </button>
            </div>
          </div>
        )}
      </div>
      )}
    </div>
  );
}
