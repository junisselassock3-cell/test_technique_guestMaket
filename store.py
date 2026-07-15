"""Couche de données : commandes initiales, stockage en mémoire, calculs métier.

Séparée des routes HTTP pour rester testable indépendamment de Flask.
Les données vivent en mémoire pendant l'exécution de l'application.
"""

from datetime import date

STATUTS = ["En attente", "Confirmée", "Livrée", "Annulée"]

# Quatre commandes présentes au démarrage (conformes à l'énoncé).
_orders = [
    {
        "id": "CMD-001",
        "client": "Jean Dupont",
        "product": "Ordinateur portable",
        "quantity": 1,
        "unitPrice": 350000,
        "status": "Confirmée",
        "createdAt": "2026-07-15",
    },
    {
        "id": "CMD-002",
        "client": "Sarah Mbarga",
        "product": "Téléphone",
        "quantity": 2,
        "unitPrice": 125000,
        "status": "En attente",
        "createdAt": "2026-07-15",
    },
    {
        "id": "CMD-003",
        "client": "Paul Ndom",
        "product": "Écran 24 pouces",
        "quantity": 3,
        "unitPrice": 85000,
        "status": "Livrée",
        "createdAt": "2026-07-14",
    },
    {
        "id": "CMD-004",
        "client": "Aline Fotso",
        "product": "Clavier sans fil",
        "quantity": 4,
        "unitPrice": 18000,
        "status": "Annulée",
        "createdAt": "2026-07-13",
    },
]


def order_total(order):
    """Montant total d'une commande = quantité × prix unitaire."""
    return order["quantity"] * order["unitPrice"]


def next_id():
    """Génère l'identifiant suivant au format CMD-XXX."""
    max_num = 0
    for order in _orders:
        try:
            num = int(order["id"].replace("CMD-", ""))
            max_num = max(max_num, num)
        except ValueError:
            continue
    return f"CMD-{max_num + 1:03d}"


def list_orders():
    """Renvoie toutes les commandes, chacune enrichie de son montant total."""
    return [{**order, "total": order_total(order)} for order in _orders]


def add_order(data):
    """Crée une commande à partir des données validées du formulaire."""
    order = {
        "id": next_id(),
        "client": data["client"].strip(),
        "product": data["product"].strip(),
        "quantity": int(data["quantity"]),
        "unitPrice": float(data["unitPrice"]),
        "status": data["status"],
        "createdAt": date.today().isoformat(),
    }
    _orders.insert(0, order)
    return {**order, "total": order_total(order)}


def update_status(order_id, status):
    """Modifie le statut d'une commande. Renvoie la commande ou None."""
    for order in _orders:
        if order["id"] == order_id:
            order["status"] = status
            return {**order, "total": order_total(order)}
    return None


def delete_order(order_id):
    """Supprime une commande. Renvoie True si elle existait."""
    global _orders
    before = len(_orders)
    _orders = [o for o in _orders if o["id"] != order_id]
    return len(_orders) < before


def stats():
    """Indicateurs du tableau de bord."""
    total_orders = len(_orders)
    pending = sum(1 for o in _orders if o["status"] == "En attente")
    delivered = sum(1 for o in _orders if o["status"] == "Livrée")
    # Chiffre d'affaires = somme des totaux des commandes NON annulées.
    revenue = sum(order_total(o) for o in _orders if o["status"] != "Annulée")
    return {
        "totalOrders": total_orders,
        "pending": pending,
        "delivered": delivered,
        "revenue": revenue,
    }
