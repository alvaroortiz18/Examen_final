(async function () {
  const container = document.getElementById('full-list');
  const loader = document.getElementById('loader');
  try {
    showLoader('Obteniendo listado...');

    const data = await fetchJSON(`${API_BASE}/pokemon?limit=10000`);
    const results = data.results || [];

    container.innerHTML = '';
    for (const r of results) {
      const m = r.url.match(/\/pokemon\/(\d+)\/?$/);
      if (!m) continue;
      const id = m[1];
      const item = document.createElement('div'); item.className = 'list-item';

      const img = document.createElement('img');
      img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
      img.onerror = function () { if (this.src.indexOf('official-artwork') > -1) this.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`; };
      img.alt = r.name;

      const name = document.createElement('a');
      name.href = `./evolution.html?name=${encodeURIComponent(r.name)}`;
      name.className = 'name';
      name.textContent = capitalize(r.name);

      item.appendChild(img);
      item.appendChild(name);
      container.appendChild(item);
    }

  } catch (err) {
    console.error(err);
    container.innerHTML = '<div class="loader">Error cargando la lista completa. Reintenta.</div>';
  } finally {
    if (loader) loader.style.display = 'none';
  }
})();
