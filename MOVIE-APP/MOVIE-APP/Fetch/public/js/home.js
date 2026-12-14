import api from "./api.js";
import { renderMovies, showLoading, showError } from "./ui.js";

const defaultSections = document.getElementById("default-sections");
const searchSection = document.getElementById("search-section");
const nowPlayingList = document.getElementById("now-playing-list");
const topRatedList = document.getElementById("top-rated-list");
const searchList = document.getElementById("search-list");
const searchTitle = document.getElementById("search-title");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resetBtn = document.getElementById("btn-reset");

async function loadList(container, fetcher) {
  showLoading(container);
  try {
    const data = await fetcher();
    renderMovies(container, data.results);
  } catch (err) {
    showError(container, err.message);
  }
}

function showDefault() {
  searchSection.classList.add("d-none");
  defaultSections.classList.remove("d-none");
  searchInput.value = "";
}

async function doSearch(query) {
  defaultSections.classList.add("d-none");
  searchSection.classList.remove("d-none");
  searchTitle.textContent = `Hasil pencarian: "${query}"`;
  await loadList(searchList, () => api.search(query));
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim();
  if (query) doSearch(query);
  else showDefault();
});

resetBtn.addEventListener("click", showDefault);

loadList(nowPlayingList, api.nowPlaying);
loadList(topRatedList, api.topRated);