const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.resolve(__dirname, "..", "data", "database.sqlite");

// ensure data directory exists
const fs = require("fs");
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Não foi possível conectar ao banco de dados", err);
  } else {
    console.log("Conectado ao banco SQLite.");
  }
});

// cria tabelas se não existirem
db.serialize(() => {
  // Tabela de usuários (original)
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    )
  `);

  // ensure "name" column exists for existing databases
  db.all("PRAGMA table_info(users)", (err, cols) => {
    if (!err) {
      const hasName = cols.some((c) => c.name === "name");
      if (!hasName) {
        db.run(`ALTER TABLE users ADD COLUMN name TEXT`, (err2) => {
          if (err2) {
            console.warn(
              "Não foi possível adicionar coluna name em users",
              err2,
            );
          }
        });
      }
    }
  });

  // Tabela de produtos (original)
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      raridade TEXT,
      preco REAL,
      descricao TEXT,
      imagem TEXT
    )
  `);

  // -------------------------------------------------------
  // Tabela de pets
  // -------------------------------------------------------
  db.run(
    `
    CREATE TABLE IF NOT EXISTS pets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      tipo TEXT NOT NULL,
      raca TEXT,
      idade TEXT,
      sexo TEXT,
      porte TEXT,
      cor TEXT,
      descricao TEXT,
      imagem TEXT
    )
  `,
    () => {
      // Insere pets de exemplo apenas se a tabela estiver vazia
      db.get("SELECT COUNT(*) as total FROM pets", (err, row) => {
        if (err || row.total > 0) return;

        const pets = [
          {
            nome: "Rex",
            tipo: "Cachorro",
            raca: "Fox Paulistinha",
            idade: "2 anos",
            sexo: "Macho",
            porte: "Médio",
            cor: "Tricolor",
            descricao:
              "Rex é um cachorro muito carinhoso e adora brincar. Perfeito para famílias com crianças.",
            imagem:
              "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400",
          },
          {
            nome: "Mia",
            tipo: "Gato",
            raca: "Angorá",
            idade: "1 ano",
            sexo: "Fêmea",
            porte: "Pequeno",
            cor: "Bege e Branco",
            descricao:
              "Mia é uma gatinha elegante e curiosa. Adora explorar e é muito afetuosa com sua família.",
            imagem:
              "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400",
          },
          {
            nome: "Bolt",
            tipo: "Cachorro",
            raca: "Pastor Belga",
            idade: "3 anos",
            sexo: "Macho",
            porte: "Grande",
            cor: "Preto e Caramelo",
            descricao:
              "Bolt é extremamente inteligente e energético. Ideal para quem tem espaço e adora atividades ao ar livre.",
            imagem:
              "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400",
          },
          {
            nome: "Luna",
            tipo: "Gato",
            raca: "Persa",
            idade: "2 anos",
            sexo: "Fêmea",
            porte: "Médio",
            cor: "Cinza",
            descricao:
              "Luna é uma gata tranquila e elegante. Ama momentos de carinho e ambientes calmos.",
            imagem:
              "https://images.unsplash.com/photo-1548247416-ec66f4900b2e?w=400",
          },
          {
            nome: "Max",
            tipo: "Cachorro",
            raca: "Border Collie",
            idade: "4 meses",
            sexo: "Macho",
            porte: "pequeno",
            cor: "Tricolor",
            descricao:
              "Max é um filhote dócil e brincalhão. Ótimo companheiro para toda a família, especialmente crianças.",
            imagem:
              "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=400",
          },
          {
            nome: "Mel",
            tipo: "Cachorro",
            raca: "Vira-lata",
            idade: "1 ano",
            sexo: "Fêmea",
            porte: "Pequena",
            cor: "Caramelo",
            descricao:
              "Mel é uma cachorra dócil e fiel. Foi resgatada da rua e busca um lar cheio de amor.",
            imagem:
              "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=400",
          },
          {
            nome: "Thor",
            tipo: "Cachorro",
            raca: "Rottweiler",
            idade: "3 anos",
            sexo: "Macho",
            porte: "Grande",
            cor: "Preto e Marrom",
            descricao:
              "Thor é leal e protetor. Apesar do porte, é muito carinhoso com sua família e adora crianças.",
            imagem:
              "https://images.unsplash.com/photo-1567752881298-894bb81f9379?w=400",
          },
          {
            nome: "Nina",
            tipo: "Gato",
            raca: "SRD",
            idade: "2 anos",
            sexo: "Fêmea",
            porte: "Pequeno",
            cor: "Cinza e Preto",
            descricao:
              "Nina é uma gatinha superativa e carinhosa. Adora brincar e ronronar no colo.",
            imagem:
              "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=400",
          },
          {
            nome: "Bob",
            tipo: "Cachorro",
            raca: "Pastor Alemão",
            idade: "2 anos",
            sexo: "Macho",
            porte: "Médio",
            cor: "Tricolor",
            descricao:
              "Bob é curioso, alegre e adora farejar tudo. Precisa de espaço para brincar e explorar.",
            imagem:
              "https://images.unsplash.com/photo-1553882809-a4f57e59501d?w=400",
          },
          {
            nome: "Nala",
            tipo: "Gato",
            raca: "Maine Coon",
            idade: "3 anos",
            sexo: "Fêmea",
            porte: "Médio",
            cor: "Cinza e Branco",
            descricao:
              "Nala é uma gata majestosa e tranquila. Muito inteligente, adora observar o movimento da casa.",
            imagem:
              "https://images.unsplash.com/photo-1574231164645-d6f0e8553590?w=400",
          },
        ];

        const stmt = db.prepare(
          "INSERT INTO pets (nome, tipo, raca, idade, sexo, porte, cor, descricao, imagem) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        );
        pets.forEach((p) => {
          stmt.run(
            p.nome,
            p.tipo,
            p.raca,
            p.idade,
            p.sexo,
            p.porte,
            p.cor,
            p.descricao,
            p.imagem,
          );
        });
        stmt.finalize();
        console.log("10 pets de exemplo inseridos com sucesso.");
      });
    },
  );

  // -------------------------------------------------------
  // Tabela de adoções
  // -------------------------------------------------------
  db.run(`
    CREATE TABLE IF NOT EXISTS adoptions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nomeCompleto TEXT NOT NULL,
      telefone TEXT NOT NULL,
      tipoMoradia TEXT,
      condicaoImovel TEXT,
      numeroResidentes INTEGER,
      motivoAdocao TEXT,
      protocolo TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = db;
