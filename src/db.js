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
            raca: "Labrador",
            idade: "2 anos",
            sexo: "Macho",
            porte: "Grande",
            cor: "Dourado",
            descricao:
              "Rex é um cachorro muito carinhoso e adora brincar. Perfeito para famílias com crianças.",
            imagem:
              "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400",
          },
          {
            nome: "Mia",
            tipo: "Gato",
            raca: "Siamês",
            idade: "1 ano",
            sexo: "Fêmea",
            porte: "Pequeno",
            cor: "Bege e Marrom",
            descricao:
              "Mia é uma gatinha elegante e curiosa. Adora explorar e é muito afetuosa com sua família.",
            imagem:
              "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400",
          },
          {
            nome: "Bolt",
            tipo: "Cachorro",
            raca: "Border Collie",
            idade: "3 anos",
            sexo: "Macho",
            porte: "Médio",
            cor: "Preto e Branco",
            descricao:
              "Bolt é extremamente inteligente e energético. Ideal para quem tem espaço e adora atividades ao ar livre.",
            imagem:
              "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400",
          },
          {
            nome: "Luna",
            tipo: "Gato",
            raca: "Persa",
            idade: "2 anos",
            sexo: "Fêmea",
            porte: "Médio",
            cor: "Branco",
            descricao:
              "Luna é uma gata tranquila e elegante. Ama momentos de carinho e ambientes calmos.",
            imagem:
              "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400",
          },
          {
            nome: "Max",
            tipo: "Cachorro",
            raca: "Golden Retriever",
            idade: "1 ano",
            sexo: "Macho",
            porte: "Grande",
            cor: "Dourado",
            descricao:
              "Max é um filhote dócil e brincalhão. Ótimo companheiro para toda a família, especialmente crianças.",
            imagem:
              "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400",
          },
          {
            nome: "Mel",
            tipo: "Cachorro",
            raca: "Vira-lata",
            idade: "4 anos",
            sexo: "Fêmea",
            porte: "Médio",
            cor: "Caramelo",
            descricao:
              "Mel é uma cachorra dócil e fiel. Foi resgatada da rua e busca um lar cheio de amor.",
            imagem:
              "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400",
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
              "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?w=400",
          },
          {
            nome: "Nina",
            tipo: "Gato",
            raca: "SRD",
            idade: "2 anos",
            sexo: "Fêmea",
            porte: "Pequeno",
            cor: "Laranja",
            descricao:
              "Nina é uma gatinha superativa e carinhosa. Adora brincar e ronronar no colo.",
            imagem:
              "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=400",
          },
          {
            nome: "Bob",
            tipo: "Cachorro",
            raca: "Beagle",
            idade: "2 anos",
            sexo: "Macho",
            porte: "Médio",
            cor: "Tricolor",
            descricao:
              "Bob é curioso, alegre e adora farejar tudo. Precisa de espaço para brincar e explorar.",
            imagem:
              "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400",
          },
          {
            nome: "Nala",
            tipo: "Gato",
            raca: "Maine Coon",
            idade: "3 anos",
            sexo: "Fêmea",
            porte: "Médio",
            cor: "Cinza",
            descricao:
              "Nala é uma gata majestosa e tranquila. Muito inteligente, adora observar o movimento da casa.",
            imagem:
              "https://images.unsplash.com/photo-1615789591457-74a63395c990?w=400",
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
