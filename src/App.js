import React from "react";
import "./App.css";
import QRCode from "react-qr-code";

function App() {
  const [value, setValue] = React.useState("https://");

  const downloadQR = () => {
    const svg = document.getElementById("qr-code");

    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const img = new Image();

    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });

    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      canvas.width = 1000;
      canvas.height = 1000;

      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(img, 100, 100, 800, 800);

      URL.revokeObjectURL(url);

      const pngUrl = canvas.toDataURL("image/png");

      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = "qr-code.png";

      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };

    img.src = url;
  };

  return (
    <div className="app">
      <div className="qr-card">

        <h1>QR Code Generator</h1>

        <p className="subtitle">
          Enter text or a URL to generate your QR code
        </p>

        <div className="qr-container">
          <div key={value} className="qr-animation">
            <QRCode
              id="qr-code"
              value={value || " "}
              size={200}
            />
          </div>
        </div>

        <input
          type="text"
          value={value}
          placeholder="Enter text or URL..."
          onChange={(e) => setValue(e.target.value)}
        />

        <div className="button-container">

          <button
            className="download-btn"
            onClick={downloadQR}
          >
            ↓ Download QR
          </button>

          <button
            className="reset-btn"
            onClick={() => setValue("https://")}
          >
            Reset
          </button>

        </div>

      </div>
    </div>
  );
}

export default App;