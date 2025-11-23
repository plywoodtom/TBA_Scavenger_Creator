import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  onSnapshot, 
  serverTimestamp 
} from 'firebase/firestore';

// --- FIREBASE CONFIGURATION ---
const firebaseConfig = {
  apiKey: "AIzaSyCJOBtK6dx6PgXy7zH5wKNLXh9iLTAqmTc",
  authDomain: "timebanditapp.firebaseapp.com",
  projectId: "timebanditapp",
  storageBucket: "timebanditapp.firebasestorage.app",
  messagingSenderId: "627270006462",
  appId: "1:627270006462:web:f0cbbd5a2f7e64deb090ef"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const APP_ID = "time-bandit-v2"; 

// --- ICONS ---
const IconWrapper = ({ children, size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ minWidth: size }}>
    {children}
  </svg>
);
const Clock = (p) => <IconWrapper {...p}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></IconWrapper>;
const MapPin = (p) => <IconWrapper {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></IconWrapper>;
const Save = (p) => <IconWrapper {...p}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" /></IconWrapper>;
const Lightbulb = (p) => <IconWrapper {...p}><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-1 1.5-2 1.5-3.5 0-3-2.3-5-5.5-5A5.5 5.5 0 0 0 7 8c0 2.3 1.5 4.3 4 5" /><path d="M9 18h6" /><path d="M10 22h4" /></IconWrapper>;
const Settings = (p) => <IconWrapper {...p}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></IconWrapper>;
const Users = (p) => <IconWrapper {...p}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></IconWrapper>;
const Layout = (p) => <IconWrapper {...p}><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></IconWrapper>;
const Plus = (p) => <IconWrapper {...p}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></IconWrapper>;
const Trophy = (p) => <IconWrapper {...p}><path d="M8 21h8" /><path d="M12 17v4" /><path d="M12 2a8 8 0 0 0-8 8c0 5 4 9 8 9s8-4 8-9a8 8 0 0 0-8-8z" /></IconWrapper>;
const AlertTriangle = (p) => <IconWrapper {...p}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></IconWrapper>;
const Music = (p) => <IconWrapper {...p}><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></IconWrapper>;
const ChevronRight = (p) => <IconWrapper {...p}><polyline points="9 18 15 12 9 6" /></IconWrapper>;
const LogOut = (p) => <IconWrapper {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></IconWrapper>;
const Play = (p) => <IconWrapper {...p}><polygon points="5 3 19 12 5 21 5 3" /></IconWrapper>;
const Search = (p) => <IconWrapper {...p}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></IconWrapper>;
const Coffee = (p) => <IconWrapper {...p}><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" /></IconWrapper>;
const Check = (p) => <IconWrapper {...p}><polyline points="20 6 9 17 4 12" /></IconWrapper>;
const Crown = (p) => <IconWrapper {...p}><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14" /></IconWrapper>;
const Unlock = (p) => <IconWrapper {...p}><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 9.9-1" /></IconWrapper>;

const TEMPLATES = [
  { id: 'park', name: 'The Park Stroll', type: 'Linear', stops: 5, icon: '🌳', desc: 'Perfect for nature trails. Includes pre-set GPS pins.' },
  { id: 'mall', name: 'Mall Madness', type: 'Shotgun', stops: 10, icon: '🛍️', desc: 'Non-linear scavenger hunt. Great for indoor areas.' },
  { id: 'blank', name: 'The Blank Canvas', type: 'Custom', stops: 0, icon: '🎨', desc: 'Start from scratch. For experienced Bandits only.' }
];

// --- COMPONENTS ---
const Tooltip = ({ text }) => {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative inline-block ml-2" onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
      <div className="cursor-help bg-yellow-500/20 p-1 rounded-full hover:bg-yellow-500/40 transition-colors">
        <Lightbulb size={16} className="text-yellow-500" />
      </div>
      {visible && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 p-3 bg-zinc-800 border border-yellow-500/30 rounded-lg shadow-xl z-50">
          <p className="text-xs text-yellow-100 leading-relaxed text-left">{text}</p>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-zinc-800"></div>
        </div>
      )}
    </div>
  );
};

const SaveStatus = ({ status }) => {
  const getStatusColor = () => {
    if (status === 'saved') return 'text-green-500';
    if (status === 'saving') return 'text-yellow-500 animate-pulse';
    if (status === 'unsaved') return 'text-blue-400 animate-pulse';
    return 'text-zinc-500';
  };
  return (
    <div className="flex items-center gap-2 bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-800">
      <Save size={16} className={getStatusColor()} />
      <span className={`text-xs font-medium ${getStatusColor()}`}>
        {status === 'saved' ? 'Saved' : status === 'saving' ? 'Saving...' : status === 'unsaved' ? 'Unsaved' : 'Ready'}
      </span>
    </div>
  );
};

// --- AUTH SCREEN ---
const AuthScreen = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', city: '', zip: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      let userCredential;
      if (isLogin) {
        userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        await setDoc(doc(db, 'artifacts', APP_ID, 'users', userCredential.user.uid, 'profile', 'main'), {
          name: formData.name,
          city: formData.city,
          zip: formData.zip,
          email: formData.email,
          tier: 'free', 
          createdAt: serverTimestamp()
        });
        await updateProfile(userCredential.user, { displayName: formData.name });
      }
    } catch (err) {
      setError(err.message.replace('Firebase:', ''));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center p-4 font-sans text-zinc-100">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-red-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-red-900/20">
            <Clock size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">TIME BANDIT <span className="text-red-600">STUDIO</span></h1>
          <p className="text-zinc-400 text-sm mt-2">Create adventures for the real world.</p>
        </div>

        <div className="flex justify-center mb-6">
           <div className="bg-zinc-800/50 border border-zinc-800 rounded-full px-3 py-1 flex items-center gap-2">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
             <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">System Online</span>
           </div>
        </div>

        {error && <div className="bg-red-900/20 border border-red-900/50 p-3 rounded-lg mb-4 text-xs text-red-200 flex items-center gap-2"><AlertTriangle size={14}/> {error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div className="space-y-1">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Full Name</label>
                <input required type="text" className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-red-600 focus:outline-none transition-colors" placeholder="Jane Doe" onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">City</label>
                  <input required type="text" className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-red-600 focus:outline-none" placeholder="Phoenix" onChange={e => setFormData({...formData, city: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Zip Code</label>
                  <input required type="text" className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-red-600 focus:outline-none" placeholder="85001" onChange={e => setFormData({...formData, zip: e.target.value})} />
                </div>
              </div>
            </>
          )}
          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Email Address</label>
            <input required type="email" className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-red-600 focus:outline-none" placeholder="creator@timebandit.app" onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Password</label>
            <input required type="password" className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-red-600 focus:outline-none" placeholder="••••••••" onChange={e => setFormData({...formData, password: e.target.value})} />
          </div>
          <button disabled={loading} type="submit" className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold py-4 rounded-lg transition-all transform hover:scale-[1.02] shadow-lg cursor-pointer">
            {loading ? 'Processing...' : (isLogin ? 'ENTER STUDIO' : 'CREATE ACCOUNT')}
          </button>
        </form>
        <div className="mt-6 text-center">
          <button onClick={() => setIsLogin(!isLogin)} className="text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer">
            {isLogin ? "New Creator? Join the guild." : "Already have an account? Log in."}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- EDITOR SCREEN ---
const EditorScreen = ({ game, userProfile, user, onBack }) => {
  const [activeTab, setActiveTab] = useState('setup'); 
  const [saveState, setSaveState] = useState('saved'); 
  const [title, setTitle] = useState(game?.title || '');
  const [description, setDescription] = useState(game?.description || '');
  const [gameType, setGameType] = useState(game?.gameType || 'hybrid'); 
  const [hintDelay, setHintDelay] = useState(game?.hintDelay || '5 Minutes');
  const [hintPenalty, setHintPenalty] = useState(game?.hintPenalty || '-10 Points');

  // Auto-save
  useEffect(() => {
    if (saveState === 'unsaved') {
      const timer = setTimeout(async () => {
        setSaveState('saving');
        try {
          const gameId = game?.id || 'draft_' + Date.now();
          await setDoc(doc(db, 'artifacts', APP_ID, 'users', user.uid, 'games', gameId), {
            id: gameId,
            title, description, gameType, hintDelay, hintPenalty,
            lastModified: serverTimestamp()
          }, { merge: true });
          setSaveState('saved');
        } catch (e) {
          setSaveState('unsaved');
        }
      }, 2000); 
      return () => clearTimeout(timer);
    }
  }, [saveState, title, description, gameType, hintDelay, hintPenalty]);

  const handleChange = (setter, value) => { setter(value); setSaveState('unsaved'); };

  return (
    <div className="h-screen w-full flex flex-col bg-zinc-950 text-zinc-100 font-sans overflow-hidden">
      {/* HEADER */}
      <div className="h-16 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer">
            <ChevronRight className="rotate-180 text-zinc-400" />
          </button>
          <div>
            <h2 className="font-bold text-lg leading-tight">{title || 'Untitled Adventure'}</h2>
            <p className="text-xs text-zinc-500">Draft Mode • Autosave Active</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <SaveStatus status={saveState} />
           <button className="bg-red-600 hover:bg-red-700 text-white text-sm font-bold px-6 py-2 rounded-full cursor-pointer">Publish</button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* NAV */}
        <div className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col shrink-0">
          <div className="p-4 space-y-2">
            {[
              { id: 'setup', label: 'Basic Setup', icon: Layout },
              { id: 'map', label: 'Map & Locations', icon: MapPin },
              { id: 'puzzles', label: 'Puzzles & Clues', icon: Search },
              { id: 'rules', label: 'Rules & Scoring', icon: Trophy },
              { id: 'audio', label: 'Audio Vault', icon: Music },
            ].map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all cursor-pointer ${activeTab === tab.id ? 'bg-red-600/10 text-red-500 border border-red-600/20' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'}`}>
                <tab.icon size={18} /> {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto bg-black p-8">
          
          {/* SETUP */}
          {activeTab === 'setup' && (
            <div className="max-w-2xl mx-auto space-y-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white border-b border-zinc-800 pb-4">Adventure Basics</h3>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400 flex items-center">Adventure Name <Tooltip text="Use a catchy name!" /></label>
                  <input value={title} onChange={(e) => handleChange(setTitle, e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-4 text-xl font-bold text-white focus:border-red-600 focus:outline-none" placeholder="e.g. The Lost Gold" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400 flex items-center">Description</label>
                  <textarea value={description} onChange={(e) => handleChange(setDescription, e.target.value)} className="w-full h-32 bg-zinc-900 border border-zinc-800 rounded-lg p-4 text-white focus:border-red-600 focus:outline-none" placeholder="Welcome Agents..." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400 flex items-center">Start Location</label>
                  <div className="flex gap-2">
                    <div className="bg-zinc-800 p-3 rounded-l-lg border border-zinc-700 flex items-center justify-center"><MapPin className="text-zinc-400" size={20}/></div>
                    <input className="w-full bg-zinc-900 border border-zinc-800 rounded-r-lg p-3 text-white focus:border-red-600 focus:outline-none" placeholder="1234 Adventure Lane" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* RULES */}
          {activeTab === 'rules' && (
             <div className="max-w-2xl mx-auto space-y-8">
               <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                 <div className="flex items-center gap-3 mb-6">
                   <Trophy className="text-yellow-500" />
                   <h3 className="text-lg font-bold">Scoring Logic</h3>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: 'points', label: 'Points Only', desc: 'Score based on correct answers.' },
                      { id: 'time', label: 'Time Attack', desc: 'Fastest time wins.' },
                      { id: 'hybrid', label: 'Hybrid', desc: 'Points + Time Penalties.' },
                      { id: 'leisure', label: 'Leisure', desc: 'No score, no stress. Just fun.' },
                    ].map((mode) => (
                      <button key={mode.id} onClick={() => handleChange(setGameType, mode.id)} className={`p-4 rounded-lg border text-left transition-all cursor-pointer ${gameType === mode.id ? 'bg-red-600/20 border-red-600 text-white' : 'bg-black border-zinc-800 text-zinc-500 hover:border-zinc-600'}`}>
                        <div className="font-bold mb-1 flex items-center justify-between">{mode.label} {gameType === mode.id && <Check size={16} className="text-red-500" />}</div>
                        <div className="text-xs opacity-70">{mode.desc}</div>
                      </button>
                    ))}
                 </div>
               </div>
               <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                 <div className="flex items-center gap-3 mb-6"><AlertTriangle className="text-orange-500" /><h3 className="text-lg font-bold">Hint Policy</h3></div>
                 <div className="space-y-4">
                   <div className="flex justify-between items-center"><span className="text-zinc-300">Hint Delay</span><select value={hintDelay} onChange={(e) => handleChange(setHintDelay, e.target.value)} className="bg-black border border-zinc-700 rounded px-3 py-2 text-sm text-white focus:outline-none"><option>Instant</option><option>1 Minute</option><option>5 Minutes</option></select></div>
                   <div className="flex justify-between items-center"><span className="text-zinc-300">Hint Penalty</span><select value={hintPenalty} onChange={(e) => handleChange(setHintPenalty, e.target.value)} className="bg-black border border-zinc-700 rounded px-3 py-2 text-sm text-white focus:outline-none"><option>None</option><option>-10 Points</option><option>+2 Minutes</option></select></div>
                 </div>
               </div>
             </div>
          )}

          {/* AUDIO (TIER LOCKED) */}
          {activeTab === 'audio' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <h3 className="text-xl font-bold text-white mb-4">The Audio Vault</h3>
              <div className={`bg-gradient-to-r ${userProfile.tier === 'bandit' ? 'from-red-900 to-black' : 'from-zinc-900 to-black'} border border-zinc-800 rounded-xl p-6 mb-8`}>
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-white flex items-center gap-2">Custom Uploads {userProfile.tier === 'bandit' && <Crown size={16} className="text-yellow-500" />}</h4>
                    <p className="text-xs text-zinc-400 mt-1">
                      {userProfile.tier === 'bandit' ? 'Bandit Access Granted. Formats: .mp3, .wav' : 'Unlock this feature with Bandit Tier'}
                    </p>
                  </div>
                  {userProfile.tier === 'bandit' ? (
                     <button className="bg-white text-black hover:bg-zinc-200 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 cursor-pointer shadow-lg shadow-white/10">
                       <Unlock size={14} /> Upload Audio
                     </button>
                  ) : (
                    <button className="bg-zinc-800 text-zinc-500 cursor-not-allowed px-4 py-2 rounded-lg text-sm font-bold border border-zinc-700">
                      Upload .MP3
                    </button>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-500 uppercase">Stock Library</label>
                {[{id:1,name:"Forest"},{id:2,name:"Chase"},{id:3,name:"Chime"}].map((track) => (
                  <div key={track.id} className="flex items-center justify-between bg-zinc-900 border border-zinc-800 p-4 rounded-lg hover:border-zinc-600 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-red-600 transition-colors"><Play size={16} className="text-white ml-1" /></div>
                      <div><div className="font-medium text-white">{track.name}</div><div className="text-xs text-zinc-500">Audio Track</div></div>
                    </div>
                    <button className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded hover:bg-white hover:text-black transition-colors cursor-pointer">Select</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {['map', 'puzzles'].includes(activeTab) && (
             <div className="flex flex-col items-center justify-center h-full text-zinc-600">
               <div className="mb-4 p-6 bg-zinc-900 rounded-full"><MapPin size={48} /></div>
               <h3 className="text-xl font-bold text-zinc-400">Coming Soon</h3>
               <p className="text-sm">This module is under construction.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- DASHBOARD SCREEN ---
const DashboardScreen = ({ user, userProfile, onLogout, onOpenEditor }) => {
  const [showNewGameModal, setShowNewGameModal] = useState(false);
  const [games, setGames] = useState([]);

  useEffect(() => {
    if (!user) return;
    const q = collection(db, 'artifacts', APP_ID, 'users', user.uid, 'games');
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setGames(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, [user]);

  return (
    <div className="min-h-screen w-full bg-black text-zinc-100 font-sans">
      <div className="h-16 border-b border-zinc-800 flex items-center justify-between px-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center"><Clock size={16} className="text-white" /></div>
          <span className="font-bold tracking-wide">CREATOR STUDIO</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
             {userProfile.tier === 'bandit' ? (
                <div className="bg-yellow-500/10 border border-yellow-500/50 px-2 py-1 rounded text-[10px] font-bold text-yellow-500 flex items-center gap-1"><Crown size={12}/> BANDIT</div>
             ) : (
                <div className="bg-zinc-800 px-2 py-1 rounded text-[10px] font-bold text-zinc-500">SCOUT</div>
             )}
             <span className="text-sm text-zinc-400">{userProfile.name || user.email}</span>
          </div>
          <button onClick={onLogout} className="text-zinc-500 hover:text-white transition-colors cursor-pointer"><LogOut size={20} /></button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {userProfile.name ? userProfile.name.split(' ')[0] : 'Creator'}.</h1>
            <p className="text-zinc-400">You have {games.length} adventures.</p>
          </div>
          <button onClick={() => setShowNewGameModal(true)} className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg flex items-center gap-2 transition-all cursor-pointer">
            <Plus size={20} /> New Adventure
          </button>
        </div>

        {games.length === 0 ? (
          <div className="text-center py-20 bg-zinc-900/50 rounded-xl border border-zinc-800 border-dashed">
            <Coffee size={48} className="mx-auto text-zinc-700 mb-4" />
            <h3 className="text-zinc-400 font-bold text-lg">No adventures yet</h3>
            <p className="text-zinc-600">Click "New Adventure" to start your first draft.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map(game => (
              <div key={game.id} onClick={() => onOpenEditor(game)} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-red-600/50 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-yellow-900/30 text-yellow-500 text-xs font-bold px-2 py-1 rounded flex items-center gap-1">DRAFT</div>
                  <Settings size={16} className="text-zinc-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{game.title || 'Untitled'}</h3>
                <p className="text-sm text-zinc-500 mb-6 truncate">{game.description || 'No description yet.'}</p>
                <div className="flex items-center gap-4 text-sm text-zinc-400">
                   <div className="flex items-center gap-1"><Trophy size={14}/> {game.gameType || 'Hybrid'}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {showNewGameModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-zinc-900 border border-zinc-700 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
                 <h2 className="text-2xl font-bold text-white">Choose a Template</h2>
                 <button onClick={() => setShowNewGameModal(false)} className="p-2 hover:bg-zinc-800 rounded-full cursor-pointer"><ChevronRight className="rotate-45 text-zinc-400" /></button>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {TEMPLATES.map(t => (
                  <div key={t.id} onClick={() => { setShowNewGameModal(false); onOpenEditor({ template: t.name }); }} className="bg-black border border-zinc-800 rounded-xl p-6 hover:border-red-600 cursor-pointer transition-all group">
                    <div className="text-4xl mb-4">{t.icon}</div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-500">{t.name}</h3>
                    <p className="text-sm text-zinc-500 mb-4 h-10">{t.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- ROOT APP ---
export default function CreatorApp() {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState({ tier: 'free' }); 
  const [screen, setScreen] = useState('auth'); 
  const [activeGame, setActiveGame] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Fetch extended profile data (tier)
        try {
          const profileDoc = await getDoc(doc(db, 'artifacts', APP_ID, 'users', currentUser.uid, 'profile', 'main'));
          if (profileDoc.exists()) {
            setUserProfile(profileDoc.data());
          }
        } catch (e) { console.error("Profile fetch error", e); }
        setScreen('dashboard');
      } else {
        setUser(null);
        setScreen('auth');
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => signOut(auth);
  const handleOpenEditor = (gameData) => { setActiveGame(gameData); setScreen('editor'); };

  return (
    <>
      {screen === 'auth' && <AuthScreen onLogin={() => {}} />}
      {screen === 'dashboard' && <DashboardScreen user={user} userProfile={userProfile} onLogout={handleLogout} onOpenEditor={handleOpenEditor} />}
      {screen === 'editor' && <EditorScreen game={activeGame} user={user} userProfile={userProfile} onBack={() => setScreen('dashboard')} />}
    </>
  );
}