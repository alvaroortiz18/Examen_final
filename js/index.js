(async function () {
  const MAX_POKEMON = 898;
  const COUNT = 6;
  const table = document.getElementById('pokemon-table');
  try {
    showLoader('Seleccionando pokémones aleatorios…');
    const ids = getRandomUniqueInts(COUNT, 1, MAX_POKEMON);
    const pokes = await Promise.all(ids.map(id => getPokemonById(id)));

    table.innerHTML = '';
    for (let r = 0; r < Math.ceil(pokes.length / 3); r++) {
      const tr = document.createElement('tr');
      for (let c = 0; c < 3; c++) {
        const idx = r * 3 + c;
        const td = document.createElement('td');
        td.className = 'cell';
        if (idx < pokes.length) {
          const p = pokes[idx];
          const card = document.createElement('div');
          card.className = 'card';

          const img = document.createElement('img');
          img.src = p.sprites.other['official-artwork'].front_default || p.sprites.front_default || '';
          img.alt = p.name;

          const info = document.createElement('div');
          const a = document.createElement('a');
          a.href = `static/evolution.html?name=${encodeURIComponent(p.name)}`;
          a.className = 'name-link';
          a.textContent = `${capitalize(p.name)} (#${p.id})`;

          const types = document.createElement('div');
          types.className = 'muted';
          types.textContent = p.types.map(t => capitalize(t.type.name)).join(' / ');

          info.appendChild(a);
          info.appendChild(types);

          card.appendChild(img);
          card.appendChild(info);

          td.appendChild(card);
        }
        tr.appendChild(td);
      }
      table.appendChild(tr);
    }
  } catch (err) {
    console.error(err);
    table.innerHTML = '<tr><td colspan="3">Error cargando pokémones. Intenta recargar.</td></tr>';
  } finally {
    const loader = document.getElementById('loader'); if (loader) loader.style.display = 'none';
  }
})();
