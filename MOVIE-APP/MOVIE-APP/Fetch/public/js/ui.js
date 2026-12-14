import { imageBaseUrl } from "./config.js";

const NO_POSTER = "https://placehold.co/500x750?text=No+Image";

export function posterUrl(path) {
  return path ? `${imageBaseUrl}${path}` : NO_POSTER;
}

export function escapeHtml(text = "") {
  return String(text).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

export function movieCard(movie) {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "-";
  return `
    <div class="col-6 col-md-4 col-lg-3 mb-4">
      <div class="card h-100 movie-card shadow-sm">
        <img src="${posterUrl(movie.poster_path)}" class="card-img-top" alt="Poster ${escapeHtml(movie.title)}" loading="lazy" />
        <div class="card-body d-flex flex-column">
          <h6 class="card-title">${escapeHtml(movie.title)}</h6>
          <p class="text-muted small mb-2">${year} &bull; ⭐ ${movie.vote_average.toFixed(1)}</p>
          <p class="card-text card-overview small">${escapeHtml(movie.overview) || "Belum ada sinopsis."}</p>
          <a href="detail.html?id=${movie.id}" class="btn btn-sm btn-primary mt-auto">Lihat Detail</a>
        </div>
      </div>
    </div>`;
}

export function renderMovies(container, movies) {
  container.innerHTML = movies.length
    ? movies.map(movieCard).join("")
    : '<p class="text-center text-muted">Film tidak ditemukan.</p>';
}

export function showLoading(container) {
  container.innerHTML = `<div class="text-center py-5 w-100">
    <div class="spinner-border text-primary" role="status"></div>
    <p class="mt-2 text-muted">Memuat data...</p></div>`;
}

export function showError(container, message) {
  container.innerHTML = `<div class="alert alert-danger w-100">${escapeHtml(message)}</div>`;
}