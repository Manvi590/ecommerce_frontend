import React, { useEffect, useState } from 'react';
import API from '../api';
import { Link } from 'react-router-dom';

export default function Home(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{
    API.get('/products').then(r=> setProducts(r.data.products || [])).catch(e=> console.error(e));
  },[]);
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.length===0 && <div className="p-8 bg-white rounded shadow">No products yet. Use backend POST /api/products to add sample products.</div>}
        {products.map(p=> (
          <div key={p._id} className="bg-white rounded shadow p-4">
            <img src={p.images?.[0] || 'https://via.placeholder.com/300x200'} alt={p.name} className="w-full h-44 object-cover rounded"/>
            <h3 className="mt-2 font-medium">{p.name}</h3>
            <p className="text-lg font-semibold">₹{p.price}</p>
            <div className="mt-2">
              <Link to={'/product/'+p._id} className="inline-block px-3 py-1 bg-indigo-600 text-white rounded">View</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
