// Hier stehen alle Sätze, die nach einem Test erscheinen. Einfach ändern, löschen oder neue Zeilen ergänzen.
// "iman" erscheint nur, wenn als Name Iman eingetragen ist (oder die Seite mit #iman geöffnet wurde).
// Alle anderen sehen die Sätze unter "alle".
const SAETZE = {
  iman: {
    unterschrift: 'Dein größter Fan',
    willkommen: 'Iman, diesen Garten habe ich für dich angelegt. Jede Frage, die sitzt, lässt eine Blume wachsen. Und egal, wie die Klausur läuft: Ich bin jetzt schon stolz auf dich.',
    perfekt: [
      'Alles richtig! Ich wusste ja, dass ich die klügste Frau der Welt geheiratet habe. Jetzt ist es amtlich.',
      'Null Fehler, Iman. Dieser Zettel ist einen sehr langen Kuss wert. Bitte bei mir einlösen.',
      'Volle Punktzahl! Wenn Schönsein und Schlausein Prüfungsfächer wären, hättest du beide mit 1,0.',
      'Perfekt. Also du sowieso, aber der Test jetzt auch.',
      'Alles richtig! Ich sitze hier und grinse, als hätte ich den Test selbst bestanden.',
    ],
    super: [
      'Wow, mein Herz! Die Klausur sollte langsam Angst vor dir bekommen.',
      'So gut! Ich bin so stolz auf dich, dass ich es am liebsten den Nachbarn erzählen würde.',
      'Fast alles richtig. Dafür gibt es eine Umarmung, und zwar eine von den langen.',
      'Du machst das großartig, Iman. Ich hab nie daran gezweifelt, keine Sekunde.',
      'Schau dir diese Blumen an. Die blühen alle nur wegen dir. Kenn ich, geht mir genauso.',
    ],
    gut: [
      'Richtig gut, mein Schatz. Noch eine Runde, und du erklärst mir das alles beim Abendessen.',
      'Mehr als die Hälfte sitzt schon! Du wirst jeden Tag besser, und ich schau dir so gern dabei zu.',
      'Schön gemacht, Iman. Trink kurz was, atme durch, und dann holst du dir den Rest.',
      'Das wird! Und falls du eine Pause brauchst: Meine Schulter ist frei.',
    ],
    trost: [
      'Nicht schlimm, mein Herz. Dafür ist Üben da. Ich glaub an dich, heute genauso wie gestern.',
      'Auch Blumen brauchen mal einen Regentag. Komm, kurze Pause, dann probierst du es nochmal.',
      'Ein Test sagt nichts darüber, wie toll du bist. Das weiß ich nämlich aus erster Hand.',
      'Lass den Kopf nicht hängen, Iman. Du hast schon Schwereres geschafft, und ich bin bei dir.',
    ],
    blume: 'Diese Blume blüht jetzt ganz, und das hast du geschafft. Ich pflück sie nicht, ich schenk dir lieber eine echte Umarmung.',
    garten: 'Iman, der ganze Garten blüht. Alle Fragen sitzen. Ich bin unendlich stolz auf dich, und jetzt gehst du da rein und zeigst es ihnen.',
    taeglich: [
      'Schön, dass du da bist, mein Herz.',
      'Eine Frage nach der anderen. Du schaffst das.',
      'Ich drück dir die Daumen, heute und jeden Tag.',
      'Nicht vergessen: trinken, lächeln, weitermachen.',
      'Der Garten hat dich vermisst. Ich übrigens auch.',
      'Du bist weiter, als du denkst.',
      'Heute reicht auch eine kleine Runde.',
    ],
  },
  alle: {
    unterschrift: '',
    perfekt: ['Alles richtig! Besser geht es nicht.', 'Volle Punktzahl. Das sitzt.', 'Null Fehler. So kannst du in die Klausur gehen.'],
    super: ['Sehr stark! Nur noch Kleinigkeiten.', 'Fast alles richtig. Weiter so.', 'Richtig gut. Schau dir noch kurz die Fehler an.'],
    gut: ['Gute Runde. Mit ein bisschen Wiederholung sitzt der Rest auch.', 'Mehr als die Hälfte stimmt. Dranbleiben lohnt sich.'],
    trost: ['Kein Problem, dafür übst du ja. Lies die Themen unten nach und versuch es nochmal.', 'Aller Anfang ist schwer. Beim nächsten Mal sind es mehr.'],
    blume: 'Alle Fragen in diesem Foliensatz sitzen. Die Blume blüht!',
    garten: 'Alle Fragen sitzen, der ganze Garten blüht. Viel Erfolg in der Klausur!',
    taeglich: ['Jede Blume ist ein Foliensatz. Sie blüht auf, wenn deine Fragen sitzen.'],
  },
};
