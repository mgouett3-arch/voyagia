"use client";
import { useState } from "react";

export default function Page() {
  const [destination, setDestination] = useState("");
  const [message, setMessage] = useState("");

  return (
    <main>
      <h1>TEST VOYAGIA</h1>

      <input
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <button
        onClick={async () => {
          const res = await fetch("/api/generate", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              destination: destination,
            }),
          });

          const data = await res.json();
          setMessage(data.message);
        }}
      >
        Tester
      </button>

      <p>{message}</p>
    </main>
  );
} npm run dev 
