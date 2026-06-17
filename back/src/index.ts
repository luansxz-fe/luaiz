import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

app.post('/items', async (req, res) => {
  try {
    const { name, character_class, level } = req.body;
    if (!name || !character_class || !level) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    const [result]: any = await pool.query(
      'INSERT INTO items (name, character_class, level) VALUES (?, ?, ?)',
      [name, character_class, Number(level)]
    );
    return res.status(201).json({ id: result.insertId, name, character_class, level });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

app.get('/items', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM items ORDER BY id DESC');
    return res.json(rows);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

app.put('/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, character_class, level } = req.body;
    await pool.query(
      'UPDATE items SET name = ?, character_class = ?, level = ? WHERE id = ?',
      [name, character_class, Number(level), id]
    );
    return res.json({ message: 'Item atualizado com sucesso' });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

app.delete('/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM items WHERE id = ?', [id]);
    return res.json({ message: 'Item deletado com sucesso' });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`⚔️ Servidor RPG rodando com sucesso na porta ${PORT}`);
});