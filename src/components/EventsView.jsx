import React, { useState } from 'react';
import { Plus, Trash2, Calendar } from 'lucide-react';
import { addDoc, collection, deleteDoc, doc } from 'firebase/firestore';

export default function EventsView({ events, db, currentRole }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', date: '', category: 'Academic', description: '' });
  const [sortBy, setSortBy] = useState('date');

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, 'events'), { ...formData, createdAt: new Date().toISOString() });
    setFormData({ name: '', date: '', category: 'Academic', description: '' });
    setShowForm(false);
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm("Are you sure you want to delete this event?")) await deleteDoc(doc(db, 'events', eventId));
  };

  const sortedEvents = [...events].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'category') return a.category.localeCompare(b.category);
    return 0;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Managed Events</h2>
        <div className="flex gap-3 items-center">
          <select className="p-2 border border-slate-200 rounded-lg text-sm bg-white outline-none focus:ring-1 focus:ring-indigo-500 font-medium text-slate-600" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date">Sort by Date</option>
            <option value="name">Sort by Name</option>
            <option value="category">Sort by Category</option>
          </select>
          {(currentRole === 'Admin' || currentRole === 'Photographer') && !showForm && (
            <button onClick={() => setShowForm(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-indigo-700 transition"><Plus size={16} /> Create Event</button>
          )}
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleCreateEvent} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Create New Event</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div><label className="block text-sm font-medium text-slate-700 mb-1">Event Name</label><input required type="text" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} /></div>
            <div><label className="block text-sm font-medium text-slate-700 mb-1">Event Date</label><input required type="date" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} /></div>
            <div><label className="block text-sm font-medium text-slate-700 mb-1">Category</label><select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}><option value="Academic">Academic</option><option value="Cultural">Cultural</option><option value="Sports">Sports</option><option value="Technical">Technical</option></select></div>
            <div><label className="block text-sm font-medium text-slate-700 mb-1">Short Description</label><input required type="text" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} /></div>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white font-medium hover:bg-indigo-700 rounded-lg transition">Save Event</button>
          </div>
        </form>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedEvents.map(event => (
          <div key={event.id || event.dbId} className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow relative">
            <div className="flex justify-between items-start mb-4">
              <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 rounded-md text-xs font-semibold uppercase tracking-wide">{event.category}</span>
              {currentRole === 'Admin' && (
                <button onClick={() => handleDeleteEvent(event.id || event.dbId)} className="text-slate-300 hover:text-rose-500 hover:bg-rose-50 p-1.5 rounded-md transition" title="Delete Event"><Trash2 size={16} /></button>
              )}
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{event.name}</h3>
            <p className="text-slate-500 text-sm mb-4 line-clamp-2">{event.description}</p>
            <div className="flex items-center gap-2 text-sm text-slate-600 font-medium"><Calendar size={16} className="text-indigo-500" /> {event.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
