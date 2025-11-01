import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api';

export default function Product(){
  const { id } = useParams();
  const [p, setP] = useState(null);
  useEffect(()=>{
    API.get('/products/'+id).then(r=> setP(r.data)).catch(e=> console.error(e));
  },[id]);
  if(!p) return <div>Loading...</div>;
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <img src={p.images?.[0]||'https://via.placeholder.com/600x400'} alt={p.name} className="w-full rounded shadow" />
      </div>
      <div>
        <h2 className="text-2xl font-bold">{p.name}</h2>
        <p className="mt-2 text-gray-700">{p.description}</p>
        <p className="mt-4 text-2xl font-semibold">₹{p.price}</p>
        <button className="mt-6 px-4 py-2 bg-green-600 text-white rounded">Add to cart</button>
      </div>
    </div>
  )
}
