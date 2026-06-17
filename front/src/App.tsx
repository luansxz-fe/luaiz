import React, { useEffect, useState } from 'react';
import { api } from './services/api';
import { Item } from './types/item';
import { InventoryForm } from './components/organisms/InventoryForm';
import { InventoryTable } from './components/organisms/InventoryTable';

export default function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const loadInventory = async () => {
    try {
      const response = await api.get('/items');
      setItems(response.data);
    } catch (error) {
      console.error('Erro ao carregar os itens do banco de dados:', error);
    }
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const handleFormSubmit = async (itemData: Item) => {
    try {
      if (itemData.id) {
        await api.put(`/items/${itemData.id}`, itemData);
        setEditingItem(null);
      } else {
        await api.post('/items', itemData);
      }
      loadInventory(); 
    } catch (error) {
      console.error('Erro ao salvar item:', error);
    }
  };

  const handleDeleteItem = async (id: number) => {
    if (window.confirm('Deseja destruir permanentemente este item do seu inventário?')) {
      try {
        await api.delete(`/items/${id}`);
        loadInventory(); 
      } catch (error) {
        console.error('Erro ao deletar item:', error);
      }
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1>🛡️ RPG Inventory Manager</h1>
        <p>Gerencie os artefatos, armas e poções de sua guilda com persistência MySQL2</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
        <InventoryForm 
          onSubmit={handleFormSubmit} 
          editingItem={editingItem} 
          onCancelEdit={() => setEditingItem(null)} 
        />
        
        <InventoryTable 
          items={items} 
          onEdit={(item) => setEditingItem(item)} 
          onDelete={handleDeleteItem} 
        />
      </div>
    </div>
  );
}