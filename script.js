
const colleagues = {
  michaela: {
    name: "Michaela",
    zodiac: "♋ Krebs",
    description: "Du bist ein Mensch mit einem großen Herzen. Deine Fürsorge, deine Wärme und dein Gespür für andere machen dich zu jemand ganz Besonderem. Du hast immer ein offenes Ohr und findest selbst im größten Chaos noch eine Lösung.",
    message: "Liebe Michaela,\n\ndu bist nicht nur eine großartige Kollegin, sondern auch ein unglaublich herzlicher Mensch. Deine Arbeit bei der Dienstplanung und dein Einsatz, immer auf die Wünsche aller einzugehen, sind alles andere als selbstverständlich.\n\nDanke für deine Geduld, deine Herzlichkeit und dafür, dass du so bist, wie du bist. Ich werde dich in guter Erinnerung behalten!"
  },
  angelika: {
    name: "Angelika",
    zodiac: "♑ Steinbock",
    description: "Du bist zuverlässig, stark und bodenständig. Menschen wie du geben anderen Halt und strahlen eine besondere Ruhe aus. Hinter deiner Stärke steckt ein großes Herz.",
    message: "Liebe Angelika,\n\ndu bist eine wundervolle Frau und Kollegin. Auch wenn du inzwischen deinen wohlverdienten Ruhestand genießen könntest, bist du uns noch immer erhalten geblieben.\n\nIch habe dich immer als unglaublich nette und herzliche Person erlebt. Danke für die gemeinsame Zeit und alles Gute für deinen weiteren Weg!"
  },
  ina: {
    name: "Ina",
    zodiac: "♌ Löwe",
    description: "Du hast eine besondere Ausstrahlung. Du bist warmherzig, stark und voller Lebensfreude. Du bist jemand, der anderen Mut macht und mit seiner Persönlichkeit Spuren hinterlässt.",
    message: "Liebe Ina,\n\nunsere Gespräche werde ich wirklich vermissen. Du hattest so oft einen guten Rat, ein offenes Ohr und genau die richtigen Worte.\n\nDu bist eine wundervolle Seele – warm, stark und liebevoll. Bleib genauso, wie du bist. Ich wünsche dir von Herzen nur das Beste!"
  },
  maggie: {
    name: "Maggie",
    zodiac: "♏ Skorpion",
    description: "Du bist tiefgründig, loyal und hast einen ganz besonderen Humor. Wenn du jemanden ins Herz geschlossen hast, dann richtig. Du bist ehrlich, stark und alles andere als oberflächlich.",
    message: "Liebe Maggie,\n\nwas soll ich sagen? Du warst für mich so viel mehr als nur eine Kollegin. Meine Lieblingskollegin, meine Arbeits-Bestie und jemand, mit dem selbst die anstrengendsten Tage leichter wurden.\n\nIch bin unglaublich froh, dass sich unsere Wege gekreuzt haben. Manche Menschen nimmt man einfach im Herzen mit – und du gehörst definitiv dazu. ❤️"
  },
  anke: {
    name: "Anke",
    zodiac: "♒ Wassermann",
    description: "Du bist unabhängig, offen und hast deinen ganz eigenen Blick auf die Welt. Du liebst deine Freiheit und gehst gerne deinen eigenen Weg. Das macht dich besonders.",
    message: "Liebe Anke,\n\nauch wenn wir uns nicht so oft über den Weg gelaufen sind, habe ich dich immer als angenehme und liebe Kollegin erlebt.\n\nIch hoffe, du genießt deine Zeit in Frankreich und kannst dir dort viele schöne Momente schaffen. Für alles, was kommt, wünsche ich dir von Herzen nur das Beste!"
  },
  nadine: {
    name: "Nadine",
    zodiac: "♊ Zwillinge",
    description: "Du bist vielseitig, neugierig und bringst frischen Wind mit. Deine offene Art und deine kommunikative Persönlichkeit machen Begegnungen mit dir besonders.",
    message: "Liebe Nadine,\n\nauch wenn wir erst in den letzten Monaten mehr zusammengearbeitet haben, habe ich die gemeinsame Zeit sehr genossen.\n\nOb Frühdienst oder Yoga – ich wünsche dir, dass du dir deine positive Energie und deine Leichtigkeit bewahrst. Danke für die schöne gemeinsame Zeit!"
  },
  natalia: {
    name: "Natalia",
    zodiac: "♌ Löwe",
    description: "Du hast eine stille Stärke und eine warme Ausstrahlung. Du musst nicht laut sein, um wahrgenommen zu werden. Deine freundliche und ruhige Art macht dich besonders.",
    message: "Liebe Natalia,\n\nauch wenn wir uns nicht so häufig gesehen haben, bist du mir als besonders liebe und ruhige Kollegin in Erinnerung geblieben.\n\nIch wünsche dir für deinen weiteren Weg viele schöne Begegnungen, Glück und ganz viel Freude. Bleib so herzlich, wie du bist!"
  },
  sinka: {
    name: "Sinka",
    zodiac: "♌ Löwe",
    description: "Du bist ein echter Sonnenschein! Deine fröhliche Art steckt andere an und bringt Licht in den Alltag. Du hast die besondere Gabe, Menschen mit deiner Energie ein Lächeln ins Gesicht zu zaubern.",
    message: "Liebe Sinka,\n\ndu bist wirklich ein Sonnenschein! Deine fröhliche Art und dein Lachen machen den Alltag einfach schöner.\n\nBitte bewahre dir diese wunderbare positive Energie. Ich wünsche dir von Herzen ganz viele glückliche Momente und alles Liebe für die Zukunft!"
  },
  steffi: {
    name: "Steffi",
    zodiac: "♋ Krebs",
    description: "Du bist kreativ, fürsorglich und hast ein besonderes Gespür dafür, anderen eine Freude zu machen. Du steckst viel Liebe in die kleinen Dinge und genau das macht dich aus.",
    message: "Liebe Steffi,\n\ndu hast so viele Talente! Ob deine leckeren Backkünste oder die schönen selbstgemachten Dinge für unser Team – man merkt immer, wie viel Herz du hineinsteckst.\n\nDanke für deine liebevolle Art und die gemeinsamen Momente. Ich wünsche dir alles Gute und ganz viel Freude!"
  },
  jeannette: {
    name: "Jeannette",
    zodiac: "♑ Steinbock",
    description: "Du bist verlässlich, herzlich und hast eine besondere Liebe für die kleinen und großen Geschichten des Lebens. Du weißt, wie wertvoll schöne Geschichten und besondere Momente sind.",
    message: "Liebe Jeannette,\n\ndanke für deine liebe Art und natürlich auch für die vielen Kindle-Bücher, mit denen du mich versorgt hast!\n\nIch werde bei der einen oder anderen Geschichte bestimmt an dich denken. Ich wünsche dir viele spannende Bücher, schöne Momente und alles Liebe für die Zukunft!"
  }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id") || "maggie";
const person = colleagues[id];

if (person) {
  document.getElementById("name").textContent = person.name;
  document.getElementById("zodiac").textContent = person.zodiac;
  document.getElementById("description").textContent = person.description;
  document.getElementById("message").textContent = person.message;
} else {
  document.getElementById("name").textContent = "Willkommen";
  document.getElementById("description").textContent = "Diese persönliche Seite wurde leider nicht gefunden.";
}

function savePDF() {
  window.print();
}

function saveImage() {
  const card = document.querySelector(".page");

  html2canvas(card, {
    backgroundColor: "#080f24",
    scale: 2
  }).then(canvas => {
    const link = document.createElement("a");
    link.download = person.name + "-abschiedskarte.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
}
