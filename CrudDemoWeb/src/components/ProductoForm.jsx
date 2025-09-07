import React, { useEffect, useState } from 'react';

export default function ProductoForm({ onSave, editing, onCancel }) {
  const [producto, setProducto] = useState({ nombre: '', precio: '', stock: '' });

  useEffect(() => {
    if (editing) setProducto({ nombre: editing.nombre ?? '', precio: editing.precio ?? '', stock: editing.stock ?? '' });
    else setProducto({ nombre: '', precio: '', stock: '' });
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validaciones simples
    if (!producto.nombre.trim()) return alert('Nombre obligatorio');
    const payload = {
      nombre: producto.nombre.trim(),
      precio: parseFloat(producto.precio) || 0,
      stock: parseInt(producto.stock || 0, 10)
    };
    onSave(payload, editing?.id);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Nombre" value={producto.nombre} onChange={e => setProducto({...producto, nombre: e.target.value})} />
      <input type="number" step="0.01" placeholder="Precio" value={producto.precio} onChange={e => setProducto({...producto, precio: e.target.value})} />
      <input type="number" placeholder="Stock" value={producto.stock} onChange={e => setProducto({...producto, stock: e.target.value})} />
      <button type="submit">{editing ? 'Actualizar' : 'Crear'}</button>
      {editing && <button type="button" onClick={onCancel}>Cancelar</button>}
    </form>
  );
}
