import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Projects(){
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name:'', location:'', areaHa:'' });

  useEffect(()=> {
    axios.get('http://localhost:5000/api/projects').then(r=> setProjects(r.data));
  }, []);

  const create = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/projects', form);
    setForm({ name:'', location:'', areaHa:'' });
    const r = await axios.get('http://localhost:5000/api/projects');
    setProjects(r.data);
  };

  return (
    <div>
      <h2 className="text-2xl mb-3">Projects</h2>
      <form onSubmit={create} className="mb-4 space-y-2">
        <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" className="border p-2 w-full" />
        <input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Location" className="border p-2 w-full" />
        <input value={form.areaHa} onChange={e=>setForm({...form,areaHa:e.target.value})} placeholder="Area (ha)" className="border p-2 w-full" />
        <button className="bg-green-700 text-white px-4 py-2">Create Project</button>
      </form>

      <div className="grid md:grid-cols-3 gap-4">
        {projects.map(p => (
          <div key={p._id} className="border p-4 rounded">
            <h3 className="font-bold">{p.name}</h3>
            <p>{p.description}</p>
            <p>Area: {p.areaHa}</p>
            <p>Status: {p.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
