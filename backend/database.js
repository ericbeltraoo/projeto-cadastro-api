const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(':memory:'); // pode trocar para arquivo .db

db.serialize(() => {
  db.run(`CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    sobrenome TEXT,
    cpf TEXT,
    data_nascimento TEXT,
    email TEXT UNIQUE
  )`);
});

module.exports = db;
