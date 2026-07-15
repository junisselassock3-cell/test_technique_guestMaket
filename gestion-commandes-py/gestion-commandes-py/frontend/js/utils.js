// Fonctions utilitaires pures : formatage et correspondance statut -> couleur.

export const STATUSES = ['En attente', 'Confirmée', 'Livrée', 'Annulée'];

// Classe CSS associée à chaque statut (couleurs distinctes).
const STATUS_CLASS = {
  'En attente': 'badge-attente',
  Confirmée: 'badge-confirmee',
  Livrée: 'badge-livree',
  Annulée: 'badge-annulee',
};

export function statusClass(status) {
  return STATUS_CLASS[status] || '';
}

// Formatage d'un montant en francs CFA avec séparateur de milliers.
export function formatFCFA(amount) {
  return `${Number(amount).toLocaleString('fr-FR')} FCFA`;
}

// Échappe le texte pour éviter toute injection HTML lors de l'affichage.
export function escapeHtml(value) {
  const div = document.createElement('div');
  div.textContent = String(value);
  return div.innerHTML;
}
