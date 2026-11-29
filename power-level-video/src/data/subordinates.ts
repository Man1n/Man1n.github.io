import type { Stage } from "./stages";

// Rimuru's subordinates ranked weakest → strongest by their OFFICIAL
// Existence Points (EP) from the light novel, as listed on the Tensura wiki
// ("Existence value / Known EP list"). Each entry uses the latest volume that
// states a number; the banner shows which volume it comes from.
// "+" means the novel gives a lower bound ("30,000,000+").

const S = (s: Stage) => s;

export const SUBORDINATES: Stage[] = [
  S({ id: "gobta", name: "Gobta", detail: "Hobgoblin · Goblin Riders Captain", arc: "Rimuru's Big Four · EP: LN Vol. 16", value: 20_000, tier: "greaterMajin", image: "sub-gobta.png", scene: "forest" }),
  S({ id: "hakurou", name: "Hakurou", detail: "Sword Oni · Tempest's Instructor", arc: "Jura-Tempest Federation · EP: LN Vol. 16", value: 60_000, tier: "greaterMajin", image: "sub-hakurou.png", scene: "council" }),
  S({ id: "souka", name: "Souka", detail: "Dragonewt · Kurayami Leader", arc: "Tempest Intelligence · EP: LN Vol. 16", value: 261_898, tier: "seed", image: "sub-souka.png", scene: "chronoa" }),
  S({ id: "zonda", name: "Zonda", detail: "Daemon Lord · Ultima's Chef", arc: "Black Numbers · EP: LN Vol. 16", value: 301_316, tier: "seed", image: "sub-zonda.png", scene: "empire" }),
  S({ id: "venom", name: "Venom", detail: "Daemon Lord · Diablo's Daemon", arc: "Black Numbers · EP: LN Vol. 16", value: 400_000, tier: "seed", image: "sub-venom.png", scene: "massacre" }),
  S({ id: "esprit", name: "Esprit", detail: "Daemon Lord · Yellow Daemons", arc: "Black Numbers · EP: LN Vol. 16", value: 552_137, tier: "seed", image: "sub-esprit.png", scene: "spacetime" }),
  S({ id: "treyni", name: "Treyni", detail: "Dryad · Guardian of the Jura Forest", arc: "Dungeon · EP: LN Vol. 16", value: 600_000, tier: "seed", image: "sub-treyni.png", scene: "forest" }),
  S({ id: "agera", name: "Agera", detail: "Daemon Lord · Sword Devil", arc: "Black Numbers · EP: LN Vol. 16", value: 733_575, tier: "seed", image: "sub-agera.png", scene: "war" }),
  S({ id: "adalmann", name: "Adalmann", detail: "Gehenna Lord · Holy Fist Master", arc: "Ten Dungeon Marvels · EP: LN Vol. 16", value: 877_333, tier: "trueDemonLord", image: "sub-adalmann.png", scene: "church" }),
  S({ id: "veyron", name: "Veyron", detail: "Daemon Lord · Ultima's Butler", arc: "Black Numbers · EP: LN Vol. 16", value: 882_869, tier: "trueDemonLord", image: "sub-veyron.png", scene: "walpurgis" }),
  S({ id: "venti", name: "Venti", detail: "Gehenna Dragon Lord", arc: "Immortal Legion · EP: LN Vol. 16", value: 984_142, tier: "trueDemonLord", image: "sub-venti.png", scene: "demon" }),
  S({ id: "gabiru", name: "Gabiru", detail: "True Dragonewt · Dracolord", arc: "Twelve Guardian Lords · EP: LN Vol. 16", value: 1_263_824, tier: "trueDemonLord", image: "sub-gabiru.png", scene: "storm" }),
  S({ id: "souei", name: "Souei", detail: "Divine Oni · Minister of Intelligence", arc: "Kurayami · EP: LN Vol. 16", value: 1_281_162, tier: "trueDemonLord", image: "sub-souei.png", scene: "city" }),
  S({ id: "moss", name: "Moss", detail: "Daemon Lord · Lord of Ashes", arc: "Black Numbers · EP: LN Vol. 19", value: 1_500_000, tier: "trueDemonLord", image: "sub-moss.png", scene: "war" }),
  S({ id: "apito", name: "Apito", detail: "Divine Wasp · Labyrinth Guardian", arc: "Ten Dungeon Marvels · EP: LN Vol. 21", value: 1_737_775, tier: "trueDemonLord", image: "sub-apito.png", scene: "festival" }),
  S({ id: "kumara", name: "Kumara", detail: "Divine Fox · Chimera Lord", arc: "Ten Dungeon Marvels · EP: LN Vol. 19", value: 1_900_000, tier: "trueDemonLord", image: "sub-kumara.png", scene: "fire" }),
  S({ id: "beretta", name: "Beretta", detail: "Chaos Metalloid · Ramiris' Guardian", arc: "Dungeon · EP: LN Vol. 16", value: 1_978_743, tier: "trueDemonLord", image: "sub-beretta.png", scene: "cave" }),
  S({ id: "geld", name: "Geld", detail: "Divine Boar · Barrier Lord", arc: "Twelve Guardian Lords · EP: LN Vol. 16", value: 2_378_749, tier: "divinity", image: "sub-geld.png", scene: "empire" }),
  S({ id: "ultima", name: "Ultima", detail: "Primordial Purple · Pain Lord", arc: "The Primordials · EP: LN Vol. 16", value: 2_668_816, tier: "divinity", image: "sub-ultima.png", scene: "demon" }),
  S({ id: "testarossa", name: "Testarossa", detail: "Primordial White · Killer Lord", arc: "The Primordials · EP: LN Vol. 16", value: 3_333_124, tier: "divinity", image: "sub-testarossa.png", scene: "heaven" }),
  S({ id: "shion", name: "Shion", detail: "Divine Fighter · War Lord", arc: "Rimuru's Big Four · EP: LN Vol. 16", value: 4_229_140, tier: "divinity", image: "sub-shion.png", scene: "walpurgis" }),
  S({ id: "ranga", name: "Ranga", detail: "Divine Wolf · Star Lord", arc: "Twelve Guardian Lords · EP: LN Vol. 16", value: 4_340_084, tier: "divinity", image: "sub-ranga.png", scene: "storm" }),
  S({ id: "carrera", name: "Carrera", detail: "Primordial Yellow · Menace Lord", arc: "The Primordials · EP: LN Vol. 16", value: 7_013_351, tier: "divinity", image: "sub-carrera.png", scene: "dragon" }),
  S({ id: "diablo", name: "Diablo", detail: "Primordial Black · Rimuru's Butler", arc: "Rimuru's Big Four · EP: LN Vol. 23", value: 30_000_000, plus: true, tier: "catastrophe", image: "sub-diablo.png", scene: "void" }),
  S({ id: "benimaru", name: "Benimaru", detail: "Dragon Oni · Commander-in-Chief", arc: "Rimuru's Big Four · EP: LN Vol. 23", value: 40_000_000, plus: true, tier: "catastrophe", image: "sub-benimaru.png", scene: "fire" }),
  S({ id: "zegion", name: "Zegion", detail: "Divine Insect · Myst Lord (Sephirot)", arc: "Ten Dungeon Marvels · EP: LN Vol. 21", value: 68_889_143, tier: "catastrophe", image: "sub-zegion.png", scene: "cosmos" }),
];
