import React, { useState } from 'react';
import { Heart, CheckCircle, Share2, Download, Tag, Bookmark, Trash2, X } from 'lucide-react';
import { updateDoc, doc, increment, arrayRemove, arrayUnion, deleteDoc } from 'firebase/firestore';
import { sendNotification } from '../utils/notifications';

export default function PhotoModal({ media, event, onClose, userData, db }) {
  const [commentText, setCommentText] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [shareCopied, setShareCopied] = useState(false);

  const currentUserId = userData?.uid;
  const hasLiked = media.likedBy?.includes(currentUserId);
  const hasFavorited = media.favoritedBy?.includes(currentUserId);
  const canDelete = userData?.role === 'Admin' || media.uploaderId === currentUserId;

  const handleDownload = () => {
    let downloadUrl = media.url;
    if (downloadUrl.includes('cloudinary.com')) {
      const safeEventName = event?.name || 'Event';
      const userRole = userData?.role || 'Viewer';
      const watermarkText = encodeURIComponent(`CampusLens - ${safeEventName} | ${userRole}`);
      const [baseUrl, imagePath] = downloadUrl.split('/upload/');
      const transformation = `upload/fl_attachment/l_text:Arial_40_bold:${watermarkText},co_white,g_south_east,x_20,y_20/`;
      downloadUrl = `${baseUrl}/${transformation}${imagePath}`;
    }
    window.location.href = downloadUrl;
  };

  const handleLike = async () => {
    if (!currentUserId) return;
    if (hasLiked) {
      await updateDoc(doc(db, 'media', media.dbId), { likes: increment(-1), likedBy: arrayRemove(currentUserId) });
    } else {
      await updateDoc(doc(db, 'media', media.dbId), { likes: increment(1), likedBy: arrayUnion(currentUserId) });
      if (media.uploaderId !== currentUserId) sendNotification(db, media.uploaderId, `${userData.name} liked your photo.`);
    }
  };

  const handleFavourite = async () => {
    if (!currentUserId) return;
    if (hasFavorited) await updateDoc(doc(db, 'media', media.dbId), { favoritedBy: arrayRemove(currentUserId) });
    else await updateDoc(doc(db, 'media', media.dbId), { favoritedBy: arrayUnion(currentUserId) });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(media.url);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;
    await updateDoc(doc(db, 'media', media.dbId), {
      comments: arrayUnion({ id: Date.now(), user: userData?.name || "User", text: commentText, timestamp: new Date().toISOString() })
    });
    if (media.uploaderId !== currentUserId) sendNotification(db, media.uploaderId, `${userData.name} commented on your upload.`);
    setCommentText('');
  };

  const handleTagUser = async () => {
    if (!tagInput.trim()) return;
    await updateDoc(doc(db, 'media', media.dbId), { taggedUsers: arrayUnion(tagInput.trim()) });
    if (media.uploaderId !== currentUserId) sendNotification(db, media.uploaderId, `${userData.name} tagged someone in your photo.`);
    setTagInput('');
  };

  const handleDeleteMedia = async () => {
    if (window.confirm("Are you sure you want to delete this photo permanently?")) {
      await deleteDoc(doc(db, 'media', media.dbId));
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/90" onClick={onClose}></div>
      <div className="relative w-full max-w-6xl max-h-[90vh] bg-white rounded-2xl overflow-hidden flex flex-col md:flex-row">
        
        <div className="w-full md:w-2/3 bg-black flex items-center justify-center relative">
          {media.mediaType === 'video' ? (
            <video src={media.url} controls autoPlay className="max-w-full max-h-[90vh] object-contain" />
          ) : (
            <img src={media.url} className="max-w-full max-h-[90vh] object-contain" />
          )}
          {media.taggedUsers && media.taggedUsers.length > 0 && (
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
              {media.taggedUsers.map((tag, idx) => (
                <span key={idx} className="bg-black/60 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm shadow-sm"><Tag size={10} className="inline mr-1"/>{tag}</span>
              ))}
            </div>
          )}
        </div>
        
        <div className="w-full md:w-1/3 flex flex-col bg-white">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">{media.uploader?.charAt(0) || 'U'}</div>
              <div><p className="font-bold text-sm">{media.uploader}</p></div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={handleFavourite} className={`p-2 rounded-full transition ${hasFavorited ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100'}`}><Bookmark size={20} className={hasFavorited ? "fill-current" : ""} /></button>
              {canDelete && <button onClick={handleDeleteMedia} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition"><Trash2 size={20}/></button>}
              <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full"><X size={20}/></button>
            </div>
          </div>
          
          <div className="p-5 overflow-y-auto flex-1">
            <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4 gap-2">
              <div className="flex gap-2">
                <button onClick={handleLike} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${hasLiked ? 'bg-rose-100 text-rose-700' : 'bg-rose-50 hover:bg-rose-100 text-rose-600'}`}>
                  <Heart size={18} className={hasLiked ? "fill-current" : ""} /><span>{media.likes || 0}</span>
                </button>
                <button onClick={handleShare} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${shareCopied ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-50 hover:bg-blue-100 text-blue-600'}`}>
                  {shareCopied ? <CheckCircle size={18} /> : <Share2 size={18} />}<span>{shareCopied ? 'Copied!' : 'Share'}</span>
                </button>
              </div>
              <button onClick={handleDownload} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition"><Download size={16}/> Save</button>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tag Friends</h4>
              <div className="flex gap-2 relative">
                <input type="text" placeholder="Type a name..." className="w-full border border-slate-200 rounded-lg py-1.5 pl-3 pr-16 text-sm outline-none" value={tagInput} onChange={e => setTagInput(e.target.value)} />
                <button onClick={handleTagUser} className="absolute right-2 top-1/2 -translate-y-1/2 font-semibold text-xs text-indigo-600 hover:text-indigo-800">Add Tag</button>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Comments</h4>
              <div className="space-y-4">
                {media.comments?.map(c => (
                  <div key={c.id} className="flex gap-3">
                    <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-xs font-bold">{c.user.charAt(0)}</div>
                    <p className="text-sm"><span className="font-bold mr-2">{c.user}</span>{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="p-4 border-t bg-slate-50">
            <div className="flex gap-2 relative">
              <input type="text" placeholder="Add comment..." className="w-full border rounded-full py-2 pl-4 pr-12 text-sm outline-none" value={commentText} onChange={e => setCommentText(e.target.value)} />
              <button onClick={handleComment} className="absolute right-4 top-1/2 -translate-y-1/2 font-semibold text-sm text-indigo-600">Post</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}