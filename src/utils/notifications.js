import { addDoc, collection } from 'firebase/firestore';

export const sendNotification = async (db, targetUserId, message) => {
  if (!targetUserId) return;
  await addDoc(collection(db, 'notifications'), {
    targetUserId: targetUserId,
    message: message,
    isRead: false,
    createdAt: new Date().toISOString()
  });
};
