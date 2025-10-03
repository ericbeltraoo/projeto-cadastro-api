const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const db = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

// Configure o Nodemailer com seu email e senha de app
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'ericbeltraov@gmail.com', // substitua pelo seu email
    pass: 'lhlvkvwfpacggjng',    // substitua pela senha de app do Gmail
  },
});

app.post('/register', (req, res) => {
  const { nome, sobrenome, cpf, data_nascimento, email } = req.body;

  if (!nome || !sobrenome || !cpf || !data_nascimento || !email) {
    return res.status(400).json({ message: 'Todos os campos são obrigatórios.' });
  }

  const query = `INSERT INTO users (nome, sobrenome, cpf, data_nascimento, email) VALUES (?, ?, ?, ?, ?)`;
  db.run(query, [nome, sobrenome, cpf, data_nascimento, email], function(err) {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed')) {
        return res.status(409).json({ message: 'Email já cadastrado.' });
      }
      return res.status(500).json({ message: 'Erro ao salvar no banco.' });
    }

    // Envia email de confirmação
    const mailOptions = {
      from: 'seu.email@gmail.com',
      to: email,
      subject: 'Confirmação de Cadastro',
      text: `Olá ${nome}, seu cadastro foi realizado com sucesso!`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Erro ao enviar email:', error);
        return res.status(500).json({ message: 'Cadastro salvo, mas falha ao enviar email.' });
      }
      res.status(201).json({ message: 'Usuário registrado com sucesso e email enviado!' });
    });
  });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
