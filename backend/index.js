const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// função para validar e-mail
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(String(email).toLowerCase());
}

// cadastro de emails
app.post('/subscribe', (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ error: 'O campo de e-mail é obrigatório.' });
    }

    if (!isValidEmail(email)) {
        return res.status(400).json({ error: 'Formato de e-mail inválido.' });
    }

    // verifica se o email já está cadastrado
    db.get('SELECT * FROM subscribers WHERE email = ?', [email], (err, row) => {
        if (err) {
            return res.status(500).json({ error: 'Erro ao acessar o banco de dados.' });
        }
        if (row) {
            console.error('E-mail já está cadastrado');
            return res.status(409).json({ error: 'Este e-mail já está cadastrado.' });
        }

        // insere o novo email na tabela
        db.run('INSERT INTO subscribers (email, subscribed_at) VALUES (?, ?)',
            [email, new Date().toISOString()], // salva a data atual, no formato ISO
            function (insertErr) {
                if (insertErr) {
                    console.error(insertErr);
                    return res.status(500).json({ error: 'Erro ao cadastrar o e-mail.' });
                }
                // sucesso
                return res.status(201).json({ message: 'E-mail cadastrado com sucesso.' });
            });
    });
});

// descadastrar emails
app.post('/unsubscribe', (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ error: 'O campo de e-mail é obrigatório.' });
    }

    db.run('DELETE FROM subscribers WHERE email = ?', [email], function (err) {
        if (err) {
            return res.status(500).json({ error: 'Erro ao tentar descadastrar o e-mail.' });
        }
        if (this.changes === 0) {
            console.error('E-mail não encontrado para descadastro');
            return res.status(404).json({ error: 'E-mail não encontrado para descadastro.' });
        }
        // sucesso
        return res.status(200).json({ message: 'E-mail descadastrado com sucesso.' });
    });
});

// inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});