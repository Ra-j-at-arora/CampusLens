import React, { useState, useEffect } from 'react';
import { Camera, Shield, LogOut } from 'lucide-react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, onSnapshot, doc, getDoc } from 'firebase/firestore';

// Import initialized Firebase instances
import { auth, db } from './firebase';

// Import Components
import AuthScreen from './components/AuthScreen';
import NotificationBell from './components/NotificationBell';
import GalleryView from './components/GalleryView';
import UploadView from './components/UploadView';
import EventsView from './components/EventsView';
import PhotoModal from './components/PhotoModal';

export default function App() {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [activeTab, setActiveTab] = useState('gallery');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEventId, setSelectedEventId] = useState('all');
  const [isFaceMatchMode, setIsFaceMatchMode] = useState(false);

  const [mediaItems, setMediaItems] = useState([]);
  const [events, setEvents] = useState([]);
  const [selectedMedia, setSelectedMedia] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (userDoc.exists()) setUserData(userDoc.data());
        else setUserData({ name: currentUser.displayName || "Unknown", role: "Viewer" });
      } else {
        setUserData(null);
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    const unsubEvents = onSnapshot(collection(db, 'events'), (snap) => {
      setEvents(snap.docs.map(d => ({ dbId: d.id, ...d.data() })));
    });
    const unsubMedia = onSnapshot(collection(db, 'media'), (snap) => {
      const fetchedMedia = snap.docs.map(d => ({ dbId: d.id, ...d.data() }));
      setMediaItems(fetchedMedia);
      if (selectedMedia) {
        const updatedSelected = fetchedMedia.find(m => m.dbId === selectedMedia.dbId);
        if (updatedSelected) setSelectedMedia(updatedSelected);
      }
    });
    return () => { unsubEvents(); unsubMedia(); };
  }, [user, selectedMedia]);

  const handleSignOut = () => signOut(auth);

  if (authLoading) return <div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="animate-spin h-10 w-10 border-4 border-indigo-600 border-t-transparent rounded-full"></div></div>;
  if (!user) return <AuthScreen db={db} auth={auth} />;

  const currentRole = userData?.role || 'Viewer';
  const filteredMedia = mediaItems.filter(media => {
    if (media.isPrivate && currentRole === 'Viewer') return false;
    if (selectedEventId !== 'all' && media.eventId !== selectedEventId) return false;
    if (isFaceMatchMode && media.uploaderId !== user.uid) return false;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTags = media.aiTags?.some(tag => tag.toLowerCase().includes(query));
      const matchesUploader = media.uploader?.toLowerCase().includes(query);
      const parentEvent = events.find(e => (e.id || e.dbId) === media.eventId);
      const matchesEventName = parentEvent?.name?.toLowerCase().includes(query);
      const matchesDate = media.createdAt?.includes(query);
      return matchesTags || matchesUploader || matchesEventName || matchesDate;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <div className="bg-indigo-600 p-2 rounded-lg text-white"><Camera size={24} /></div>
              <span className="font-bold text-xl tracking-tight text-slate-800">CampusLens</span>
            </div>

            <div className="hidden md:flex space-x-8">
              <button onClick={() => setActiveTab('gallery')} className={`font-medium ${activeTab === 'gallery' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}>Gallery</button>
              <button onClick={() => setActiveTab('events')} className={`font-medium ${activeTab === 'events' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}>Events</button>
              {(currentRole === 'Admin' || currentRole === 'Photographer') && (
                <button onClick={() => setActiveTab('upload')} className={`font-medium ${activeTab === 'upload' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}>Upload</button>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
                <Shield size={14} className="text-indigo-600" />
                <span className="text-sm font-semibold text-slate-700">{userData?.name} ({currentRole})</span>
              </div>
              <NotificationBell db={db} userId={user?.uid} />
              <button onClick={handleSignOut} className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-full transition" title="Logout"><LogOut size={20} /></button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'gallery' && <GalleryView events={events} media={filteredMedia} searchQuery={searchQuery} setSearchQuery={setSearchQuery} selectedEventId={selectedEventId} setSelectedEventId={setSelectedEventId} isFaceMatchMode={isFaceMatchMode} setIsFaceMatchMode={setIsFaceMatchMode} onPhotoClick={setSelectedMedia} />}
        {activeTab === 'upload' && <UploadView events={events} currentUser={user} userData={userData} db={db} onUploadSuccess={() => setActiveTab('gallery')} />}
        {activeTab === 'events' && <EventsView events={events} db={db} currentRole={currentRole} />}
      </main>

      {selectedMedia && <PhotoModal media={selectedMedia} event={events.find(e => e.id === selectedMedia.eventId)} onClose={() => setSelectedMedia(null)} userData={userData} db={db} />}
    </div>
  );
}




