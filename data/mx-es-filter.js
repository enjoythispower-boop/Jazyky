/* Filtr španělštiny: jen mexická a evropská (MX/ES), bez Jižní Ameriky.
   Načítá se po všech datových souborech a před app.js. Nic se nemaže
   z repozitáře – filtr jen vyřadí položky z DATA.es při načtení.
   Vypnout jde v Nastavení ("Jen mexická a evropská španělština").
   Nastavení se čte přímo z localStorage (jz_settings), protože app.js
   v tuhle chvíli ještě neběží. */
(function () {
  const SA_TAGS = ['AR', 'CL', 'CO', 'VE', 'UY', 'SA', 'CU', 'PR', 'BO', 'PY', 'EC', 'PE'];
  const SA_PLACES = [
    'Perú', 'Peru', 'Argentina', 'Colombia', 'Chile', 'Ecuador', 'Bolivia', 'Venezuela',
    'Uruguay', 'Paraguay', 'Brasil', 'Brazil',
    'Cartagena', 'Medellín', 'Bogotá', 'Cali', 'Quito', 'Lima', 'Cusco', 'Arequipa',
    'La Paz', 'Atacama', 'Santiago', 'Valparaíso', 'Mendoza', 'Buenos Aires', 'Salta',
    'Iquitos', 'Huaraz', 'Salento', 'Montañita', 'Uyuni', 'Sucre', 'Valle Sagrado',
    'Titicaca', 'Machu Picchu', 'Salkantay', 'Laguna 69',
  ];
  const EXCLUDED_TITLES = ['El realismo mágico', 'La Pachamama', 'El mate', 'Un año en Buenos Aires'];
  const VOSEO = /\bvos\b|tenés|sos\b|preferís|venís|sabés|contame|traé|querés|¡Che!/;

  let region = 'mx-es';
  try {
    const s = JSON.parse(localStorage.getItem('jz_settings') || '{}');
    if (s.region) region = s.region;
  } catch { /* výchozí mx-es */ }
  window.JZ_REGION = region;
  window.JZ_SA_PLACES = SA_PLACES;

  // Trasa cesty: Mexiko → Střední Amerika (místo původní trasy do Jižní Ameriky)
  if (window.DATA && DATA.es) {
    DATA.es.route = [
      'Cancún', 'Mérida', 'Ciudad de México', 'Puebla', 'Oaxaca', 'Mazunte', 'Pochutla',
      'Antigua', 'San Salvador', 'Juayúa', 'Santa Ana', 'León', 'Granada',
      'San Juan del Sur', 'San José', 'Monteverde', 'Ciudad de Panamá',
    ];
  }

  if (region !== 'mx-es' || !window.DATA || !DATA.es) return;

  const ES = DATA.es;
  const isSAPlace = p => !!p && SA_PLACES.some(x => p.indexOf(x) !== -1);

  // Slovíčka: u variant s více podobami se vyřadí jen jihoamerická varianta,
  // celé slovo padne, jen když po vyřazení nezbyde žádná varianta.
  // Varianta s (MX, PE) zůstává – v Mexiku se používá.
  function filterWord(a) {
    const parts = String(a).split(/\s+\/\s+/);
    const keep = parts.filter(v => {
      const m = v.match(/\(([^)]*)\)/);
      if (!m) return true;
      const tags = m[1].split(',').map(t => t.trim());
      if (tags.includes('MX') || tags.includes('ES') || tags.includes('LatAm')) return true;
      return !tags.some(t => SA_TAGS.includes(t));
    });
    return keep.length ? keep.join(' / ') : null;
  }

  ES.vocab.forEach(t => {
    t.words = t.words.filter(([a]) => filterWord(a) !== null)
      .map(([a, c]) => [filterWord(a), c]);
  });

  ES.texts = ES.texts.filter(x => !isSAPlace(x.place) && !EXCLUDED_TITLES.includes(x.title));
  ES.dialogs = ES.dialogs.filter(x => !isSAPlace(x.place) && !EXCLUDED_TITLES.includes(x.title));
  ES.sentences = ES.sentences.filter(s => !VOSEO.test(s[0]));
  ES.phrases.forEach(tp => {
    tp.items = tp.items.filter(([t]) => !/\(AR|\(CL|\(CO|\(VE|\(UY|\(SA/.test(t) && !VOSEO.test(t));
  });

  // Přepínač v Nastavení: checkbox name="region" je v index.html vedle vosotros.
  // app.js ho nezná, takže si ho obsloužíme sami – změna uloží region a stránku obnoví.
  function bindRegionToggle() {
    const f = document.querySelector('#settings form');
    if (!f || !f.region) return;
    f.region.checked = region !== 'all';
    f.region.onchange = () => {
      let s = {};
      try { s = JSON.parse(localStorage.getItem('jz_settings') || '{}'); } catch { /* prázdné */ }
      s.region = f.region.checked ? 'mx-es' : 'all';
      try { localStorage.setItem('jz_settings', JSON.stringify(s)); } catch { /* soukromé okno */ }
      location.reload();
    };
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-act="settings"]')) setTimeout(bindRegionToggle, 0);
  });
  // Kdyby byl dialog už otevřený (např. po návratu), zkus to rovnou.
  if (document.querySelector('#settings[open]')) bindRegionToggle();
})();
