// Service d'accès à l'API. Centralise tous les appels réseau (fetch)
// pour que le reste du code n'ait pas à connaître les URLs.

const BASE = '/api';

export async function fetchOrders() {
  const res = await fetch(`${BASE}/orders`);
  return res.json();
}

export async function fetchStats() {
  const res = await fetch(`${BASE}/stats`);
  return res.json();
}

export async function createOrder(input) {
  const res = await fetch(`${BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const data = await res.json();
  // On renvoie le statut pour distinguer succès (201) et erreurs de validation (400).
  return { ok: res.ok, data };
}

export async function updateStatus(id, status) {
  const res = await fetch(`${BASE}/orders/${id}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  return res.json();
}

export async function deleteOrder(id) {
  const res = await fetch(`${BASE}/orders/${id}`, { method: 'DELETE' });
  return res.ok;
}
