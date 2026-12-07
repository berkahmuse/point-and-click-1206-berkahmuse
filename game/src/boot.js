// Boot and input for Salt and Starlight. June walks to whatever you click
// and uses it on arrival; selecting an inventory thing first uses that
// thing on the next hotspot instead. Arrows walk, Tab cycles hotspots,
// E uses the highlighted one, Esc puts a thing back, M mutes, R restarts.

import { PLACES, THINGS, applyThing, newTale, speak, stageShot, visitPlace } from './tale-lighthouse.js';
import { paintCoast } from './paint-coast.js';
import { BAR_TOP, bagSlot, paintInterface, paintPointer, paintRibbon } from './interface.js';
import { sea } from './audio-sea.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const shot = new URLSearchParams(location.search).get('shot');
let tale = stageShot(newTale(), shot || 'cover');
const mouse = { x: 700, y: 360, inside: false };
let tabAt = -1;
let muted = false;
const silent = Object.fromEntries(Object.keys(sea).map((k) => [k, () => {}]));
const sfx = () => (muted ? silent : sea);

function localPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (1280 / rect.width),
    y: (event.clientY - rect.top) * (720 / rect.height),
  };
}

function placeAt(x, y) {
  return PLACES.find((p) => x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) || null;
}

function thingAt(x, y) {
  for (let i = 0; i < tale.bag.length; i++) {
    const r = bagSlot(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return tale.bag[i];
  }
  return null;
}

canvas.addEventListener('pointermove', (event) => {
  const p = localPoint(event);
  mouse.x = p.x; mouse.y = p.y; mouse.inside = true;
});
canvas.addEventListener('pointerleave', () => { mouse.inside = false; });
canvas.addEventListener('pointerdown', (event) => {
  const p = localPoint(event);
  mouse.x = p.x; mouse.y = p.y; mouse.inside = true;
  const thing = thingAt(p.x, p.y);
  if (thing) {
    if (tale.held === thing) {
      speak(tale, 'June', THINGS[thing].note);
      tale.held = null;
    } else {
      tale.held = thing;
      sfx().click();
      speak(tale, 'June', THINGS[thing].name + '. ' + THINGS[thing].note);
    }
    return;
  }
  const place = placeAt(p.x, p.y);
  if (place) {
    tale.targetX = place.standX;
    tale.queued = place.id;
    return;
  }
  if (p.y < BAR_TOP) {
    tale.targetX = Math.max(120, Math.min(1010, p.x));
    tale.queued = null;
  }
});

const heldKeys = new Set();
window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'tab') {
    event.preventDefault();
    tabAt = (tabAt + 1) % PLACES.length;
    const p = PLACES[tabAt];
    mouse.x = p.x + p.w / 2; mouse.y = p.y + p.h / 2; mouse.inside = true;
    speak(tale, 'June', p.label + '. Press E to use it.');
    return;
  }
  if ((key === 'e' || key === 'enter') && tabAt >= 0) {
    tale.targetX = PLACES[tabAt].standX;
    tale.queued = PLACES[tabAt].id;
    return;
  }
  if (key === 'escape') { tale.held = null; return; }
  if (key === 'm') { muted = !muted; speak(tale, 'June', muted ? 'Quiet coast. The gull disapproves.' : 'Sound back on. Mind the foghorn.'); return; }
  if (key === 'r') { tale = stageShot(newTale(), 'cover'); tabAt = -1; return; }
  heldKeys.add(key);
});
window.addEventListener('keyup', (event) => heldKeys.delete(event.key.toLowerCase()));

function walkJune(dt) {
  let dir = 0;
  if (heldKeys.has('arrowleft') || heldKeys.has('a')) dir -= 1;
  if (heldKeys.has('arrowright') || heldKeys.has('d')) dir += 1;
  if (dir !== 0) {
    tale.targetX = Math.max(120, Math.min(1010, tale.x + dir * 270 * dt));
    tale.queued = null;
  }
  const dx = tale.targetX - tale.x;
  if (Math.abs(dx) > 4) {
    const move = Math.sign(dx) * Math.min(Math.abs(dx), 340 * dt);
    tale.x += move;
    tale.facing = move > 0 ? 1 : -1;
    tale.moving = true;
    tale.stride += dt * 11;
  } else {
    tale.moving = false;
    if (tale.queued) {
      const id = tale.queued;
      tale.queued = null;
      const place = PLACES.find((p) => p.id === id);
      if (place) tale.facing = place.x + place.w / 2 >= tale.x ? 1 : -1;
      if (tale.held) {
        applyThing(tale, tale.held, id, sfx());
        tale.held = null;
      } else {
        visitPlace(tale, id, sfx());
      }
    }
  }
}

let previous = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - previous) / 1000);
  previous = now;
  const t = shot ? 3.1 : now / 1000;
  if (!shot) walkJune(dt);
  const hover = placeAt(mouse.x, mouse.y) || (tabAt >= 0 ? PLACES[tabAt] : null);
  paintCoast(ctx, tale, t, hover);
  paintRibbon(ctx, tale);
  paintInterface(ctx, tale, hover ? hover.label : null);
  paintPointer(ctx, mouse, hover ? hover.label : null,
    tale.held ? THINGS[tale.held].name : null);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
