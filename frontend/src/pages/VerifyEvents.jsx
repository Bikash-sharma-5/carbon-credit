import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function VerifyEvents(){
  const [events, setEvents] = useState([]);

  useEffect(()=> {
    axios.get('http://localhost:5000/api/events').then(r=> setEvents(r.data || []));
  }, []);

  const verify = async (id) => {
    const res = await axios.put(`http://localhost:5000/api/events/${id}/verify`, { issueAmount: 10, recipientAddress: '' });
    alert('Verified');
  };

  return (
    <div>
      <h2 className="text-2xl mb-3">Verify Events</h2>
      {events.map(ev => (
        <div key={ev._id} className="border p-3 mb-2">
          <p>Project: {ev.projectId}</p>
          <p>CO2e: {ev.co2eEstimate}</p>
          <p>Verified: {String(ev.verified)}</p>
          <button onClick={()=>verify(ev._id)} className="bg-blue-600 text-white px-3 py-1 mt-2">Verify & Issue</button>
        </div>
      ))}
    </div>
  );
}
