import api from "./api.js";
import { posterUrl, escapeHtml, showLoading, showError } from "./ui.js";

const container = document.getElementById("detail");
const id = new URLSearchParams(window.location.search).get("id");

async function loadDetail() {
  if (!id) return showError(container, "ID film tidak ditemukan.");
  showLoading(container);
  try {
    const m = await api.detail(id);
    document.title = `${m.title} - Movie App`;
    const genres = m.genres.map((g) => `<span class="badge bg-secondary me-1">${escapeHtml(g.name)}</span>`).join("");
    container.innerHTML = `
      <div class="row">
        <div class="col-md-4 mb-3">
          <img src="${posterUrl(m.poster_path)}" class="img-fluid rounded shadow" alt="Poster ${escapeHtml(m.title)}" />
        </div>
        <div class="col-md-8">
          <h2>${escapeHtml(m.title)}</h2>
          ${m.tagline ? `<p class="fst-italic text-muted">${escapeHtml(m.tagline)}</p>` : ""}
          <div class="mb-3">${genres}</div>
          <ul class="list-unstyled">
            <li><strong>Rilis:</strong> ${m.release_date || "-"}</li>
            <li><strong>Durasi:</strong> ${m.runtime ? m.runtime + " menit" : "-"}</li>
            <li><strong>Rating:</strong> ⭐ ${m.vote_average.toFixed(1)} (${m.vote_count} suara)</li>
            <li><strong>Status:</strong> ${escapeHtml(m.status)}</li>
          </ul>
          <h5>Sinopsis</h5>
          <p>${escapeHtml(m.overview) || "Belum ada sinopsis."}</p>
        </div>
      </div>`;
  } catch (err) {
    showError(container, err.message);
  }
}

loadDetail();