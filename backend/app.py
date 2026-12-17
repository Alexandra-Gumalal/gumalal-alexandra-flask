from datetime import datetime
from pathlib import Path
import pandas as pd
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

FILE_CSV = Path(__file__).parent / "dati.csv"


@app.get("/api/profilo")
def profilo():
    return jsonify({
        "nome": "Alexandra",
        "ruolo": "sviluppatrice",
        "linguaggi": ["Python", "TypeScript", "SQL"],
    })


@app.get("/api/saluto/<nome>")
def saluto(nome):
    return jsonify({"messaggio": f"Ciao, {nome}!"})


@app.get("/api/ora")
def ora():
    return jsonify({"ora": datetime.now().isoformat(timespec="seconds")})


@app.get("/api/dati")
def dati():
    df = pd.read_csv(FILE_CSV).fillna("")
    return jsonify(df.to_dict(orient="records"))


if __name__ == "__main__":
    app.run(debug=True, port=5000)