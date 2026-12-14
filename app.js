(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const screens = ['homeScreen','cameraScreen','resultScreen'];
  const themes = {
    retro:{label:'RETRO VINTAGE',bg:'#f4ead7',ink:'#594735',accent:'#9b7655',filter:'sepia(.22) saturate(.82) contrast(1.04)'},
    pastel:{label:'PASTEL AESTHETIC',bg:'#fff0f5',ink:'#704c60',accent:'#d995b4',filter:'saturate(.86) brightness(1.06)'},
    modern:{label:'MODERN MINIMALIST',bg:'#f1f1ef',ink:'#292929',accent:'#555555',filter:'grayscale(.88) contrast(1.08)'},
    scrap:{label:'SCRAPBOOK',bg:'#f5eafa',ink:'#5b456a',accent:'#a783c2',filter:'saturate(1.12)'}
  };
  const frames = {
    white:{bg:'#ffffff',ink:'#28251f',accent:'#827b70'},
    film:{bg:'#161616',ink:'#ffffff',accent:'#d8b66a'},
    dots:{bg:'#fff6dc',ink:'#5a4326',accent:'#b9792f'},
    hearts:{bg:'#ffe3ec',ink:'#8a2f52',accent:'#d6537f'},
    gingham:{bg:'#f4f9ff',ink:'#23466b',accent:'#4a7db3'}
  };
  const filters = {
    none:'none',
    mono:'grayscale(1)',
    warm:'sepia(.35) saturate(1.15)',
    vintage:'sepia(.6) contrast(.92) brightness(1.05)',
    bright:'brightness(1.15) saturate(1.2)',
    cool:'hue-rotate(12deg) saturate(.85) brightness(1.04)',
    drama:'contrast(1.35) saturate(1.1) brightness(.95)',
    soft:'brightness(1.1) contrast(.9) saturate(.9)'
  };

  let selectedTheme = 'retro';
  let stream = null;
  let photos = [];
  let busy = false;
  let retakeIndex = null;      // null = sesi penuh, angka = ulang satu foto
  let currentScreen = 'homeScreen';
  let kiosk = false;
  let wakeLock = null;
  let idleTimer = null;
  let afterDownloadTimer = null;
  let toastTimer = null;

  const photoCount = () => Number($('countSelect').value);
  const timerSeconds = () => Number($('timerSelect').value);
  const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const today = new Date();
  $('dateInput').value = [today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');

  /* ---------- UI helpers ---------- */
  function showScreen(id){
    currentScreen = id;
    screens.forEach(s => $(s).classList.toggle('active', s === id));
    window.scrollTo({top:0,behavior:'smooth'});
    resetIdle();
  }
  function toast(message){
    const el = $('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3500);
  }
  function updateLabels(){
    const retaking = retakeIndex !== null;
    $('captureBtn').textContent = retaking ? `Retake Photo ${retakeIndex+1}  ✦` : `Take ${photoCount()} Photos  ✦`;
    $('backHomeBtn').textContent = retaking ? '← Batal' : '← Ganti tema';
  }
  function setBusy(value){
    busy = value;
    $('captureBtn').disabled = value || !stream;
    $('backHomeBtn').disabled = value;
    $('retryCameraBtn').disabled = value;
  }
  function syncLayoutWithCount(){
    const gridOption = $('layoutSelect').querySelector('option[value="grid"]');
    const three = photoCount() === 3;
    gridOption.disabled = three;
    if(three && $('layoutSelect').value === 'grid') $('layoutSelect').value = 'vertical';
    updateLabels();
  }

  /* ---------- Tema, filter, mirror ---------- */
  function setTheme(theme){
    selectedTheme = theme;
    document.querySelectorAll('.theme-card').forEach(card => card.classList.toggle('selected', card.dataset.theme === theme));
    $('selectedThemeLabel').textContent = themes[theme].label;
    updateVideoFilter();
  }
  function currentFilter(){
    const choice = $('cameraFilter').value;
    return choice === 'theme' ? themes[selectedTheme].filter : (filters[choice] || 'none');
  }
  function updateVideoFilter(){ $('video').style.filter = currentFilter(); }
  function applyMirror(){ $('video').classList.toggle('no-mirror', !$('mirrorToggle').checked); }

  document.querySelectorAll('.theme-card').forEach(card => card.addEventListener('click', () => setTheme(card.dataset.theme)));
  $('cameraFilter').addEventListener('change', updateVideoFilter);
  $('mirrorToggle').addEventListener('change', applyMirror);
  $('countSelect').addEventListener('change', syncLayoutWithCount);

  /* ---------- Kamera ---------- */
  async function startCamera(){
    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
      $('cameraStatus').textContent = 'Browser tidak mendukung kamera atau halaman bukan HTTPS.';
      $('cameraPlaceholder').style.display = 'grid';
      return;
    }
    $('cameraStatus').textContent = 'Meminta izin kamera…';
    try{
      if(stream) stream.getTracks().forEach(track => track.stop());
      stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280},height:{ideal:960}},audio:false});
      $('video').srcObject = stream;
      await $('video').play();
      $('cameraPlaceholder').style.display = 'none';
      $('captureBtn').disabled = busy;
      $('cameraStatus').textContent = '● Kamera aktif — siap berfoto!';
      updateVideoFilter();
    }catch(error){
      stream = null;
      $('cameraStatus').textContent = error.name === 'NotAllowedError' ? 'Izin kamera ditolak. Izinkan kamera di pengaturan browser.' : 'Kamera tidak dapat diakses. Periksa koneksi kamera.';
      $('cameraPlaceholder').style.display = 'grid';
      $('captureBtn').disabled = true;
    }
  }
  function stopCamera(){
    if(stream){ stream.getTracks().forEach(track => track.stop()); stream = null; }
    $('video').srcObject = null;
  }

  function takeSnapshot(){
    const video = $('video');
    const w = video.videoWidth, h = video.videoHeight;
    if(!w || !h) throw new Error('Video belum siap.');
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    if($('mirrorToggle').checked){ ctx.translate(w,0); ctx.scale(-1,1); }
    ctx.filter = currentFilter();
    ctx.drawImage(video,0,0,w,h);
    return c.toDataURL('image/jpeg',.92);
  }
  async function runCountdown(){
    const el = $('countdown');
    el.style.display = 'grid';
    for(let n = timerSeconds(); n >= 1; n--){
      el.textContent = n;
      await wait(1000);
    }
    el.textContent = '✦';
    await wait(250);
    el.style.display = 'none';
  }

  $('captureBtn').addEventListener('click', async () => {
    if(busy || !stream) return;
    setBusy(true);
    try{
      if(retakeIndex !== null){
        $('cameraStatus').textContent = `Bersiap mengulang foto ${retakeIndex+1}…`;
        await runCountdown();
        photos[retakeIndex] = takeSnapshot();
        retakeIndex = null;
      }else{
        const total = photoCount();
        const fresh = [];
        for(let i = 0; i < total; i++){
          $('cameraStatus').textContent = `Bersiap untuk foto ${i+1} dari ${total}…`;
          await runCountdown();
          fresh.push(takeSnapshot());
          $('cameraStatus').textContent = `Foto ${i+1} dari ${total} berhasil diambil`;
          await wait(650);
        }
        photos = fresh;
      }
      updateLabels();
      await renderPhoto();
      showScreen('resultScreen');
    }catch(e){
      alert('Gagal mengambil foto. Pastikan kamera aktif dan coba lagi.');
      $('countdown').style.display = 'none';
    }finally{
      setBusy(false);
    }
  });

  /* ---------- Navigasi ---------- */
  function resetSession(){
    clearTimeout(afterDownloadTimer);
    photos = [];
    retakeIndex = null;
    stopCamera();
    $('cameraPlaceholder').style.display = 'grid';
    $('captureBtn').disabled = true;
    $('cameraStatus').textContent = 'Menunggu akses kamera…';
    updateLabels();
    showScreen('homeScreen');
  }
  $('startBtn').addEventListener('click', () => {
    $('liveCaption').value = $('captionInput').value;
    photos = []; retakeIndex = null;
    updateLabels();
    showScreen('cameraScreen');
    startCamera();
  });
  $('retryCameraBtn').addEventListener('click', startCamera);
  $('backHomeBtn').addEventListener('click', () => {
    if(retakeIndex !== null){
      retakeIndex = null;
      updateLabels();
      showScreen('resultScreen');
    }else{
      resetSession();
    }
  });
  $('editBtn').addEventListener('click', () => {
    retakeIndex = null;
    updateLabels();
    showScreen('cameraScreen');
    $('cameraStatus').textContent = stream ? 'Kamera aktif — siap mencoba lagi!' : 'Menunggu akses kamera…';
    if(!stream) startCamera();
  });
  $('retakeBtn').addEventListener('click', () => $('editBtn').click());
  $('newSessionBtn').addEventListener('click', resetSession);

  function startRetake(index){
    retakeIndex = index;
    updateLabels();
    showScreen('cameraScreen');
    $('cameraStatus').textContent = `Siap mengulang foto ${index+1}`;
    if(!stream) startCamera();
  }
  function buildRetakeList(){
    const box = $('retakeList');
    box.innerHTML = '';
    photos.forEach((src, i) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'rt';
      const img = new Image(); img.src = src; img.alt = `Foto ${i+1}`;
      const label = document.createElement('span'); label.textContent = `Ulang ${i+1}`;
      button.append(img, label);
      button.addEventListener('click', () => startRetake(i));
      box.append(button);
    });
  }

  /* ---------- Render hasil ---------- */
  function loadImage(src){
    return new Promise((resolve,reject) => {
      const img = new Image(); img.onload = () => resolve(img); img.onerror = reject; img.src = src;
    });
  }
  function roundedRect(ctx,x,y,w,h,r,fill){
    ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fillStyle = fill; ctx.fill();
  }
  function cropImage(ctx,img,x,y,w,h){
    const scale = Math.max(w/img.width, h/img.height);
    const sw = w/scale, sh = h/scale;
    ctx.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,x,y,w,h);
  }
  function drawFrame(ctx,frame,W,H){
    if(frame === 'film'){
      ctx.fillStyle = '#f4f1ea';
      for(let y=20; y<H-30; y+=62){ ctx.fillRect(14,y,24,34); ctx.fillRect(W-38,y,24,34); }
    }else if(frame === 'dots'){
      ctx.fillStyle = '#f2c66d';
      for(let y=24,r=0; y<H; y+=48,r++) for(let x=24+(r%2)*24; x<W; x+=48){ ctx.beginPath(); ctx.arc(x,y,8,0,Math.PI*2); ctx.fill(); }
    }else if(frame === 'hearts'){
      ctx.fillStyle = '#f49ab8'; ctx.font = '30px sans-serif'; ctx.textAlign = 'center';
      for(let y=45,r=0; y<H; y+=70,r++) for(let x=28+(r%2)*35; x<W; x+=70) ctx.fillText('♥',x,y);
    }else if(frame === 'gingham'){
      ctx.fillStyle = 'rgba(90,145,205,.22)';
      for(let x=0; x<W; x+=60) ctx.fillRect(x,0,30,H);
      for(let y=0; y<H; y+=60) ctx.fillRect(0,y,W,30);
    }
  }
  function formatDate(value){
    if(!value) return '';
    return new Date(value+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
  }
  function loadFonts(){
    if(!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([
      document.fonts.load('700 39px "DM Sans"'),
      document.fonts.load('600 30px "DM Sans"'),
      document.fonts.load('italic 400 30px "DM Sans"'),
      document.fonts.load('400 23px "DM Sans"')
    ]).catch(() => {});
  }

  async function renderPhoto(){
    await loadFonts();
    const canvas = $('resultCanvas'), ctx = canvas.getContext('2d');
    const imgs = await Promise.all(photos.map(loadImage));
    const n = imgs.length;
    const frame = $('frameSelect').value;
    const t = frames[frame] || themes[selectedTheme];
    const vertical = $('layoutSelect').value === 'vertical' || n % 2 === 1;
    const caption = $('liveCaption').value.trim();
    const date = formatDate($('dateInput').value);

    const pad = vertical ? 65 : 70;
    const header = vertical ? 115 : 130;
    const gap = vertical ? 22 : 24;
    const W = vertical ? 760 : 1200;
    const w = vertical ? W - pad*2 : (W - pad*2 - gap)/2;
    const h = w*3/4;
    const rows = vertical ? n : Math.ceil(n/2);
    const top = vertical ? header : header + 15;
    const H = Math.round(top + rows*h + (rows-1)*gap + (vertical ? 229 : 264));

    canvas.width = W; canvas.height = H;
    ctx.fillStyle = t.bg; ctx.fillRect(0,0,W,H);
    if(frame !== 'theme'){
      drawFrame(ctx,frame,W,H);
    }else if(selectedTheme === 'scrap'){
      ctx.fillStyle = '#d6b5e8'; ctx.font = 'bold 45px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('✦',35,65); ctx.fillText('✿',W-95,H-65);
      ctx.strokeStyle = '#b99bcf'; ctx.lineWidth = 5; ctx.setLineDash([12,12]); ctx.strokeRect(20,20,W-40,H-40); ctx.setLineDash([]);
    }else{
      ctx.strokeStyle = t.accent; ctx.lineWidth = 5; ctx.strokeRect(22,22,W-44,H-44);
    }

    const patterned = ['dots','hearts','gingham'].includes(frame);
    if(patterned) roundedRect(ctx,pad,24,W-pad*2,76,20,t.bg);
    ctx.fillStyle = t.ink; ctx.textAlign = 'center';
    ctx.font = `bold ${vertical?39:45}px "DM Sans", sans-serif`;
    ctx.fillText(selectedTheme==='retro'?'PHOTO MEMORIES':selectedTheme==='pastel'?'little happy moments':selectedTheme==='modern'?'PHOTO SESSION':'our little scrapbook', W/2, vertical?82:91);

    imgs.forEach((img,i) => {
      const x = vertical ? pad : pad + (i%2)*(w+gap);
      const y = vertical ? top + i*(h+gap) : top + Math.floor(i/2)*(h+gap);
      const b = vertical ? 9 : 10;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(x-b,y-b,w+b*2,h+b*2);
      cropImage(ctx,img,x,y,w,h);
    });

    const footerY = H - (vertical ? 90 : 105);
    if(patterned) roundedRect(ctx,40,footerY-58,W-80,104,20,t.bg);
    ctx.fillStyle = t.ink; ctx.textAlign = 'center';
    ctx.font = `${selectedTheme==='modern'?'600':'italic'} ${vertical?30:34}px "DM Sans", sans-serif`;
    if(caption) ctx.fillText(caption,W/2,footerY-12,W-100);
    ctx.font = `${vertical?23:25}px "DM Sans", sans-serif`;
    ctx.fillStyle = t.accent; ctx.fillText(date,W/2,footerY+27);
    if(selectedTheme === 'scrap' && frame === 'theme'){ ctx.font = '30px sans-serif'; ctx.fillText('♡  ✦  ♡',W/2,H-28); }

    buildRetakeList();
  }
  $('frameSelect').addEventListener('change', () => { if(photos.length) renderPhoto(); });

  $('downloadBtn').addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = `snapbooth-${selectedTheme}-${Date.now()}.png`;
    link.href = $('resultCanvas').toDataURL('image/png');
    link.click();
    if(kiosk){
      toast('Terima kasih! Kembali ke awal dalam 5 detik…');
      clearTimeout(afterDownloadTimer);
      afterDownloadTimer = setTimeout(resetSession, 5000);
    }
  });

  /* ---------- Mode kios ---------- */
  async function requestWakeLock(){
    try{ wakeLock = await navigator.wakeLock.request('screen'); }catch(e){ wakeLock = null; }
  }
  async function setKiosk(on){
    kiosk = on;
    document.body.classList.toggle('kiosk', on);
    $('kioskBtn').textContent = on ? '✕ Keluar kios' : '⛶ Mode kios';
    if(on){
      try{ if(!document.fullscreenElement) await document.documentElement.requestFullscreen(); }catch(e){}
      await requestWakeLock();
      toast('Mode kios aktif. Keluar lewat tombol di pojok atas atau tombol Esc.');
    }else{
      clearTimeout(afterDownloadTimer);
      try{ if(document.fullscreenElement) await document.exitFullscreen(); }catch(e){}
      try{ if(wakeLock) await wakeLock.release(); }catch(e){}
      wakeLock = null;
    }
    resetIdle();
  }
  $('kioskBtn').addEventListener('click', () => setKiosk(!kiosk));
  document.addEventListener('fullscreenchange', () => { if(kiosk && !document.fullscreenElement) setKiosk(false); });
  document.addEventListener('visibilitychange', () => { if(kiosk && document.visibilityState === 'visible') requestWakeLock(); });

  // Di mode kios, layar kembali ke awal jika tidak disentuh selama 2 menit.
  function resetIdle(){
    clearTimeout(idleTimer);
    if(!kiosk || currentScreen === 'homeScreen') return;
    idleTimer = setTimeout(() => {
      if(busy){ resetIdle(); return; }
      resetSession();
    }, 120000);
  }
  ['pointerdown','keydown'].forEach(evt => document.addEventListener(evt, () => {
    clearTimeout(afterDownloadTimer);
    resetIdle();
  }, true));

  window.addEventListener('beforeunload', stopCamera);

  syncLayoutWithCount();
  applyMirror();
})();
