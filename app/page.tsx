"use client";

import { useState } from "react";

export default function Page() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const drawOmikuji = async () => {
    if (loading) return;

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/omikuji", {
        method: "POST",
      });

      const data = await res.json();
      setResult(data.result);
    } catch {
      setResult("エラーが発生しました");
    }

    setLoading(false);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom, #f8f4e8, #efe3c2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "700px",
          background: "#fffdf7",
          border: "4px solid #b22222",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#b22222",
            fontSize: "2.5rem",
            marginBottom: "10px",
          }}
        >
          🎴 AIおみくじ
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "25px",
          }}
        >
          今日の運勢を占ってみましょう
        </p>

        <div style={{ textAlign: "center" }}>
          <button
            onClick={drawOmikuji}
            disabled={loading}
            style={{
              background: "#b22222",
              color: "white",
              border: "none",
              padding: "14px 30px",
              fontSize: "18px",
              borderRadius: "999px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {loading ? "⛩️ 占い中..." : "🎋 おみくじを引く"}
          </button>
        </div>

        {result && (
          <div
            style={{
              marginTop: "30px",
              background: "#fff",
              border: "2px dashed #d4af37",
              borderRadius: "12px",
              padding: "20px",
              whiteSpace: "pre-wrap",
              lineHeight: "1.8",
            }}
          >
            {result}
          </div>
        )}
      </div>
    </main>
  );
}