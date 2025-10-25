/*  


import React, { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const generateWebsite = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setOutput(data.output);
    } catch (err) {
      console.error("Error:", err);
      alert("Failed to generate website.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>⚡ AI Website Builder</h1>
      <textarea
        rows="4"
        placeholder="Describe your website (e.g., a portfolio with dark theme and contact form)"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{ width: "100%", padding: "10px", fontSize: "1rem" }}
      />
      <br />
      <button
        onClick={generateWebsite}
        disabled={loading}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        {loading ? "Generating..." : "Generate Website"}
      </button>

      <h2 style={{ marginTop: "20px" }}>🧠 AI Generated Code</h2>
      <pre
        style={{
          background: "#f4f4f4",
          padding: "10px",
          borderRadius: "8px",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          maxHeight: "300px",
          overflowY: "scroll",
        }}
      >
        {output}
      </pre>

      <h2>🌐 Live Preview</h2>
      <iframe
        title="Preview"
        srcDoc={output}
        style={{
          width: "100%",
          height: "500px",
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      />
    </div>
  );
}

export default App;
 

*/