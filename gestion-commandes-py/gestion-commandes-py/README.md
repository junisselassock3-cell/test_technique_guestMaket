# Gestion des commandes

Mini-système de gestion de commandes clients : affichage, création, suivi et
tableau de bord. Application web responsive.
---
## Technologie choisie
- **Backend : Python 3 + Flask** — API REST, validation, logique métier
- **Frontend : JavaScript (ES modules) + HTML + CSS** — aucune dépendance externe
- **Données** : en mémoire côté serveur (restent disponibles pendant l'exécution)
---
## Installation
Prérequis : **Python 3.8+**
```bash
cd backend
pip install -r requirements.txt
```
## Lancement
```bash
cd backend
python app.py
```

Puis ouvrir **http://localhost:5000** dans le navigateur.
Le backend sert aussi le frontend : une seule commande suffit.

---

## Structure du projet

```
gestion-commandes-py/
├── backend/
│   ├── app.py             # Serveur Flask : routes API + service du frontend
│   ├── store.py           # Données initiales, stockage mémoire, calculs métier
│   ├── validation.py      # Validation des commandes
│   └── requirements.txt
└── frontend/
    ├── index.html         # Structure de la page
    ├── css/
    │   └── styles.css      # Styles (responsive, couleurs par statut)
    └── js/
        ├── api.js          # Appels réseau vers l'API (fetch)
        ├── utils.js        # Formatage, couleurs de statut, échappement HTML
        ├── render.js       # Construction du HTML (tableau de bord, cartes)
        └── main.js         # Contrôleur : état, événements, recherche, filtre
```

**Principe :** le code est découpé par responsabilité, aussi bien côté serveur
(routes / logique / validation) que côté client (réseau / rendu / contrôle).
Rien n'est concentré dans un seul fichier.

---

## Choix techniques

- **Séparation logique métier / interface.** Les calculs (montant total, chiffre
  d'affaires) et la validation vivent dans `store.py` et `validation.py`, sans
  dépendance à Flask : ils sont testables isolément. Côté client, `render.js`
  construit le HTML mais ne fait aucun appel réseau — ceux-ci sont dans `api.js`.
- **État côté client dans `main.js`.** Un objet `state` contient les commandes,
  la recherche et le filtre. Les événements mettent à jour cet état puis
  déclenchent un nouveau rendu.
- **Validation côté serveur.** La validation faisant autorité est en Python.
  L'API renvoie un code 400 avec le détail des erreurs par champ, que le
  frontend affiche sous chaque champ concerné.
- **Chiffre d'affaires.** Somme des montants totaux (`quantité × prix unitaire`)
  des commandes dont le statut n'est pas « Annulée ». Voir `stats()` dans
  `store.py`.
- **Délégation d'événements.** Les actions sur les cartes (changement de statut,
  suppression) sont gérées par un seul écouteur sur le conteneur, plutôt qu'un
  écouteur par carte.

---

## API REST

| Méthode | Route | Description |
|---------|-------|-------------|
| `GET` | `/api/orders` | Liste des commandes (avec montant total) |
| `GET` | `/api/stats` | Indicateurs du tableau de bord |
| `POST` | `/api/orders` | Créer une commande (valide, sinon 400) |
| `PUT` | `/api/orders/<id>/status` | Modifier le statut |
| `DELETE` | `/api/orders/<id>` | Supprimer une commande |

---

## Fonctionnalités réalisées

Toutes les fonctionnalités obligatoires :

- [x] Affichage des commandes avec tous les champs demandés
- [x] Création via formulaire, montant total calculé automatiquement
- [x] Validation (client, produit, quantité > 0, prix > 0, messages d'erreur)
- [x] Modification du statut, reflétée immédiatement
- [x] Suppression avec confirmation
- [x] Recherche par client, produit ou identifiant (temps réel)
- [x] Filtrage par statut
- [x] Tableau de bord (total, en attente, livrées, chiffre d'affaires)
- [x] Quatre commandes présentes au démarrage

Bonus réalisés :

- [x] Statuts avec couleurs distinctes
- [x] Séparation claire logique métier / interface
- [x] Gestion des erreurs (validation serveur affichée par champ)
- [x] Affichage responsive (bureau et mobile)

---

## Fonctionnalités non terminées

Aucune fonctionnalité obligatoire manquante. Bonus non traités : persistance en
base (les données sont en mémoire et repartent des 4 commandes à chaque
redémarrage), pagination, tri par date, export CSV, mode sombre, tests unitaires.

---

## Améliorations possibles

- Persistance des données (SQLite ou fichier JSON) pour survivre au redémarrage
- Tri des commandes (par montant, par date)
- Modification complète d'une commande (pas seulement le statut)
- Pagination pour de grands volumes
- Tests unitaires sur `store.py` et `validation.py` (déjà isolés à cet effet)
- Export CSV, mode sombre
---


