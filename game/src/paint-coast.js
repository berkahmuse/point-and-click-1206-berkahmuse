// Painted coast for Salt and Starlight: dusk sky, animated sea, the striped
// lighthouse, June's cottage with pantry and tide chart, Captain Biscuit on
// his rock, the Marigold out in the dark, and June in her yellow oilskin.

const SCENE_H = 592;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function halo(ctx, x, y, radius, colour) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, radius);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

export function paintCoast(ctx, tale, t, hover) {
  paintSky(ctx, t);
  paintSea(ctx, tale, t);
  paintBoat(ctx, tale, t);
  paintShore(ctx);
  paintCottage(ctx, tale, t);
  paintLighthouse(ctx, tale, t);
  paintCrab(ctx, tale, t);
  paintJune(ctx, tale, t);
  paintSparkles(ctx, t, hover);
}

function paintSky(ctx, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, '#101d42');
  sky.addColorStop(0.55, '#2c3a6e');
  sky.addColorStop(0.85, '#8a4a6b');
  sky.addColorStop(1, '#e08a5a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 430);
  ctx.fillStyle = '#fff6d8';
  for (let i = 0; i < 90; i++) {
    const x = (i * 149) % 1280;
    const y = (i * 67) % 300;
    const a = 0.35 + 0.6 * Math.abs(Math.sin(t * 1.4 + i * 2.1));
    ctx.globalAlpha = a * (1 - y / 380);
    ctx.fillRect(x, y, 2.2, 2.2);
  }
  ctx.globalAlpha = 1;
  // Low crescent moon.
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath(); ctx.arc(190, 96, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#18264e';
  ctx.beginPath(); ctx.arc(208, 86, 30, 0, Math.PI * 2); ctx.fill();
  halo(ctx, 190, 96, 110, 'rgba(247,234,208,0.16)');
  // Far headland.
  ctx.fillStyle = '#1c2a52';
  ctx.beginPath();
  ctx.moveTo(0, 430); ctx.lineTo(0, 372); ctx.quadraticCurveTo(220, 330, 430, 392);
  ctx.quadraticCurveTo(560, 424, 700, 430); ctx.closePath(); ctx.fill();
}

function paintSea(ctx, tale, t) {
  const sea = ctx.createLinearGradient(0, 408, 0, SCENE_H);
  sea.addColorStop(0, '#2a4a7a');
  sea.addColorStop(1, '#12263f');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 408, 1280, SCENE_H - 408);
  // Moon glitter path.
  ctx.fillStyle = 'rgba(247,234,208,0.5)';
  for (let i = 0; i < 26; i++) {
    const y = 420 + i * 6.4;
    const w = 14 + i * 2.6 + Math.sin(t * 2 + i) * 8;
    ctx.globalAlpha = 0.32 - i * 0.008;
    ctx.fillRect(190 - w / 2 + Math.sin(t * 1.6 + i * 1.3) * 12, y, w, 2.4);
  }
  ctx.globalAlpha = 1;
  // Wave strokes.
  ctx.strokeStyle = 'rgba(190,220,240,0.35)';
  ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i < 9; i++) {
      const x = 40 + i * 148 + Math.sin(t * 1.2 + row + i) * 14;
      const y = 446 + row * 30;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 26, y - 7, x + 54, y);
      ctx.stroke();
    }
  }
  if (tale.lit) {
    // Lamp beam sweeping the water.
    const sweep = tale.saved ? Math.sin(t * 0.55) : -0.25;
    ctx.save();
    ctx.translate(1105, 128);
    ctx.rotate(0.32 + sweep * 0.3);
    const beam = ctx.createLinearGradient(0, 0, -880, 0);
    beam.addColorStop(0, 'rgba(255,236,170,0.55)');
    beam.addColorStop(1, 'rgba(255,236,170,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -16); ctx.lineTo(-880, -120); ctx.lineTo(-880, 190); ctx.lineTo(0, 20);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

function paintBoat(ctx, tale, t) {
  const bob = Math.sin(t * 1.5) * 4;
  const x = tale.saved ? 820 : 862;
  const y = 402 + bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 1.5 + 1) * 0.03);
  ctx.fillStyle = '#3a2a3d';
  ctx.beginPath();
  ctx.moveTo(-78, 0); ctx.lineTo(84, 0); ctx.lineTo(58, 30); ctx.lineTo(-52, 30);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8e0cc';
  ctx.fillRect(-30, -30, 58, 30);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(-20, -22, 12, 12); ctx.fillRect(2, -22, 12, 12);
  ctx.strokeStyle = '#241a2a'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(44, 0); ctx.lineTo(44, -74); ctx.stroke();
  ctx.fillStyle = '#f4ead2';
  ctx.beginPath();
  ctx.moveTo(48, -72); ctx.quadraticCurveTo(86, -40, 50, -8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = tale.saved ? '#8fe3a8' : '#ffb04a';
  ctx.beginPath(); ctx.arc(44, -80, 6, 0, Math.PI * 2); ctx.fill();
  halo(ctx, 44, -80, 42, 'rgba(255,214,120,0.35)');
  ctx.fillStyle = '#f4ead2';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MARIGOLD', 0, 22);
  ctx.restore();
}

function paintShore(ctx) {
  // Rocky foreground the keeper walks on.
  const rock = ctx.createLinearGradient(0, 470, 0, SCENE_H);
  rock.addColorStop(0, '#4a4258');
  rock.addColorStop(1, '#241e30');
  ctx.fillStyle = rock;
  ctx.beginPath();
  ctx.moveTo(0, SCENE_H); ctx.lineTo(0, 516);
  ctx.quadraticCurveTo(300, 478, 620, 500);
  ctx.quadraticCurveTo(960, 522, 1280, 496);
  ctx.lineTo(1280, SCENE_H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.ellipse(60 + i * 92, 528 + (i % 3) * 20, 42, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Path of pale stones.
  ctx.fillStyle = '#8a8296';
  for (let i = 0; i < 11; i++) {
    ctx.beginPath();
    ctx.ellipse(150 + i * 96, 556 + Math.sin(i * 1.7) * 7, 30, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintCottage(ctx, tale, t) {
  // Walls.
  ctx.fillStyle = '#e6d7bd';
  ctx.fillRect(66, 300, 330, 196);
  ctx.fillStyle = '#d8c5a2';
  ctx.fillRect(66, 452, 330, 44);
  // Roof.
  ctx.fillStyle = '#7a3b4a';
  ctx.beginPath();
  ctx.moveTo(44, 306); ctx.lineTo(231, 196); ctx.lineTo(418, 306); ctx.closePath(); ctx.fill();
  // Chimney with smoke.
  ctx.fillStyle = '#9a8a7a';
  ctx.fillRect(330, 196, 34, 62);
  ctx.strokeStyle = 'rgba(240,240,245,0.65)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const sway = Math.sin(t * 1.6 + i * 2) * 8;
    ctx.beginPath();
    ctx.moveTo(347, 188 - i * 6);
    ctx.bezierCurveTo(336 + sway, 164, 362 - sway, 150, 350 + sway, 126 - i * 18);
    ctx.stroke();
  }
  // Warm window.
  ctx.fillStyle = '#ffd98a';
  rr(ctx, 238, 338, 74, 84, 8); ctx.fill();
  ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 6;
  rr(ctx, 238, 338, 74, 84, 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(275, 338); ctx.lineTo(275, 422); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(238, 380); ctx.lineTo(312, 380); ctx.stroke();
  halo(ctx, 275, 380, 96, 'rgba(255,201,110,0.28)');
  // Pantry cupboard door on the cottage wall.
  ctx.fillStyle = tale.pantryOpen ? '#4a3423' : '#6b4a30';
  rr(ctx, 96, 316, 116, 180, 10); ctx.fill();
  ctx.strokeStyle = '#3d2817'; ctx.lineWidth = 4;
  rr(ctx, 96, 316, 116, 180, 10); ctx.stroke();
  if (tale.pantryOpen) {
    ctx.fillStyle = '#2a1c10';
    ctx.fillRect(108, 330, 92, 152);
    const jarCols = ['#d9622b', '#7fb3a3', '#e8b84b', '#a35d7c'];
    jarCols.forEach((c, i) => {
      ctx.fillStyle = c;
      rr(ctx, 118 + (i % 2) * 44, 344 + Math.floor(i / 2) * 62, 32, 44, 6); ctx.fill();
    });
    ctx.fillStyle = '#8a6a4a';
    ctx.fillRect(108, 398, 92, 8);
  } else {
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 3;
    rr(ctx, 112, 334, 84, 62, 8); ctx.stroke();
    rr(ctx, 112, 412, 84, 62, 8); ctx.stroke();
    ctx.fillStyle = '#e8b84b';
    ctx.beginPath(); ctx.arc(196, 408, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3d2817';
    ctx.beginPath(); ctx.arc(196, 404, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(194, 404, 4, 9);
  }
  ctx.fillStyle = '#f4ead2';
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('PANTRY', 154, 340);
  // Tide chart board beside the cottage.
  ctx.fillStyle = '#5a4632';
  ctx.fillRect(368, 398, 12, 98); ctx.fillRect(428, 398, 12, 98);
  ctx.fillStyle = '#efe6cf';
  rr(ctx, 332, 262, 144, 140, 8); ctx.fill();
  ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 5;
  rr(ctx, 332, 262, 144, 140, 8); ctx.stroke();
  ctx.fillStyle = '#2c3a6e';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('TIDES', 404, 292);
  ctx.strokeStyle = '#4a7ab5'; ctx.lineWidth = 3.4;
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const x = 348 + i * 4.7;
    const y = 336 + Math.sin(i * 0.85) * 17;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.fillStyle = '#7a5a3a';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('low 9:00 · rocks!', 404, 384);
  if (!tale.chartRead) {
    ctx.fillStyle = '#e8b84b';
    ctx.beginPath(); ctx.arc(458, 392, 6, 0, Math.PI * 2); ctx.fill();
  }
  paintGull(ctx, tale, t);
}

function paintGull(ctx, tale, t) {
  const x = 522;
  const y = 252 + Math.sin(t * 2) * 2;
  ctx.fillStyle = '#5a4632';
  ctx.fillRect(x - 4, y + 18, 8, 66);
  ctx.fillStyle = '#f2f2ee';
  ctx.beginPath(); ctx.ellipse(x, y, 34, 20, -0.15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9d2d8';
  ctx.beginPath(); ctx.ellipse(x - 6, y - 4, 24, 12, -0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2f2ee';
  ctx.beginPath(); ctx.arc(x + 30, y - 16, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2a03d';
  ctx.beginPath();
  ctx.moveTo(x + 42, y - 18); ctx.lineTo(x + 62, y - 12); ctx.lineTo(x + 42, y - 8);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1c2430';
  ctx.beginPath(); ctx.arc(x + 33, y - 19, 3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 26, y + 14); ctx.quadraticCurveTo(x, y + 26, x + 28, y + 12); ctx.stroke();
}

function paintLighthouse(ctx, tale, t) {
  const baseX = 1105;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(baseX, 540, 104, 14, 0, 0, Math.PI * 2); ctx.fill();
  // Tapered striped tower.
  for (let i = 0; i < 5; i++) {
    const y0 = 210 + i * 66;
    const w0 = 62 + i * 7;
    const w1 = 62 + (i + 1) * 7;
    ctx.fillStyle = i % 2 === 0 ? '#e8e0cc' : '#c4453c';
    ctx.beginPath();
    ctx.moveTo(baseX - w0, y0); ctx.lineTo(baseX + w0, y0);
    ctx.lineTo(baseX + w1, y0 + 66); ctx.lineTo(baseX - w1, y0 + 66);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#3d2817';
  rr(ctx, baseX - 24, 462, 48, 78, 20); ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(baseX + 12, 504, 5, 0, Math.PI * 2); ctx.fill();
  // Gallery and lamp room.
  ctx.fillStyle = '#2e2430';
  ctx.fillRect(baseX - 78, 196, 156, 16);
  for (let i = 0; i < 9; i++) ctx.fillRect(baseX - 72 + i * 18, 172, 5, 26);
  ctx.fillRect(baseX - 78, 166, 156, 7);
  const lampGlow = tale.lit ? '#fff0b8' : '#33415e';
  ctx.fillStyle = lampGlow;
  rr(ctx, baseX - 52, 92, 104, 78, 10); ctx.fill();
  ctx.strokeStyle = '#2e2430'; ctx.lineWidth = 6;
  rr(ctx, baseX - 52, 92, 104, 78, 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(baseX, 92); ctx.lineTo(baseX, 170); ctx.stroke();
  if (tale.lit) {
    const flicker = 1 + Math.sin(t * 11) * 0.05;
    ctx.fillStyle = '#ffdf7a';
    ctx.beginPath(); ctx.ellipse(baseX, 132, 20 * flicker, 28 * flicker, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff8dc';
    ctx.beginPath(); ctx.ellipse(baseX, 138, 10, 16, 0, 0, Math.PI * 2); ctx.fill();
    halo(ctx, baseX, 130, 190, 'rgba(255,224,130,0.4)');
  } else {
    ctx.fillStyle = '#1c2a44';
    ctx.beginPath(); ctx.ellipse(baseX, 138, 15, 22, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Roof cap.
  ctx.fillStyle = '#2e2430';
  ctx.beginPath();
  ctx.moveTo(baseX - 64, 94); ctx.lineTo(baseX, 48); ctx.lineTo(baseX + 64, 94);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(baseX, 44, 7, 0, Math.PI * 2); ctx.fill();
}

function paintCrab(ctx, tale, t) {
  const x = 646;
  const y = 512;
  ctx.fillStyle = '#3a3448';
  ctx.beginPath(); ctx.ellipse(x, y + 26, 104, 26, 0, 0, Math.PI * 2); ctx.fill();
  const wave = tale.traded ? Math.sin(t * 4) * 8 : Math.sin(t * 2) * 3;
  ctx.strokeStyle = '#c4453c'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x + s * 44, y + 6 + i * 4);
      ctx.quadraticCurveTo(x + s * (78 + i * 8), y - 4 + i * 10, x + s * (92 + i * 10), y + 24);
      ctx.stroke();
    }
    // Claws; the right one waves after the trade.
    const lift = s === 1 ? wave : 0;
    ctx.beginPath();
    ctx.moveTo(x + s * 40, y - 12);
    ctx.quadraticCurveTo(x + s * 76, y - 34 - lift, x + s * 88, y - 52 - lift);
    ctx.stroke();
    ctx.fillStyle = '#d9622b';
    ctx.beginPath(); ctx.ellipse(x + s * 92, y - 58 - lift, 21, 15, s * 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a83a30';
    ctx.beginPath(); ctx.ellipse(x + s * 102, y - 68 - lift, 12, 8, s * 0.7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#d9622b';
  ctx.beginPath(); ctx.ellipse(x, y, 56, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e87a45';
  ctx.beginPath(); ctx.ellipse(x, y - 10, 44, 24, 0, 0, Math.PI * 2); ctx.fill();
  // Captain's hat.
  ctx.fillStyle = '#22335c';
  ctx.beginPath(); ctx.ellipse(x, y - 34, 34, 12, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillRect(x - 38, y - 36, 76, 7);
  ctx.fillStyle = '#e8b84b';
  ctx.beginPath(); ctx.arc(x, y - 42, 6, 0, Math.PI * 2); ctx.fill();
  // Eye stalks.
  ctx.strokeStyle = '#a83a30'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x - 16, y - 26); ctx.lineTo(x - 20, y - 48); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 16, y - 26); ctx.lineTo(x + 20, y - 48); ctx.stroke();
  ctx.fillStyle = '#fff8ea';
  ctx.beginPath(); ctx.arc(x - 20, y - 52, 9, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 20, y - 52, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1c2430';
  ctx.beginPath(); ctx.arc(x - 18, y - 52, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 22, y - 52, 4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7a2a24'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(x, y + 2, 15, 0.3, Math.PI - 0.3); ctx.stroke();
  if (!tale.traded) {
    // The hoarded brass crank beside him.
    ctx.strokeStyle = '#e8b84b'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(x - 96, y + 8, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 84, y + 18); ctx.lineTo(x - 58, y + 34); ctx.stroke();
  }
}

export function paintJune(ctx, tale, t) {
  const x = tale.x;
  const y = 560;
  const step = tale.moving ? Math.sin(tale.stride) : 0;
  const bob = tale.moving ? Math.abs(Math.sin(tale.stride)) * 5 : Math.sin(t * 1.7) * 1.5;
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath(); ctx.ellipse(x, y + 8, 42, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(tale.facing, 1);
  // Boots and legs.
  ctx.strokeStyle = '#22335c'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-8, -66); ctx.lineTo(-10 + step * 20, -10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(12, -66); ctx.lineTo(14 - step * 20, -10); ctx.stroke();
  ctx.fillStyle = '#c4453c';
  ctx.beginPath(); ctx.ellipse(-6 + step * 20, -5, 16, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(18 - step * 20, -5, 16, 8, 0, 0, Math.PI * 2); ctx.fill();
  // Yellow oilskin coat.
  const hem = tale.moving ? Math.sin(tale.stride) * 6 : 0;
  ctx.fillStyle = '#f2b705';
  ctx.beginPath();
  ctx.moveTo(-27, -162); ctx.quadraticCurveTo(30, -170, 35, -154);
  ctx.lineTo(44 + hem, -52); ctx.quadraticCurveTo(0, -38, -42 - hem, -52);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d99e06';
  ctx.beginPath(); ctx.moveTo(4, -164); ctx.lineTo(35, -154); ctx.lineTo(44 + hem, -52); ctx.lineTo(8, -44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#22335c';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(9, -132 + i * 26, 4.2, 0, Math.PI * 2); ctx.fill(); }
  // Arm holding the hand lantern out front.
  ctx.strokeStyle = '#f2b705'; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(24, -146); ctx.quadraticCurveTo(54, -124, 60, -98 + step * 7); ctx.stroke();
  ctx.fillStyle = '#e8b08a';
  ctx.beginPath(); ctx.arc(61, -96 + step * 7, 9, 0, Math.PI * 2); ctx.fill();
  const lx = 66;
  const ly = -72 + step * 7 + Math.sin(t * 2.4) * 2;
  ctx.strokeStyle = '#2e2430'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(61, -96 + step * 7); ctx.lineTo(lx, ly - 18); ctx.stroke();
  ctx.fillStyle = '#2e2430';
  rr(ctx, lx - 13, ly - 18, 26, 34, 5); ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  rr(ctx, lx - 8, ly - 12, 16, 22, 4); ctx.fill();
  halo(ctx, lx, ly, 66, 'rgba(255,220,140,0.35)');
  ctx.strokeStyle = '#d99e06'; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(-22, -144); ctx.quadraticCurveTo(-44, -116, -40, -90 - step * 7); ctx.stroke();
  ctx.fillStyle = '#e8b08a';
  ctx.beginPath(); ctx.arc(-40, -88 - step * 7, 9, 0, Math.PI * 2); ctx.fill();
  // Head, sou'wester hat, braid.
  ctx.strokeStyle = '#5a3423'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(-20, -196); ctx.quadraticCurveTo(-38, -160, -30, -128); ctx.stroke();
  ctx.fillStyle = '#e8b08a';
  ctx.beginPath(); ctx.arc(4, -198, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2b705';
  ctx.beginPath(); ctx.ellipse(2, -218, 40, 11, -0.06, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(2, -220, 24, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1c2430';
  ctx.beginPath(); ctx.arc(16, -198, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a4a34'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(14, -186, 8, 0.25, 1.5); ctx.stroke();
  ctx.fillStyle = 'rgba(232,122,90,0.55)';
  ctx.beginPath(); ctx.arc(22, -188, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function paintSparkles(ctx, t, hover) {
  const spots = [[1105, 128], [404, 320], [646, 470], [154, 400], [862, 372], [522, 238]];
  spots.forEach(([x, y], i) => {
    const a = 0.35 + 0.3 * Math.sin(t * 2.8 + i * 1.9);
    ctx.fillStyle = 'rgba(255,240,190,' + a.toFixed(3) + ')';
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.9 + i);
    ctx.fillRect(-1.6, -9, 3.2, 18); ctx.fillRect(-9, -1.6, 18, 3.2);
    ctx.restore();
  });
  if (hover) {
    ctx.strokeStyle = 'rgba(255,240,190,0.92)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    rr(ctx, hover.x, hover.y, hover.w, hover.h, 16); ctx.stroke();
    ctx.setLineDash([]);
  }
}
