import React, { useEffect, useState } from 'react';
import { getProductos, createProducto, updateProducto, deleteProducto } from './services/api';
import ProductoForm from './components/ProductoForm';
import ProductoList from './components/ProductoList';

export default function App() {
  const [productos, setProductos] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try { const data = await getProductos(); setProductos(data || []); }
    catch (err) { console.error(err); alert('Error al cargar productos'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleSave = async (payload, id) => {
    try {
      if (id) {
        await updateProducto(id, { id, ...payload });
        setEditing(null);
      } else {
        await createProducto(payload);
      }
      await load();
    } catch (err) {
      console.error(err);
      alert('Error al guardar');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Eliminar producto?')) return;
    try {
      await deleteProducto(id);
      await load();
    } catch (err) {
      console.error(err);
      alert('Error al eliminar');
    }
  };

  return (
    <div className="container">
      <h1>CRUD Productos</h1>
      <ProductoForm onSave={handleSave} editing={editing} onCancel={() => setEditing(null)} />
      {loading ? <p>Cargando...</p> : <ProductoList productos={productos} onEdit={p => setEditing(p)} onDelete={handleDelete} />}
    </div>
  );
}