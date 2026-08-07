import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { MongoClient, ObjectId, Collection } from 'mongodb';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const mongoUri = process.env.MONGO_URL || 'mongodb://localhost:27017';
const dbName = process.env.DB_NAME || 'rpg_inventory';

const client = new MongoClient(mongoUri);
let itemsCollection: Collection;

const mapItem = (doc: any) => ({
  id: doc._id.toString(),
  name: doc.name,
  character_class: doc.character_class,
  level: doc.level
});

async function startServer() {
  try {
    await client.connect();
    const db = client.db(dbName);
    itemsCollection = db.collection('items');

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Servidor RPG rodando com sucesso na porta ${PORT}`);
    });
  } catch (error: any) {
    console.error('Erro ao conectar com MongoDB:', error.message);
    process.exit(1);
  }
}

app.post('/items', async (req, res) => {
  try {
    const { name, character_class, level } = req.body;
    if (!name || !character_class || level == null) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    const result = await itemsCollection.insertOne({
      name,
      character_class,
      level: Number(level)
    });

    return res.status(201).json({
      id: result.insertedId.toString(),
      name,
      character_class,
      level: Number(level)
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

app.get('/items', async (_req, res) => {
  try {
    const items = await itemsCollection.find().sort({ _id: -1 }).toArray();
    return res.json(items.map(mapItem));
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

app.put('/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, character_class, level } = req.body;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    if (!name || !character_class || level == null) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    const result = await itemsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { name, character_class, level: Number(level) } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Item não encontrado' });
    }

    return res.json({ message: 'Item atualizado com sucesso' });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

app.delete('/items/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }

    const result = await itemsCollection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Item não encontrado' });
    }

    return res.json({ message: 'Item deletado com sucesso' });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

startServer();