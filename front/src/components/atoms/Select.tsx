import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: string[];
}

export const Select: React.FC<SelectProps> = ({ options, ...props }) => {
  return (
    <select style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', width: '100%' }} {...props}>
      <option value="">Selecione uma classe...</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
};