import React from 'react';

export default function ProductoList({ productos, onEdit, onDelete }) {
  return (
    <table className="table">
      <thead>
        <tr><th>Id</th><th>Nombre</th><th>Precio</th><th>Stock</th><th>Acciones</th></tr>
      </thead>
      <tbody>
        {productos.map(p => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.nombre}</td>
            <td>{p.precio?.toFixed ? p.precio.toFixed(2) : p.precio}</td>
            <td>{p.stock}</td>
            <td>
              <button className="btn-link" onClick={() => onEdit(p)}>Editar</button> |{' '}
              <button className="btn-link" onClick={() => onDelete(p.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
