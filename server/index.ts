import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;

// Serve files from dist/public (Vite output dir)
app.use(express.static(path.join(__dirname, "../dist/public")));

// Fallback for SPA routing
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../dist/public/index.html"));
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Static server running on port ${port}`);
});
