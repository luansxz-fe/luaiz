import React from 'react';
import { Item } from '../../types/item';
import { Button } from '../atoms/Button';

interface InventoryTableProps {
  items: Item[];
  onEdit: (item: Item) => void;
  onDelete: (id: string) => void;
}

export const InventoryTable: React.FC<InventoryTableProps> = ({ items, onEdit, onDelete }) => {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', textAlign: 'left' }}>
      <thead>
        <tr style={{ background: '#333', color: '#fff' }}>
          <th style={{ padding: '12px' }}>ID</th>
          <th style={{ padding: '12px' }}>Item</th>
          <th style={{ padding: '12px' }}>Classe</th>
          <th style={{ padding: '12px' }}>Nível</th>
          <th style={{ padding: '12px' }}>Ações</th>
        </tr>
      </thead>
      <tbody>
        {items.length === 0 ? (
          <tr>
            <td colSpan={5} style={{ padding: '12px', textAlign: 'center' }}>O banco de dados está sem dados. Adicione itens acima!</td>
          </tr>
        ) : (
          items.map((item) => (
            <tr key={item.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '12px' }}>{item.id}</td>
              <td style={{ padding: '12px', fontWeight: 'bold' }}>{item.name}</td>
              <td style={{ padding: '12px' }}>{item.character_class}</td>
              <td style={{ padding: '12px' }}><span style={{ background: '#eee', padding: '2px 8px', borderRadius: '10px' }}>Nv. {item.level}</span></td>
              <td style={{ padding: '12px', display: 'flex', gap: '8px' }}>
                <Button variant="warning" onClick={() => onEdit(item)}>Editar</Button>
                <Button variant="danger" onClick={() => onDelete(item.id!)}>Deletar</Button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};