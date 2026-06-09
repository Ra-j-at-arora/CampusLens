import React, { useState, useEffect } from 'react';
import { Upload, X, CheckCircle } from 'lucide-react';
import { addDoc, collection } from 'firebase/firestore';

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export default function UploadView({ events, currentUser, userData, db, onUploadSuccess }) {
    const [dragActive, setDragActive] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState('');
    const [privacy, setPrivacy] = useState('Public');
    const [addToStory, setAddToStory] = useState(false);
    const [uploadState, setUploadState] = useState('idle');
    const [progressMsg, setProgressMsg] = useState('');
    const [filesData, setFilesData] = useState([]);

    useEffect(() => {
        if (events.length > 0 && !selectedEvent) setSelectedEvent(events[0].id || events[0].dbId);
    }, [events]);

    const handleDrag = (e) => { e.preventDefault(); e.stopPropagation(); setDragActive(e.type === "dragenter" || e.type === "dragover"); };
    const handleDrop = (e) => {
        e.preventDefault(); e.stopPropagation(); setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) processSelectedFiles(e.dataTransfer.files);
    };
    const handleFileInput = (e) => {
        if (e.target.files && e.target.files.length > 0) processSelectedFiles(e.target.files);
    };

    const processSelectedFiles = (newFiles) => {
        const fileArray = Array.from(newFiles).map(file => ({
            file: file, preview: URL.createObjectURL(file), type: file.type.startsWith('video/') ? 'video' : 'image', id: Math.random().toString(36).substring(7)
        }));
        setFilesData(prev => [...prev, ...fileArray]);
    };

    const removeFile = (idToRemove) => setFilesData(prev => prev.filter(f => f.id !== idToRemove));

    const uploadToCloudinary = async (file) => {
        const formData = new FormData();

        formData.append('file', file);
        formData.append('upload_preset', UPLOAD_PRESET);

        const response = await fetch(
            `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
            {
                method: 'POST',
                body: formData
            }
        );

        return (await response.json()).secure_url;
    };

    const submitUpload = async () => {
        if (filesData.length === 0 || !currentUser) return;
        try {
            setUploadState('processing');
            for (let i = 0; i < filesData.length; i++) {
                const item = filesData[i];
                setProgressMsg(`Uploading ${i + 1} of ${filesData.length}...`);
                const cloudUrl = await uploadToCloudinary(item.file);
                let generatedTags = ["campus", "event"];

                if (item.type === 'image') {
                    setProgressMsg(`Tagging ${i + 1} of ${filesData.length}...`);
                    try {
                        const base64Image = await new Promise((resolve) => {
                            const reader = new FileReader();
                            reader.onloadend = () => resolve(reader.result.split(',')[1]);
                            reader.readAsDataURL(item.file);
                        });
                        const aiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
                            method: 'POST', headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ contents: [{ parts: [{ text: "Reply ONLY with a comma-separated list of 4 descriptive single-word tags for this image." }, { inlineData: { mimeType: item.file.type || "image/jpeg", data: base64Image } }] }] })
                        });
                        const aiData = await aiRes.json();
                        generatedTags = aiData.candidates[0].content.parts[0].text.split(',').map(t => t.trim().toLowerCase());
                    } catch (aiError) { console.error("AI Tagging failed.", aiError); }
                } else { generatedTags.push("video"); }

                setProgressMsg(`Saving ${i + 1} of ${filesData.length}...`);
                await addDoc(collection(db, 'media'), {
                    eventId: selectedEvent, url: cloudUrl, mediaType: item.type, uploader: userData?.name || "User", uploaderId: currentUser.uid,
                    isPrivate: privacy === 'Private', isStory: addToStory, aiTags: generatedTags, likes: 0, likedBy: [], comments: [], faceMatch: Math.random() > 0.5, createdAt: new Date().toISOString()
                });
            }
            setUploadState('idle'); setFilesData([]); setProgressMsg(''); setAddToStory(false); onUploadSuccess();
        } catch (error) { console.error(error); setUploadState('idle'); setProgressMsg(''); }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2"><Upload className="text-indigo-600" /> Upload Media</h2>
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Select Event</label>
                        <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none" value={selectedEvent} onChange={(e) => setSelectedEvent(e.target.value)}>
                            {events.map(e => <option key={e.id || e.dbId} value={e.id || e.dbId}>{e.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Access Control</label>
                        <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none" value={privacy} onChange={(e) => setPrivacy(e.target.value)}>
                            <option value="Public">Public (Everyone)</option>
                            <option value="Private">Private (Club Members Only)</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Story Highlight</label>
                        <div className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-2 cursor-pointer" onClick={() => setAddToStory(!addToStory)}>
                            <div className={`w-5 h-5 flex items-center justify-center rounded border ${addToStory ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 bg-white'}`}>
                                {addToStory && <CheckCircle size={14} />}
                            </div>
                            <span className="text-sm text-slate-700 select-none">Add to Story</span>
                        </div>
                    </div>
                </div>

                <div className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer ${dragActive ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 hover:bg-slate-50'}`} onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}>
                    <Upload className="mx-auto h-12 w-12 text-slate-400 mb-4" />
                    <p className="text-slate-600 font-medium">Drag & drop photos or videos here</p>
                    <label className="mt-4 inline-block bg-white border border-slate-300 px-4 py-2 rounded-lg text-sm cursor-pointer hover:bg-slate-50">
                        Browse Files<input type="file" multiple accept="image/*,video/*" className="hidden" onChange={handleFileInput} />
                    </label>
                </div>

                {filesData.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 mt-4">
                        {filesData.map((item) => (
                            <div key={item.id} className="relative rounded-lg overflow-hidden bg-slate-100 border border-slate-200 aspect-square">
                                <button onClick={() => removeFile(item.id)} className="absolute top-1 right-1 p-1 bg-white/90 rounded-full shadow-sm hover:bg-rose-50 hover:text-rose-500 z-10 transition"><X size={14} /></button>
                                {item.type === 'image' ? <img src={item.preview} className="w-full h-full object-cover" /> : <video src={item.preview} className="w-full h-full object-cover" />}
                            </div>
                        ))}
                    </div>
                )}

                <button disabled={filesData.length === 0 || uploadState !== 'idle'} onClick={submitUpload} className={`w-full py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 ${filesData.length === 0 ? 'bg-slate-300' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
                    {uploadState === 'idle' ? `Upload ${filesData.length > 0 ? filesData.length : ''} to Gallery` : progressMsg}
                </button>
            </div>
        </div>
    );
}
