// Contrôleur principal : détient l'état côté client (commandes, recherche, filtre),
// écoute les événements et déclenche le rendu.

import * as api from './api.js';
import { renderDashboard, renderOrders, showFormErrors } from './render.js';

// État de l'application.
const state = {
  orders: [],
  search: '',
  filter: 'Toutes',
};

// Références DOM.
const el = {
  dashboard: document.getElementById('dashboard'),
  list: document.getElementById('orders'),
  search: document.getElementById('search'),
  filters: document.getElementById('filters'),
  form: document.getElementById('order-form'),
};

// Applique recherche + filtre à la liste des commandes.
function visibleOrders() {
  const term = state.search.trim().toLowerCase();
  return state.orders.filter((order) => {
    const matchesStatus = state.filter === 'Toutes' || order.status === state.filter;
    const matchesSearch =
      term === '' ||
      order.client.toLowerCase().includes(term) ||
      order.product.toLowerCase().includes(term) ||
      order.id.toLowerCase().includes(term);
    return matchesStatus && matchesSearch;
  });
}

// Redessine la liste des commandes selon l'état courant.
function refreshList() {
  el.list.innerHTML = renderOrders(visibleOrders());
}

// Recharge les données depuis le serveur (commandes + stats).
async function reload() {
  const [orders, stats] = await Promise.all([api.fetchOrders(), api.fetchStats()]);
  state.orders = orders;
  el.dashboard.innerHTML = renderDashboard(stats);
  refreshList();
}

// --- Gestion des événements ------------------------------------------------

// Soumission du formulaire de création.
el.form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const input = {
    client: el.form.client.value,
    product: el.form.product.value,
    quantity: Number(el.form.quantity.value),
    unitPrice: Number(el.form.unitPrice.value),
    status: el.form.status.value,
  };

  const { ok, data } = await api.createOrder(input);
  if (!ok) {
    // Le serveur renvoie les erreurs de validation par champ.
    showFormErrors(data.errors || {});
    return;
  }
  showFormErrors({});
  el.form.reset();
  el.form.quantity.value = 1;
  await reload();
});

// Recherche en temps réel.
el.search.addEventListener('input', (event) => {
  state.search = event.target.value;
  refreshList();
});

// Filtre par statut (délégation d'événement sur le groupe de boutons).
el.filters.addEventListener('click', (event) => {
  const button = event.target.closest('.chip');
  if (!button) return;
  state.filter = button.dataset.status;
  el.filters.querySelectorAll('.chip').forEach((b) => b.classList.remove('chip-active'));
  button.classList.add('chip-active');
  refreshList();
});

// Actions sur les cartes (changement de statut, suppression) par délégation.
el.list.addEventListener('change', async (event) => {
  if (!event.target.classList.contains('status-select')) return;
  const id = event.target.closest('.order-card').dataset.id;
  await api.updateStatus(id, event.target.value);
  await reload();
});

el.list.addEventListener('click', async (event) => {
  if (!event.target.classList.contains('delete-btn')) return;
  const id = event.target.closest('.order-card').dataset.id;
  if (confirm('Êtes-vous sûr de vouloir supprimer cette commande ?')) {
    await api.deleteOrder(id);
    await reload();
  }
});

// Démarrage.
reload();
