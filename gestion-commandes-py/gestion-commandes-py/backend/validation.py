"""Validation des données d'une commande, séparée des routes.

Renvoie un dictionnaire d'erreurs (champ -> message).
Un dictionnaire vide signifie que les données sont valides.
"""

from store import STATUTS


def validate_order(data):
    errors = {}

    if not isinstance(data, dict):
        return {"_": "Données invalides."}

    if not str(data.get("client", "")).strip():
        errors["client"] = "Le nom du client est obligatoire."

    if not str(data.get("product", "")).strip():
        errors["product"] = "Le nom du produit est obligatoire."

    # Quantité : doit être un entier > 0.
    try:
        if int(data.get("quantity")) <= 0:
            errors["quantity"] = "La quantité doit être supérieure à zéro."
    except (TypeError, ValueError):
        errors["quantity"] = "La quantité doit être un nombre valide."

    # Prix unitaire : doit être un nombre > 0.
    try:
        if float(data.get("unitPrice")) <= 0:
            errors["unitPrice"] = "Le prix unitaire doit être supérieur à zéro."
    except (TypeError, ValueError):
        errors["unitPrice"] = "Le prix unitaire doit être un nombre valide."

    status = data.get("status")
    if status not in STATUTS:
        errors["status"] = "Statut invalide."

    return errors
