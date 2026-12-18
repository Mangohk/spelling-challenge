/**
 * Stage 4 Jobs & family: roster, shared word pool, omitted background,
 * title button, and non-regression of Stages 1–3 plus global combat rules.
 * Run: NODE_PATH=/tmp/stage3-test/node_modules node --test tests/stage4-jobs-family.test.mjs
 */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
function loadJsdom() {
  try {
    return require('jsdom');
  } catch {
    return require('/tmp/stage3-test/node_modules/jsdom');
  }
}
const { JSDOM } = loadJsdom();

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const WORDS = [
  'postman',
  'bring letters',
  'policeman',
  'policewoman',
  'catch bad people',
  'waitress',
  'waiter',
  'serve food',
  'housewife',
  'look after',
  'family',
  'brothers',
  'sisters',
  'older brother',
  'dad',
  'job',
  'teacher',
  'school',
  'teach',
  'NET',
  'mum',
  'doctor',
  'sick people',
  'scared'
];

const MONSTERS = [
  ['s4-m01', 'Postman Slime', 'normal', 1, 1, 'assets/monsters/m-postman-slime.png'],
  ['s4-m02', 'Police Pup', 'normal', 6, 1, 'assets/monsters/m-police-pup.png'],
  ['s4-m03', 'Waitress Wisp', 'normal', 6, 1, 'assets/monsters/m-waitress-wisp.png'],
  ['s4-m04', 'Housewife Hare', 'normal', 6, 1, 'assets/monsters/m-housewife-hare.png'],
  ['s4-m05', 'Teacher Turtle', 'normal', 6, 1, 'assets/monsters/m-teacher-turtle.png'],
  ['s4-m06', 'Mum Moth', 'normal', 6, 1, 'assets/monsters/m-mum-moth.png'],
  ['s4-mini', 'Family Fox', 'mini', 14, 2, 'assets/monsters/m-family-fox.png'],
  ['s4-boss', 'Doctor Drake', 'boss', 28, 2, 'assets/monsters/m-doctor-drake.png']
];

const REJECTED = ['Waiter Beetle', 'Policewoman Cat', 'Letter Owl', 'School Crab'];

const STAGE1_WORDS = [
  'art room', 'first floor', 'draw', 'paint', 'puppets', 'library',
  'second floor', 'borrow', 'swimming pool', 'pond', 'students'
];
const STAGE1_MONSTERS = [
  ['s1-m01', 'Green Slime', 'normal', 1, 1, 'assets/monsters/m01-slime.png'],
  ['s1-m02', 'Fire Bat', 'normal', 6, 1, 'assets/monsters/m02-firebat.png'],
  ['s1-m04', 'Spike Hog', 'normal', 6, 1, 'assets/monsters/m04-spikehog.png'],
  ['s1-m05', 'Shadow Cat', 'normal', 6, 1, 'assets/monsters/m05-shadowcat.png'],
  ['s1-m06', 'Thunder Frog', 'normal', 6, 1, 'assets/monsters/m06-thunderfrog.png'],
  ['s1-m09', 'Ice Fox', 'normal', 6, 1, 'assets/monsters/m09-icefox.png'],
  ['s1-mini', 'Book Dragon', 'mini', 14, 2, 'assets/monsters/m10-bookdragon.png'],
  ['s1-boss', 'Miss Lam', 'boss', 28, 2, 'assets/monsters/miss-lam.png']
];
const STAGE2_WORDS = [
  'sit still', 'line up', 'keep quiet', 'wait for your turn', 'keep off the grass',
  'spit', 'litter', 'pick the flowers', 'climb', 'every', 'friday', 'morning',
  'assembly', 'school hall', 'run around', 'pay attention'
];
const STAGE2_MONSTERS = [
  ['s2-m03', 'Rock Shroom', 'normal', 1, 1, 'assets/monsters/m03-rockshroom.png'],
  ['s2-m07', 'Cotton Ghost', 'normal', 6, 1, 'assets/monsters/m07-cottonghost.png'],
  ['s2-m08', 'Steel Beetle', 'normal', 6, 1, 'assets/monsters/m08-steelbeetle.png'],
  ['s2-m11', 'Sand Scorpion', 'normal', 6, 1, 'assets/monsters/m11-sandscorpion.png'],
  ['s2-m12', 'Rainbow Jelly', 'normal', 6, 1, 'assets/monsters/m12-rainbowjelly.png'],
  ['s2-m13', 'Mummy Duck', 'normal', 6, 1, 'assets/monsters/m13-mummyduck.png'],
  ['s2-mini', 'Briar Wolf', 'mini', 14, 2, 'assets/monsters/m16-briarwolf.png'],
  ['s2-boss', 'Storm Eagle', 'boss', 28, 2, 'assets/monsters/m19-stormeagle.png']
];
const STAGE3_WORDS = [
  'on foot', 'on walk', 'by school bus', 'by taxi', 'by car', 'by minibus',
  'by tram', 'by ferry', 'by MTR', 'by train', 'by light rail', 'apple',
  'banana', 'mango', 'pear', 'kiwi', 'live in japan', 'live in thailand',
  'every day', 'little sister niko', 'like a dog', 'taxi driver', "i don't mind",
  'chat with'
];
const STAGE3_MONSTERS = [
  ['s3-m01', 'Footprint Slime', 'normal', 1, 1, 'assets/monsters/m-footprint-slime.png'],
  ['s3-m02', 'Zebra Cross Crab', 'normal', 6, 1, 'assets/monsters/m-zebra-cross-crab.png'],
  ['s3-m03', 'Schoolbus Beetle', 'normal', 6, 1, 'assets/monsters/m-schoolbus-beetle.png'],
  ['s3-m04', 'Taxi Toad', 'normal', 6, 1, 'assets/monsters/m-taxi-toad.png'],
  ['s3-m05', 'Minibus Moth', 'normal', 6, 1, 'assets/monsters/m-minibus-moth.png'],
  ['s3-m06', 'Tram Turtle', 'normal', 6, 1, 'assets/monsters/m-tram-turtle.png'],
  ['s3-mini', 'Ferry Fox', 'mini', 14, 2, 'assets/monsters/m-ferry-fox.png'],
  ['s3-boss', 'Island Guide', 'boss', 28, 2, 'assets/monsters/m-island-guide.png']
];

function load(query) {
  const dom = new JSDOM(html.replace(/<link\b[^>]*>/g, ''), {
    url: `http://127.0.0.1/index.html?${query}`,
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(window) {
      window.speechSynthesis = {
        cancel() {},
        speak() {},
        getVoices() { return []; }
      };
    }
  });
  const spell = dom.window.__SPELL;
  assert.ok(spell, 'test hook window.__SPELL missing (open with test=1)');
  return { dom, window: dom.window, spell, document: dom.window.document };
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function wordList(list) {
  return Array.from(list, (item) => String(item.word));
}

function flatText(el) {
  return String(el?.textContent || '').replace(/\s+/g, ' ').trim();
}

function bgOf(el) {
  return String(el?.style?.backgroundImage || '');
}

function assertRoster(monsters, rows) {
  assert.equal(monsters.length, rows.length);
  rows.forEach((row, i) => {
    const monster = monsters[i];
    assert.equal(monster.id, row[0], `id ${i}`);
    assert.equal(monster.name, row[1], `name ${i}`);
    assert.equal(monster.role, row[2], `role ${i}`);
    assert.equal(monster.hp, row[3], `hp ${i}`);
    assert.equal(monster.atk, row[4], `atk ${i}`);
    assert.equal(monster.img, row[5], `img ${i}`);
  });
}

function pngHeader(file) {
  const buf = fs.readFileSync(file);
  assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', file);
  const type = buf.subarray(12, 16).toString('ascii');
  assert.equal(type, 'IHDR', file);
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    bitDepth: buf[24],
    colorType: buf[25]
  };
}

function withRandom(gameWindow, value, fn) {
  const orig = gameWindow.Math.random;
  gameWindow.Math.random = () => value;
  try {
    return fn();
  } finally {
    gameWindow.Math.random = orig;
  }
}

test('Stage 4 PNG portraits are present as 1024 RGBA files', () => {
  for (const row of MONSTERS) {
    const file = path.join(root, row[5]);
    assert.equal(fs.existsSync(file), true, row[5]);
    const header = pngHeader(file);
    assert.equal(header.width, 1024, row[5]);
    assert.equal(header.height, 1024, row[5]);
    assert.equal(header.bitDepth, 8, row[5]);
    assert.equal(header.colorType, 6, row[5]);
  }
  for (const name of [
    'm-waiter-beetle.png',
    'm-policewoman-cat.png',
    'm-letter-owl.png',
    'm-school-crab.png'
  ]) {
    assert.equal(fs.existsSync(path.join(root, 'assets/monsters', name)), false, name);
  }
});

test('title screen adds Stage Four without changing Stages 1–3 labels', () => {
  const { document } = load('test=1&stage=stage1&skipTravel=1');
  const buttons = [...document.querySelectorAll('.stage-btn')];
  assert.equal(buttons.length, 4);
  assert.deepEqual(buttons.map((btn) => btn.id), [
    'stage-btn-1', 'stage-btn-2', 'stage-btn-3', 'stage-btn-4'
  ]);
  assert.deepEqual(buttons.map((btn) => btn.dataset.stage), [
    'stage1', 'stage2', 'stage3', 'stage4'
  ]);
  assert.equal(flatText(buttons[0]), 'Stage One First dictation set');
  assert.equal(flatText(buttons[1]), 'Stage Two School rules & assembly dictation');
  assert.equal(flatText(buttons[2]), 'Stage Three Traveling means');
  const stage4 = document.getElementById('stage-btn-4');
  assert.equal(stage4.classList.contains('stage-btn'), true);
  assert.equal(flatText(stage4.querySelector('strong')), 'Stage Four');
  assert.equal(flatText(stage4.querySelector('span')), 'Jobs & family');
  assert.match(html, /\.stage-pick\s*\{[^}]*grid-template-columns:\s*1fr 1fr/);
  assert.match(html, /@media \(max-width:\s*480px\)\s*\{\s*\.stage-pick\s*\{\s*grid-template-columns:\s*1fr/);
  assert.match(html, /\.stage-btn\[aria-pressed="true"\]\s*\{[^}]*border-color:\s*#3d9b7a/);

  stage4.click();
  assert.equal(stage4.getAttribute('aria-pressed'), 'true');
  assert.equal(buttons[0].getAttribute('aria-pressed'), 'false');
  for (const name of REJECTED) {
    assert.equal(html.includes(name), false, name);
  }
});

test('STAGES.stage4 uses the locked roster, 24-word pool, and no bg or bossWords', async () => {
  const { document, spell } = load('test=1&stage=stage4&skipTravel=1&forceMode=fill&forceWord=NET');
  const stage = spell.state.stage;
  assert.equal(stage.id, 'stage4');
  assert.equal(stage.label, 'Stage Four');
  assert.equal(stage.labelEn, 'Stage Four');
  assert.equal(Object.hasOwn(stage, 'bg'), false);
  assert.equal(stage.bg, undefined);
  assert.equal(Object.hasOwn(stage, 'bossWords'), false);
  assertRoster(stage.monsters, MONSTERS);
  assert.deepEqual(wordList(stage.words), WORDS);
  assert.equal(stage.words.some((item) => item.word === 'NET'), true);
  assert.equal(stage.words.some((item) => item.word === 'net'), false);
  assert.equal(stage.words.every((item) => item.img == null && item.clue == null), true);
  for (const name of REJECTED) {
    assert.equal(stage.monsters.some((monster) => monster.name === name), false, name);
  }

  document.getElementById('start-btn').click();
  await wait(30);
  assert.deepEqual(wordList(spell.state.words), WORDS);
  assert.equal(spell.state.words.length, 24);
  assert.deepEqual(Array.from(spell.state.bossExtraWords), []);
  assert.equal(spell.state.words.every((item) => item.img === ''), true);
  assert.equal(spell.state.attackWord.word, 'NET');

  const img = document.getElementById('word-prompt-img');
  assert.equal(img.hidden, true);
  assert.equal(img.hasAttribute('src'), false);
  assert.equal(document.getElementById('word-clue').textContent, 'Listen carefully, then spell the word.');
  assert.equal(document.getElementById('monster-name').textContent, 'Postman Slime');
  assert.match(document.getElementById('monster-img').getAttribute('src') || '', /m-postman-slime\.png$/);
  const arena = document.getElementById('arena');
  assert.equal(arena.classList.contains('arena-photo'), false);
  assert.equal(bgOf(arena), '');
  assert.match(bgOf(document.getElementById('title-scene')), /scene\.png/);
  assert.doesNotMatch(bgOf(document.getElementById('title-scene')), /bg-city-travel-day/);
  assert.match(bgOf(document.getElementById('travel-bg')), /scene\.png/);
  assert.doesNotMatch(bgOf(document.getElementById('travel-bg')), /bg-city-travel-day/);

  spell.state.blanks.forEach((blank) => {
    blank.value = 'NET'[blank.index].toLowerCase();
  });
  spell.checkAnswer();
  assert.equal(document.getElementById('spell-hero-word').textContent, 'NET');
  assert.equal(spell.state.spellLog.at(-1).word, 'NET');
});

test('Stage 4 battle shows each locked monster and never a Stage 1–3 word image', async () => {
  const { document, spell } = load('test=1&stage=stage4&skipTravel=1&forceMode=fill&forceWord=housewife');
  document.getElementById('start-btn').click();
  await wait(30);
  for (let i = 0; i < MONSTERS.length; i += 1) {
    spell.state.index = i;
    spell.state.forceMode = 'fill';
    spell.state.forceWord = 'scared';
    spell.beginBattle();
    assert.equal(document.getElementById('monster-name').textContent, MONSTERS[i][1]);
    assert.match(document.getElementById('monster-img').getAttribute('src') || '', new RegExp(`${path.basename(MONSTERS[i][5])}$`));
    const img = document.getElementById('word-prompt-img');
    assert.equal(img.hidden, true);
    assert.doesNotMatch(img.getAttribute('src') || '', /assets\/words\//);
    assert.equal(document.getElementById('word-clue').textContent, 'Listen carefully, then spell the word.');
    assert.equal(document.getElementById('arena').classList.contains('arena-photo'), false);
  }
  assert.equal(spell.state.monster.role, 'boss');
  assert.equal(document.getElementById('battle').classList.contains('stage-stage4'), true);
  assert.equal(document.getElementById('monster-panel').classList.contains('boss'), true);
  assert.match(html, /@media \(min-height:\s*700px\) and \(max-width:\s*999px\)/);
  assert.match(html, /#battle\.stage-stage4 \.fighter\.mini \.fighter-art\s*\{\s*height:\s*68%/);
  assert.match(html, /#battle\.stage-stage4 \.fighter\.boss \.fighter-art\s*\{\s*height:\s*74%/);
  assert.match(html, /#battle\.stage-stage4 \.fighter \.tag\s*\{\s*min-height:\s*1\.15em/);
  spell.state.index = 6;
  spell.beginBattle();
  assert.equal(document.getElementById('monster-name').textContent, 'Family Fox');
  assert.equal(document.getElementById('monster-panel').classList.contains('mini'), true);
});

test('Stage 4 omits bg while Stage 3 keeps the city travel background', async () => {
  const stage4 = load('test=1&stage=stage4&skipTravel=1');
  assert.match(bgOf(stage4.document.getElementById('title-scene')), /scene\.png/);
  stage4.document.querySelector('[data-stage="stage3"]').click();
  assert.equal(stage4.spell.state.stage.id, 'stage3');
  assert.equal(stage4.spell.state.stage.bg, 'assets/bg-city-travel-day.png');
  assert.match(bgOf(stage4.document.getElementById('title-scene')), /bg-city-travel-day\.png/);
  stage4.document.getElementById('start-btn').click();
  await wait(30);
  const arena = stage4.document.getElementById('arena');
  assert.equal(arena.classList.contains('arena-photo'), true);
  assert.match(bgOf(arena), /bg-city-travel-day\.png/);

  stage4.document.querySelector('[data-stage="stage4"]').click();
  assert.equal(stage4.spell.state.stage.bg, undefined);
  assert.match(bgOf(stage4.document.getElementById('title-scene')), /scene\.png/);
  assert.doesNotMatch(bgOf(arena), /bg-city-travel-day/);
  assert.equal(arena.classList.contains('arena-photo'), false);
});

test('Stages 1–3 words, monsters, and backgrounds stay unchanged', () => {
  const stage1 = load('test=1&stage=stage1&skipTravel=1');
  assert.deepEqual(wordList(stage1.spell.state.stage.words), STAGE1_WORDS);
  assertRoster(stage1.spell.state.stage.monsters, STAGE1_MONSTERS);
  assert.equal(stage1.spell.state.stage.bg, undefined);
  assert.equal(flatText(stage1.document.querySelector('[data-stage="stage1"]')), 'Stage One First dictation set');

  const stage2 = load('test=1&stage=stage2&skipTravel=1');
  assert.deepEqual(wordList(stage2.spell.state.stage.words), STAGE2_WORDS);
  assertRoster(stage2.spell.state.stage.monsters, STAGE2_MONSTERS);
  assert.equal(stage2.spell.state.stage.bg, undefined);
  assert.equal(flatText(stage2.document.querySelector('[data-stage="stage2"]')), 'Stage Two School rules & assembly dictation');

  const stage3 = load('test=1&stage=stage3&skipTravel=1');
  assert.deepEqual(wordList(stage3.spell.state.stage.words), STAGE3_WORDS);
  assert.deepEqual(wordList(stage3.spell.state.stage.bossWords), ['i live on hong kong island.']);
  assertRoster(stage3.spell.state.stage.monsters, STAGE3_MONSTERS);
  assert.equal(stage3.spell.state.stage.bg, 'assets/bg-city-travel-day.png');
  assert.equal(stage3.spell.state.stage.words.some((item) => item.word === 'by MTR'), true);
  assert.equal(flatText(stage3.document.querySelector('[data-stage="stage3"]')), 'Stage Three Traveling means');
});

test('global rules still hold on Stage 4: deplete, pick/fill, blanks, hint, HP, ATK', async () => {
  const { document, spell, window: game } = load('test=1&stage=stage4&skipTravel=1&forceMode=fill&forceWord=postman');
  assert.equal(spell.HINT_TIMEOUT_MS, 10000);
  document.getElementById('start-btn').click();
  await wait(30);
  assert.equal(spell.hintLimitMs(), 10000);
  assert.equal(document.getElementById('hint-countdown').textContent, '10s');

  const seen = new Set();
  spell.state.usedWords = new Set();
  spell.state.attackWord = null;
  spell.state.forceWord = '';
  spell.state.index = 7;
  for (let i = 0; i < WORDS.length; i += 1) {
    const picked = spell.pickNextAttackWord();
    assert.equal(seen.has(picked.word), false, `repeat before deplete: ${picked.word}`);
    assert.ok(WORDS.includes(picked.word), picked.word);
    seen.add(picked.word);
  }
  assert.equal(seen.size, 24);
  const again = spell.pickNextAttackWord();
  assert.ok(WORDS.includes(again.word));
  assert.equal(spell.state.bossExtraWords.length, 0);

  spell.state.forceWord = 'postman';
  const blanksByFight = [2, 2, 2, 4, 4, 5, 6, 7];
  blanksByFight.forEach((count, index) => {
    spell.state.index = index;
    spell.state.forceMode = 'fill';
    spell.preparePuzzle();
    assert.equal(spell.state.mode, 'fill', `fight ${index + 1}`);
    assert.equal(spell.state.blanks.length, count, `fight ${index + 1}`);
  });

  spell.state.index = 0;
  spell.state.forceMode = 'pick';
  spell.state.forceWord = 'NET';
  spell.preparePuzzle();
  assert.equal(spell.state.mode, 'pick');
  assert.equal(document.getElementById('pick-stem').textContent, 'N');
  assert.equal(document.getElementById('word-prompt-img').hidden, true);

  spell.state.index = 3;
  spell.state.forceMode = 'pick';
  spell.preparePuzzle();
  assert.equal(spell.state.mode, 'fill');
  spell.state.forceMode = 'fix';
  spell.preparePuzzle();
  assert.equal(spell.state.mode, 'fill');
  assert.doesNotMatch(document.getElementById('mode-pill').textContent, /Fix/);

  withRandom(game, 0, () => {
    spell.state.index = 0;
    spell.beginBattle();
  });
  assert.equal(spell.state.monster.hp, 1);
  assert.equal(spell.state.monster.maxHp, 1);
  withRandom(game, 0.999, () => {
    spell.state.index = 1;
    spell.beginBattle();
  });
  assert.equal(spell.state.monster.hp, 8);
  assert.equal(spell.state.monster.maxHp, 8);
  withRandom(game, 0, () => {
    spell.state.index = 6;
    spell.beginBattle();
    assert.equal(spell.state.monster.hp, 14);
    spell.state.index = 7;
    spell.beginBattle();
    assert.equal(spell.state.monster.hp, 28);
  });

  spell.state.hero.atk = 3;
  spell.state.hero.equipment = [
    { id: 'wood_sword', kind: 'atk', value: 1 },
    { id: 'iron_sword', kind: 'atk', value: 2 }
  ];
  spell.state.index = 0;
  for (let i = 0; i < 20; i += 1) {
    assert.notEqual(spell.pickLoot().kind, 'atk');
  }
  spell.applyLoot({ id: 'crystal_blade', name: 'Crystal Heart Blade', kind: 'atk', value: 3 });
  assert.equal(spell.state.hero.atk, 3);

  assert.match(html, /\.slot-word\s*\{[^}]*flex-wrap:\s*nowrap/);
  assert.match(html, /\.slot-row\s*\{[^}]*column-gap:\s*1\.6rem/);
  assert.match(html, /#battle \.slot-row\s*\{[^}]*column-gap:\s*1rem/);
  assert.match(html, /@media \(min-width:\s*1000px\) and \(max-height:\s*860px\)[\s\S]*?#battle\.screen\.active\.stage-stage4 \{/);
  assert.doesNotMatch(html, /@media \(min-width:\s*1000px\) and \(max-height:\s*860px\)[\s\S]*?#battle\.screen\.active \{/);
  assert.match(html, /@media \(max-width:\s*499px\)/);
  assert.match(html, /--vv-height/);
  assert.match(html, /@media \(orientation:\s*portrait\) and \(min-width:\s*700px\) and \(max-width:\s*1100px\) and \(max-height:\s*1400px\)/);
  assert.match(html, /\.keyboard\[hidden\],\s*\.slots\[hidden\],\s*\.pick-choices\[hidden\]\s*\{[^}]*display:\s*none\s*!important/);
});

test('a new run after the boss shows Fight 1 in Fill and Pick, and phrases stay whole words', async () => {
  const { document, spell } = load('test=1&stage=stage4&skipTravel=1&forceMode=fill&forceWord=postman');
  document.getElementById('start-btn').click();
  await wait(40);
  spell.state.index = 7;
  spell.beginBattle();
  assert.equal(document.getElementById('monster-name').textContent, 'Doctor Drake');
  assert.match(document.getElementById('monster-img').dataset.portrait, /m-doctor-drake\.png$/);
  assert.equal(document.getElementById('monster-img').alt, 'Doctor Drake');

  document.getElementById('home-btn').click();
  assert.equal(document.getElementById('title').classList.contains('active'), true);
  document.querySelector('[data-stage="stage4"]').click();
  document.getElementById('start-btn').click();
  await wait(40);

  const fillImg = document.getElementById('monster-img');
  assert.equal(spell.state.index, 0);
  assert.equal(document.getElementById('monster-name').textContent, 'Postman Slime');
  assert.equal(document.getElementById('monster-tag').textContent, 'Monster');
  assert.match(fillImg.dataset.portrait, /m-postman-slime\.png$/);
  assert.match(fillImg.getAttribute('src') || fillImg.src, /m-postman-slime\.png/);
  assert.equal(fillImg.alt, 'Postman Slime');
  assert.equal(fillImg.closest('#monster-panel'), document.getElementById('monster-panel'));
  assert.equal(document.getElementById('mode-pill').textContent, 'Fill');

  spell.state.forceMode = 'pick';
  spell.state.forceWord = 'policeman';
  spell.preparePuzzle();
  const pickImg = document.getElementById('monster-img');
  assert.equal(document.getElementById('mode-pill').textContent, 'Pick');
  assert.equal(document.getElementById('monster-name').textContent, 'Postman Slime');
  assert.match(pickImg.dataset.portrait, /m-postman-slime\.png$/);
  assert.match(pickImg.getAttribute('src') || pickImg.src, /m-postman-slime\.png/);
  assert.equal(pickImg.alt, 'Postman Slime');
  assert.equal(pickImg.isConnected, true);
  assert.notEqual(pickImg, fillImg);
  assert.equal(document.querySelectorAll('#monster-img').length, 1);

  spell.state.forceMode = 'fill';
  spell.state.forceWord = 'older brother';
  spell.preparePuzzle();
  const groups = [...document.querySelectorAll('#slots .slot-word')];
  assert.equal(groups.length, 2);
  assert.deepEqual(groups.map((group) => [...group.querySelectorAll('.slot')].map((slot) => slot.dataset.index)), [
    ['0', '1', '2', '3', '4'],
    ['6', '7', '8', '9', '10', '11', '12']
  ]);
  assert.equal(document.querySelector('#slots .slot.space'), null);

  spell.state.forceWord = 'policeman';
  spell.preparePuzzle();
  const one = [...document.querySelectorAll('#slots .slot-word')];
  assert.equal(one.length, 1);
  assert.equal(one[0].querySelectorAll('.slot').length, 'policeman'.length);

  spell.state.forceWord = 'catch bad people';
  spell.preparePuzzle();
  const three = [...document.querySelectorAll('#slots .slot-word')];
  assert.equal(three.length, 3);
  assert.deepEqual(three.map((group) => group.querySelectorAll('.slot').length), [5, 3, 6]);
});
