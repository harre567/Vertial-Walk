// server.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(
  express.static(path.join(__dirname, "public"), {
    setHeaders(res, filePath) {
      if (filePath.endsWith(".vrm") || filePath.endsWith(".glb")) {
        res.setHeader("Content-Type", "model/gltf-binary");
      } else if (filePath.endsWith(".fbx")) {
        res.setHeader("Content-Type", "application/octet-stream");
      }
      res.setHeader("X-Content-Type-Options", "nosniff");
    },
  })
);

app.get("*", (_, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const port = process.env.PORT || 3000;
const host = "0.0.0.0";
app.listen(port, host, () => {
  console.log(`Listening on http://${host}:${port}`);
});
