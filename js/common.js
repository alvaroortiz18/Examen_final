const API_BASE = 'https://pokeapi.co/api/v2';

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} - ${res.statusText}`);
  return res.json();
}

function getRandomUniqueInts(count, min, max) {
  const set = new Set();
  while (set.size < count) {
    const v = Math.floor(Math.random() * (max - min + 1)) + min;
    set.add(v);
  }
  return Array.from(set);
}

async function getPokemonById(id) {
  return fetchJSON(`${API_BASE}/pokemon/${id}`);
}

async function getPokemonByName(name) {
  return fetchJSON(`${API_BASE}/pokemon/${name.toLowerCase()}`);
}

function showLoader(text) {
  const loader = document.getElementById('loader');
  if (loader) loader.textContent = text;
}

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function capitalize(s) {
  if (!s) return s; return s[0].toUpperCase() + s.slice(1);
}

window.PokeUtils = {
  API_BASE, fetchJSON, getRandomUniqueInts, getPokemonById, getPokemonByName, showLoader, getQueryParam, capitalize
};