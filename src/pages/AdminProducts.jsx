import React, { useEffect, useState } from 'react';
import API from '../api';

function Sidebar(){ 
  return (
    <aside className="w-64 p-4 bg-white rounded shadow h-full">
      <h3 className="text-lg font-bold mb-4">Admin</h3>
      <nav className="space-y-2">
        <a href="/admin/products" className="block p-2 rounded hover:bg-gray-100">Products</a>
      </nav>
    </aside>
  )
}

function ProductRow({p, onEdit, onDelete}) {
  return (
    <tr>
      <td className="px-4 py-2 border">{p._id}</td>
      <td className="px-4 py-2 border"><img src={p.images?.[0]} className="w-20 h-12 object-cover" alt="" /></td>
      <td className="px-4 py-2 border">{p.name}</td>
      <td className="px-4 py-2 border">₹{p.price}</td>
      <td className="px-4 py-2 border">
        <button onClick={()=>onEdit(p)} className="px-2 py-1 mr-2 bg-yellow-400 rounded">Edit</button>
        <button onClick={()=>onDelete(p._id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
      </td>
    </tr>
  )
}

export default function AdminProducts(){
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name:'', description:'', price:0, category:'', brand:'', stock:0, images:[] });
  const token = localStorage.getItem('token');

  useEffect(()=>{ fetchProducts(); },[]);

  const fetchProducts = async ()=> {
    const res = await API.get('/products');
    setProducts(res.data.products || []);
  }

  const openCreate = ()=> { setEditing(null); setForm({ name:'', description:'', price:0, category:'', brand:'', stock:0, images:[] }); setModalOpen(true); }
  const openEdit = (p)=> { setEditing(p); setForm({...p}); setModalOpen(true); }

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    const res = await API.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data', Authorization: 'Bearer '+token } });
    setForm(f=> ({ ...f, images: [res.data.url, ...(f.images||[]) ] }));
  }

  const save = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        const res = await API.put('/products/'+editing._id, form, { headers: { Authorization: 'Bearer '+token } });
      } else {
        const res = await API.post('/products', form, { headers: { Authorization: 'Bearer '+token } });
      }
      setModalOpen(false);
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }

  const del = async (id)=> {
    if(!confirm('Delete product?')) return;
    await API.delete('/products/'+id, { headers: { Authorization: 'Bearer '+token } });
    fetchProducts();
  }

  return (
    <div className="grid grid-cols-6 gap-6">
      <Sidebar />
      <div className="col-span-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">Products</h2>
          <div>
            <button onClick={openCreate} className="px-4 py-2 bg-green-600 text-white rounded">Add Product</button>
          </div>
        </div>

        <div className="bg-white rounded shadow overflow-auto">
          <table className="min-w-full">
            <thead><tr>
              <th className="px-4 py-2 border">ID</th>
              <th className="px-4 py-2 border">Image</th>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Price</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr></thead>
            <tbody>
              {products.map(p=> <ProductRow key={p._id} p={p} onEdit={openEdit} onDelete={del} />)}
            </tbody>
          </table>
        </div>

        {modalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
            <div className="bg-white w-11/12 md:w-3/4 p-6 rounded shadow">
              <h3 className="text-xl mb-3">{editing?'Edit Product':'Create Product'}</h3>
              <form onSubmit={save} className="space-y-3">
                <div className="grid md:grid-cols-2 gap-3">
                  <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="p-2 border rounded"/>
                  <input placeholder="Price" type="number" value={form.price} onChange={e=>setForm({...form, price: Number(e.target.value)})} className="p-2 border rounded"/>
                </div>
                <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} className="w-full p-2 border rounded"/>
                <div className="grid md:grid-cols-3 gap-3">
                  <input placeholder="Category" value={form.category} onChange={e=>setForm({...form, category:e.target.value})} className="p-2 border rounded"/>
                  <input placeholder="Brand" value={form.brand} onChange={e=>setForm({...form, brand:e.target.value})} className="p-2 border rounded"/>
                  <input placeholder="Stock" type="number" value={form.stock} onChange={e=>setForm({...form, stock: Number(e.target.value)})} className="p-2 border rounded"/>
                </div>

                <div>
                  <label className="block mb-1">Upload image</label>
                  <input type="file" onChange={handleUpload} />
                  <div className="flex space-x-2 mt-2">
                    {(form.images||[]).map((u,i)=> <img key={i} src={u} className="w-20 h-12 object-cover rounded" alt="" />)}
                  </div>
                </div>

                <div className="flex justify-end space-x-2">
                  <button type="button" onClick={()=>setModalOpen(false)} className="px-4 py-2 border rounded">Cancel</button>
                  <button className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
