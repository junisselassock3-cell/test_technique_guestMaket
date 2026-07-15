"""Serveur Flask : API REST + service des fichiers statiques du frontend.

Les routes restent minces : elles délèguent la logique à store.py et validation.py.
"""

from flask import Flask, request, jsonify, send_from_directory
import os

import store
from validation import validate_order

FRONTEND_DIR = os.path.join(os.path.dirname(__file__), "..", "frontend")

app = Flask(__name__, static_folder=FRONTEND_DIR, static_url_path="")


# --- Frontend ---------------------------------------------------------------

@app.route("/")
def index():
    return send_from_directory(FRONTEND_DIR, "index.html")


# --- API --------------------------------------------------------------------

@app.get("/api/orders")
def get_orders():
    return jsonify(store.list_orders())


@app.get("/api/stats")
def get_stats():
    return jsonify(store.stats())


@app.post("/api/orders")
def create_order():
    data = request.get_json(silent=True) or {}
    errors = validate_order(data)
    if errors:
        # 400 + détail des erreurs par champ.
        return jsonify({"errors": errors}), 400
    order = store.add_order(data)
    return jsonify(order), 201


@app.put("/api/orders/<order_id>/status")
def change_status(order_id):
    data = request.get_json(silent=True) or {}
    status = data.get("status")
    if status not in store.STATUTS:
        return jsonify({"error": "Statut invalide."}), 400
    order = store.update_status(order_id, status)
    if order is None:
        return jsonify({"error": "Commande introuvable."}), 404
    return jsonify(order)


@app.delete("/api/orders/<order_id>")
def remove_order(order_id):
    if store.delete_order(order_id):
        return jsonify({"ok": True})
    return jsonify({"error": "Commande introuvable."}), 404


if __name__ == "__main__":
    app.run(debug=True, port=5000)
