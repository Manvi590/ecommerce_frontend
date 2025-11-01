import React, { useState } from 'react';
import API from '../api';

export default function Auth(){
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const submit = async (e)=>{
    e.preventDefault();
    try{
      const url = mode === 'login' ? '/auth/login' : '/auth/signup';
      const res = await API.post(url, form);
      alert('Success - token received. Check console.');
      console.log(res.data); localStorage.setItem('token', res.data.token);
    }catch(err){ alert(err.response?.data?.message || err.message) }
  }
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">{mode==='login'?'Login':'Create account'}</h2>
      <form onSubmit={submit} className="space-y-3">
        {mode==='signup' && <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" className="w-full p-2 border rounded"/>}
        <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" className="w-full p-2 border rounded"/>
        <input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Password" className="w-full p-2 border rounded"/>
        <button className="w-full py-2 bg-indigo-600 text-white rounded">{mode==='login'?'Login':'Sign up'}</button>
      </form>
      <div className="mt-3 text-sm text-center">
        <button onClick={()=>setMode(mode==='login'?'signup':'login')} className="text-indigo-600 hover:underline">
          {mode==='login'?'Create an account':'Have an account? Login'}
        </button>
      </div>
    </div>
  )
}
