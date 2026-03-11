from __future__ import annotations

import json
from pathlib import Path

from flask import Flask, jsonify
from flask_cors import CORS

BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "data" / "portfolio.json"


def load_portfolio() -> dict:
    with DATA_FILE.open("r", encoding="utf-8") as file:
        return json.load(file)


def create_app() -> Flask:
    app = Flask(__name__)
    CORS(app)

    @app.get("/api/health")
    def health() -> tuple[dict, int]:
        return {"status": "ok"}, 200

    @app.get("/api/portfolio")
    def portfolio() -> tuple[dict, int]:
        data = load_portfolio()
        return jsonify(data), 200

    return app


app = create_app()

if __name__ == "__main__":
    app.run(debug=True)
