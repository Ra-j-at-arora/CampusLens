import React, { useState } from 'react';
import { Search, Filter, UserCircle, Camera, Users, Heart, Lock } from 'lucide-react';
import StoryViewer from './StoryViewer';

export default function GalleryView({ events, media, searchQuery, setSearchQuery, selectedEventId, setSelectedEventId, isFaceMatchMode, setIsFaceMatchMode, onPhotoClick }) {
  const [showSelfieModal, setShowSelfieModal] = useState(false);
  const [hasUploadedSelfie, setHasUploadedSelfie] = useState(false);
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);

  const validStoryEvents = events.filter(event => media.some(m => m.eventId === (event.id || event.dbId) && m.isStory));

  const handleFindMeClick = () => {
    if (!hasUploadedSelfie) setShowSelfieModal(true);
    else setIsFaceMatchMode(!isFaceMatchMode);
  };

  const simulateSelfieUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setTimeout(() => {
        setHasUploadedSelfie(true);
        setShowSelfieModal(false);
        setIsFaceMatchMode(true);
        alert("Face ID registered successfully! AI has found your matches.");
      }, 1500);
    }
  };

  return (
    <div className="space-y-6">
      {activeStoryIndex !== null && (
        <StoryViewer storyEvents={validStoryEvents} allMedia={media} initialEventIndex={activeStoryIndex} onClose={() => setActiveStoryIndex(null)} />
      )}

      {showSelfieModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80">
          <div className="bg-white p-6 rounded-2xl max-w-md w-full text-center">
            <div className="mx-auto w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4"><UserCircle size={32} /></div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Setup Face ID</h3>
            <p className="text-slate-500 text-sm mb-6">Upload a reference selfie so our AI can scan the galleries and find photos containing your face.</p>
            <label className="block w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold cursor-pointer hover:bg-indigo-700 transition">
              Upload Reference Selfie
              <input type="file" accept="image/*" className="hidden" onChange={simulateSelfieUpload} />
            </label>
            <button onClick={() => setShowSelfieModal(false)} className="mt-4 text-slate-500 text-sm font-medium hover:text-slate-700">Cancel</button>
          </div>
        </div>
      )}

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {validStoryEvents.map((event, index) => {
          const eventMedia = media.filter(m => m.eventId === (event.id || event.dbId) && m.isStory);
          const coverPhoto = eventMedia[0].url;
          return (
            <div key={event.id || event.dbId} onClick={() => setActiveStoryIndex(index)} className="flex flex-col items-center gap-1.5 cursor-pointer flex-shrink-0 group">
              <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 group-hover:scale-105 transition-transform">
                <img src={coverPhoto} className="w-full h-full rounded-full border-2 border-white object-cover" />
              </div>
              <span className="text-xs font-semibold text-slate-700 truncate w-16 text-center">{event.name}</span>
            </div>
          );
        })}
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search Event, Tags, User, Date..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <div className="flex gap-3 w-full md:w-auto overflow-x-auto">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
            <select className="pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none text-sm font-medium" value={selectedEventId} onChange={(e) => setSelectedEventId(e.target.value)}>
              <option value="all">All Events</option>
              {events.map(e => <option key={e.id || e.dbId} value={e.id || e.dbId}>{e.name}</option>)}
            </select>
          </div>
          <button onClick={handleFindMeClick} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isFaceMatchMode ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>
            <UserCircle size={18} /> Find Me (AI)
          </button>
        </div>
      </div>

      {media.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
          <Camera className="mx-auto h-12 w-12 text-slate-300 mb-4" />
          <h3 className="text-lg font-medium text-slate-900">No media found</h3>
          <p className="text-slate-500 mt-1">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {media.map((item) => (
            <div key={item.dbId} className="break-inside-avoid relative group cursor-pointer rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1" onClick={() => onPhotoClick(item)}>
              {item.mediaType === 'video' ? <video src={item.url} className="w-full object-cover bg-slate-200" /> : <img src={item.url} alt="Event moment" className="w-full object-cover bg-slate-200" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <div className="flex justify-between items-end">
                  <div className="text-white space-y-1.5">
                    <p className="font-medium text-sm flex items-center gap-1.5"><Users size={14} /> {item.uploader}</p>
                    <div className="flex flex-wrap gap-1">
                      {item.aiTags?.slice(0, 2).map(tag => <span key={tag} className="text-[10px] bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">{tag}</span>)}
                    </div>
                  </div>
                  <div className="flex gap-3 text-white">
                    <span className="flex items-center gap-1 text-sm font-medium"><Heart size={16} className="fill-current text-rose-500" /> {item.likes || 0}</span>
                  </div>
                </div>
              </div>
              {item.isPrivate && <div className="absolute top-3 right-3 bg-slate-900/70 backdrop-blur-md text-white p-1.5 rounded-full"><Lock size={14} /></div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}