import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [prompt, setPrompt] = useState("A simple portfolio landing page for a photographer with hero, projects grid, and contact form.");
  const [files, setFiles] = useState({ "index.html": "", "style.css": "", "script.js": ""});
  const [raw, setRaw] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/generate", { prompt });
      setFiles(res.data.files);
      setRaw(res.data.raw);
    } catch (err) {
      alert("Error: " + (err?.response?.data || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadZip = async () => {
    try {
      const res = await axios.post("http://localhost:8000/download-zip", { prompt }, { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "generated_site.zip";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      alert("Download failed: " + err.message);
    }
  };

  const srcDoc = `
    <style>${files["style.css"] || ""}</style>
    ${files["index.html"] || ""}
    <script>${files["script.js"] || ""}<\/script>
  `;

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: 20 }}>
      <h1>AI Website Builder</h1>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{ width: "100%", height: 120, padding: 10 }}
      />
      <div style={{ marginTop: 10 }}>
        <button onClick={handleGenerate} disabled={loading} style={{ padding: "8px 12px" }}>
          {loading ? "Generating..." : "Generate Website"}
        </button>
        <button onClick={handleDownloadZip} style={{ marginLeft: 10, padding: "8px 12px" }}>
          Download ZIP
        </button>
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
        <div style={{ flex: 1 }}>
          <h3>Preview</h3>
          <iframe title="preview" srcDoc={srcDoc} style={{ width: "100%", height: 500, border: "1px solid #ddd" }} />
        </div>

        <div style={{ flex: 1, maxWidth: 600 }}>
          <h3>index.html</h3>
          <pre style={{ height: 160, overflow: "auto", background: "#f7f7f8", padding: 10 }}>{files["index.html"]}</pre>

          <h3>style.css</h3>
          <pre style={{ height: 160, overflow: "auto", background: "#f7f7f8", padding: 10 }}>{files["style.css"]}</pre>

          <h3>script.js</h3>
          <pre style={{ height: 120, overflow: "auto", background: "#f7f7f8", padding: 10 }}>{files["script.js"]}</pre>
        </div>
      </div>

      <details style={{ marginTop: 12 }}>
        <summary>Raw model output</summary>
        <pre style={{ whiteSpace: "pre-wrap", background: "#fff", padding: 10, border: "1px solid #eee" }}>{raw}</pre>
      </details>
    </div>
  );
}
