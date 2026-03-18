const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Caminho para a pasta do frontend (projeto PetLove)
const frontendPath = path.join(__dirname, "..", "..", "senai_projeto_site_pets-main");

// Serve todos os arquivos estáticos do frontend (HTML, CSS, JS, imagens)
app.use(express.static(frontendPath));

// Garante que qualquer rota desconhecida retorna o index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Servindo os arquivos de: ${frontendPath}`);
});
