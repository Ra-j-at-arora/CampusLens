import React, { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { collection, query, where, onSnapshot, updateDoc, doc } from 'firebase/firestore';

export default function NotificationBell({ db, userId }) {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!userId) return;
    const q = query(collection(db, 'notifications'), where("targetUserId", "==", userId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notifs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      notifs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setNotifications(notifs);
    });
    return () => unsubscribe();
  }, [db, userId]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAllAsRead = () => {
    notifications.forEach(async (notif) => {
      if (!notif.isRead) {
        await updateDoc(doc(db, 'notifications', notif.id), { isRead: true });
      }
    });
  };

  return (
    <div className="relative">
      <button onClick={() => { setIsOpen(!isOpen); markAllAsRead(); }} className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition">
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-50">
          <div className="p-3 border-b border-slate-100 bg-slate-50 font-bold text-sm text-slate-700">Notifications</div>
          <div className="max-h-64 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-sm text-slate-500">No new notifications</div>
            ) : (
              notifications.map(n => (
                <div key={n.id} className="p-3 border-b border-slate-50 hover:bg-slate-50 text-sm text-slate-700">
                  {n.message}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}