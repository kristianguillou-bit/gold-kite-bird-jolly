export type SelectKind = "choice" | "tap" | "listen";

type Extra = { phonetic?: string; say?: string };

export type Exercise =
  | ({
      id: string;
      kind: "choice" | "tap";
      prompt: string;
      options: string[];
      answer: number;
      explain: string;
    } & Extra)
  | ({
      id: string;
      kind: "listen";
      prompt: string;
      say: string;
      options: string[];
      answer: number;
      explain: string;
    } & Extra)
  | {
      id: string;
      kind: "match";
      prompt: string;
      pairs: { left: string; right: string }[];
      explain: string;
    }
  | ({
      id: string;
      kind: "type" | "blank";
      prompt: string;
      before?: string;
      after?: string;
      accept: string[];
      reveal: string;
      explain: string;
    } & Extra)
  | ({
      id: string;
      kind: "build";
      prompt: string;
      answer: string[];
      extra: string[];
      explain: string;
    } & Extra);

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  note?: string;
  exercises: Exercise[];
};

export type Unit = {
  id: string;
  title: string;
  summary: string;
  depth: "full" | "starter";
  icon: "hand" | "hash" | "users" | "utensils" | "cloud";
  lessons: Lesson[];
};

const KIND_LABEL = {
  choice: "Choose the right answer",
  tap: "Tap the correct word",
  listen: "Listen, then choose",
  match: "Match the pairs",
  type: "Type the answer",
  blank: "Fill in the gap",
  build: "Tap the words in order",
} as const;

export function kindLabel(kind: Exercise["kind"]) {
  return KIND_LABEL[kind];
}

function choice(
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  explain: string,
  extra?: Extra,
): Exercise {
  return { id, kind: "choice", prompt, options, answer, explain, ...extra };
}

function tap(
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  explain: string,
  extra?: Extra,
): Exercise {
  return { id, kind: "tap", prompt, options, answer, explain, ...extra };
}

function listen(
  id: string,
  say: string,
  options: string[],
  answer: number,
  explain: string,
  phonetic?: string,
): Exercise {
  return {
    id,
    kind: "listen",
    prompt: "What does this phrase mean?",
    say,
    options,
    answer,
    explain,
    phonetic,
  };
}

function match(
  id: string,
  prompt: string,
  pairs: { left: string; right: string }[],
  explain: string,
): Exercise {
  return { id, kind: "match", prompt, pairs, explain };
}

function type(
  id: string,
  prompt: string,
  accept: string[],
  reveal: string,
  explain: string,
  extra?: Extra,
): Exercise {
  return { id, kind: "type", prompt, accept, reveal, explain, ...extra };
}

function blank(
  id: string,
  prompt: string,
  before: string,
  after: string,
  accept: string[],
  reveal: string,
  explain: string,
  extra?: Extra,
): Exercise {
  return { id, kind: "blank", prompt, before, after, accept, reveal, explain, ...extra };
}

function build(
  id: string,
  prompt: string,
  answer: string[],
  extraWords: string[],
  explain: string,
  extra?: Extra,
): Exercise {
  return { id, kind: "build", prompt, answer, extra: extraWords, explain, ...extra };
}

export const units: Unit[] = [
  {
    id: "greetings",
    title: "Greetings & basics",
    summary: "Hello, goodbye, thanks and well done, in the Commission’s spelling.",
    depth: "full",
    icon: "hand",
    lessons: [
      {
        id: "hello",
        title: "Hello and goodbye",
        summary: "Baonjour, Warro, and À la perchoïne.",
        note: "Copied from the Guernsey Language Commission’s published translation list.",
        exercises: [
          choice(
            "hello-1",
            "What does Warro mean?",
            ["Thank you", "Hi", "Goodbye", "Good night"],
            1,
            "Warro is hi.",
            { say: "Warro" },
          ),
          choice(
            "hello-2",
            "How do you say good day?",
            ["À la perchoïne", "Bouanne Niet", "Baonjour", "Merci bian des feis"],
            2,
            "Baonjour is good day, or hello. The Commission’s phonetic guide is Ban(g)-shzoor.",
            { say: "Baonjour", phonetic: "Ban(g)-shzoor" },
          ),
          listen(
            "hello-3",
            "À la perchoïne",
            ["Good day", "Thank you", "Goodbye", "See you soon"],
            2,
            "À la perchoïne is goodbye.",
          ),
          tap(
            "hello-4",
            "Tap goodbye.",
            ["Warro", "Baonjour", "À la perchoïne", "Bouanne Niet"],
            2,
            "À la perchoïne is goodbye. À bétao is see you soon.",
            { say: "À la perchoïne" },
          ),
          build(
            "hello-5",
            "Tap the words for goodbye.",
            ["À", "la", "perchoïne"],
            ["Warro", "Baonjour"],
            "À la perchoïne.",
            { say: "À la perchoïne" },
          ),
        ],
      },
      {
        id: "later",
        title: "See you later",
        summary: "Soon, tomorrow, and good night.",
        exercises: [
          choice(
            "later-1",
            "How do you say see you soon?",
            ["À bétao", "À la perchoïne", "Baonjour", "Bouanne Niet"],
            0,
            "À bétao is see you soon.",
            { say: "À bétao" },
          ),
          choice(
            "later-2",
            "Which is “I’ll see you tomorrow”?",
            ["J'té verrai dmoïn", "À bétao", "Faot allaï!", "Warro"],
            0,
            "J'té verrai dmoïn is I’ll see you tomorrow. The short form they also give is a dmoïn.",
            { say: "J'té verrai dmoïn" },
          ),
          match(
            "later-3",
            "Match each phrase.",
            [
              { left: "Goodbye", right: "À la perchoïne" },
              { left: "See you soon", right: "À bétao" },
              { left: "See you tomorrow", right: "J'té verrai dmoïn" },
              { left: "Good night", right: "Bouanne Niet" },
            ],
            "Good night is published as Bouanne Niet/Niat. This lesson uses Bouanne Niet.",
          ),
          blank(
            "later-4",
            "I’ll see you tomorrow.",
            "J'té verrai",
            "",
            ["dmoïn"],
            "dmoïn",
            "J'té verrai dmoïn. The short form on the list is a dmoïn.",
            { say: "J'té verrai dmoïn" },
          ),
          listen(
            "later-5",
            "Bouanne Niet",
            ["Good night", "Hello", "Thank you", "Let's go"],
            0,
            "Bouanne Niet is good night. Bouanne Niat is also on the list.",
          ),
        ],
      },
      {
        id: "thanks",
        title: "Please and thank you",
        summary: "Merci bian des feis, and si t'pllaît.",
        exercises: [
          choice(
            "thanks-1",
            "How do you say thank you very much?",
            ["Bouanne Chànce!", "Faot allaï!", "Merci bian des feis", "L'affaire est bian!"],
            2,
            "Merci bian des feis is thank you very much.",
            { say: "Merci bian des feis" },
          ),
          choice(
            "thanks-2",
            "Which words mean please?",
            ["À bétao", "si t'pllaît", "Maunifik!", "Warro"],
            1,
            "Please is written si t'pllaît, as in Passe mé lé lette si t'pllaît.",
            { say: "si t'pllaît" },
          ),
          type(
            "thanks-3",
            "Type “thank you very much”.",
            ["Merci bian des feis"],
            "Merci bian des feis",
            "That is the phrase on the Commission’s list.",
            { say: "Merci bian des feis" },
          ),
          build(
            "thanks-4",
            "Tap the words for “thank you very much”.",
            ["Merci", "bian", "des", "feis"],
            ["Warro", "Baonjour"],
            "Merci bian des feis.",
            { say: "Merci bian des feis" },
          ),
          listen(
            "thanks-5",
            "L'affaire est bian!",
            ["Not at all, quite ok", "Good luck", "See you soon", "Yummy"],
            0,
            "L'affaire est bian! is “not at all, quite ok”.",
          ),
        ],
      },
      {
        id: "praise",
        title: "Well done",
        summary: "Bian fait, Maunifik, and good luck.",
        exercises: [
          choice(
            "praise-1",
            "Which phrase means well done?",
            ["Arraête!", "Bian fait", "Écoute!", "Plleute"],
            1,
            "Bian fait is well done. Maunifik! is also on the list for well done.",
            { say: "Bian fait" },
          ),
          tap(
            "praise-2",
            "Tap the other way to say well done.",
            ["Maunifik!", "Warro", "Gâche", "Fré"],
            0,
            "Maunifik! and Bian fait both mean well done.",
            { say: "Maunifik!" },
          ),
          choice(
            "praise-3",
            "How do you say good luck?",
            ["Bouanne Niet", "Baonjour", "Bouanne Chànce!", "Coupaïe d'Tée"],
            2,
            "Bouanne Chànce! is good luck.",
            { say: "Bouanne Chànce!" },
          ),
          type(
            "praise-4",
            "Type “let’s go”.",
            ["Faot allaï!", "Faot allaï"],
            "Faot allaï!",
            "Faot allaï! is let’s go. The same words are also given for “time to go”.",
            { say: "Faot allaï!" },
          ),
        ],
      },
    ],
  },
  {
    id: "numbers",
    title: "Numbers",
    summary: "One to ten, in the spelling on the Commission’s list. Colours are not on that list, so they are not taught yet.",
    depth: "starter",
    icon: "hash",
    lessons: [
      {
        id: "one-five",
        title: "One to five",
        summary: "ieune, daeux, treis, quate, chin.",
        exercises: [
          choice(
            "one-1",
            "What is one?",
            ["daeux", "ieune", "treis", "chin"],
            1,
            "ieune is one. The list gives the numbers in lower case.",
            { say: "ieune" },
          ),
          tap(
            "one-2",
            "Tap five.",
            ["quate", "treis", "chin", "daeux"],
            2,
            "chin is five.",
            { say: "chin" },
          ),
          match(
            "one-3",
            "Match the numbers.",
            [
              { left: "One", right: "ieune" },
              { left: "Two", right: "daeux" },
              { left: "Three", right: "treis" },
              { left: "Four", right: "quate" },
            ],
            "The published list is: ieune, daeux, treis, quate, chin, six, saept, huit, neuf, dix.",
          ),
          type(
            "one-4",
            "Type three.",
            ["treis"],
            "treis",
            "treis is three.",
            { say: "treis" },
          ),
        ],
      },
      {
        id: "six-ten",
        title: "Six to ten",
        summary: "six, saept, huit, neuf, dix.",
        exercises: [
          choice(
            "six-1",
            "What is seven?",
            ["six", "huit", "saept", "neuf"],
            2,
            "saept is seven.",
            { say: "saept" },
          ),
          tap(
            "six-2",
            "Tap ten.",
            ["neuf", "huit", "six", "dix"],
            3,
            "dix is ten.",
            { say: "dix" },
          ),
          match(
            "six-3",
            "Match the numbers.",
            [
              { left: "Six", right: "six" },
              { left: "Eight", right: "huit" },
              { left: "Nine", right: "neuf" },
              { left: "Ten", right: "dix" },
            ],
            "Seven, which is not in this set, is saept.",
          ),
          blank(
            "six-4",
            "Count: six, seven, eight.",
            "six,",
            ", huit",
            ["saept"],
            "saept",
            "six, saept, huit.",
            { say: "saept" },
          ),
        ],
      },
    ],
  },
  {
    id: "family",
    title: "Family & people",
    summary: "Mum, dad, grandparents, and “I love you”, as published.",
    depth: "starter",
    icon: "users",
    lessons: [
      {
        id: "parents",
        title: "Mum and dad",
        summary: "Père, Pépaen, Mère, Mémaen.",
        exercises: [
          choice(
            "par-1",
            "What does Père mean?",
            ["Mother", "Father", "Sister", "Family"],
            1,
            "Père is father. Pépaen and Pop are also given for dad.",
            { say: "Père" },
          ),
          choice(
            "par-2",
            "How do you say mummy?",
            ["Pépaen", "Mémaen", "Grànpère", "Faumile"],
            1,
            "Mémaen is mummy. Mère is mother.",
            { say: "Mémaen" },
          ),
          match(
            "par-3",
            "Match the family words.",
            [
              { left: "Father", right: "Père" },
              { left: "Dad", right: "Pépaen" },
              { left: "Mother", right: "Mère" },
              { left: "Mummy", right: "Mémaen" },
            ],
            "The list gives Father / dad as Père / Pépaen/Pop, and Mother / mum as Mère / Mémaen.",
          ),
          type(
            "par-4",
            "Type “dad”.",
            ["Pépaen"],
            "Pépaen",
            "Pépaen is dad. Pop is also on the list.",
            { say: "Pépaen" },
          ),
        ],
      },
      {
        id: "relatives",
        title: "The family",
        summary: "Grandparents, sisters, and the word for family.",
        exercises: [
          choice(
            "rel-1",
            "What is grandpa?",
            ["Ma Gràndmère", "Grànpère", "Soeurs", "Faumile"],
            1,
            "Grànpère is grandpa.",
            { say: "Grànpère" },
          ),
          tap(
            "rel-2",
            "Tap “my grandmother”.",
            ["Grànds-parents", "Ma Gràndmère", "Soeurs", "Mère"],
            1,
            "Ma Gràndmère is my grandmother. Ma Grànmère is also published.",
            { say: "Ma Gràndmère" },
          ),
          match(
            "rel-3",
            "Match the words.",
            [
              { left: "Sisters", right: "Soeurs" },
              { left: "Grandparents", right: "Grànds-parents" },
              { left: "Family", right: "Faumile" },
              { left: "Grandpa", right: "Grànpère" },
            ],
            "Faumile is family.",
          ),
          type(
            "rel-4",
            "Type “family”.",
            ["Faumile"],
            "Faumile",
            "Faumile is family.",
            { say: "Faumile" },
          ),
        ],
      },
      {
        id: "dear",
        title: "Kind words",
        summary: "I love you, and for you.",
        exercises: [
          choice(
            "dear-1",
            "What does J't'oïme mean?",
            ["Good night", "I love you", "Thank you", "Family"],
            1,
            "J't'oïme is I love you.",
            { say: "J't'oïme" },
          ),
          tap(
            "dear-2",
            "Tap “for you”.",
            ["Pour té", "À bétao", "Faumile", "Mémaen"],
            0,
            "Pour té is for you, when speaking informally to one person.",
            { say: "Pour té" },
          ),
          type(
            "dear-3",
            "Type “I love you”.",
            ["J't'oïme"],
            "J't'oïme",
            "J't'oïme.",
            { say: "J't'oïme" },
          ),
          listen(
            "dear-4",
            "Faumile",
            ["Family", "Father", "Forever", "Friend"],
            0,
            "Faumile is family.",
          ),
        ],
      },
    ],
  },
  {
    id: "food",
    title: "Food & everyday phrases",
    summary: "Tea, gâche, and the mealtime words on the list.",
    depth: "starter",
    icon: "utensils",
    lessons: [
      {
        id: "table",
        title: "At the table",
        summary: "Please, tea, and enjoy your meal.",
        exercises: [
          choice(
            "table-1",
            "What is a cup of tea?",
            ["Coupaïe d'Tée", "bouan appétit", "Gâche", "Cide"],
            0,
            "Coupaïe d'Tée is a cup of tea.",
            { say: "Coupaïe d'Tée" },
          ),
          choice(
            "table-2",
            "What does bouan appétit mean?",
            ["Yummy", "Enjoy your meal", "Breakfast time", "Please"],
            1,
            "bouan appétit is enjoy your meal.",
            { say: "bouan appétit" },
          ),
          match(
            "table-3",
            "Match the mealtime words.",
            [
              { left: "Yummy", right: "goûtaeu!" },
              { left: "Tasty", right: "bouan r'lais!" },
              { left: "Enjoy your meal", right: "bouan appétit" },
              { left: "Cup of tea", right: "Coupaïe d'Tée" },
            ],
            "goûtaeu! is yummy. bouan r'lais! is tasty.",
          ),
          build(
            "table-4",
            "Tap the words for a cup of tea.",
            ["Coupaïe", "d'Tée"],
            ["Gâche", "Cide"],
            "Coupaïe d'Tée.",
            { say: "Coupaïe d'Tée" },
          ),
          build(
            "table-5",
            "Tap the words for “pass me the milk, please”.",
            ["Passe", "mé", "lé", "lette", "si", "t'pllaît"],
            ["Gâche", "Cide"],
            "The list writes Passe mé lé lette/lait / les galaettes si t'pllaît. This uses lette for milk.",
            { say: "Passe mé lé lette si t'pllaît" },
          ),
        ],
      },
      {
        id: "catch",
        title: "Island food",
        summary: "Foods the list gives by their Guernesiais names.",
        exercises: [
          choice(
            "catch-1",
            "What is Gâche?",
            ["Ormer", "Gâche", "Lobster", "Cider"],
            1,
            "Gâche is gâche. The list gives the same word in both languages.",
            { say: "Gâche" },
          ),
          match(
            "catch-2",
            "Match the foods.",
            [
              { left: "Ormer", right: "Ormé" },
              { left: "Lobster", right: "Houmard" },
              { left: "Mackerel", right: "Macré" },
              { left: "Bean jar", right: "Moussaettes au Four" },
            ],
            "Chancre is Chàncre. Tomato is Toumate. Cider is Cide.",
          ),
          tap(
            "catch-3",
            "Tap the word for cider.",
            ["Cide", "Macré", "Toumate", "Ormé"],
            0,
            "Cide is cider.",
            { say: "Cide" },
          ),
          type(
            "catch-4",
            "Type “tomato”.",
            ["Toumate"],
            "Toumate",
            "Toumate is tomato.",
            { say: "Toumate" },
          ),
        ],
      },
      {
        id: "meals",
        title: "Mealtime",
        summary: "Breakfast, lunch, dinner, and eat up.",
        exercises: [
          match(
            "meals-1",
            "Match the mealtimes.",
            [
              { left: "Breakfast time", right: "déjunaï" },
              { left: "Lunchtime", right: "dênaï" },
              { left: "Dinner time", right: "soupaï" },
              { left: "Eat (one person)", right: "mauge" },
            ],
            "Eat up to more than one person is maugeaïz.",
          ),
          choice(
            "meals-2",
            "What is lunchtime?",
            ["déjunaï", "dênaï", "soupaï", "goûtaeu!"],
            1,
            "dênaï is lunchtime. déjunaï is breakfast time.",
            { say: "dênaï" },
          ),
          tap(
            "meals-3",
            "Tap “eat”, said to one person.",
            ["maugeaïz", "mauge", "soupaï", "Cide"],
            1,
            "mauge is eat, to one person. maugeaïz is to more than one.",
            { say: "mauge" },
          ),
          listen(
            "meals-4",
            "soupaï",
            ["Dinner time", "Breakfast time", "Please", "Gâche"],
            0,
            "soupaï is dinner time.",
          ),
        ],
      },
    ],
  },
  {
    id: "island",
    title: "Weather & the island",
    summary: "Weather words and a few things you can point to, from the same list.",
    depth: "starter",
    icon: "cloud",
    lessons: [
      {
        id: "sky",
        title: "Today's weather",
        summary: "Rain, cold, warm, and sunny.",
        exercises: [
          choice(
            "sky-1",
            "What does Plleute mean?",
            ["Snow", "Rain", "Cold", "Sunny"],
            1,
            "Plleute is rain.",
            { say: "Plleute" },
          ),
          choice(
            "sky-2",
            "How do you say “it’s cold”?",
            ["I fait caod", "Lé tems est au solil", "I fait fré", "Lé tems est bas"],
            2,
            "I fait fré is it’s cold. Fré on its own is cold.",
            { say: "I fait fré" },
          ),
          match(
            "sky-3",
            "Match the weather.",
            [
              { left: "Rain", right: "Plleute" },
              { left: "Snow", right: "Née" },
              { left: "It's warm", right: "I fait caod" },
              { left: "The weather is sunny", right: "Lé tems est au solil" },
            ],
            "Hail is Guerzille. Stormy is Taempêtaeu. Gloomy weather is Lé tems est bas.",
          ),
          type(
            "sky-4",
            "Type “rain”.",
            ["Plleute"],
            "Plleute",
            "Plleute is rain.",
            { say: "Plleute" },
          ),
          listen(
            "sky-5",
            "Lé tems est au solil",
            ["The weather is sunny", "It's cold", "It's frosty", "Good night"],
            0,
            "Lé tems est au solil means the weather is sunny. Frosty is Lé tems est en jlaïe.",
          ),
        ],
      },
      {
        id: "calls",
        title: "Look and listen",
        summary: "Short calls a teacher might use.",
        exercises: [
          choice(
            "calls-1",
            "What does Arraête! mean?",
            ["Listen", "Stop", "Look", "Hurry up"],
            1,
            "Arraête! is stop.",
            { say: "Arraête!" },
          ),
          tap(
            "calls-2",
            "Tap “listen”.",
            ["r'garde!", "Écoute!", "Va!", "Avaenche té!"],
            1,
            "Écoute! is listen. r'garde! is look.",
            { say: "Écoute!" },
          ),
          match(
            "calls-3",
            "Match the calls.",
            [
              { left: "Look", right: "r'garde!" },
              { left: "Listen", right: "Écoute!" },
              { left: "Stop", right: "Arraête!" },
              { left: "Hurry up", right: "Avaenche té!" },
            ],
            "Va! is go. Faot allaï! is let’s go.",
          ),
          choice(
            "calls-4",
            "What does Quaïe haeure qu'il est? mean?",
            ["How old are you?", "What time is it?", "Let's go", "Good night"],
            1,
            "Quaïe haeure qu'il est? is what time is it? The published phonetic guide is Kye a-eer k'eel eee?",
            { say: "Quaïe haeure qu'il est?", phonetic: "Kye a-eer k'eel eee?" },
          ),
          listen(
            "calls-5",
            "Quaï âge ké t'as?",
            ["How old are you?", "What time is it?", "Hurry up", "Look"],
            0,
            "Quaï âge ké t'as? is how old are you?",
          ),
        ],
      },
      {
        id: "places",
        title: "Around the island",
        summary: "A lighthouse, a boat, and the four seasons.",
        exercises: [
          choice(
            "place-1",
            "What is a lighthouse?",
            ["Baté", "La Tour", "Maoue", "J'va"],
            1,
            "La Tour is lighthouse. La Touor is also published, as a regional variety.",
            { say: "La Tour" },
          ),
          match(
            "place-2",
            "Match the words.",
            [
              { left: "Boat", right: "Baté" },
              { left: "Seagull", right: "Maoue" },
              { left: "Dog", right: "Tchaun" },
              { left: "Horse", right: "J'va" },
            ],
            "Dog is also published as Tchan. Puffin is Barbélotte.",
          ),
          match(
            "place-3",
            "Match the seasons.",
            [
              { left: "Spring", right: "Ernouvé" },
              { left: "Summer", right: "Etaï" },
              { left: "Autumn", right: "Ertchéyaent" },
              { left: "Winter", right: "Ivaer" },
            ],
            "These four season names are on the Commission’s list.",
          ),
          type(
            "place-4",
            "Type “boat”.",
            ["Baté"],
            "Baté",
            "Baté is boat.",
            { say: "Baté" },
          ),
        ],
      },
    ],
  },
];

export function lessonCount() {
  return units.reduce((sum, unit) => sum + unit.lessons.length, 0);
}

export function findLesson(id: string) {
  for (const unit of units) {
    const lessonIndex = unit.lessons.findIndex((lesson) => lesson.id === id);
    if (lessonIndex >= 0) {
      return { unit, lesson: unit.lessons[lessonIndex]!, lessonIndex };
    }
  }
  return null;
}

export function lessonAfter(id: string) {
  const flat = units.flatMap((unit) => unit.lessons.map((lesson) => ({ unit, lesson })));
  const index = flat.findIndex((item) => item.lesson.id === id);
  if (index < 0 || index === flat.length - 1) return null;
  return flat[index + 1]!;
}

export function nextIncomplete(done: Record<string, unknown>) {
  for (const unit of units) {
    for (const lesson of unit.lessons) {
      if (!done[lesson.id]) return { unit, lesson };
    }
  }
  return null;
}

export function minutesFor(count: number) {
  return Math.max(2, Math.round(count * 0.7));
}
