const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    message: "Bienvenue sur l'API NEXORA",
    conteneur: os.hostname(),
    version: process.env.APP_VERSION || "dev"
  });
});


app.get("/config", (req, res) => {
  res.json({
    environnement: process.env.ENVIRONNEMENT || "non défini",
    entreprise: process.env.ENTREPRISE || "non définie",
    cle_api_definie: Boolean(process.env.CLE_API)
  });
});


app.get("/sante", (req, res) => {
  res.json({ statut: "ok" });
});

app.listen(PORT, () => {
  console.log(`API NEXORA démarrée sur le port ${PORT}`);
});
