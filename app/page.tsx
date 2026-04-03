"use client";
import { useState } from "react";

export default function Home() {
  const [destination, setDestination] = useState("");
  const [duree, setDuree] = useState("");
  const [budget, setBudget] = useState("");
  const [interets, setInterets] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #667eea, #764ba2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          background: "white",
          padding: 30,
          borderRadius: 20,
          width: 400,
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h1 style={{ textAlign: "center" }}>✈️ VOYAGIA</h1>
        <p style={{ textAlign: "center", color: "gray" }}>
          Ton assistant de voyage intelligent
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <input
            placeholder="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
          />

          <input
            placeholder="Durée (jours)"
            value={duree}
            onChange={(e) => setDuree(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
          />

          <input
            placeholder="Budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
          />

          <input
            placeholder="Centres d’intérêt"
            value={interets}
            onChange={(e) => setInterets(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
          />

          <button
            onClick={async () => {
              setLoading(true);

              try {
                const res = await fetch("/api/generate", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    destination,
                    duree,
                    budget,
                    interets,
                  }),
                });

                const data = await res.json();
                setMessage(data.message);
              } catch (error) {
                setMessage("Erreur lors de la génération.");
              }

              setLoading(false);
            }}
            disabled={loading}
            style={{
              padding: 12,
              borderRadius: 10,
              border: "none",
              backgroundColor: loading ? "#999" : "#0070f3",
              color: "white",
              fontWeight: "bold",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Génération en cours..." : "Générer mon voyage"}
          </button>
        </div>

        {message && (
          <div
            style={{
              marginTop: 20,
              padding: 15,
              backgroundColor: "#f5f5f5",
              borderRadius: 10,
              whiteSpace: "pre-line",
            }}
          >
            {message}
          </div>
        )}
      </div>
    </main>
  );
}