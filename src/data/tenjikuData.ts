export type MemberGroup = 'command' | 'heavenly-kings' | 'toman-defectors' | 'officers';

export interface MemberProfile {
  id: string;
  archiveNo: string;
  name: string;
  kanji: string;
  epithet: string;
  role: string;
  group: MemberGroup;
  groupLabel: string;
  generation: string;
  formerAffiliation: string;
  birthYear: string;
  heightCm: string;
  weightKg: string;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  crestVariant?: 'twin-spear' | 'braid' | 'shield' | 'iron-gate' | 'banner';
  summary: string;
  biography: string[];
  combatProfile: string;
  notableQuote: string;
  quoteContext: string;
  connections: { label: string; memberId?: string }[];
}

export interface HierarchyTier {
  level: string;
  title: string;
  description: string;
  memberIds: string[];
}

export interface IncidentChapter {
  id: string;
  index: string;
  timeLabel: string;
  title: string;
  location: string;
  summary: string;
  narrative: string[];
  outcome: string;
}

export const MEDIA = {
  heroHarbor: '/assets/aistudio/images__1__b8156d23.jpeg',
  uniformStudy: '/assets/aistudio/images__3__6a1c80a1.jpeg',
  kantoPier: '/src/assets/images/kanto_incident_pier_1798345136125.jpg',
} as const;

export const ARCHIVE_FACTS = [
  { label: 'Founded', value: '2005' },
  { label: 'Stronghold', value: 'Yokohama Harbor' },
  { label: 'Est. Strength', value: '400+ Members' },
  { label: 'Turning Point', value: 'Feb 22, 2006' },
] as const;

const ANIME_CREDIT = 'Credits: Tokyo Revengers Anime · © Ken Wakui / Kodansha & LIDENFILMS';

export const TENJIKU_MEMBERS: MemberProfile[] = [
  {
    id: 'izana-kurokawa',
    archiveNo: 'TJ-01',
    name: 'Izana Kurokawa',
    kanji: '黒川 イザナ',
    epithet: 'The Eighth Black Dragon',
    role: 'President',
    group: 'command',
    groupLabel: 'Command',
    generation: 'S-62',
    formerAffiliation: 'Black Dragon (8th Gen)',
    birthYear: '1987',
    heightCm: '165 cm',
    weightKg: '58 kg',
    image: '/assets/aistudio/images_c4d610a7.jpeg',
    imageAlt: 'Izana Kurokawa wearing the crimson Tenjiku uniform and red hanafuda earrings',
    imageCredit: ANIME_CREDIT,
    summary:
      'Founder and absolute sovereign of Tenjiku. Driven by isolation and the memory of Shinichiro Sano, he molded Yokohama’s most feared generation into a single empire built on dread.',
    biography: [
      'Abandoned in an orphanage during childhood, Izana found his only sense of family in Shinichiro Sano and his closest friend Kakucho. When Shinichiro’s death fractured that world, Izana’s grief hardened into a singular obsession with surpassing—and erasing—the Tokyo Manji Gang led by Manjiro Sano.',
      'During his detention alongside the most notorious delinquents born in 1987–1988, Izana united the S-62 Generation under absolute hierarchy. Unlike gangs anchored in brotherhood, Tenjiku operated as a rigid kingdom where obedience was secured through overwhelming individual strength.',
    ],
    combatProfile:
      'Unmatched kinetic anticipation. Izana reads an opponent’s shoulder line and weight shift before impact lands, allowing him to counter elite strikers effortlessly with acrobatic kicks and razor-sharp precision.',
    notableQuote: 'We don’t need a reason to rule. Fear is enough to keep a kingdom standing.',
    quoteContext: 'Addressing the Tenjiku ranks prior to the clash at Yokohama Pier',
    connections: [
      { label: 'Kakucho (Lifelong Retainer)', memberId: 'kakucho' },
      { label: 'Tetta Kisaki (Acting Strategist)', memberId: 'tetta-kisaki' },
      { label: 'S-62 Core Leadership', memberId: 'kanji-mochizuki' },
    ],
  },
  {
    id: 'tetta-kisaki',
    archiveNo: 'TJ-02',
    name: 'Tetta Kisaki',
    kanji: '稀咲 鉄太',
    epithet: 'The Architect',
    role: 'Acting Leader',
    group: 'command',
    groupLabel: 'Command',
    generation: 'Non-S-62',
    formerAffiliation: 'Moebius · Valhalla · Toman',
    birthYear: '1992',
    heightCm: '164 cm',
    weightKg: '58 kg',
    image: '/assets/aistudio/images__1__ed0edf9b.webp',
    imageAlt: 'Tetta Kisaki wearing round glasses and a pinstripe suit',
    imageCredit: ANIME_CREDIT,
    summary:
      'Tenjiku’s cold-eyed strategist and de facto second-in-command. Lacking brute physical prowess, Kisaki weaponized alliances, ambushes, and psychological fracture to bring Toman to the brink.',
    biography: [
      'After his expulsion from the Tokyo Manji Gang, Kisaki brokered an alliance with Izana Kurokawa, offering him a blueprint to dismantle Mikey’s empire from the outside. Within Tenjiku, Kisaki orchestrated recruitment, intelligence gathering, and coordinated pre-battle strikes.',
      'His methodical ambush campaigns—targeting key Toman captains before February 22—were designed not merely to win a street fight, but to isolate Manjiro Sano emotionally before stepping onto the pier.',
    ],
    combatProfile:
      'Pure strategic warfare. Kisaki avoids direct duels, relying instead on timing, deception, terrain control, and loyal enforcers to ensure fights are decided long before the first blow is thrown.',
    notableQuote: 'A king without a chessboard is just another brawler waiting to fall.',
    quoteContext: 'Strategic briefing preceding the Shibuya ambush',
    connections: [
      { label: 'Izana Kurokawa (President)', memberId: 'izana-kurokawa' },
      { label: 'Yasuhiro Muto (Covert Defection)', memberId: 'yasuhiro-muto' },
      { label: 'Hajime Kokonoi (Finance Acquisition)', memberId: 'hajime-kokonoi' },
    ],
  },
  {
    id: 'kakucho',
    archiveNo: 'TJ-03',
    name: 'Kakucho',
    kanji: '鶴蝶',
    epithet: 'The Servant King',
    role: 'Head of the Four Heavenly Kings',
    group: 'heavenly-kings',
    groupLabel: 'Heavenly Kings',
    generation: 'S-62',
    formerAffiliation: 'Yokohama Delinquent Circuit',
    birthYear: '1991',
    heightCm: '179 cm',
    weightKg: '72 kg',
    image: '/assets/aistudio/Kakucho__282006_-_Anime_29_75421cf0.webp',
    imageAlt: 'Kakucho in the crimson Tenjiku uniform showing his scar and heterochromia eyes',
    imageCredit: ANIME_CREDIT,
    summary:
      'The strongest of the Four Heavenly Kings and Izana’s oldest friend. Stoic, honorable, and relentlessly resilient, Kakucho fought to protect the only brotherhood he had ever known.',
    biography: [
      'Survivor of the tragic accident that took his parents and left a jagged scar across his left eye, Kakucho spent his youth beside Izana at the children’s home. Though he privately questioned Kisaki’s cruel tactics, his vow to stand beside Izana never wavered.',
      'During the Kanto Incident, Kakucho proved himself a one-man vanguard, dismantling multiple Toman captains in quick succession while retaining an unmistakable code of restraint—refusing to strike down a friend without reason.',
    ],
    combatProfile:
      'Explosive close-range knockout power combined with iron composure. Kakucho absorbs heavy punishment without flinching and ends exchanges with decisive straight punches and relentless forward pressure.',
    notableQuote: 'I don’t care about kingdoms or empires. I only ever fought to stay by Izana’s side.',
    quoteContext: 'Final confrontation amid the shipping containers at Yokohama Pier',
    connections: [
      { label: 'Izana Kurokawa (Childhood Oath)', memberId: 'izana-kurokawa' },
      { label: 'Kanji Mochizuki (Heavenly King)', memberId: 'kanji-mochizuki' },
      { label: 'Ran Haitani (Heavenly King)', memberId: 'ran-haitani' },
    ],
  },
  {
    id: 'ran-haitani',
    archiveNo: 'TJ-04',
    name: 'Ran Haitani',
    kanji: '灰谷 蘭',
    epithet: 'Elder Brother of Roppongi',
    role: 'Four Heavenly Kings',
    group: 'heavenly-kings',
    groupLabel: 'Heavenly Kings',
    generation: 'S-62',
    formerAffiliation: 'Roppongi Independents',
    birthYear: '1987',
    heightCm: '183 cm',
    weightKg: '70 kg',
    image: '/assets/aistudio/Ran_Haitani__28c._2003_-_Anime_29_856182ed.webp',
    imageAlt: 'Ran Haitani smiling with eyes closed and black-and-blonde streaked hair',
    imageCredit: ANIME_CREDIT,
    crestVariant: 'braid',
    summary:
      'The poised, grinning half of Roppongi’s infamous Haitani brothers. Ran ruled crowds through effortless charisma and a telescoping steel baton before swearing his name to Tenjiku.',
    biography: [
      'Before aligning with Izana, Ran and his younger brother Rindou commanded Roppongi’s street reputation after defeating the previous dominant faction leaders in front of hundreds of onlookers. They joined Tenjiku out of respect for the S-62 hierarchy and the promise of an unmatched stage.',
      'Always composed and impeccably dressed even amidst chaos, Ran treats street warfare as calculated theater—smiling politely while systematically dismantling an opponent’s footing.',
    ],
    combatProfile:
      'Long-reach baton strikes paired with coordinated brother-duo timing. Ran controls distance with deceptive calm, baiting aggressive fighters directly into blinding blindside swings.',
    notableQuote: 'Relax. Once the baton swings, it’s already polite to stay down.',
    quoteContext: 'Entering the container corridor against Toman’s Vice Captain',
    connections: [
      { label: 'Rindou Haitani (Younger Brother)', memberId: 'rindou-haitani' },
      { label: 'Izana Kurokawa (S-62 Sovereign)', memberId: 'izana-kurokawa' },
    ],
  },
  {
    id: 'rindou-haitani',
    archiveNo: 'TJ-05',
    name: 'Rindou Haitani',
    kanji: '灰谷 竜胆',
    epithet: 'Joint-Breaker of Roppongi',
    role: 'Executive',
    group: 'officers',
    groupLabel: 'Executives',
    generation: 'S-62',
    formerAffiliation: 'Roppongi Independents',
    birthYear: '1988',
    heightCm: '172 cm',
    weightKg: '65 kg',
    image: '/assets/aistudio/Rindo_Haitani__28c._2003_-_Anime_29_a4a0ea94.webp',
    imageAlt: 'Rindou Haitani wearing round glasses with blonde and light-blue streaked hair',
    imageCredit: ANIME_CREDIT,
    crestVariant: 'twin-spear',
    summary:
      'Ran’s sharp-tongued younger brother and a specialist in brutal grappling holds. Together, the Haitani brothers turned two-on-one engagements into inescapable traps.',
    biography: [
      'Often seen just behind his elder brother’s shoulder, Rindou brings technical ferocity to the Haitani partnership. While Ran commands attention from range, Rindou slips low to isolate ankles, knees, and elbows.',
      'During the showdown at Yokohama Pier, his synchronized joint locks nearly neutralized Toman’s heaviest hitters before Hakkai and Souya broke the rhythm.',
    ],
    combatProfile:
      'Submission grappling, heel hooks, and limb traps designed to end fights permanently. Excels in tight corridors and double-team setups where mobility is stripped away.',
    notableQuote: 'Try standing up when your joints stop taking orders.',
    quoteContext: 'Mid-battle alongside Ran Haitani, February 22, 2006',
    connections: [
      { label: 'Ran Haitani (Elder Brother)', memberId: 'ran-haitani' },
      { label: 'Kakucho (Vanguard Lead)', memberId: 'kakucho' },
    ],
  },
  {
    id: 'kanji-mochizuki',
    archiveNo: 'TJ-06',
    name: 'Kanji Mochizuki',
    kanji: '望月 莞爾',
    epithet: 'Mocchi',
    role: 'Four Heavenly Kings',
    group: 'heavenly-kings',
    groupLabel: 'Heavenly Kings',
    generation: 'S-62',
    formerAffiliation: 'Kowloon Independent Syndicate',
    birthYear: '1987',
    heightCm: '190 cm',
    weightKg: '88 kg',
    image: '/assets/aistudio/Kanji_Mochizuki__282018_-_Anime_29_89ef0a80.webp',
    imageAlt: 'Kanji Mochizuki with slicked-back blonde hair and dark chinstrap beard',
    imageCredit: ANIME_CREDIT,
    crestVariant: 'iron-gate',
    summary:
      'Tenjiku’s towering enforcer and veteran of the S-62 generation. Calm, pragmatic, and built like a harbor wall, Mocchi acts as the gang’s immovable frontline.',
    biography: [
      'A longtime delinquent heavyweight who knew Izana since the reformatory era, Kanji Mochizuki commanded his own feared unit before absorbing his forces directly into Tenjiku’s crimson banner.',
      'Unlike more theatrical officers, Mocchi rarely speaks out of turn. He evaluates fights purely by weight, momentum, and loyalty to the generation that survived juvie together.',
    ],
    combatProfile:
      'Crushing tackle force and devastating straight blows backed by unmatched physical mass. Capable of bulldozing entire front lines before opponents can regroup.',
    notableQuote: 'Talk is cheap in Yokohama. Put your weight behind it or step aside.',
    quoteContext: 'Facing Chifuyu Matsuno during the pier skirmish',
    connections: [
      { label: 'Izana Kurokawa (President)', memberId: 'izana-kurokawa' },
      { label: 'Shion Madarame (S-62 Peer)', memberId: 'shion-madarame' },
    ],
  },
  {
    id: 'shion-madarame',
    archiveNo: 'TJ-07',
    name: 'Shion Madarame',
    kanji: '斑目 獅音',
    epithet: 'Ninth Black Dragon',
    role: 'Four Heavenly Kings',
    group: 'heavenly-kings',
    groupLabel: 'Heavenly Kings',
    generation: 'S-62',
    formerAffiliation: 'Black Dragon (9th Gen President)',
    birthYear: '1987',
    heightCm: '178 cm',
    weightKg: '66 kg',
    image: '/assets/aistudio/fa6165b055805d7127d7bbd4994b2634_708a883b.jpg',
    imageAlt: 'Shion Madarame wearing the crimson Tenjiku uniform with temple tattoo',
    imageCredit: ANIME_CREDIT,
    crestVariant: 'banner',
    summary:
      'Former president of the Ninth Generation Black Dragon and fierce S-62 loudmouth. Shion carried the legacy of Yokohama’s old flag straight into Tenjiku’s ranks.',
    biography: [
      'Handpicked by Izana to inherit the Black Dragon banner after the eighth generation dissolved, Shion led the ninth generation until its defeat against the founding members of Toman. Embittered yet fiercely loyal to Izana, he seized the chance for retribution in Tenjiku.',
      'Though hot-headed and quick to boast, Shion embodies the ruthless swagger of the S-62 era—unwilling to yield the streets of Yokohama to younger Tokyo rivals.',
    ],
    combatProfile:
      'Aggressive brass-knuckle brawling and relentless verbal provocation aimed at rattling opponents before rushing into close exchanges.',
    notableQuote: 'You think taking down the ninth generation finished us? Yokohama never forgets.',
    quoteContext: 'Leading the vanguard rush at the start of the Kanto Incident',
    connections: [
      { label: 'Izana Kurokawa (Former Mentor)', memberId: 'izana-kurokawa' },
      { label: 'Kanji Mochizuki (S-62 Peer)', memberId: 'kanji-mochizuki' },
    ],
  },
  {
    id: 'yasuhiro-muto',
    archiveNo: 'TJ-08',
    name: 'Yasuhiro Muto',
    kanji: '武藤 泰宏',
    epithet: 'Mucho',
    role: 'Special Ops Captain',
    group: 'toman-defectors',
    groupLabel: 'Former Toman',
    generation: 'S-62',
    formerAffiliation: 'Tokyo Manji Gang (5th Div. Captain)',
    birthYear: '1987',
    heightCm: '188 cm',
    weightKg: '84 kg',
    image: '/assets/aistudio/6e657b88528cb5903e418aa3d2c28d08_226b8eed.jpg',
    imageAlt: 'Yasuhiro Muto in a dark uniform coat with short blonde hair',
    imageCredit: ANIME_CREDIT,
    crestVariant: 'shield',
    summary:
      'Former captain of Toman’s secretive Fifth Division whose quiet defection shook Tokyo’s underworld. Bound first to his S-62 peers, Mucho answered Izana’s summons without hesitation.',
    biography: [
      'Tall, somber, and largely silent, Mucho held unique authority inside the Tokyo Manji Gang—permitted to police traitors inside his own organization. Yet his deepest debt had always been to Izana Kurokawa, who had shielded him during their youth in reformatory detention.',
      'When Izana called the S-62 generation back to Yokohama, Mucho abducted Kokonoi and defected cleanly, standing calmly on the opposite side of the pier from the captains he once called allies.',
    ],
    combatProfile:
      'High-impact judo throws and suffocating defensive posture. One clean grip from Mucho flips far lighter opponents straight onto wet asphalt.',
    notableQuote: 'I never betrayed my loyalty. I only returned it to the man who held it first.',
    quoteContext: 'Confronting the Tokyo Manji Gang after revealing his crimson coat',
    connections: [
      { label: 'Izana Kurokawa (Original Loyalty)', memberId: 'izana-kurokawa' },
      { label: 'Haruchiyo Sanzu (5th Div. Vice Captain)', memberId: 'haruchiyo-sanzu' },
      { label: 'Hajime Kokonoi (Recruited Treasurer)', memberId: 'hajime-kokonoi' },
    ],
  },
  {
    id: 'hajime-kokonoi',
    archiveNo: 'TJ-09',
    name: 'Hajime Kokonoi',
    kanji: '九井 一',
    epithet: 'Koko',
    role: 'Treasurer',
    group: 'toman-defectors',
    groupLabel: 'Former Toman',
    generation: 'Non-S-62',
    formerAffiliation: 'Black Dragon (10th Gen) · Tokyo Manji Gang',
    birthYear: '1990',
    heightCm: '174 cm',
    weightKg: '60 kg',
    image: '/assets/aistudio/Hajime_Kokonoi__282005_-_Anime_29_6b1a42df.webp',
    imageAlt: 'Hajime Kokonoi in a white uniform coat with sharp eyes and shaved-side black hair',
    imageCredit: ANIME_CREDIT,
    summary:
      'Financial prodigy capable of turning street influence into immense wealth. Abducted from Toman’s ranks by Yasuhiro Muto, Koko became the economic engine behind Tenjiku’s rapid expansion.',
    biography: [
      'Known across Tokyo for his unmatched instinct for money, Hajime Kokonoi previously financed Taiju Shiba’s Tenth Generation Black Dragon before joining the Tokyo Manji Gang alongside Seishu Inui. His obsession with wealth traces back to the devastating loss of Akane Inui, driving him to pursue power that could never run short.',
      'Recognizing that an empire of four hundred fighters needed capital as much as intimidation, Tenjiku targeted Kokonoi directly. Brought under the crimson banner on the eve of the Kanto Incident, he managed logistics and funds while quietly remaining bound to his past ties.',
    ],
    combatProfile:
      'Clever, agile brawler who pairs street survival instincts with sharp threat assessment. Though far more dangerous with a ledger and leverage than fists, he holds his own under sudden pressure.',
    notableQuote: 'Everything in this city has a price—and I’m the only one keeping count.',
    quoteContext: 'Evaluating Tenjiku’s financial reach after leaving Toman',
    connections: [
      { label: 'Yasuhiro Muto (Capturing Captain)', memberId: 'yasuhiro-muto' },
      { label: 'Tetta Kisaki (Strategic Partner)', memberId: 'tetta-kisaki' },
      { label: 'Izana Kurokawa (President)', memberId: 'izana-kurokawa' },
    ],
  },
  {
    id: 'haruchiyo-sanzu',
    archiveNo: 'TJ-10',
    name: 'Haruchiyo Sanzu',
    kanji: '三途 春千夜',
    epithet: 'The Mad Dog of Fifth Division',
    role: 'Special Ops Enforcer',
    group: 'toman-defectors',
    groupLabel: 'Former Toman',
    generation: 'Non-S-62',
    formerAffiliation: 'Tokyo Manji Gang (5th Div. Vice Captain)',
    birthYear: '1990',
    heightCm: '172 cm',
    weightKg: '55 kg',
    image: '/assets/aistudio/images__2__75c4e977.jpeg',
    imageAlt: 'Haruchiyo Sanzu grinning with platinum hair and diamond-shaped mouth scars',
    imageCredit: ANIME_CREDIT,
    summary:
      'Unpredictable, fiercely devoted vice captain of the Fifth Division who stood behind Yasuhiro Muto during the rift between Toman and Tenjiku. Beneath his quiet demeanor lies volatile ruthlessness.',
    biography: [
      'Born Haruchiyo Akashi, Sanzu spent most of the early Toman era silent and masked inside the Fifth Division, operating directly under Yasuhiro Muto. His signature diamond-shaped scars running from both corners of his mouth mark a childhood obsession rooted in fear and absolute devotion to Manjiro Sano.',
      'During the Kanto Incident’s buildup, Sanzu followed Mucho’s sudden break from Toman without outward protest—watching quietly from the shadows as the crimson kingdom collided with Mikey’s gang on the Yokohama pier.',
    ],
    combatProfile:
      'Erratic, vicious intensity paired with fearless endurance. Sanzu disregards self-preservation entirely when cornered, relying on brutal surprise strikes and unrelenting ferocity.',
    notableQuote: 'Loyalty isn’t something you explain. You just follow it until nothing’s left.',
    quoteContext: 'Standing beside the Fifth Division as the Kanto Incident unfolded',
    connections: [
      { label: 'Yasuhiro Muto (5th Div. Captain)', memberId: 'yasuhiro-muto' },
      { label: 'Hajime Kokonoi (Future Syndicate Ally)', memberId: 'hajime-kokonoi' },
    ],
  },
];

export const HIERARCHY_TIERS: HierarchyTier[] = [
  {
    level: 'Tier I',
    title: 'Absolute Command',
    description:
      'Final sovereignty over Yokohama’s territories, strategic alliances, and the mobilization of all S-62 divisions.',
    memberIds: ['izana-kurokawa', 'tetta-kisaki'],
  },
  {
    level: 'Tier II',
    title: 'The Four Heavenly Kings',
    description:
      'The four primary battlefield commanders selected to break rival leadership and anchor Tenjiku’s reputation of terror.',
    memberIds: ['kakucho', 'ran-haitani', 'kanji-mochizuki', 'shion-madarame'],
  },
  {
    level: 'Tier III',
    title: 'Special Ops, Finance & Executives',
    description:
      'Defected captains, financial strategists, and close-combat specialists controlling intelligence, funds, and flank assaults.',
    memberIds: ['yasuhiro-muto', 'rindou-haitani', 'hajime-kokonoi', 'haruchiyo-sanzu'],
  },
];

export const INCIDENT_CHAPTERS: IncidentChapter[] = [
  {
    id: 'ambush',
    index: '01',
    timeLabel: 'Feb 2006 · Prelude',
    title: 'The Shibuya Ambush',
    location: 'Shibuya & Central Tokyo',
    summary:
      'Crimson coats cross from Yokohama into Tokyo, striking isolated Toman divisions before any declaration of war is answered.',
    narrative: [
      'Acting on Kisaki’s timetable, Tenjiku scouts began picking off Toman’s key lieutenants across Shibuya. Coordinated evening raids left the First Division weakened and signaled that Yokohama had stopped waiting behind the harbor.',
      'By staging attacks in small, unmistakable surges, Tenjiku forced Tokyo Manji leadership into a corner: answer the summons on hostile ground at Yokohama Pier, or watch their territory unravel block by block.',
    ],
    outcome: 'War formally declared for February 22, 2006 at Yokohama Harbor.',
  },
  {
    id: 'defection',
    index: '02',
    timeLabel: 'Feb 20 · Eve of Battle',
    title: 'Fracture Within Toman',
    location: 'Yokohama Container District',
    summary:
      'Yasuhiro Muto reveals his S-62 allegiance, seizing Hajime Kokonoi and carrying Toman’s Fifth Division—alongside Haruchiyo Sanzu—out from under Mikey’s banner.',
    narrative: [
      'The revelation that one of Toman’s most trusted enforcers had answered Izana Kurokawa’s call shattered morale overnight. With Kokonoi forcibly aligned to supply financial leverage, Tenjiku consolidated the wealth, manpower, and tactical superiority needed for a decisive sweep.',
      'Across Yokohama, over four hundred fighters donned crimson coats under the winter mist, preparing to swallow Tokyo’s leading gang in a single night.',
    ],
    outcome: 'Tenjiku secures 400+ active troops against a depleted Toman vanguard.',
  },
  {
    id: 'pier-clash',
    index: '03',
    timeLabel: 'Feb 22 · 19:30',
    title: 'Battle of the Four Kings',
    location: 'Yokohama Port, Pier 7',
    summary:
      'Rain-slicked shipping corridors turn into isolated arenas as Toman’s captains collide head-on with the S-62 elite.',
    narrative: [
      'Despite being vastly outnumbered, the remaining Tokyo Manji captains entered the container yard refusing to break. Kakucho, Mocchi, the Haitani brothers, and Shion Madarame fanned out across the concrete floor, each neutralizing entire squads single-handedly.',
      'The tide shifted only momentarily through raw endurance—Takemichi refusing to stay down, and Souya Kawata breaking through the Haitani brothers’ lock after witnessing his brother fall.',
    ],
    outcome: 'Both frontlines exhausted as leadership converges at center yard.',
  },
  {
    id: 'sovereign-duel',
    index: '04',
    timeLabel: 'Feb 22 · 20:45',
    title: 'Izana vs. Manjiro',
    location: 'Center Pier Floodlight Yard',
    summary:
      'Two heirs to Shinichiro Sano’s shadow meet beneath the cranes—one propelled by grief and absolute dread, the other fighting to keep his family whole.',
    narrative: [
      'For the first time in his life, Manjiro Sano faced an opponent who matched his speed and anticipated his signature kicks. Izana fought with cold detachment, mocking the fragile hope that held Toman together.',
      'Yet beneath Izana’s invincibility lay exhaustion and unspoken isolation. As the duel dragged past its physical peak, his guard finally broke—leaving not a tyrant, but a boy still grieving the brother he had lost.',
    ],
    outcome: 'Izana loses the duel and acknowledges defeat as silence settles over the pier.',
  },
  {
    id: 'aftermath',
    index: '05',
    timeLabel: 'Feb 22 · Midnight',
    title: 'Fall of the Crimson Banner',
    location: 'Yokohama Harbor & Hospital Road',
    summary:
      'With gunfire interrupting the night and both leaders spent, Tenjiku’s brief reign ends in the freezing February rain.',
    narrative: [
      'When Kisaki drew a weapon to salvage his collapsing plan, Izana stepped into the line of fire to shield Kakucho—closing the feud not with empire or conquest, but with the single bond he had tried to deny all night.',
      'Left without its sovereign or its architect, Tenjiku dissolved before dawn. Its surviving officers surrendered to the harbor lights, leaving Yokohama’s crimson kingdom etched into street history as the fiercest force of its era.',
    ],
    outcome: 'Tenjiku formally dissolves; survivors depart Yokohama’s S-62 era.',
  },
];
