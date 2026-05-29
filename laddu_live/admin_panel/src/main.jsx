import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { api } from './services/api.js';
import './style.css';

function AdminApp() {
  const [dashboard, setDashboard] = useState(null);
  const [reports, setReports] = useState([]);
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get('/admin/dashboard'),
      api.get('/admin/reports'),
      api.get('/admin/rooms/live')
    ]).then(([dash, reportData, roomData]) => {
      setDashboard(dash.data);
      setReports(reportData.data.reports);
      setRooms(roomData.data.rooms);
    }).catch(console.error);
  }, []);

  return <main>
    <header><h1>Laddu Live Admin</h1><p>Moderation, revenue, gifts, rooms, and safety operations.</p></header>
    <section className="grid">
      <Metric label="Users" value={dashboard?.users ?? '—'} />
      <Metric label="Live Rooms" value={dashboard?.liveRooms ?? '—'} />
      <Metric label="Open Reports" value={dashboard?.openReports ?? '—'} />
      <Metric label="Revenue" value={`₹${((dashboard?.revenuePaise ?? 0) / 100).toFixed(2)}`} />
    </section>
    <section className="panel"><h2>Live Room Monitoring</h2>{rooms.map((room) => <p key={room._id}>{room.title} — {room.participantCount} participants</p>)}</section>
    <section className="panel"><h2>Reports Queue</h2>{reports.map((report) => <p key={report._id}>{report.reason} — {report.status}</p>)}</section>
  </main>;
}

function Metric({ label, value }) { return <article className="metric"><span>{label}</span><strong>{value}</strong></article>; }

createRoot(document.getElementById('root')).render(<AdminApp />);
