import React, { useState, useEffect } from 'react';
import { Item } from '../../types/item';
import { FormField } from '../molecules/FormField';
import { Input } from '../atoms/Input';
import { Select } from '../atoms/Select';
import { Button } from '../atoms/Button';

interface InventoryFormProps {
  onSubmit: (item: Item) => void;
  editingItem: Item | null;
  onCancelEdit: () => void;
}

export const InventoryForm: React.FC<InventoryFormProps> = ({ onSubmit, editingItem, onCancelEdit }) => {
  const [name, setName] = useState('');
  const [characterClass, setCharacterClass] = useState('');
  const [level, setLevel] = useState(1);

  const classes = ['Guerreiro', 'Mago', 'Ladino', 'Clérigo', 'Arqueiro'];

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setCharacterClass(editingItem.character_class);
      setLevel(editingItem.level);
    } else {
      clearForm();
    }
  }, [editingItem]);

  const clearForm = () => {
    setName('');
    setCharacterClass('');
    setLevel(1);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !characterClass) return alert('Por favor, preencha todos os campos!');
    
    onSubmit({
      id: editingItem?.id,
      name,
      character_class: characterClass,
      level: Number(level),
    });
    clearForm();
  };

  return (
    <form onSubmit={handleFormSubmit} style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', background: '#f9f9f9' }}>
      <h3>{editingItem ? '🔮 Editar Item Arcano' : '⚔️ Forjar Novo Item'}</h3>
      
      <FormField label="Nome do Item">
        <Input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Machado de Ragnar" />
      </FormField>

      <FormField label="Classe do Personagem">
        <Select options={classes} value={characterClass} onChange={(e) => setCharacterClass(e.target.value)} />
      </FormField>

      <FormField label="Nível Mínimo">
        <Input type="number" min="1" max="100" value={level} onChange={(e) => setLevel(Number(e.target.value))} />
      </FormField>

      <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
        <Button type="submit" variant={editingItem ? 'warning' : 'primary'}>
          {editingItem ? 'Atualizar' : 'Salvar no Inventário'}
        </Button>
        {editingItem && (
          <Button type="button" variant="danger" onClick={onCancelEdit}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
};