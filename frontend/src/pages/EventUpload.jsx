import React, { useState } from 'react';
import axios from 'axios';

export default function EventUpload(){
  const [projectId, setProjectId] = useState('');
  const [co2e, setCo2e] = useState('');
  const [files, setFiles] = useState([]);

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('projectId', projectId);
    fd.append('co2eEstimate', co2e);
    Array.from(files).forEach(f => fd.append('files', f));
    const res = await axios.post('http://localhost:5000/api/events', fd, { headers: { 'Content-Type': 'multipart/form-data' }});
    alert('Uploaded: ' + res.data._id);
  };

  return (
    <div>
      <h2 className="text-2xl mb-3">Upload Event</h2>
      <form onSubmit={submit} className="space-y-3">
        <input value={projectId} onChange={e=>setProjectId(e.target.value)} placeholder="Project ID" className="border p-2 w-full" />
        <input value={co2e} onChange={e=>setCo2e(e.target.value)} placeholder="CO2e estimate" className="border p-2 w-full" />
        <input type="file" multiple onChange={e=>setFiles(e.target.files)} />
        <button className="bg-green-700 text-white px-4 py-2">Upload</button>
      </form>
    </div>
  );
}
