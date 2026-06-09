import React, { useState } from 'react';
import { Camera, Shield } from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const ROLES = ['Admin', 'Photographer', 'Club Member', 'Viewer'];

export default function AuthScreen({ auth, db }) {
  const [role, setRole] = useState('Viewer');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (!userDoc.exists()) {
        await setDoc(userDocRef, {
          uid: user.uid,
          email: user.email,
          name: user.displayName || 'Unknown User',
          role: role,
          createdAt: new Date().toISOString()
        });
      }
    } catch (err) {
      setError(err.message.replace('Firebase:', '').trim());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="inline-flex bg-indigo-600 p-3 rounded-xl text-white mb-4 shadow-lg"><Camera size={32} /></div>
        <h2 className="text-3xl font-extrabold text-slate-900">CampusLens</h2>
        <p className="mt-2 text-sm text-slate-600">Event & Media Management Platform</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-6 text-center">Sign in to your account</h3>
          {error && <div className="mb-4 bg-rose-50 text-rose-600 p-3 rounded-lg text-sm font-medium border border-rose-200">{error}</div>}

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700">Select Role (For new users)</label>
              <div className="mt-1 relative">
                <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <select
                  value={role}
                  onChange={e => setRole(e.target.value)}
                  className="appearance-none block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                >
                  {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <p className="mt-2 text-xs text-slate-500 text-center">If you already have an account, your existing role will be kept securely.</p>
            </div>

            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full flex justify-center items-center gap-3 py-2.5 px-4 border border-slate-300 rounded-lg shadow-sm text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors"
            >
              {loading ? 'Connecting securely...' : 'Continue with Google'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
