/* Přestavba Jazyky (prosinec 2026): pestřejší denní plán bez změny app.js.
   Načítá se až po app.js a jen přepisuje / obaluje jeho funkce.
   Když cokoliv selže, zůstane původní chování (fallback na originál).
   Žádné XP, série, odznaky ani oslavy – jen jiná skladba dne a kontext. */
(function () {
  if (typeof makePlan !== 'function' || typeof DATA === 'undefined') return;
  const _origMakePlan = makePlan, _origViewToday = viewToday, _origFlowStep = flowStep, _origRoute = route;

  /* ---------- Cesta a téma dne ---------- */
  const TRIP = [
    ['2026-12-12', 'Mazunte'], ['2026-12-18', 'Pochutla'], ['2026-12-19', 'Ciudad de México'],
    ['2026-12-25', 'Antigua'], ['2027-01-15', 'San Salvador'], ['2027-01-25', 'León'],
    ['2027-02-08', 'San José'], ['2027-02-15', 'Ciudad de Panamá'], ['2027-02-25', 'Madrid'],
  ];
  const hereCity = () => {
    const d = dayKey(); let c = 'Cancún';
    for (const [from, city] of TRIP) if (d >= from) c = city;
    return c;
  };
  const SEGMENT_PLACES = {
    'Mazunte': ['Mazunte', 'Pochutla', 'Oaxaca', 'Puebla'],
    'Ciudad de México': ['Ciudad de México', 'CDMX', 'Puebla', 'Oaxaca', 'Cancún', 'Mérida'],
    'Antigua': ['Antigua', 'Chichicastenango', 'Ciudad de México'],
    'San Salvador': ['San Salvador', 'Juayúa', 'Santa Ana', 'La Hachadura'],
    'León': ['León', 'Granada', 'San Juan del Sur'],
    'San José': ['San José', 'Monteverde'],
    'Ciudad de Panamá': ['Ciudad de Panamá', 'Panamá', 'Boquete'],
    'Madrid': ['Madrid'],
  };
  const THEMES = {
    1: { name: 'doprava', kw: ['autobus', 'autobús', 'taxi', 'tren', 'vagón', 'nádraží', 'estación', 'boleto', 'billete', 'viaje', 'carretera', 'camino', 'llegar', 'salir', 'terminal'] },
    2: { name: 'jídlo', kw: ['comer', 'comida', 'restaurante', 'desayuno', 'almuerzo', 'cena', 'menú', 'café', 'cerveza', 'cuenta', 'mesero', 'cocina', 'plato'] },
    3: { name: 'ubytování', kw: ['hotel', 'hostal', 'habitación', 'reserva', 'llave', 'recepción', 'dormir', 'cama', 'baño', 'alojamiento'] },
    4: { name: 'město', kw: ['plaza', 'calle', 'mercado', 'museo', 'parque', 'tienda', 'banco', 'farmacia', 'iglesia', 'centro', 'barrio'] },
    5: { name: 'lidé', kw: ['amigo', 'familia', 'gente', 'conocer', 'hablar', 'decir', 'preguntar', 'ayudar', 'gracias', 'perdón', 'nombre'] },
  };
  const EDITION = {
    0: 'Nedělní vydání · cesta', 1: 'Pondělní vydání · doprava', 2: 'Úterní vydání · dialogy',
    3: 'Středeční vydání · jídlo', 4: 'Čtvrteční vydání · texty', 5: 'Páteční vydání · město',
    6: 'Sobotní vydání · lidé',
  };
  // Pořadí bloků podle dne (V2): pořád stejné tři bloky, jen jiná skladba.
  const BLOCK_ORDER = { 0: [0, 1, 2], 1: [0, 1, 2], 2: [2, 0, 1], 3: [1, 2, 0], 4: [0, 2, 1], 5: [2, 1, 0], 6: [1, 0, 2] };

  /* ---------- Nové kroky: slovo v kontextu a poslech → význam ---------- */
  STEP.ctx = { name: 'Slovo v kontextu', b: 0 };
  STEP['listen-mean'] = { name: 'Poslech · význam', b: 2 };

  function wordStem(w) {
    return String(w.t).replace(/\([^)]*\)/g, '').replace(/^(el|la|los|las|un|una)\s+/i, '').split(/\s*\/\s*/)[0].trim().toLowerCase();
  }
  function sentsWith(stem, n) {
    return L.sentences.filter(s => norm(s[0]).includes(norm(stem))).slice(0, n);
  }

  /* ---------- makePlan: kopie originálu + V2, V7, K1, K6, K9, K2, K4c ---------- */
  makePlan = function (D) {
    try {
      return withLang(D, () => {
        const R = RECIPE[D.code], lv = curLevel(), steps = [], day = new Date().getDay();
        const add = (k, items) => { if (items && items.length) steps.push({ k, items }); };
        const strip = w => ({ t: w.t, c: w.c });

        add('review', shuffle(dueWords()).slice(0, R.review).map(strip));
        // K9: nová slova až tehdy, když splatných není víc než 20.
        const dueN = dueWords().length;
        add('fresh', dueN < 20 ? freshWords(lv, R.fresh).map(strip) : []);
        add('phr', planPhrases(lv, R.phr, R.phrNew));
        add('conj', planConj(lv, R.verbs));
        add('gram', planGrammar(lv, R.gram));

        let pool = atLevel(L.sentences, lv);
        if (pool.length < 30) pool = upToLevel(L.sentences, lv);
        // K1: tematický den – věty k tématu dne jdou první.
        const theme = THEMES[day];
        if (theme) {
          const hit = s => theme.kw.some(k => norm(s[0] + ' ' + s[1]).includes(k));
          pool = [...pool.filter(hit), ...pool.filter(s => !hit(s))];
        }
        const used = new Set(), words = s => s[0].split(/\s+/).length;
        const sents = (n, ok = () => true) => {
          const got = rot.pick('s', shuffle(pool.filter(s => !used.has(s[0]) && ok(s))), s => s[0], n);
          got.forEach(s => used.add(s[0]));
          return got;
        };
        add('build', sents(R.build, s => words(s) >= 4 && words(s) <= 10));

        // K6: texty a dialogy z místa, kde Erik právě je, mají přednost.
        const here = SEGMENT_PLACES[hereCity()] || [];
        const boost = list => [...list.filter(x => here.some(p => (x.place || '').includes(p))),
          ...list.filter(x => !here.some(p => (x.place || '').includes(p)))];
        const text = rot.pick('text', boost([...atLevel(L.texts, lv), ...upToLevel(L.texts, lv).filter(x => lvOf(x) !== lv)]), x => x.title, 1)[0];
        if (text) add('read', [text.title]);
        const dlg = rot.pick('dlg', boost([...atLevel(L.dialogs, lv), ...upToLevel(L.dialogs, lv).filter(x => lvOf(x) !== lv)]), x => x.id, 1)[0];
        if (dlg) add('dialog', [dlg.id]);

        add('tr', sents(dlg ? R.trDlg : R.tr, s => words(s) >= R.minWords));
        // K4c: ve středu je poslech „poslechni a vyber význam" místo diktátu.
        if (day === 3) {
          const got = sents(R.listen, s => words(s) >= 4 && words(s) <= 12);
          add('listen-mean', got);
        } else {
          add('listen', sents(R.listen, s => words(s) >= 4 && words(s) <= 12));
        }

        // K2: v pondělí slovo v kontextu – 5 slov z opakování, každé ve 2 větách.
        if (day === 1) {
          const ctx = shuffle(dueWords()).slice(0, 5).map(w => {
            const ss = sentsWith(wordStem(w), 2);
            return ss.length ? { w: strip(w), sents: ss } : null;
          }).filter(Boolean);
          add('ctx', ctx);
        }

        for (const s of steps) {
          if (s.k === 'conj') s.items.forEach(x => rot.offer('verb', x.inf, 2));
          if (s.k === 'gram') s.items.forEach(x => rot.offer('g', x.g + '#' + x.i, 2));
          if (['build', 'tr', 'listen', 'listen-mean'].includes(s.k)) s.items.forEach(x => rot.offer('s', x[0], 3));
          if (s.k === 'read') rot.offer('text', s.items[0], 4);
          if (s.k === 'dialog') rot.offer('dlg', s.items[0], 4);
        }
        store.set('rot', rot.all);

        // V2: pořadí bloků podle dne.
        const order = BLOCK_ORDER[day] || [0, 1, 2];
        steps.sort((a, b) => order.indexOf(STEP[a.k].b) - order.indexOf(STEP[b.k].b));

        // V4 + K3: slovo dne v kontextu.
        const wd = (steps.find(s => s.k === 'fresh') || steps.find(s => s.k === 'review') || { items: [] }).items[0];
        let wordDay = null;
        if (wd) {
          const ss = sentsWith(wordStem(wd), 2);
          if (ss.length) wordDay = { w: wd, sents: ss };
        }
        return { date: dayKey(), lv, steps, at: 0, intro: -1, edition: EDITION[day], wordDay };
      });
    } catch (e) { return _origMakePlan(D); }
  };

  /* ---------- flowStep: K7 forma review podle přihrádky, K8 fráze po tématech, K2, K4c ---------- */
  flowStep = function (st) {
    const cfg = _origFlowStep(st);
    if (st.k === 'review' && cfg.items.length) {
      // K7: přihrádka 0–1 karta, 2 výběr, 3+ psaní – místo „karta je vždy karta".
      cfg.items = cfg.items.map(x => {
        if (!x.w) return x;
        const b = (srs.get(x.w.t) || { b: 0 }).b;
        return { ...x, m: b >= 3 ? 'write' : b === 2 ? 'choice' : 'card' };
      });
    }
    if (st.k === 'phr' && cfg.items.length) {
      // K8: fráze ze stejného tématu jdou za sebou jako minidialog.
      const topicOf = p => { const all = phraseItems(); const f = all.find(a => a.t === p.t); return f ? f.topic : 99; };
      cfg.items = [...cfg.items].sort((a, b) => topicOf(a.p || a) - topicOf(b.p || b));
    }
    if (st.k === 'ctx') {
      return {
        items: st.items,
        step: (x, stage, done) => {
          const pool = allWords();
          const opts = shuffle([x.w, ...shuffle(pool.filter(w => w.t !== x.w.t)).slice(0, 3)]);
          stage.innerHTML = `<div class="ctx">
            <p class="kicker">Slovo v kontextu</p>
            ${x.sents.map(s => `<p class="tl ctx-sent">${esc(s[0])}</p><p class="muted">${esc(s[1])}</p>`).join('')}
            <p class="reply-label">Co znamená <b class="tl">${esc(x.w.t)}</b>?</p>
            <div class="opts">${opts.map((o, j) => `<button type="button" class="opt" data-j="${j}">${esc(o.c)}</button>`).join('')}</div>
            <div class="after" role="status"></div></div>`;
          $$('.opt', stage).forEach(b => b.onclick = () => {
            const ok = opts[+b.dataset.j].t === x.w.t;
            $$('.opt', stage).forEach((o, i) => { o.disabled = true; if (opts[i].t === x.w.t) o.classList.add('ok'); else if (o === b) o.classList.add('bad'); });
            $('.after', stage).innerHTML = fb(ok ? 'ok' : 'bad', ok ? '' : `<p>Správně: <span class="tl">${esc(x.w.t)}</span> — ${esc(x.w.c)}</p>`);
            setTimeout(() => done(ok), 900);
          });
        },
        summary: x => wordSummary(x.w),
      };
    }
    if (st.k === 'listen-mean') {
      return {
        items: st.items,
        step: (s, stage, done) => {
          const w = { t: s[0], c: s[1] };
          const pool = L.sentences.map(x => ({ t: x[0], c: x[1] }));
          autoSay(w.t);
          return stepChoice(w, pool, stage, done, false);
        },
        summary: sentSummary,
      };
    }
    return cfg;
  };

  /* ---------- Dnes: V1 obměna layoutu, V3 pás trasy, V4 slovo dne, V7 vydání ---------- */
  viewToday = function () {
    _origViewToday();
    try {
      const day = new Date().getDay();
      const grid = document.querySelector('.today-grid');
      if (grid && (day === 2 || day === 4)) grid.classList.add('alt');
      const head = document.querySelector('.today-head');
      const pEs = getPlan(DATA.es);
      if (head && pEs && pEs.edition) {
        head.insertAdjacentHTML('beforeend', `<p class="today-edition">${esc(pEs.edition)}</p>`);
      }
      if (grid) {
        const city = hereCity();
        const strip = withLang(DATA.es, () => routeHTML(city + ', cesta'));
        grid.insertAdjacentHTML('beforebegin', `<div class="today-route"><p class="kicker">Tvoje cesta · teď jsi v ${esc(city)}</p>${strip || ''}</div>`);
      }
      if (pEs && pEs.wordDay) {
        const wd = pEs.wordDay;
        grid.insertAdjacentHTML('afterend', `<section class="word-day">
          <p class="kicker">Slovo dne v kontextu</p>
          <p class="tl wd-sent">${esc(wd.sents[0][0])}</p>
          <p class="muted">${esc(wd.sents[0][1])}</p>
          <p><b class="tl">${esc(wd.w.t)}</b> — ${esc(wd.w.c)}</p>
        </section>`);
      }
    } catch (e) { /* Dnes zůstane v původní podobě */ }
  };

  /* ---------- K5: Moje slabá místa ---------- */
  // Ikona: terč – dlaždice ji bere z MI[m.id] stejně jako u ostatních režimů
  // (MODES žádné pole s ikonou nemají; proto tu dřív nebylo nic vidět).
  MI.slaba = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/></svg>';
  MODES.push({ id: 'slaba', name: 'Moje slabá místa', desc: 'Slova, která opakovaně nejdou – jen ta, nic víc' });
  DATA.es.modeWords.slaba = 'mis puntos débiles';
  DATA.ru.modeWords.slaba = 'слабые места';
  MODE_ORDER.es.push('slaba');
  MODE_ORDER.ru.push('slaba');

  const hardWords = () => withLang(L, () => allWords().filter(w => srs.hard(w.t)));

  // Slovo v kontextu: věty, ve kterých se slovo vyskytuje, + výběr významu.
  // Když pro slovo žádná věta není, spadne to na běžný výběr.
  function slabaCtxStep(w, stage, done) {
    const ss = sentsWith(wordStem(w), 2);
    if (!ss.length) return stepChoice(w, allWords(), stage, done);
    const pool = allWords();
    const opts = shuffle([w, ...shuffle(pool.filter(x => x.t !== w.t)).slice(0, 3)]);
    stage.innerHTML = `<div class="ctx">
      <p class="kicker">Slovo v kontextu</p>
      ${ss.map(s => `<p class="tl ctx-sent">${esc(s[0])}</p><p class="muted">${esc(s[1])}</p>`).join('')}
      <p class="reply-label">Co znamená <b class="tl">${esc(w.t)}</b>?</p>
      <div class="opts">${opts.map((o, j) => `<button type="button" class="opt" data-j="${j}">${esc(o.c)}</button>`).join('')}</div>
      <div class="after" role="status"></div></div>`;
    $$('.opt', stage).forEach(b => b.onclick = () => {
      const ok = opts[+b.dataset.j].t === w.t;
      $$('.opt', stage).forEach((o, i) => { o.disabled = true; if (opts[i].t === w.t) o.classList.add('ok'); else if (o === b) o.classList.add('bad'); });
      srs.grade(w.t, ok);
      $('.after', stage).innerHTML = fb(ok ? 'ok' : 'bad', ok ? '' : `<p>Správně: <span class="tl">${esc(w.t)}</span> — ${esc(w.c)}</p>`);
      setTimeout(() => done(ok, { again: !ok }), 900);
    });
  }

  // Poslech slova: slyšíš jen slovo, význam vybíráš z nabídky (nic se nepíše).
  function slabaListenStep(w, stage, done) {
    const pool = allWords();
    const opts = shuffle([w, ...sample(pool.filter(x => x.t !== w.t && x.c !== w.c), 3)]);
    stage.innerHTML = `<div class="listen">
      <button type="button" class="play" data-play aria-label="Přehrát">${I.sound}<span class="ripple" aria-hidden="true"></span></button>
      <p class="muted">Poslechni si slovo a vyber, co znamená.</p></div>
    <div class="opts">${opts.map((o, k) => `<button type="button" class="opt" data-k="${k}"><kbd>${k + 1}</kbd>${esc(o.c)}</button>`).join('')}</div>
    <div class="after" role="status"></div>`;
    const play = $('[data-play]', stage);
    const say = () => { play.classList.remove('on'); void play.offsetWidth; play.classList.add('on'); tts.say(w.t); };
    play.onclick = say;
    setTimeout(say, 250);
    let answered = false;
    const choose = k => {
      if (answered) return;
      answered = true;
      const ok = opts[k] === w;
      $$('.opt', stage).forEach((b, j) => { b.disabled = true; if (opts[j] === w) b.classList.add('ok'); else if (j === k) b.classList.add('bad'); });
      srs.grade(w.t, ok);
      if (ok) { setTimeout(() => done(true), 850); onKey = null; return; }
      $('.after', stage).innerHTML = `<p>Správně: <span class="tl">${esc(w.t)}</span> — ${esc(w.c)}</p><button type="button" class="btn primary wide" data-next>Další</button>`;
      const go = () => done(false, { again: true });
      $('[data-next]', stage).onclick = go;
      onKey = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
    };
    $$('.opt', stage).forEach(b => b.onclick = () => choose(+b.dataset.k));
    onKey = e => { const k = +e.key - 1; if (k >= 0 && k < opts.length) choose(k); };
  }

  // Forma podle přihrádky (K7): 0–1 karta, 2 výběr, 3+ psaní; občas kontext/poslech.
  function slabaForm(w) {
    const b = (srs.get(w.t) || { b: 0 }).b;
    const r = Math.random();
    if (r < 0.2 && sentsWith(wordStem(w), 1).length) return 'kontext';
    if (r < 0.32) return 'poslech';
    return b >= 3 ? 'psani' : b === 2 ? 'vyber' : 'karticky';
  }
  const SLABA_STEPS = {
    karticky: (w, stage, done) => stepCard(w, stage, done),
    vyber: (w, stage, done) => stepChoice(w, allWords(), stage, done),
    psani: (w, stage, done) => stepRecall(w, allWords(), stage, done),
    kontext: slabaCtxStep,
    poslech: slabaListenStep,
  };

  function slabaSession(form) {
    const hard = shuffle(hardWords());
    const items = form === 'mix' ? hard.map(w => ({ w, m: slabaForm(w) })) : hard;
    session({
      title: 'Moje slabá místa', back: `#/${L.code}/slaba`, items,
      step: (x, stage, done) => {
        if (form === 'mix') return SLABA_STEPS[x.m](x.w, stage, done);
        return SLABA_STEPS[form](x, stage, done);
      },
      summary: x => wordSummary(x.w || x),
    });
  }

  route = function () {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    if (parts[1] === 'slaba') {
      L = DATA[parts[0]];
      document.documentElement.dataset.lang = parts[0];
      const hard = hardWords();
      const base = `#/${L.code}/slaba`;
      const forms = ['karticky', 'vyber', 'psani', 'kontext', 'poslech', 'mix'];
      if (parts[2] && forms.includes(parts[2])) {
        if (!hard.length) {
          page('Moje slabá místa', base, `<p class="empty">Zatím tu nic není – to je dobrá zpráva.</p>`);
          return;
        }
        return slabaSession(parts[2]);
      }
      page('Moje slabá místa', base, `
        <section class="sec-head"><h2 class="display">Moje slabá místa</h2>
        <p class="muted">Slova, ve kterých ses spletl aspoň dvakrát. Žádné body, jen seznam k projití.</p></section>
        ${hard.length ? `
        <div class="ex-buttons">
          <a class="ex" href="${base}/karticky"><b>Kartičky</b><small>Otoč a ohodnoť se</small></a>
          <a class="ex" href="${base}/vyber"><b>Výběr</b><small>Vyber správný překlad</small></a>
          ${typing() ? `<a class="ex" href="${base}/psani"><b>Psaní</b><small>Napiš slovo sám</small></a>` : ''}
          <a class="ex" href="${base}/kontext"><b>V kontextu</b><small>Slovo ve větách</small></a>
          <a class="ex" href="${base}/poslech"><b>Poslech</b><small>Slyšíš slovo, vybereš význam</small></a>
        </div>
        <a class="btn primary wide" href="${base}/mix">Procvičit slabá místa</a>
        <p class="muted">Smíchané formy – karta, výběr nebo psaní podle toho, jak je slovo upevněné, občas věta nebo poslech.</p>
        <ul class="words">${hard.map(w => `<li><span class="w-t tl">${esc(w.t)}</span><span class="w-c">${esc(w.c)}</span>${sayBtn(w.t, 'sm')}</li>`).join('')}</ul>`
        : `<p class="empty">Zatím tu nic není – to je dobrá zpráva.</p>`}`);
      return;
    }
    return _origRoute();
  };

  /* ---------- V5: tón karty podle kroku ---------- */
  new MutationObserver(() => {
    const fh = document.querySelector('.fh-step');
    if (fh) document.documentElement.dataset.flowStep = fh.textContent.trim();
  }).observe(document.getElementById('app'), { childList: true, subtree: true });
})();
