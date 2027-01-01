/** Shared gym pitch — first card of the pack intro. Not opening-specific. */
export const GAME_INTRO_TITLE = "How the gym works";

export const GAME_INTRO =
  "Opening Lab is a strict book-move trainer. Practice with the green hint. Test with none. Only the book move counts.\n\nThis way of learning builds a working repertoire of the opening: the main book replies, not a fog of ideas. Finding those moves without the hint makes your early decisions more informed.";

const GYM_SNIPPETS = [
  "Practice the main book moves with the green hint",
  "Then Test with none",
];

/** Fuller opening cards. Defence packs describe the attack, then how to meet it. */
export const PACK_OPENING: Readonly<Record<string, readonly string[]>> = {
  "caro-kann-black": [
    "The Caro-Kann is Black's answer to 1.e4. After 1…c6 and 2…d5 you take a pawn centre, get the light-squared bishop out before …e6, and keep a solid pawn structure. White can go Advance (3.e5), Classical (Nc3), Exchange, Panov, Fantasy, or Two Knights.",
    "The idea is simple and strong: a solid centre and an easy bishop. Meet each White try with its own book reply instead of mixing plans.",
    "1 free line: the Advance. The other Caro lines unlock with the pack.",
  ],
  "qgd-black": [
    "The Queen's Gambit Declined is 1.d4 d5 2.c4 e6. Black keeps the pawn on d5 instead of taking on c4.",
    "It is one of the oldest and most trusted replies to 1.d4, and a world championship staple. It is worth learning because the same first moves meet the main ways White continues. The 10 lines in this pack are the Orthodox setup, freeing with ...dxc4 and ...Nd5, Early Exchange, Exchange development, Exchange with Nge2, 5.Bf4 and ...c5, quiet Bd3 and ...c5, the Ragozin, the Lasker Defence, and the Tartakower.",
  ],
  london: [
    "The London System is White’s classical 1.d4 with an early Bf4. The centre stays solid behind e3 and c3, the dark-squared bishop is out, and the same pyramid meets …d5, …c5, …Bf5, a King’s Indian, or an Indian move-order.",
    "10 lines from Opening Lab. Practice with the green hint, then Test with none.",
  ],
  "london-black": [
    "The London System is White's quiet 1.d4 setup: Nf3, Bf4, e3, and often c3. The dark-squared bishop comes out early, the centre stays solid, and the same moves work against almost anything. The Jobava London adds Nc3 and looks for Nb5 or e4.",
    "Against it as Black you do not sit still. Break the Bf4 pyramid with Sedlak’s Caro-Kann, Classical …c5, Dubov …Nh5, Carlsen …Bd6, Symmetry and Grünfeld shells, plus Jobava and early …c5.",
  ],
  "d4-sidelines-black": [
    "After 1.d4, not every White player goes Queen's Gambit. The Colle and Torre keep a London-like shell. The Trompowsky (Bg5) and Veresov (Nc3 and Bg5) pin or trade the f6 knight. The Blackmar-Diemer offers a pawn for a quick attack.",
    "These are club weapons, not one opening. Challenge the centre, complete development, and treat each try as its own book reply.",
  ],
  "anti-sicilian-black": [
    "The Open Sicilian is 1.e4 c5 2.Nf3 and 3.d4. An anti-Sicilian is White skipping that open centre: Alapin (2.c3), Grand Prix (f4), Closed (Nc3 and g3), Smith-Morra (d4 then c3), Rossolimo (Bb5), or the Wing Gambit (b4).",
    "As Black you still want a share of the centre. Take it when it is offered, develop, and do not panic when White gambits a pawn.",
  ],
  "nimzo-larsen-white": [
    "The Nimzo-Larsen Attack is 1.b3. White fianchettoes the queen's bishop and pressures the centre from the flank, instead of occupying it with a pawn on move one.",
    "The idea is Bb2 plus a later c4 or e3. You meet …e5, …d5, …c5, and the kingside fianchetto with that same flank pressure, not a race to grab the middle on move one.",
  ],
  "qg-white": [
    "The Queen’s Gambit is 1.d4 d5 2.c4. White offers a wing pawn to fight for the centre.",
    "10 lines from Opening Lab. Practice with the green hint, then Test with none.",
  ],
  "italian-white": [
    "The Italian Game is 1.e4 e5 2.Nf3 Nc6 3.Bc4. Meet …Bc5, the Two Knights, the Hungarian, …d6, the Fried Liver, the Blackburne Shilling, and …h6 with sound book replies.",
    "All 10 lines are free from Opening Lab. Practice with the green hint until you recognise the positions, then Test with none.",
  ],
  "ruy-white": [
    "The Ruy Lopez is 1.e4 e5 2.Nf3 Nc6 3.Bb5. White pressures e5 by pinning the knight, then builds a Spanish centre with c3 and d4. The pack is distinct systems: Closed shell, Worrall, Classical, Bird, Cozio, Berlin, Exchange, Open, Marshall, Schliemann, Steinitz, Delayed Exchange, Arkhangelsk, Siesta, and Noah’s Ark.",
    "The Spanish is a long game of space and the e5 pawn. Learn which system you are in before you mix plans.",
  ],
  "french-white": [
    "The French Defence is 1.e4 e6 2.d4 d5. Black challenges the e-pawn at once and accepts a cramped light-squared bishop in return for a solid centre and a later …c5 break.",
    "As White you choose the fight: Advance (e5) takes space, Tarrasch (Nd2) keeps the centre flexible, Classical and Winawer get sharper, Exchange simplifies. Each has its own book, not a mix of all five.",
  ],
  "alapin-white": [
    "The Sicilian is 1.e4 c5. The Alapin is White's 2.c3: prepare d4 and a classical pawn centre instead of the Open Sicilian's piece play.",
    "You are not trying to out-tactic a Najdorf. You play d4, take a proper centre, and stay calm if Black uses the extra tempo on …Nc6, …d5, …Nf6, …e6, …d6, or …g6.",
  ],
  "english-black": [
    "The English Opening is 1.c4. White controls d5 from the flank. The Symmetrical English is Black answering 1…c5, mirroring the c-pawn and choosing a Four Knights, Botvinnik, Hedgehog, or reversed-Sicilian centre.",
    "As Black you can keep the symmetry until the right break (…d5, …b5, or …e6). The structures are slow and rich; the book plan matches the one you are actually in.",
  ],
  "kg-black": [
    "The King's Gambit is 1.e4 e5 2.f4. White offers a pawn to open the f-file and take the centre. Accepted, it can get sharp (Knight's Gambit with Nf3, Bishop's Gambit with Bc4). Declined, or the Falkbeer with …d5, fights for the centre instead.",
    "As Black you recapture with development. Fischer's …d6 is a calm way to stop White's knight jumping in. Do not grab pawns that hang the king.",
  ],
  "scandinavian-white": [
    "The Scandinavian is 1.e4 d5. Black hits the e-pawn at once. After 2.exd5 the queen often comes out (…Qa5, …Qd6, or …Qd8), or Black recaptures with a knight (…Nf6). The Portuguese and Icelandic are the sharper cousins.",
    "As White the extra tempo on the queen is the whole point. Develop, keep a useful centre, and do not chase the queen around the board.",
  ],
  "pirc-150-white": [
    "The Pirc is 1.e4 d6 2.d4 Nf6 3.Nc3 g6. The Modern is the same idea without an early …Nf6. Black fianchettoes and lets White take the centre, then chips away at it.",
    "The 150 Attack is White's Be3, Qd2, and a supported pawn centre — a club system that works against both. Build the shell, meet …c6, …a6, …Ng4, and …e5, and only castle long when the queenside is ready.",
  ],
  "dutch-fianchetto-white": [
    "The Dutch Defence is 1.d4 f5. Black fights for e4 and kingside play, at the cost of king safety. The main shapes are Classical (…e6), Stonewall (…e6 and …d5), and Leningrad (…g6).",
    "A kingside fianchetto (g3, Bg2, often c4) is a calm way to meet it. Castle, restrain …e5, and do not get dragged into a wild kingside race.",
  ],
  "caro-advance-panov-white": [
    "The Caro-Kann is 1.e4 c6 2.d4 d5. Black wants a solid centre and an easy light-squared bishop. Two of White's most ambitious answers are the Advance (3.e5) and the Panov (3.exd5 cxd5 4.c4).",
    "Advance takes space and meets …Bf5 and …c5. The Panov opens the centre and plays against an isolated queen pawn or hanging pawns. Both are how White asks the Caro a hard question.",
  ],
  "evans-black": [
    "The Evans Gambit is an Italian with 4.b4. White offers a pawn to drag the c5 bishop off the a7–g1 diagonal, then hits the centre with c3 and d4 and looks at f7.",
    "As Black you can accept and retreat (…Ba5 or …Be7) or decline with …Bb6. Develop, watch f7, and do not get greedy on extra pawns.",
  ],
  "englund-white": [
    "The Englund Gambit is 1.d4 e5. Black offers a pawn on move one to pull White's queen or pieces into a raid. Accepted, 2.dxe5, Black often tries …Nc6 and …Qe7, …Qc5, or …d6.",
    "Take on e5, develop, and do not let the queen raid dictate the game. Return a pawn if you must; keep the extra one if it is safe.",
  ],
  "budapest-white": [
    "The Budapest Gambit is 1.d4 Nf6 2.c4 e5. Black offers a pawn to open lines and jump a knight into e4 or g4. The main recapture is 3.dxe5 Ng4; the Fajarowicz is 3…Ne4 instead.",
    "The Alekhine lines (4.Bf4, 4.e3, 4.Nf3) and the Qd5 main line keep the extra pawn or give it back for development. Do not fall for the cheap queen traps.",
  ],
  "bdg-black": [
    "The Blackmar-Diemer Gambit is 1.d4 d5 2.e4 dxe4 3.Nc3 Nf6 4.f3. White offers a pawn to open the f-file and castle long into an attack. Club players like it because the plans look obvious.",
    "As Black, Gunderam (…Bf5), Teichmann (…Bg4), Euwe (…e6), and Bogoljubow (…g6) are the book ways to take the pawn and complete development without walking into the attack.",
  ],
  "english-white": [
    "The English Opening is 1.c4. White controls d5 from the flank and can meet 1…e5, 1…c5, or 1…Nf6 with Four Knights, Botvinnik, Symmetrical, Mikenas, and related structures.",
    "You are not racing for a mate on move ten. Build the English shell, know which Black reply you are in, and practise the main White moves before you mix plans.",
  ],
  "catalan-white": [
    "The Catalan Opening is 1.d4 Nf6 2.c4 e6 3.g3. White fianchettoes the king bishop and meets Open, Closed, and Bogo-Catalan structures — recover c4, clamp the centre, and use the long diagonal.",
    "You are not racing for a mate on move ten. Know which Catalan shell you are in, and practise the main White moves before you mix plans.",
  ],
  "nimzo-indian-black": [
    "The Nimzo-Indian begins 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4. Black pins the c3-knight, restricts White's e4 advance, and chooses when to exchange the bishop for the knight.",
    "These lines cover the main White tries. They are not forced sequences. The Nimzo requires White to play Nc3. Against 3.Nf3, you need a separate response.",
  ],
  "grunfeld-black": [
    "The Grünfeld Defence is 1.d4 Nf6 2.c4 g6 with …d5. Black invites the big centre, then strikes it with …c5 or active pieces against Exchange, Russian, and Fianchetto structures.",
    "You are not racing for a mate on move ten. Know which Grünfeld shell you are in, and practise the main Black moves before you mix plans.",
  ],
  "petroff-black": [
    "The Petroff Defence is 1.e4 e5 2.Nf3 Nf6. Black answers symmetrically, then reclaim the centre with …d5 or solid piece play against Classical, Steinitz, and Nimzowitsch structures.",
    "You are not racing for a mate on move ten. Know which Petroff shell you are in, and practise the main Black moves before you mix plans.",
  ],
  "berlin-black": [
    "The Berlin Defence is 1.e4 e5 2.Nf3 Nc6 3.Bb5 Nf6. Black answers the Spanish with …Nf6, then steers into the Berlin Wall endgame, Rio trades, or quiet Anti-Berlin 4.d3 shells.",
    "You are not racing for a mate on move ten. Know which Berlin shell you are in, and practise the main Black moves before you mix plans.",
  ],
  "kings-indian-black": [
    "The King's Indian Defence (KID) is one of Black's most combative replies to 1.d4, defined by the moves 1.d4 Nf6 2.c4 g6, followed by ...Bg7 and ...d6. Black lets White build a big centre, fianchettoes the bishop and castles, then strikes with ...e5 or ...c5.",
    "These lines cover the Classical and Mar del Plata, the Bayonet, the Petrosian, a Classical ...exd4, the Samisch, the Four Pawns, the Fianchetto, the Averbakh, the Exchange, and a Classical ...Nbd7. They are not forced sequences.",
  ],
  "old-indian-black": [
    "The Old Indian Defence is 1.d4 d6 2.c4 Nf6. The main lines use ...Nbd7 and ...e5, including Qc2. The pack also has a Modern Benoni, a classical King's Indian, and a fianchetto Old Indian.",
    "You are not racing for a mate on move ten. Know which Old Indian shell you are in, and practise the main Black moves before you mix plans.",
  ],
  "stafford-black": [
    "The Stafford Gambit is 1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6. Black answers the Petroff take with …Nc6, then after 4.Nxc6 dxc6 hunts traps and solid Bc5 shells.",
    "You are not racing for a mate on move ten. Know which Stafford shell you are in, and practise the main Black moves before you mix plans.",
  ],
  "ponziani-white": [
    "The Ponziani Opening is 1.e4 e5 2.Nf3 Nc6 3.c3. White prepares d4 and a classical pawn centre, then meets …Nf6, …d5, the Countergambit, and the quieter side lines with their own book replies.",
    "You are not racing for a mate on move ten. Know which Ponziani shell you are in, and practise the main White moves before you mix plans.",
  ],
  "alekhine-black": [
    "The Alekhine Defence is 1.e4 Nf6. Black invites White to push e5 and take a big centre, then chips it with …d6 and piece pressure against Modern, Exchange, Four Pawns, and Two Pawns structures.",
    "You are not racing for a mate on move ten. Know which Alekhine shell you are in, and practise the main Black moves before you mix plans.",
  ],
  "french-black": [
    "The French Defence is 1.e4 e6 2.d4 d5. Black challenges the e-pawn at once and accepts a cramped light-squared bishop in return for a solid centre and a later …c5 break. The book replies are Winawer, Advance, Tarrasch, Classical, Steinitz, Exchange, Rubinstein, and the King’s Indian Attack.",
    "10 lines from Opening Lab. Practice with the green hint, then Test with none.",
  ],
  "ruy-lopez-white": [
    "The Ruy Lopez is 1.e4 e5 2.Nf3 Nc6 3.Bb5, also called the Spanish opening. White's bishop applies pressure to the knight that guards the e5 pawn.",
    "10 lines from Opening Lab. Practice with the green hint, then Test with none.",
  ],
  "sicilian-black": [
    "The Sicilian Defence is 1.e4 c5. This pack is one system, the Najdorf: 2...d6 and 5...a6. The lines are 6.Bg5, the English Attack, 6.Be2, 6.Bc4, 6.h3, 6.f4, 6.g3, 6.a4, the Poisoned Pawn, and 6.Be3 with ...Ng4.",
    "10 lines from Opening Lab. Practice with the green hint, then Test with none.",
  ],
};

/** Kept so older tests and callers still resolve. Extra lines now live in PACK_OPENING. */
export const PACK_OPENING_EXTRA: Readonly<Record<string, string>> = {};

function isGymCopy(text: string): boolean {
  return GYM_SNIPPETS.some((s) => text.includes(s));
}

/** Opening-card paragraphs: authored PACK_OPENING, else first non-gym `about` para. */
export function openingParagraphs(about: string, packId?: string): string[] {
  if (packId && PACK_OPENING[packId]) {
    return [...PACK_OPENING[packId]];
  }
  const paras = about
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .filter((p) => !isGymCopy(p));
  const extra = packId ? PACK_OPENING_EXTRA[packId] : undefined;
  if (extra && !paras.some((p) => p.includes(extra.slice(0, 24)))) {
    paras.push(extra);
  }
  return paras;
}

/** Session only — intros return after they shut the app/tab down. */
const INTRO_SKIP_KEY = "opening-lab:intro:skip-v1";

export function shouldSkipPackIntro(): boolean {
  if (typeof sessionStorage === "undefined") return false;
  try {
    return sessionStorage.getItem(INTRO_SKIP_KEY) === "1";
  } catch {
    return false;
  }
}

export function skipPackIntroThisSession(): void {
  if (typeof sessionStorage === "undefined") return;
  try {
    sessionStorage.setItem(INTRO_SKIP_KEY, "1");
  } catch {
    /* ignore quota / private mode */
  }
}

/** True after Don't show again or Start this session. packId kept for callers. */
export function hasSeenPackIntro(_packId?: string): boolean {
  return shouldSkipPackIntro();
}

export function markPackIntroSeen(_packId?: string): void {
  skipPackIntroThisSession();
}
