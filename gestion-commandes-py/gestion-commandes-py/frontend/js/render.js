// Rendu de l'interface : construit le HTML à partir des données.
// Ne fait aucun appel réseau — reçoit les données et des callbacks.

import { STATUSES, statusClass, formatFCFA, escapeHtml } from './utils.js';

// Tableau de bord : quatre indicateurs.
export function renderDashboard(stats) {
  const cards = [
    { label: 'Commandes', value: stats.totalOrders, accent: 'kpi-blue' },
    { label: 'En attente', value: stats.pending, accent: 'kpi-orange' },
    { label: 'Livrées', value: stats.delivered, accent: 'kpi-green' },
    { label: "Chiffre d'affaires", value: formatFCFA(stats.revenue), accent: 'kpi-purple' },
  ];
  return cards
    .map(
      (c) => `
      <div class="kpi ${c.accent}">
        <span class="kpi-value">${escapeHtml(c.value)}</span>
        <span class="kpi-label">${c.label}</span>
      </div>`
    )
    .join('');
}

// Options d'un menu déroulant de statut, avec le statut courant présélectionné.
function statusOptions(current) {
  return STATUSES.map(
    (s) => `<option value="${s}" ${s === current ? 'selected' : ''}>${s}</option>`
  ).join('');
}

// Carte d'une commande.
function orderCard(order) {
  return `
    <article class="order-card" data-id="${order.id}">
      <header class="order-head">
        <span class="order-id">${escapeHtml(order.id)}</span>
        <span class="badge ${statusClass(order.status)}">${order.status}</span>
      </header>
      <h3 class="order-client">${escapeHtml(order.client)}</h3>
      <p class="order-product">${escapeHtml(order.product)}</p>
      <dl class="order-meta">
        <div><dt>Quantité</dt><dd>${order.quantity}</dd></div>
        <div><dt>Prix unitaire</dt><dd>${formatFCFA(order.unitPrice)}</dd></div>
        <div><dt>Total</dt><dd class="order-total">${formatFCFA(order.total)}</dd></div>
        <div><dt>Date</dt><dd>${escapeHtml(order.createdAt)}</dd></div>
      </dl>
      <footer class="order-foot">
        <select class="status-select" aria-label="Modifier le statut de ${order.id}">
          ${statusOptions(order.status)}
        </select>
        <button class="btn btn-danger delete-btn">Supprimer</button>
      </footer>
    </article>`;
}

// Liste des commandes ou message d'état vide.
export function renderOrders(orders) {
  if (orders.length === 0) {
    return `<div class="empty">Aucune commande ne correspond. Modifiez la recherche ou le filtre.</div>`;
  }
  return `<div class="order-grid">${orders.map(orderCard).join('')}</div>`;
}

// Affiche les messages d'erreur du formulaire sous chaque champ.
export function showFormErrors(errors) {
  document.querySelectorAll('.error').forEach((el) => (el.textContent = ''));
  Object.entries(errors).forEach(([field, message]) => {
    const el = document.querySelector(`.error[data-for="${field}"]`);
    if (el) el.textContent = message;
  });
}
