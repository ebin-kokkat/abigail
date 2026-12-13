(() => {
  const C = window.INVITE || {};
  const $ = (s) => document.querySelector(s);
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Fill text from config ---------- */
  document.querySelectorAll("[data-cfg]").forEach((el) => {
    const v = C[el.dataset.cfg];
    if (v !== undefined && v !== "") el.textContent = v;
  });
  document.title = `${C.childName}'s Enchanted ${C.age}th Birthday ✨`;

  const start = new Date(C.partyDateTime);
  const tz = C.timeZone ? { timeZone: C.timeZone } : {};
  $("#dateText").textContent = start.toLocaleDateString("en-IN", { weekday: "long", month: "long", day: "numeric", year: "numeric", ...tz });
  const startTime = start.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", ...tz }).toUpperCase();
  $("#timeText").textContent = C.partyEndTime ? `${startTime} – ${C.partyEndTime}` : startTime;

  /* ---------- Countdown ---------- */
  function tick() {
    let ms = start - new Date();
    if (ms <= 0) { $("#timer").hidden = true; $("#cdDone").hidden = false; return; }
    const d = Math.floor(ms / 864e5); ms -= d * 864e5;
    const h = Math.floor(ms / 36e5); ms -= h * 36e5;
    const m = Math.floor(ms / 6e4); ms -= m * 6e4;
    $("#cd-days").textContent = pad(d);
    $("#cd-hours").textContent = pad(h);
    $("#cd-mins").textContent = pad(m);
    $("#cd-secs").textContent = pad(Math.floor(ms / 1000));
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Gallery ---------- */
  const gallery = $("#gallery");
  const tilts = ["-4deg", "3deg", "2.5deg", "-3deg"];
  const photos = (C.photos && C.photos.length) ? C.photos
    : (C.photoPlaceholderCaptions || []).map((caption) => ({ caption }));
  photos.forEach((p, i) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid reveal";
    fig.style.setProperty("--r", tilts[i % tilts.length]);
    if (p.src) {
      const img = new Image(); img.src = p.src; img.alt = p.caption || "";
      img.loading = "lazy"; img.className = "ph"; fig.appendChild(img);
    } else {
      const ph = document.createElement("div");
      ph.className = "ph placeholder";
      ph.innerHTML = `<div><b>${["🧚", "🦋", "🍄", "🌸"][i % 4]}</b>Photo ${i + 1}<br>coming soon</div>`;
      fig.appendChild(ph);
    }
    const cap = document.createElement("figcaption"); cap.textContent = p.caption || "";
    fig.appendChild(cap); gallery.appendChild(fig);
  });

  /* ---------- Map, RSVP, calendar ---------- */
  // Search by place name so Google shows the resort's own listing, not bare coordinates.
  const q = encodeURIComponent(C.mapsQuery || `${C.venueName}, ${C.venueAddress}`);
  $("#mapFrame").src = `https://www.google.com/maps?q=${q}&output=embed`;
  $("#mapsBtn").href = C.mapsLink || `https://www.google.com/maps/search/?api=1&query=${q}`;

  $("#calBtn").addEventListener("click", () => {
    const end = new Date(start.getTime() + 3 * 36e5);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const title = `${C.childName}'s ${C.age}th Birthday 🧚`;
    const loc = `${C.venueName}, ${C.venueAddress}`;
    const isApple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent) && "ontouchend" in document;
    if (isApple) {
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//invite//EN", "BEGIN:VEVENT",
        `UID:${Date.now()}@invite`, `DTSTAMP:${fmt(new Date())}`, `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`,
        `SUMMARY:${title}`, `LOCATION:${loc}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      window.location.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
    } else {
      const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}` +
        `&dates=${fmt(start)}/${fmt(end)}&location=${encodeURIComponent(loc)}`;
      window.open(url, "_blank", "noopener");
    }
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Fireflies ---------- */
  const cv = $("#fireflies"), ctx = cv.getContext("2d");
  let W, H, flies = [];
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
    flies = Array.from({ length: Math.round(Math.min(60, innerWidth / 8)) }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 2 + 1) * dpr,
      vx: (Math.random() - .5) * .4 * dpr, vy: (Math.random() - .5) * .4 * dpr,
      p: Math.random() * Math.PI * 2, hue: [50, 320, 150, 190][Math.floor(Math.random() * 4)],
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const f of flies) {
      f.x += f.vx + Math.sin(f.p) * .3; f.y += f.vy + Math.cos(f.p * .8) * .2; f.p += .02;
      if (f.x < 0) f.x = W; if (f.x > W) f.x = 0; if (f.y < 0) f.y = H; if (f.y > H) f.y = 0;
      const a = .45 + Math.sin(f.p * 2) * .4;
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 6);
      g.addColorStop(0, `hsla(${f.hue},100%,85%,${a})`); g.addColorStop(1, `hsla(${f.hue},100%,70%,0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 6, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  resize(); addEventListener("resize", resize); draw();

  /* ---------- Audio ---------- */
  const voice = $("#voice"), music = $("#music");
  let actx, master, muted = false, synthOn = false, musicOn = false, stopTimer, fadeTimer;
  const MUSIC_VOL = C.musicVolume ?? 0.35;

  // Built-in music box: "Happy Birthday" (public domain) + a twinkly interlude.
  const N = (n) => 440 * Math.pow(2, (n - 69) / 12); // MIDI -> Hz
  const SONG = [[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],[67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],
    [67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,2],[77,.75],[77,.25],[76,1],[72,1],[74,1],[72,3],
    [72,.5],[76,.5],[79,.5],[84,.5],[79,.5],[76,.5],[77,.5],[81,.5],[84,.5],[81,.5],[79,1],[0,2]];
  function pluck(freq, t, gain = .22) {
    [[1, 1], [2, .35], [3, .12]].forEach(([mul, g]) => {
      const o = actx.createOscillator(), v = actx.createGain();
      o.type = "sine"; o.frequency.value = freq * mul;
      v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(gain * g, t + .01);
      v.gain.exponentialRampToValueAtTime(.0001, t + 1.8 / mul);
      o.connect(v).connect(master); o.start(t); o.stop(t + 2);
    });
  }
  function startSynth() {
    actx = new (window.AudioContext || window.webkitAudioContext)();
    master = actx.createGain(); master.gain.value = MUSIC_VOL;
    const delay = actx.createDelay(), fb = actx.createGain(), wet = actx.createGain();
    delay.delayTime.value = .33; fb.gain.value = .3; wet.gain.value = .25;
    master.connect(actx.destination); master.connect(delay); delay.connect(fb).connect(delay); delay.connect(wet).connect(actx.destination);
    startSynthLoop();
  }
  function startSynthLoop() {
    const beat = 60 / 92; let t = actx.currentTime + .2, i = 0;
    synthOn = true;
    (function schedule() {
      if (!synthOn) return;
      while (t < actx.currentTime + 1.5) {
        const [n, d] = SONG[i];
        if (n) { pluck(N(n + 12), t); if (d >= 2) pluck(N(n), t, .1); }
        t += d * beat; i = (i + 1) % SONG.length;
      }
      setTimeout(schedule, 400);
    })();
  }
  function setMusicLevel(v) {
    if (C.music) music.volume = v;
    else if (master) master.gain.setTargetAtTime(v, actx.currentTime, .3);
  }
  function stopMusic() { // fade out over 4 s, then stop
    musicOn = false;
    if (C.music) { const v0 = music.volume; let k = 0;
      const f = setInterval(() => { music.volume = Math.max(0, v0 * (1 - ++k / 20)); if (k >= 20) clearInterval(f); }, 200); }
    else setMusicLevel(0);
    fadeTimer = setTimeout(() => {
      if (C.music) music.pause();
      else { synthOn = false; if (actx) actx.suspend(); }
      $("#soundBtn").textContent = "🔇";
    }, 4000);
  }
  function startMusic() {
    clearTimeout(stopTimer); clearTimeout(fadeTimer); musicOn = true; muted = false;
    voice.muted = music.muted = false;
    if (C.music) { music.src = C.music; music.volume = MUSIC_VOL; music.play().catch(() => {}); }
    else if (!actx) startSynth();
    else if (!synthOn) { actx.resume(); master.gain.value = MUSIC_VOL; startSynthLoop(); }
    if (!muted) $("#soundBtn").textContent = "🔊";
    stopTimer = setTimeout(stopMusic, (C.musicMaxSeconds || 300) * 1000);
  }
  function startAudio() {
    startMusic();
    if (C.voiceOver) {
      voice.src = C.voiceOver;
      setTimeout(() => { setMusicLevel(MUSIC_VOL * .3); voice.play().catch(() => setMusicLevel(MUSIC_VOL)); }, 1200);
      voice.addEventListener("ended", () => setMusicLevel(MUSIC_VOL));
    }
  }
  $("#soundBtn").addEventListener("click", () => {
    if (!musicOn) { startMusic(); return; } // music had timed out: tap to play again
    muted = !muted;
    voice.muted = music.muted = muted;
    if (actx) muted ? actx.suspend() : actx.resume();
    $("#soundBtn").textContent = muted ? "🔇" : "🔊";
  });

  /* ---------- Auto-scroll ---------- */
  const SPEED = C.autoScrollSpeed || 38;
  let auto = false, userPaused = false, idleTimer, last, acc = 0;
  function loop(ts) {
    if (!auto) return;
    if (last) {
      acc += SPEED * (ts - last) / 1000;
      if (acc >= 1) { const px = Math.floor(acc); acc -= px; window.scrollBy(0, px); }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) { stopAuto(); return; }
    }
    last = ts; requestAnimationFrame(loop);
  }
  function startAuto() { if (auto) return; auto = true; last = 0; acc = 0; $("#scrollBtn").textContent = "⏸"; requestAnimationFrame(loop); }
  function stopAuto() { auto = false; $("#scrollBtn").textContent = "▶"; }
  function onUser() { // hand-scrolling pauses auto-scroll; it resumes after a few quiet seconds
    if (!auto && userPaused) return;
    stopAuto(); clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { if (!userPaused) startAuto(); }, 5000);
  }
  ["touchstart", "wheel", "keydown", "mousedown"].forEach((ev) =>
    addEventListener(ev, (e) => { if (!e.target.closest("#controls")) onUser(); }, { passive: true }));
  $("#scrollBtn").addEventListener("click", () => {
    clearTimeout(idleTimer);
    if (auto) { userPaused = true; stopAuto(); } else { userPaused = false; startAuto(); }
  });
  $("#replayBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" }); userPaused = false; stopAuto();
    clearTimeout(idleTimer); idleTimer = setTimeout(startAuto, 3000);
    startMusic();
    if (C.voiceOver) { voice.currentTime = 0; setMusicLevel(MUSIC_VOL * .3); voice.play().catch(() => {}); }
  });

  /* ---------- Open the fairy door ---------- */
  $("#openBtn").addEventListener("click", () => {
    $("#gate").classList.add("open");
    document.body.classList.remove("locked");
    startAudio();
    document.querySelectorAll(".hero .reveal").forEach((el, i) => setTimeout(() => el.classList.add("in"), 300 + i * 250));
    setTimeout(startAuto, 4000);
  }, { once: true });
})();
