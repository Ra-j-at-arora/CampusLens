import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function StoryViewer({ storyEvents, allMedia, initialEventIndex, onClose }) {
  const [eventIdx, setEventIdx] = useState(initialEventIndex);
  const [mediaIdx, setMediaIdx] = useState(0);

  const currentEvent = storyEvents[eventIdx];
  const storyMedia = allMedia.filter(m => m.eventId === (currentEvent.id || currentEvent.dbId) && m.isStory);

  useEffect(() => {
    if (storyMedia.length === 0) return;
    const timer = setInterval(() => { handleNext(); }, 5000);
    return () => clearInterval(timer);
  }, [eventIdx, mediaIdx, storyMedia.length, storyEvents.length]);

  const handleNext = () => {
    if (mediaIdx < storyMedia.length - 1) {
      setMediaIdx(prev => prev + 1);
    } else {
      if (eventIdx < storyEvents.length - 1) {
        setEventIdx(prev => prev + 1);
        setMediaIdx(0);
      } else {
        onClose();
      }
    }
  };

  const handlePrev = () => {
    if (mediaIdx > 0) {
      setMediaIdx(prev => prev - 1);
    } else {
      if (eventIdx > 0) {
        setEventIdx(prev => prev - 1);
        const prevEvent = storyEvents[eventIdx - 1];
        const prevEventMedia = allMedia.filter(m => m.eventId === (prevEvent.id || prevEvent.dbId) && m.isStory);
        setMediaIdx(prevEventMedia.length - 1);
      }
    }
  };

  if (storyMedia.length === 0) return null;
  const currentItem = storyMedia[mediaIdx];

  return (
    <div className="fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center">
      <div className="absolute top-0 left-0 w-full p-4 flex gap-1 z-10">
        {storyMedia.map((_, idx) => (
          <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
            <div className="h-full bg-white transition-all ease-linear" style={{ width: idx < mediaIdx ? '100%' : idx === mediaIdx ? '100%' : '0%', transitionDuration: idx === mediaIdx ? '5s' : '0s' }} />
          </div>
        ))}
      </div>
      <div className="absolute top-8 left-0 w-full p-4 flex justify-between items-center z-10 text-white">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-fuchsia-600 p-[2px]">
            <img src={storyMedia[0].url} className="w-full h-full rounded-full border border-black object-cover" />
          </div>
          <span className="font-bold text-sm drop-shadow-md">{currentEvent.name}</span>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition"><X size={24} /></button>
      </div>
      <div className="w-full h-full max-w-lg relative flex items-center justify-center">
        {currentItem.mediaType === 'video' ? (
          <video src={currentItem.url} autoPlay muted className="w-full h-full object-contain" />
        ) : (
          <img src={currentItem.url} className="w-full h-full object-contain" />
        )}
        <div onClick={handlePrev} className="absolute top-0 left-0 w-1/3 h-full cursor-pointer z-10" />
        <div onClick={handleNext} className="absolute top-0 right-0 w-2/3 h-full cursor-pointer z-10" />
      </div>
    </div>
  );
}