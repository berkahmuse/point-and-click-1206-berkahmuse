// Tale logic for Salt and Starlight: one dusk, one dark lighthouse, one
// boat feeling its way home. June the keeper must trade with a crab who
// collects brass, read the tide chart properly, raid her own pantry, and
// relight the great lamp before the rocks collect another hull.

export const THINGS = {
  lantern: { name: 'Hand lantern', note: 'Small, brave, and not nearly enough for a boat.' },
  sardines: { name: 'Sardine tin', note: 'Captain Biscuit would sell his own shadow for these.' },
  crank: { name: 'Brass crank', note: 'Heavy, polished by crab claws, exactly lamp-shaped.' },
  pantryKey: { name: 'Pantry key', note: 'Taped behind the tide chart, where past June hid it.' },
  oilFlask: { name: 'Lamp oil', note: 'One flask. The wick drinks first, questions later.' },
  matches: { name: 'Dry matches', note: 'Kept in a jam jar, because June has met weather before.' },
};

export const PLACES = [
  { id: 'lamp', label: 'Great lamp', x: 1010, y: 60, w: 190, h: 210, standX: 980 },
  { id: 'chart', label: 'Tide chart', x: 300, y: 250, w: 150, h: 150, standX: 380 },
  { id: 'crab', label: 'Captain Biscuit', x: 560, y: 430, w: 170, h: 120, standX: 640 },
  { id: 'pantry', label: 'Pantry cupboard', x: 90, y: 300, w: 150, h: 190, standX: 270 },
  { id: 'boat', label: 'Boat in the dark', x: 760, y: 330, w: 210, h: 110, standX: 860 },
  { id: 'gull', label: 'Nesting gull', x: 470, y: 190, w: 110, h: 100, standX: 520 },
];

export function newTale() {
  return {
    x: 700, targetX: 700, facing: 1, stride: 0, moving: false,
    bag: ['lantern', 'sardines'], held: null,
    lampSeen: false, traded: false, chartRead: false, pantryOpen: false,
    oiled: false, lit: false, crankFitted: false, saved: false,
    crabChats: 0, gullAnnoyed: 0,
    who: 'June', words: 'Dusk, a dark lamp, and the Marigold feeling for the harbour by memory. Not on my watch.',
    queued: null,
  };
}

export function speak(tale, who, words) {
  tale.who = who;
  tale.words = words;
  const live = document.getElementById('status');
  if (live) live.textContent = who + ': ' + words;
}

function pocket(tale, thing) {
  if (!tale.bag.includes(thing)) tale.bag.push(thing);
}

function drop(tale, thing) {
  tale.bag = tale.bag.filter((t) => t !== thing);
}

function crabTalk(tale) {
  tale.crabChats += 1;
  if (tale.saved) return speak(tale, 'Captain Biscuit', 'Beam on, boat home, crab fed. A perfect evening. I shall tell the tide.');
  if (tale.lit) return speak(tale, 'Captain Biscuit', 'It burns! Now crank her round, keeper, before the Marigold kisses a rock.');
  if (tale.pantryOpen) return speak(tale, 'Captain Biscuit', 'Oil and matches, just like a proper keeper. The lamp is thirsty, June.');
  if (tale.traded) return speak(tale, 'Captain Biscuit', 'A fair trade is a fair trade. The crank was only ever ballast to me.');
  if (tale.lampSeen) return speak(tale, 'Captain Biscuit', 'No crank, no turning lamp. Unless… those sardines are looking at me.');
  return speak(tale, 'Captain Biscuit', 'Evening, keeper. Fine brass weather we are having. Shame about your lamp.');
}

export function applyThing(tale, thing, placeId, sea) {
  if (thing === 'sardines' && placeId === 'crab' && !tale.traded) {
    tale.traded = true;
    drop(tale, 'sardines');
    pocket(tale, 'crank');
    sea.snap();
    speak(tale, 'June', 'One tin of sardines for the brass crank. Captain Biscuit drives a hard, sideways bargain.');
    return;
  }
  if (thing === 'pantryKey' && placeId === 'pantry' && !tale.pantryOpen) {
    tale.pantryOpen = true;
    drop(tale, 'pantryKey');
    pocket(tale, 'oilFlask');
    pocket(tale, 'matches');
    sea.creak();
    speak(tale, 'June', 'Lamp oil and dry matches, exactly where a keeper keeps them. Past June, I owe you tea.');
    return;
  }
  if (thing === 'oilFlask' && placeId === 'lamp' && !tale.oiled) {
    tale.oiled = true;
    drop(tale, 'oilFlask');
    sea.glug();
    speak(tale, 'June', 'The wick drinks deep and stops looking apologetic. Now it wants a flame.');
    return;
  }
  if (thing === 'matches' && placeId === 'lamp') {
    if (!tale.oiled) {
      speak(tale, 'June', 'A dry wick and a match is just a tiny, disappointed firework. Oil first.');
      return;
    }
    tale.lit = true;
    drop(tale, 'matches');
    sea.flame();
    speak(tale, 'June', 'There she burns. Now the crank, and we sweep the dark off the water.');
    return;
  }
  if (thing === 'crank' && placeId === 'lamp') {
    if (!tale.lit) {
      tale.crankFitted = true;
      speak(tale, 'June', 'The crank seats with a clunk. A turning lamp with no flame is only exercise, though.');
      return;
    }
    tale.crankFitted = true;
    saveTheBoat(tale, sea);
    return;
  }
  if (thing === 'lantern' && placeId === 'boat') {
    speak(tale, 'June', 'I wave the little lantern. The Marigold waves back with her foghorn. She needs the big light.');
    sea.horn();
    return;
  }
  if (thing === 'sardines' && placeId === 'gull') {
    speak(tale, 'June', 'The gull already has a chip, a ribbon, and strong opinions. The sardines are spoken for.');
    return;
  }
  speak(tale, 'June', 'The ' + THINGS[thing].name.toLowerCase() + ' has no business there. Back in the bag it goes.');
}

function saveTheBoat(tale, sea) {
  tale.saved = true;
  sea.horn();
  sea.chime();
  speak(tale, 'June', 'Round she sweeps — and there is the Marigold, turning for home. Salt, starlight, and one good lamp.');
}

export function visitPlace(tale, placeId, sea) {
  switch (placeId) {
    case 'lamp':
      if (tale.saved) return speak(tale, 'June', 'She turns, she shines, she earns her keep. So do I, some nights.');
      if (tale.lit && tale.crankFitted) return saveTheBoat(tale, sea);
      if (tale.lit) return speak(tale, 'June', 'Burning bright and pointing at my own roof. It needs the crank to sweep the sea.');
      if (tale.oiled) return speak(tale, 'June', 'Oiled and ready. One dry match between us and a working lighthouse.');
      tale.lampSeen = true;
      sea.clank();
      return speak(tale, 'June', 'Cold wick, empty oil cup, and the turning crank is missing. Three problems, one dusk.');
    case 'chart':
      if (!tale.chartRead) {
        tale.chartRead = true;
        pocket(tale, 'pantryKey');
        sea.paper();
        return speak(tale, 'June', 'Low tide at nine, rocks at the point — and a pantry key taped behind the chart. Past June strikes again.');
      }
      return speak(tale, 'June', 'The chart says the Marigold has twenty minutes before the point gets rude.');
    case 'crab':
      sea.snap();
      return crabTalk(tale);
    case 'pantry':
      if (tale.pantryOpen) return speak(tale, 'June', 'Tea, biscuits, and a jar labelled "emergency gravy". Nothing else the lamp needs.');
      sea.creak();
      return speak(tale, 'June', 'Locked, of course. The key lives somewhere sensible, which means somewhere I have forgotten.');
    case 'boat':
      sea.horn();
      return speak(tale, 'June', tale.saved
        ? 'The Marigold slides into harbour, crew waving like they were never worried.'
        : 'The Marigold, out past the point, steering by hope and a very small lantern of her own.');
    case 'gull':
      tale.gullAnnoyed += 1;
      sea.squawk();
      return speak(tale, 'June', tale.gullAnnoyed > 1
        ? 'Yes, yes. Your roof, your rules, your chip. I am only the lighthouse keeper.'
        : 'Madam Gull is nesting on the cottage roof and judging the whole coastline.');
    default:
      return speak(tale, 'June', 'Salt in the air, starlight coming up.');
  }
}

export function stageShot(tale, shot) {
  if (shot === 'play') {
    tale.lampSeen = true; tale.traded = true; tale.chartRead = true;
    tale.bag = ['lantern', 'crank', 'pantryKey'];
    tale.x = tale.targetX = 470; tale.facing = 1;
    speak(tale, 'Captain Biscuit', 'A fair trade is a fair trade. The crank was only ever ballast to me.');
  } else if (shot === 'end') {
    tale.lampSeen = true; tale.traded = true; tale.chartRead = true;
    tale.pantryOpen = true; tale.oiled = true; tale.lit = true;
    tale.crankFitted = true; tale.saved = true;
    tale.bag = ['lantern', 'crank'];
    tale.x = tale.targetX = 930; tale.facing = 1;
    speak(tale, 'June', 'Round she sweeps — and there is the Marigold, turning for home.');
  } else {
    tale.x = tale.targetX = 800; tale.facing = -1;
    speak(tale, 'June', 'Dusk, a dark lamp, and a boat feeling for the harbour. Not on my watch.');
  }
  return tale;
}
