// Interface for Salt and Starlight: inventory strip on the left of the
// bottom bar, dialogue on the right, title ribbon top-left, and a ring
// cursor that names whatever answers back.

import { THINGS } from './tale-lighthouse.js';

export const BAR_TOP = 592;
const SLOT_W = 78;

export function bagSlot(index) {
  return { x: 22 + index * (SLOT_W + 10), y: BAR_TOP + 30, w: SLOT_W, h: 78 };
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function wrap(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}

export function paintInterface(ctx, tale, hoverLabel) {
  const grad = ctx.createLinearGradient(0, BAR_TOP, 0, 720);
  grad.addColorStop(0, '#16263f');
  grad.addColorStop(1, '#0c1626');
  ctx.fillStyle = grad;
  ctx.fillRect(0, BAR_TOP, 1280, 720 - BAR_TOP);
  ctx.fillStyle = '#e8b84b';
  ctx.fillRect(0, BAR_TOP, 1280, 3);
  ctx.fillStyle = '#9db8d8';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 24, BAR_TOP + 18);
  tale.bag.forEach((thing, i) => paintThing(ctx, tale, thing, i));
  const talkX = 22 + Math.max(2, tale.bag.length) * (SLOT_W + 10) + 26;
  ctx.fillStyle = tale.who === 'June' ? '#f2b705' : '#d9622b';
  rr(ctx, talkX, BAR_TOP + 14, 168, 30, 15); ctx.fill();
  ctx.fillStyle = '#16263f';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(tale.who, talkX + 84, BAR_TOP + 36);
  ctx.fillStyle = '#f0e8d2';
  ctx.font = '21px Georgia, serif';
  ctx.textAlign = 'left';
  wrap(ctx, '\u201C' + tale.words + '\u201D', talkX, BAR_TOP + 72, 1280 - talkX - 30, 27);
  ctx.fillStyle = '#8aa4c4';
  ctx.font = '15px Georgia, serif';
  const hint = tale.held
    ? 'Use ' + THINGS[tale.held].name + ' on…  (click a hotspot, Esc to put it back)'
    : (hoverLabel ? 'Look at / use: ' + hoverLabel : 'Click a sparkling hotspot · Tab cycles · E uses · arrows walk');
  ctx.fillText(hint, talkX, 712);
}

function paintThing(ctx, tale, thing, index) {
  const r = bagSlot(index);
  const active = tale.held === thing;
  ctx.fillStyle = active ? '#4a3a18' : '#1e3350';
  rr(ctx, r.x, r.y, r.w, r.h, 12); ctx.fill();
  ctx.strokeStyle = active ? '#ffd98a' : '#46648c';
  ctx.lineWidth = active ? 3 : 2;
  rr(ctx, r.x, r.y, r.w, r.h, 12); ctx.stroke();
  const cx = r.x + r.w / 2;
  const cy = r.y + 30;
  if (thing === 'lantern') {
    ctx.fillStyle = '#2e2430';
    rr(ctx, cx - 14, cy - 20, 28, 38, 6); ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    rr(ctx, cx - 8, cy - 13, 16, 24, 4); ctx.fill();
    ctx.strokeStyle = '#2e2430'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 24, 8, Math.PI, Math.PI * 2); ctx.stroke();
  } else if (thing === 'sardines') {
    ctx.fillStyle = '#b8c8d0';
    rr(ctx, cx - 24, cy - 12, 48, 30, 8); ctx.fill();
    ctx.fillStyle = '#4a7ab5';
    ctx.beginPath(); ctx.ellipse(cx, cy + 3, 17, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + 15, cy + 3); ctx.lineTo(cx + 25, cy - 4); ctx.lineTo(cx + 25, cy + 10);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(cx - 9, cy + 1, 2.6, 0, Math.PI * 2); ctx.fill();
  } else if (thing === 'crank') {
    ctx.strokeStyle = '#e8b84b'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx - 13, cy - 8, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 5, cy); ctx.lineTo(cx + 18, cy + 18); ctx.stroke();
    ctx.fillStyle = '#8a6a2a';
    ctx.beginPath(); ctx.arc(cx + 20, cy + 20, 7, 0, Math.PI * 2); ctx.fill();
  } else if (thing === 'pantryKey') {
    ctx.strokeStyle = '#e8b84b'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx - 12, cy - 6, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 4, cy + 2); ctx.lineTo(cx + 20, cy + 20); ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx + 12, cy + 12); ctx.lineTo(cx + 20, cy + 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 18, cy + 18); ctx.lineTo(cx + 26, cy + 12); ctx.stroke();
  } else if (thing === 'oilFlask') {
    ctx.fillStyle = '#7fb3a3';
    rr(ctx, cx - 14, cy - 6, 28, 28, 7); ctx.fill();
    ctx.fillRect(cx - 5, cy - 20, 10, 16);
    ctx.fillStyle = '#e8b84b';
    ctx.fillRect(cx - 7, cy - 26, 14, 8);
    ctx.fillStyle = 'rgba(255,240,190,0.85)';
    ctx.beginPath(); ctx.ellipse(cx, cy + 10, 8, 6, 0, 0, Math.PI * 2); ctx.fill();
  } else if (thing === 'matches') {
    ctx.fillStyle = '#c4453c';
    rr(ctx, cx - 24, cy - 4, 48, 24, 5); ctx.fill();
    ctx.fillStyle = '#f4ead2';
    ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('DRY', cx, cy + 12);
    ctx.strokeStyle = '#d9b878'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + 8, cy - 4); ctx.lineTo(cx + 20, cy - 24); ctx.stroke();
    ctx.fillStyle = '#ffdf7a';
    ctx.beginPath(); ctx.ellipse(cx + 22, cy - 28, 5, 8, 0.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#e9e2cc';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(THINGS[thing].name, cx, r.y + 70);
}

export function paintRibbon(ctx, tale) {
  ctx.fillStyle = 'rgba(10,22,38,0.66)';
  rr(ctx, 26, 22, 372, 64, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(232,184,75,0.85)'; ctx.lineWidth = 2;
  rr(ctx, 26, 22, 372, 64, 14); ctx.stroke();
  ctx.fillStyle = '#ffe9b0';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Salt and Starlight', 46, 54);
  ctx.fillStyle = '#c8d8ec';
  ctx.font = '15px Georgia, serif';
  const goal = tale.saved ? 'The Marigold is home. Tea, then bed.'
    : tale.lit ? 'Crank the lamp round and sweep the sea.'
    : tale.oiled ? 'One dry match between dark and light.'
    : tale.pantryOpen ? 'Oil the great lamp, keeper.'
    : 'Relight the lighthouse before the rocks do.';
  ctx.fillText(goal, 46, 78);
  if (tale.saved) {
    ctx.fillStyle = 'rgba(10,22,38,0.6)';
    rr(ctx, 420, 226, 440, 92, 18); ctx.fill();
    ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 3;
    rr(ctx, 420, 226, 440, 92, 18); ctx.stroke();
    ctx.fillStyle = '#ffe9b0';
    ctx.font = 'bold 36px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE BOAT IS HOME', 640, 270);
    ctx.font = '17px Georgia, serif';
    ctx.fillStyle = '#f0e8d2';
    ctx.fillText('Click anywhere to keep pottering, R to restart', 640, 300);
  }
}

export function paintPointer(ctx, mouse, hoverLabel, heldName) {
  if (!mouse.inside) return;
  const { x, y } = mouse;
  ctx.strokeStyle = hoverLabel ? '#ffd98a' : '#f0e8d2';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x, y, hoverLabel ? 15 : 10, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = hoverLabel ? '#ffd98a' : '#f0e8d2';
  ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
  const label = heldName && hoverLabel ? heldName + ' → ' + hoverLabel : hoverLabel;
  if (label) {
    ctx.font = 'bold 17px Georgia, serif';
    const w = ctx.measureText(label).width + 26;
    const lx = Math.min(Math.max(x - w / 2, 8), 1280 - w - 8);
    const ly = y > 90 ? y - 58 : y + 30;
    ctx.fillStyle = 'rgba(10,22,38,0.88)';
    rr(ctx, lx, ly, w, 32, 16); ctx.fill();
    ctx.strokeStyle = '#e8b84b'; ctx.lineWidth = 1.5;
    rr(ctx, lx, ly, w, 32, 16); ctx.stroke();
    ctx.fillStyle = '#ffe9b0';
    ctx.textAlign = 'center';
    ctx.fillText(label, lx + w / 2, ly + 22);
  }
}
