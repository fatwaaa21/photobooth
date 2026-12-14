/* =========================================================
   SNAPBOOTH - frames.js
   Kumpulan frame + stiker lucu. Semua digambar dengan kode
   (tanpa file gambar), jadi hasilnya tajam dan konsisten di
   semua laptop. Letakkan SEBELUM app.js di index.html.
   ========================================================= */
(() => {
  'use strict';
  const TAU = Math.PI * 2;

  /* angka acak yang hasilnya selalu sama (supaya taburan tidak berubah-ubah) */
  const rng = (seed) => {
    let s = seed >>> 0;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  };

  /* =====================  BENTUK-BENTUK LUCU  ===================== */
  const S = {
    dot(c, x, y, r, col){ c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); },

    heart(c, x, y, s, col){
      c.fillStyle = col; c.beginPath();
      c.moveTo(x, y + s * .9);
      c.bezierCurveTo(x - s * 1.5, y - s * .1, x - s * .7, y - s * 1.05, x, y - s * .35);
      c.bezierCurveTo(x + s * .7, y - s * 1.05, x + s * 1.5, y - s * .1, x, y + s * .9);
      c.fill();
    },

    star(c, x, y, s, col, rot = 0){
      c.fillStyle = col; c.strokeStyle = col; c.lineJoin = 'round'; c.lineWidth = s * .22;
      c.beginPath();
      for(let i = 0; i < 10; i++){
        const r = i % 2 ? s * .48 : s, a = rot - Math.PI / 2 + i * Math.PI / 5;
        c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      c.closePath(); c.fill(); c.stroke();
    },

    sparkle(c, x, y, s, col){
      c.fillStyle = col; c.beginPath();
      c.moveTo(x, y - s);
      c.quadraticCurveTo(x + s * .12, y - s * .12, x + s, y);
      c.quadraticCurveTo(x + s * .12, y + s * .12, x, y + s);
      c.quadraticCurveTo(x - s * .12, y + s * .12, x - s, y);
      c.quadraticCurveTo(x - s * .12, y - s * .12, x, y - s);
      c.fill();
    },

    flower(c, x, y, s, col, center = '#ffd45e'){
      for(let i = 0; i < 5; i++){
        const a = i / 5 * TAU - Math.PI / 2;
        S.dot(c, x + Math.cos(a) * s * .5, y + Math.sin(a) * s * .5, s * .42, col);
      }
      S.dot(c, x, y, s * .34, center);
    },

    petal(c, x, y, s, col, rot = 0){
      c.fillStyle = col; c.beginPath(); c.ellipse(x, y, s * .45, s, rot, 0, TAU); c.fill();
    },

    leaf(c, x, y, s, col, rot = 0){
      c.fillStyle = col; c.beginPath(); c.ellipse(x, y, s * .38, s * .85, rot, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = s * .07; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(x - Math.sin(rot) * s * .6, y + Math.cos(rot) * s * .6);
      c.lineTo(x + Math.sin(rot) * s * .6, y - Math.cos(rot) * s * .6);
      c.stroke();
    },

    cloud(c, x, y, s, col){
      S.dot(c, x - s * .5, y + s * .1, s * .42, col);
      S.dot(c, x + s * .05, y - s * .15, s * .6, col);
      S.dot(c, x + s * .6, y + s * .12, s * .4, col);
      c.fillStyle = col; c.beginPath(); c.roundRect(x - s * .92, y + s * .1, s * 1.95, s * .45, s * .22); c.fill();
    },

    moon(c, x, y, s, col){
      c.save();
      c.beginPath(); c.rect(x - s * 3, y - s * 3, s * 6, s * 6);
      c.moveTo(x + s * .45 + s * .82, y - s * .15);
      c.arc(x + s * .45, y - s * .15, s * .82, 0, TAU);
      c.clip('evenodd');
      S.dot(c, x, y, s, col);
      c.restore();
    },

    sun(c, x, y, s, col){
      c.strokeStyle = col; c.lineWidth = s * .16; c.lineCap = 'round';
      for(let i = 0; i < 10; i++){
        const a = i / 10 * TAU;
        c.beginPath();
        c.moveTo(x + Math.cos(a) * s * .75, y + Math.sin(a) * s * .75);
        c.lineTo(x + Math.cos(a) * s * 1.02, y + Math.sin(a) * s * 1.02);
        c.stroke();
      }
      c.lineCap = 'butt';
      S.dot(c, x, y, s * .55, col);
      S.dot(c, x - s * .2, y - s * .06, s * .06, '#a65b00');
      S.dot(c, x + s * .2, y - s * .06, s * .06, '#a65b00');
      c.strokeStyle = '#a65b00'; c.lineWidth = s * .06; c.lineCap = 'round';
      c.beginPath(); c.arc(x, y + s * .06, s * .2, .15 * Math.PI, .85 * Math.PI); c.stroke(); c.lineCap = 'butt';
    },

    smile(c, x, y, s){
      S.dot(c, x, y, s, '#ffd43b');
      S.dot(c, x - s * .33, y - s * .15, s * .1, '#6b4a00');
      S.dot(c, x + s * .33, y - s * .15, s * .1, '#6b4a00');
      S.dot(c, x - s * .55, y + s * .2, s * .15, 'rgba(255,130,130,.55)');
      S.dot(c, x + s * .55, y + s * .2, s * .15, 'rgba(255,130,130,.55)');
      c.strokeStyle = '#6b4a00'; c.lineWidth = s * .09; c.lineCap = 'round';
      c.beginPath(); c.arc(x, y + s * .05, s * .42, .15 * Math.PI, .85 * Math.PI); c.stroke(); c.lineCap = 'butt';
    },

    paw(c, x, y, s, col){
      c.fillStyle = col; c.beginPath(); c.ellipse(x, y + s * .28, s * .5, s * .42, 0, 0, TAU); c.fill();
      S.dot(c, x - s * .62, y - s * .08, s * .2, col); S.dot(c, x - s * .24, y - s * .5, s * .2, col);
      S.dot(c, x + s * .24, y - s * .5, s * .2, col); S.dot(c, x + s * .62, y - s * .08, s * .2, col);
    },

    bear(c, x, y, s, col = '#c68e5f'){
      S.dot(c, x - s * .75, y - s * .7, s * .34, col); S.dot(c, x + s * .75, y - s * .7, s * .34, col);
      S.dot(c, x - s * .75, y - s * .7, s * .17, '#f3b8a8'); S.dot(c, x + s * .75, y - s * .7, s * .17, '#f3b8a8');
      S.dot(c, x, y, s, col);
      S.dot(c, x, y + s * .3, s * .42, '#f6dcc3');
      S.dot(c, x - s * .38, y - s * .12, s * .1, '#3b2416'); S.dot(c, x + s * .38, y - s * .12, s * .1, '#3b2416');
      S.dot(c, x - s * .62, y + s * .12, s * .14, 'rgba(255,120,120,.4)'); S.dot(c, x + s * .62, y + s * .12, s * .14, 'rgba(255,120,120,.4)');
      c.fillStyle = '#3b2416'; c.beginPath(); c.ellipse(x, y + s * .17, s * .14, s * .1, 0, 0, TAU); c.fill();
      c.strokeStyle = '#3b2416'; c.lineWidth = s * .06; c.lineCap = 'round';
      c.beginPath(); c.arc(x - s * .1, y + s * .3, s * .1, 0, Math.PI); c.stroke();
      c.beginPath(); c.arc(x + s * .1, y + s * .3, s * .1, 0, Math.PI); c.stroke(); c.lineCap = 'butt';
    },

    cat(c, x, y, s, col = '#ffffff', line = '#6b5a8e'){
      c.fillStyle = col; c.strokeStyle = line; c.lineWidth = s * .08; c.lineJoin = 'round';
      [-1, 1].forEach(d => {
        c.beginPath();
        c.moveTo(x + d * s * .9, y - s * .15);
        c.lineTo(x + d * s * .75, y - s * 1.02);
        c.lineTo(x + d * s * .2, y - s * .65);
        c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#ffc2d6'; c.beginPath();
        c.moveTo(x + d * s * .72, y - s * .35); c.lineTo(x + d * s * .66, y - s * .8); c.lineTo(x + d * s * .36, y - s * .58);
        c.closePath(); c.fill(); c.fillStyle = col;
      });
      c.beginPath(); c.ellipse(x, y + s * .05, s * .98, s * .8, 0, 0, TAU); c.fill(); c.stroke();
      S.dot(c, x - s * .36, y, s * .1, line); S.dot(c, x + s * .36, y, s * .1, line);
      S.dot(c, x - s * .6, y + s * .25, s * .13, 'rgba(255,130,160,.45)'); S.dot(c, x + s * .6, y + s * .25, s * .13, 'rgba(255,130,160,.45)');
      S.dot(c, x, y + s * .2, s * .09, '#ff8fab');
      c.lineCap = 'round'; c.lineWidth = s * .05;
      c.beginPath(); c.arc(x - s * .09, y + s * .27, s * .09, 0, Math.PI); c.stroke();
      c.beginPath(); c.arc(x + s * .09, y + s * .27, s * .09, 0, Math.PI); c.stroke();
      [-1, 1].forEach(d => [-.08, .12].forEach(o => {
        c.beginPath(); c.moveTo(x + d * s * .72, y + s * (.12 + o)); c.lineTo(x + d * s * 1.15, y + s * (.05 + o * 2)); c.stroke();
      }));
      c.lineCap = 'butt';
    },

    bow(c, x, y, s, col){
      c.fillStyle = col; c.strokeStyle = col; c.lineJoin = 'round'; c.lineWidth = s * .18;
      [-1, 1].forEach(d => {
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + d * s, y - s * .55); c.lineTo(x + d * s, y + s * .55); c.closePath(); c.fill(); c.stroke();
      });
      S.dot(c, x, y, s * .3, col);
      S.dot(c, x - s * .08, y - s * .08, s * .1, 'rgba(255,255,255,.5)');
    },

    strawberry(c, x, y, s){
      c.fillStyle = '#ee4b5e'; c.beginPath();
      c.moveTo(x - s * .85, y - s * .45);
      c.quadraticCurveTo(x, y - s * .85, x + s * .85, y - s * .45);
      c.bezierCurveTo(x + s * .95, y + s * .2, x + s * .35, y + s * .9, x, y + s);
      c.bezierCurveTo(x - s * .35, y + s * .9, x - s * .95, y + s * .2, x - s * .85, y - s * .45);
      c.fill();
      c.fillStyle = '#ffe08a';
      [[-.4, -.1], [.1, -.25], [.5, -.05], [-.2, .25], [.3, .3], [0, .62]].forEach(p => {
        c.beginPath(); c.ellipse(x + p[0] * s, y + p[1] * s, s * .05, s * .08, 0, 0, TAU); c.fill();
      });
      c.fillStyle = '#5cb85c';
      [-1, 0, 1].forEach(k => { c.beginPath(); c.ellipse(x + k * s * .34, y - s * .62, s * .3, s * .13, k * .55, 0, TAU); c.fill(); });
    },

    bubble(c, x, y, s){
      c.fillStyle = 'rgba(255,255,255,.28)'; c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = s * .14;
      c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); c.stroke();
      S.dot(c, x - s * .35, y - s * .35, s * .18, 'rgba(255,255,255,.95)');
    },

    fish(c, x, y, s, col){
      c.fillStyle = col;
      c.beginPath(); c.moveTo(x + s * .7, y); c.lineTo(x + s * 1.3, y - s * .45); c.lineTo(x + s * 1.3, y + s * .45); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(x, y, s, s * .62, 0, 0, TAU); c.fill();
      S.dot(c, x - s * .5, y - s * .1, s * .12, '#fff'); S.dot(c, x - s * .52, y - s * .1, s * .06, '#234');
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = s * .08;
      c.beginPath(); c.arc(x + s * .15, y, s * .45, -.9, .9); c.stroke();
    },

    rainbow(c, x, y, s){
      const cols = ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#74c0fc', '#b197fc'];
      c.lineWidth = s * .15; c.lineCap = 'butt';
      cols.forEach((col, i) => {
        c.strokeStyle = col; c.beginPath(); c.arc(x, y, s * (1 - i * .135), Math.PI, 0); c.stroke();
      });
    },

    flag(c, x, y, w, h, col, edge){
      c.fillStyle = col; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x, y + h); c.closePath(); c.fill();
      if(edge){ c.strokeStyle = edge; c.lineWidth = 2; c.lineJoin = 'round'; c.stroke(); }
    },

    confetti(c, x, y, s, col, kind, rot){
      c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col; c.strokeStyle = col;
      if(kind === 0) c.fillRect(-s, -s * .4, s * 2, s * .8);
      else if(kind === 1) S.dot(c, 0, 0, s * .6, col);
      else{
        c.lineWidth = s * .35; c.lineCap = 'round'; c.beginPath(); c.moveTo(-s * 1.2, 0);
        c.quadraticCurveTo(-s * .6, -s, 0, 0); c.quadraticCurveTo(s * .6, s, s * 1.2, 0); c.stroke();
      }
      c.restore();
    }
  };

  /* =====================  PEMBANTU LAYOUT  ===================== */
  // Taburan di tepi kanvas. fn(x, y, urutan)
  function ring(W, H, inset, step, fn){
    let i = 0;
    for(let x = inset + step * .5; x <= W - inset; x += step){ fn(x, inset, i++); fn(x, H - inset, i++); }
    for(let y = inset + step * 1.2; y < H - inset - step * .6; y += step){ fn(inset, y, i++); fn(W - inset, y, i++); }
  }
  // Pola berulang di seluruh kanvas
  function tile(W, H, sx, sy, fn){
    for(let y = sy / 2, r = 0; y < H + sy; y += sy, r++)
      for(let x = (r % 2) * sx / 2 + sx / 2; x < W + sx; x += sx) fn(x, y, r);
  }
  // Empat sudut area foto (stiker menempel di pojok foto)
  function corners(g, fn){
    const o = 4;
    fn(g.x0 - o, g.y0 - o, 0); fn(g.x1 + o, g.y0 - o, 1);
    fn(g.x0 - o, g.y1 + o, 2); fn(g.x1 + o, g.y1 + o, 3);
  }
  // Barisan stiker di ruang antara foto terakhir dan caption
  function row(g, n, fn){
    const gy = (g.y1 + 10 + g.footerY - 58) / 2;
    const step = g.vertical ? 62 : 84;
    for(let k = 0; k < n; k++) fn(g.W / 2 + (k - (n - 1) / 2) * step, gy, k);
  }
  const pick = (arr, i) => arr[((i % arr.length) + arr.length) % arr.length];
  const grad = (c, H, a, b) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); return g; };

  /* =====================  DAFTAR FRAME  ===================== */
  const F = {};
  const order = [];
  function add(key, label, def){
    const back = def.back || (() => {});
    const front = def.front;
    F[key] = Object.assign({}, def, {
      key, label,
      back(c, W, H){ c.save(); back(c, W, H); c.restore(); },
      front: front ? (c, g) => {
        c.save(); c.shadowColor = 'rgba(0,0,0,.22)'; c.shadowBlur = 7; c.shadowOffsetY = 3;
        front(c, g); c.restore();
      } : null
    });
    order.push(key);
  }

  /* ---- Frame dasar ---- */
  add('white', 'Putih polos', { bg: '#ffffff', ink: '#28251f', accent: '#827b70', panel: false });

  add('film', 'Roll film hitam', {
    bg: '#161616', ink: '#ffffff', accent: '#d8b66a', panel: false,
    back(c, W, H){
      c.fillStyle = '#f4f1ea';
      for(let y = 20; y < H - 30; y += 62){ c.fillRect(14, y, 24, 34); c.fillRect(W - 38, y, 24, 34); }
    }
  });

  add('dots', 'Polkadot', {
    bg: '#fff6dc', ink: '#5a4326', accent: '#b9792f', panel: '#fff6dc',
    back(c, W, H){ tile(W, H, 48, 48, (x, y) => S.dot(c, x, y, 8, '#f2c66d')); }
  });

  add('hearts', 'Love pink', {
    bg: '#ffe3ec', ink: '#8a2f52', accent: '#d6537f', panel: '#ffe3ec',
    back(c, W, H){ tile(W, H, 56, 56, (x, y, r) => S.heart(c, x, y, 11, r % 2 ? '#f49ab8' : '#f7b4c9')); }
  });

  add('gingham', 'Kotak-kotak biru', {
    bg: '#f4f9ff', ink: '#23466b', accent: '#4a7db3', panel: '#f4f9ff',
    back(c, W, H){
      c.fillStyle = 'rgba(90,145,205,.22)';
      for(let x = 0; x < W; x += 60) c.fillRect(x, 0, 30, H);
      for(let y = 0; y < H; y += 60) c.fillRect(0, y, W, 30);
    }
  });

  /* ---- Frame baru ---- */
  add('clouds', 'Langit pastel', {
    bg: '#d7ecff', ink: '#3b5b86', accent: '#6f93c7', panel: 'rgba(255,255,255,.92)',
    back(c, W, H){
      c.fillStyle = grad(c, H, '#bfe3ff', '#fde8ff'); c.fillRect(0, 0, W, H);
      const r = rng(7);
      for(let i = 0; i < W * H / 24000; i++) S.sparkle(c, r() * W, r() * H, 5 + r() * 6, 'rgba(255,255,255,.95)');
      ring(W, H, 28, 64, (x, y, i) => i % 2 ? S.cloud(c, x, y, 13, '#fff') : S.star(c, x, y, 11, '#ffe27a', i * .3));
    },
    front(c, g){
      corners(g, (x, y) => S.cloud(c, x, y, 25, '#fff'));
      row(g, 5, (x, y, k) => k === 2 ? S.rainbow(c, x, y + 14, 26) : k % 2 ? S.star(c, x, y, 15, '#ffe27a', .2) : S.sparkle(c, x, y, 17, '#fff'));
    }
  });

  add('bear', 'Teddy bear', {
    bg: '#ffe9dc', ink: '#6b4228', accent: '#c47f4f', panel: '#fff6ee',
    back(c, W, H){
      tile(W, H, 56, 56, (x, y) => S.dot(c, x, y, 6, '#ffd9c2'));
      ring(W, H, 28, 62, (x, y, i) => i % 3 === 0 ? S.paw(c, x, y, 11, '#e3a77b') : S.heart(c, x, y, 11, '#f4a6a6'));
    },
    front(c, g){
      corners(g, (x, y) => S.bear(c, x, y, 24));
      row(g, 5, (x, y, k) => k === 2 ? S.bear(c, x, y, 20, '#d9a273') : S.heart(c, x, y, 14, k % 2 ? '#f4a6a6' : '#ff8fa3'));
    }
  });

  add('kitty', 'Kucing lucu', {
    bg: '#efe9ff', ink: '#4e3f7a', accent: '#9a86d6', panel: '#fbf9ff',
    back(c, W, H){
      tile(W, H, 56, 56, (x, y) => S.dot(c, x, y, 5, '#ddd2ff'));
      ring(W, H, 28, 62, (x, y, i) => i % 2 ? S.paw(c, x, y, 11, '#b7a5ee') : S.heart(c, x, y, 11, '#ffb3d1'));
    },
    front(c, g){
      corners(g, (x, y) => S.cat(c, x, y, 24));
      row(g, 5, (x, y, k) => k === 2 ? S.cat(c, x, y, 20, '#ffe1c4', '#8a6a4f') : S.paw(c, x, y, 14, k % 2 ? '#b7a5ee' : '#ffb3d1'));
    }
  });

  add('garden', 'Taman bunga', {
    bg: '#e6f5da', ink: '#2f5a34', accent: '#6fae5c', panel: '#f8fff3',
    back(c, W, H){
      c.fillStyle = grad(c, H, '#eefbe3', '#d4efc3'); c.fillRect(0, 0, W, H);
      tile(W, H, 60, 60, (x, y) => S.dot(c, x, y, 4, 'rgba(255,255,255,.75)'));
      const cols = ['#ff9ebb', '#ffd166', '#ffffff', '#c3a6ff'];
      ring(W, H, 28, 62, (x, y, i) => i % 3 === 0 ? S.leaf(c, x, y, 13, '#7cc66b', i * .8) : S.flower(c, x, y, 13, pick(cols, i)));
    },
    front(c, g){
      const cols = ['#ff9ebb', '#ffd166', '#c3a6ff', '#ff9ebb'];
      corners(g, (x, y, k) => S.flower(c, x, y, 27, cols[k]));
      row(g, 5, (x, y, k) => k === 2 ? S.flower(c, x, y, 19, '#ff9ebb') : S.leaf(c, x, y, 15, '#7cc66b', k < 2 ? -.7 : .7));
    }
  });

  add('rainbow', 'Pelangi', {
    bg: '#fffaf0', ink: '#6a4a8c', accent: '#ff8fab', panel: '#ffffff',
    back(c, W, H){
      const cols = ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#74c0fc', '#b197fc'];
      c.lineWidth = 5;
      cols.forEach((col, i) => { c.strokeStyle = col; c.strokeRect(5 + i * 5, 5 + i * 5, W - 10 - i * 10, H - 10 - i * 10); });
      ring(W, H, 45, 52, (x, y, i) => { if(y > 50 && y < H - 50 || y > H - 60) S.dot(c, x, y, 6, pick(cols, i)); });
    },
    front(c, g){
      const cols = ['#ff6b6b', '#ffa94d', '#69db7c', '#74c0fc', '#b197fc'];
      corners(g, (x, y, k) => k < 2 ? S.cloud(c, x, y, 24, '#e6f3ff') : S.rainbow(c, x, y + 10, 26));
      row(g, 5, (x, y, k) => k === 2 ? S.star(c, x, y, 17, '#ffe066') : S.heart(c, x, y, 14, cols[k]));
    }
  });

  add('night', 'Malam berbintang', {
    bg: '#222a5e', ink: '#fff1c7', accent: '#ffd86b', panel: 'rgba(24,28,72,.92)',
    back(c, W, H){
      c.fillStyle = grad(c, H, '#1b2250', '#3d2f70'); c.fillRect(0, 0, W, H);
      const r = rng(11);
      for(let i = 0; i < W * H / 7000; i++) S.dot(c, r() * W, r() * H, .8 + r() * 1.6, 'rgba(255,255,255,' + (.5 + r() * .5) + ')');
      for(let i = 0; i < W * H / 60000; i++) S.sparkle(c, r() * W, r() * H, 6 + r() * 6, '#fff3b0');
      ring(W, H, 28, 62, (x, y, i) => i % 2 ? S.sparkle(c, x, y, 13, '#ffe27a') : S.star(c, x, y, 10, '#fff', i * .4));
    },
    front(c, g){
      corners(g, (x, y, k) => k === 1 ? S.moon(c, x, y, 26, '#ffe9a8') : S.star(c, x, y, 22, '#ffe27a', k));
      row(g, 5, (x, y, k) => k === 2 ? S.moon(c, x, y, 18, '#ffe9a8') : k % 2 ? S.sparkle(c, x, y, 16, '#fff3b0') : S.star(c, x, y, 13, '#ffe27a'));
    }
  });

  add('sunny', 'Hari cerah', {
    bg: '#ffeaa0', ink: '#7a4a00', accent: '#f29c1f', panel: '#fffbe6',
    back(c, W, H){
      c.fillStyle = grad(c, H, '#fff3b8', '#ffd97a'); c.fillRect(0, 0, W, H);
      tile(W, H, 60, 60, (x, y) => S.sparkle(c, x, y, 6, 'rgba(255,255,255,.7)'));
      ring(W, H, 28, 62, (x, y, i) => i % 3 === 0 ? S.sun(c, x, y, 13, '#ffb52e') : S.sparkle(c, x, y, 12, '#fff'));
    },
    front(c, g){
      corners(g, (x, y, k) => k === 0 || k === 3 ? S.sun(c, x, y, 28, '#ffb52e') : S.smile(c, x, y, 20));
      row(g, 5, (x, y, k) => k === 2 ? S.smile(c, x, y, 19) : k % 2 ? S.flower(c, x, y, 14, '#ff9ebb') : S.sparkle(c, x, y, 16, '#fff'));
    }
  });

  add('strawberry', 'Stroberi', {
    bg: '#ffeef0', ink: '#8c1f2f', accent: '#e0475b', panel: '#fff8f8',
    back(c, W, H){
      c.fillStyle = 'rgba(224,71,91,.13)';
      for(let x = 0; x < W; x += 50) c.fillRect(x, 0, 25, H);
      for(let y = 0; y < H; y += 50) c.fillRect(0, y, W, 25);
      ring(W, H, 28, 62, (x, y, i) => i % 2 ? S.heart(c, x, y, 10, '#ff8fa3') : S.strawberry(c, x, y, 13));
    },
    front(c, g){
      corners(g, (x, y) => S.strawberry(c, x, y, 24));
      row(g, 5, (x, y, k) => k === 2 ? S.strawberry(c, x, y, 20) : S.heart(c, x, y, 14, k % 2 ? '#e0475b' : '#ff8fa3'));
    }
  });

  add('confetti', 'Confetti party', {
    bg: '#ffffff', ink: '#2d2d3a', accent: '#ff5d8f', panel: '#ffffff',
    back(c, W, H){
      const cols = ['#ff6b9d', '#ffd166', '#4cc9f0', '#7bd88f', '#b197fc', '#ff9f6b'];
      const r = rng(21);
      const bit = (x, y) => S.confetti(c, x, y, 5 + r() * 5, pick(cols, Math.floor(r() * 6)), Math.floor(r() * 3), r() * TAU);
      for(let i = 0; i < W * H / 9000; i++) bit(r() * W, r() * H);
      ring(W, H, 30, 26, (x, y) => bit(x + (r() - .5) * 24, y + (r() - .5) * 24));
    },
    front(c, g){
      const cols = ['#ff6b9d', '#ffd166', '#4cc9f0', '#7bd88f', '#b197fc'];
      corners(g, (x, y, k) => S.sparkle(c, x, y, 26, cols[k]));
      row(g, 5, (x, y, k) => k % 2 ? S.sparkle(c, x, y, 16, cols[k]) : S.star(c, x, y, 14, cols[k], k));
    }
  });

  add('sakura', 'Sakura', {
    bg: '#fff0f5', ink: '#7a3550', accent: '#e68ab0', panel: '#fffafc',
    back(c, W, H){
      c.fillStyle = grad(c, H, '#fffafc', '#ffe3ee'); c.fillRect(0, 0, W, H);
      const r = rng(5);
      for(let i = 0; i < W * H / 12000; i++) S.petal(c, r() * W, r() * H, 6 + r() * 5, 'rgba(255,183,207,.75)', r() * TAU);
      ring(W, H, 28, 62, (x, y, i) => i % 2 ? S.flower(c, x, y, 13, '#ffb7cf', '#ff8fb3') : S.petal(c, x, y, 12, '#ffc2d6', i));
    },
    front(c, g){
      corners(g, (x, y) => S.flower(c, x, y, 27, '#ffb7cf', '#ff8fb3'));
      row(g, 5, (x, y, k) => k === 2 ? S.flower(c, x, y, 19, '#ffb7cf', '#ff8fb3') : S.petal(c, x, y, 15, '#f59fbd', k < 2 ? -.6 : .6));
    }
  });

  add('ocean', 'Laut', {
    bg: '#bfe9fb', ink: '#13506e', accent: '#2e8fbf', panel: 'rgba(255,255,255,.9)',
    back(c, W, H){
      c.fillStyle = grad(c, H, '#d8f3ff', '#7fcdf0'); c.fillRect(0, 0, W, H);
      [['rgba(255,255,255,.28)', 0], ['rgba(255,255,255,.35)', 1], ['rgba(46,143,191,.25)', 2]].forEach(([col, n]) => {
        c.fillStyle = col; c.beginPath(); c.moveTo(0, H);
        for(let x = 0; x <= W; x += 10) c.lineTo(x, H - 70 + n * 14 + Math.sin(x / 55 + n * 1.7) * 9);
        c.lineTo(W, H); c.closePath(); c.fill();
      });
      ring(W, H, 28, 62, (x, y, i) => i % 3 === 0 ? S.fish(c, x - 6, y, 11, pick(['#ff9f5a', '#ffd166', '#ff8fab'], i)) : i % 3 === 1 ? S.bubble(c, x, y, 10) : S.star(c, x, y, 11, '#ff9f5a', i));
    },
    front(c, g){
      corners(g, (x, y, k) => k % 2 ? S.bubble(c, x, y, 20) : S.star(c, x, y, 24, '#ff9f5a', k));
      row(g, 5, (x, y, k) => k === 2 ? S.fish(c, x - 8, y, 19, '#ff9f5a') : S.bubble(c, x, y, k % 2 ? 11 : 15));
    }
  });

  add('merdeka', 'Merdeka 17an', {
    bg: '#fff4f4', ink: '#b3121f', accent: '#d62839', panel: '#ffffff',
    back(c, W, H){
      const R = '#d62839';
      const bunting = (y0, dir) => {
        c.strokeStyle = '#8a8a8a'; c.lineWidth = 2; c.beginPath();
        for(let x = 0; x <= W; x += 8){ const y = y0 + Math.sin(x / W * Math.PI) * 12 * dir; x ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.stroke();
        for(let x = 22, i = 0; x < W - 10; x += 36, i++){
          const y = y0 + Math.sin(x / W * Math.PI) * 12 * dir;
          S.flag(c, x, y, 30, 22, i % 2 ? '#ffffff' : R, R);
        }
      };
      bunting(6, 1);
      bunting(H - 34, -1);
      ring(W, H, 28, 62, (x, y, i) => { if(y > 60 && y < H - 60) i % 2 ? S.star(c, x, y, 12, R) : S.sparkle(c, x, y, 12, '#f08a96'); });
    },
    front(c, g){
      corners(g, (x, y) => S.star(c, x, y, 25, '#d62839'));
      row(g, 5, (x, y, k) => k === 2 ? S.star(c, x, y, 19, '#d62839') : k % 2 ? S.heart(c, x, y, 14, '#d62839') : S.sparkle(c, x, y, 16, '#f08a96'));
    }
  });

  /* =====================  API UNTUK app.js  ===================== */
  window.SnapFrames = {
    list: () => order.map(k => ({ key: k, label: F[k].label })),
    get: (key) => F[key] || null,
    fillSelect(select){
      if(!select) return;
      const old = select.value;
      select.innerHTML = '';
      const first = document.createElement('option');
      first.value = 'theme'; first.textContent = 'Sesuai tema'; select.append(first);
      order.forEach(k => {
        const o = document.createElement('option');
        o.value = k; o.textContent = F[k].label; select.append(o);
      });
      select.value = F[old] ? old : 'theme';
    }
  };
  window.SnapFrames.fillSelect(document.getElementById('frameSelect'));
})();