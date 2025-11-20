(async function () {
  const name = getQueryParam('name');
  const container = document.getElementById('evolution-container');
  if (!name) {
    container.innerHTML = '<div class="loader">No se especificó el pokémon. Usa el enlace desde la página principal.</div>';
    return;
  }
  try {
    showLoader('Cargando datos de ' + capitalize(name) + '...');

    const poke = await getPokemonByName(name);

    const titleEl = document.getElementById('poke-title');
    titleEl.textContent = capitalize(poke.name);

    const mainCard = document.createElement('div');
    mainCard.className = 'card';
    const img = document.createElement('img');
    img.src = poke.sprites.other['official-artwork'].front_default || poke.sprites.front_default || '';
    img.alt = poke.name;

    const info = document.createElement('div');
    const types = document.createElement('div');
    types.className = 'muted';
    types.textContent = 'Tipos: ' + poke.types.map(t => capitalize(t.type.name)).join(', ');
    const stats = document.createElement('div');
    stats.className = 'stats';
    poke.stats.forEach(s => {
      const el = document.createElement('div'); el.className = 'stat'; el.textContent = `${capitalize(s.stat.name)}: ${s.base_stat}`; stats.appendChild(el);
    });
    info.appendChild(types);
    info.appendChild(stats);
    mainCard.appendChild(img);
    mainCard.appendChild(info);

    container.innerHTML = '';
    container.appendChild(mainCard);

    const species = await fetchJSON(poke.species.url);
    if (!species.evolution_chain) {
      const none = document.createElement('div'); none.className = 'muted'; none.textContent = 'No se encontró información de evolución.'; container.appendChild(none); return;
    }
    const evoChain = await fetchJSON(species.evolution_chain.url);

    const speciesNames = [];
    function traverse(chain) {
      if (!chain) return;
      speciesNames.push(chain.species.name);
      if (chain.evolves_to && chain.evolves_to.length) {
        chain.evolves_to.forEach(child => traverse(child));
      }
    }
    traverse(evoChain.chain);
    const heading = document.createElement('div');
    heading.className = 'subtitle';
    heading.textContent = 'Evoluciones';
    container.appendChild(heading);
    const list = document.createElement('div');
    list.className = 'evol-list';
    container.appendChild(list);

    for (const sname of speciesNames) {
      try {
        const p = await getPokemonByName(sname);
        const card = document.createElement('div'); card.className = 'evol-card';
        const i = document.createElement('img'); i.src = p.sprites.other['official-artwork'].front_default || p.sprites.front_default || ''; i.alt = p.name;
        const n = document.createElement('div'); n.style.fontWeight = '700'; n.textContent = capitalize(p.name);
        const t = document.createElement('div'); t.className = 'muted'; t.textContent = 'Tipos: ' + p.types.map(t => capitalize(t.type.name)).join(', ');
        const st = document.createElement('div'); st.className = 'stats'; p.stats.slice(0, 3).forEach(s => { const el = document.createElement('div'); el.className = 'stat'; el.textContent = `${capitalize(s.stat.name)}: ${s.base_stat}`; st.appendChild(el); });
        card.appendChild(i); card.appendChild(n); card.appendChild(t); card.appendChild(st);
        list.appendChild(card);
      } catch (e) {
        console.warn('No se pudo obtener datos para', sname, e);
      }
    }

  } catch (err) {
    console.error(err);
    container.innerHTML = '<div class="loader">Error al cargar la evolución. Reintenta.</div>';
  } finally {
    const loader = document.getElementById('loader'); if (loader) loader.style.display = 'none';
  }
})();