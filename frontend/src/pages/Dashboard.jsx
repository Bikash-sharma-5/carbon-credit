import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard(){
  const [projects, setProjects] = useState([]);
  useEffect(()=> {
    axios.get('http://localhost:5000/api/projects').then(r=> setProjects(r.data));
  }, []);
  return (
    <div>
      <h2 className="text-2xl mb-3">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map(p => (
          <div key={p._id} className="border p-4 rounded">
            <h3 className="font-bold">{p.name}</h3>
            <p>Area: {p.areaHa}</p>
            <p>Status: {p.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
