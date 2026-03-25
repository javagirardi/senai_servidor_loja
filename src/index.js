const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Rotas da API
app.use('/auth',      require('./routes/auth'));
app.use('/products',  require('./routes/products'));
app.use('/pets',      require('./routes/pets'));
app.use('/adoptions', require('./routes/adoptions'));
app.use('/api/info',  require('./routes/info'));

// Frontend estático (projeto PetLove)
const frontendPath = path.join(__dirname, "..", "..", "senai_projeto_site_pets-main");
app.use(express.static(frontendPath));

app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Servindo os arquivos de: ${frontendPath}`);
});
