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
  updateDoc,
  getDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp
} from 'firebase/firestore';
import {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL
} from 'firebase/storage';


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

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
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

const TEMPLATES = [
  { id: 'park', name: 'The Park Stroll', type: 'Linear', stops: 5, icon: '🌳', desc: 'Perfect for nature trails. Includes pre-set GPS pins.' },
  { id: 'mall', name: 'Mall Madness', type: 'Shotgun', stops: 10, icon: '🛍️', desc: 'Non-linear scavenger hunt. Great for indoor areas.' },
  { id: 'blank', name: 'The Blank Canvas', type: 'Custom', stops: 0, icon: '🎨', desc: 'Start from scratch. For experienced Bandits only.' }
];

const PUZZLE_TYPES = {
  trivia: {
    label: 'Trivia',
    desc: 'Ask a question with multiple choices and mark the correct answer.',
  },
  photo: {
    label: 'Photo Check',
    desc: 'Players upload a photo. MVP accepts any upload as "correct".',
  },
  jigsaw: {
    label: 'Jigsaw',
    desc: 'Embed a jigsaw plugin via URL or shortcode.',
  },
  wordfind: {
    label: 'Word Find',
    desc: 'Embed a word search component via URL or shortcode.',
  },
  upload: {
    label: 'Media Upload',
    desc: 'Upload an image or video and show it as part of the clue.',
  },
};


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

@@ -174,121 +207,221 @@ const AuthScreen = ({ onLogin }) => {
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

const EditorScreen = ({ game, userProfile, user, onBack }) => {
  const [activeTab, setActiveTab] = useState('setup');
  const [saveState, setSaveState] = useState('saved');
  const [title, setTitle] = useState(game?.title || '');
  const [description, setDescription] = useState(game?.description || '');
  const [gameType, setGameType] = useState(game?.gameType || 'hybrid');
  const [hintDelay, setHintDelay] = useState(game?.hintDelay || '5 Minutes');
  const [hintPenalty, setHintPenalty] = useState(game?.hintPenalty || '-10 Points');
  const [puzzles, setPuzzles] = useState([]);
  const [selectedPuzzleId, setSelectedPuzzleId] = useState(null);
  const [puzzleSaveState, setPuzzleSaveState] = useState('ready');
  const [uploadState, setUploadState] = useState({ status: 'idle', progress: 0, error: null });
  const [gameId] = useState(game?.id || `draft_${Date.now()}`);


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

  useEffect(() => {
    if (saveState === 'unsaved') {
      const timer = setTimeout(async () => {
        setSaveState('saving');
        try {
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

  }, [saveState, title, description, gameType, hintDelay, hintPenalty]);

  useEffect(() => {
    if (!user) return;
    const puzzlesRef = collection(db, 'artifacts', APP_ID, 'users', user.uid, 'games', gameId, 'puzzles');
    const q = query(puzzlesRef, orderBy('order', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() }));
      setPuzzles(items);
      if (!selectedPuzzleId && items.length > 0) {
        setSelectedPuzzleId(items[0].id);
      } else if (items.length === 0) {
        setSelectedPuzzleId(null);
      }
    });
    return () => unsubscribe();
  }, [user, gameId, selectedPuzzleId]);

  useEffect(() => {
    if (puzzleSaveState !== 'unsaved' || !selectedPuzzleId) return;
    const timer = setTimeout(async () => {
      const current = puzzles.find(p => p.id === selectedPuzzleId);
      if (!current) return;
      setPuzzleSaveState('saving');
      try {
        await setDoc(
          doc(db, 'artifacts', APP_ID, 'users', user.uid, 'games', gameId, 'puzzles', selectedPuzzleId),
          { ...current, updatedAt: serverTimestamp() },
          { merge: true }
        );
        setPuzzleSaveState('saved');
      } catch (e) {
        setPuzzleSaveState('unsaved');
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [puzzleSaveState, selectedPuzzleId, puzzles, user, gameId]);

  const handlePuzzleChange = (id, updates) => {
    setPuzzles(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    setPuzzleSaveState('unsaved');
  };

  const addPuzzle = async (type) => {
    const puzzlesRef = collection(db, 'artifacts', APP_ID, 'users', user.uid, 'games', gameId, 'puzzles');
    const base = {
      title: `${PUZZLE_TYPES[type].label} #${puzzles.length + 1}`,
      type,
      prompt: '',
      question: '',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctIndex: 0,
      embedUrl: '',
      mediaUrl: '',
      order: puzzles.length,
      status: 'draft',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    const newRef = doc(puzzlesRef);
    await setDoc(newRef, base);
    setSelectedPuzzleId(newRef.id);
  };

  const movePuzzle = async (id, direction) => {
    const currentIndex = puzzles.findIndex(p => p.id === id);
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (currentIndex === -1 || targetIndex < 0 || targetIndex >= puzzles.length) return;
    const currentPuzzle = puzzles[currentIndex];
    const swapPuzzle = puzzles[targetIndex];
    const currentRef = doc(db, 'artifacts', APP_ID, 'users', user.uid, 'games', gameId, 'puzzles', currentPuzzle.id);
    const swapRef = doc(db, 'artifacts', APP_ID, 'users', user.uid, 'games', gameId, 'puzzles', swapPuzzle.id);
    await Promise.all([
      updateDoc(currentRef, { order: targetIndex, updatedAt: serverTimestamp() }),
      updateDoc(swapRef, { order: currentIndex, updatedAt: serverTimestamp() })
    ]);
  };

  const handleMediaUpload = (file) => {
    if (!file || !selectedPuzzleId) return;
    const storagePath = `artifacts/${APP_ID}/users/${user.uid}/games/${gameId}/puzzles/${selectedPuzzleId}/${Date.now()}_${file.name}`;
    const storageRef = ref(storage, storagePath);
    const uploadTask = uploadBytesResumable(storageRef, file);
    setUploadState({ status: 'uploading', progress: 0, error: null });

    uploadTask.on('state_changed', (snapshot) => {
      const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
      setUploadState({ status: 'uploading', progress, error: null });
    }, (error) => {
      setUploadState({ status: 'error', progress: 0, error: error.message });
    }, async () => {
      const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
      handlePuzzleChange(selectedPuzzleId, { mediaUrl: downloadURL, mediaName: file.name });
      setPuzzleSaveState('unsaved');
      setUploadState({ status: 'done', progress: 100, error: null });
    });
  };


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

        <div className="flex-1 overflow-y-auto bg-black p-8">␍␊
          {/* CONTENT */}
        <div className="flex-1 overflow-y-auto bg-black p-8">␊
          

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



@@ -340,62 +473,224 @@ const EditorScreen = ({ game, userProfile, user, onBack }) => {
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

          {activeTab === 'map' && (
            <div className="flex flex-col items-center justify-center h-full text-zinc-600">
              <div className="mb-4 p-6 bg-zinc-900 rounded-full"><MapPin size={48} /></div>
              <h3 className="text-xl font-bold text-zinc-400">Map & Locations coming soon</h3>
              <p className="text-sm">Add pins and geofences in the next milestone.</p>
            </div>
          )}

          {activeTab === 'puzzles' && (
            <div className="grid grid-cols-1 lg:grid-cols-[320px,1fr] gap-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 h-fit space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white">Puzzles & Clues</h3>
                    <p className="text-xs text-zinc-500">Build trivia, photo, jigsaw, word find, or media prompts.</p>
                  </div>
                  <div className="bg-zinc-800 text-[10px] uppercase tracking-[0.08em] px-3 py-1 rounded-full text-zinc-400 flex items-center gap-2">
                    <Save size={12} /> {puzzleSaveState === 'saving' ? 'Saving' : puzzleSaveState === 'unsaved' ? 'Unsaved' : 'Synced'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(PUZZLE_TYPES).map(([id, meta]) => (
                    <button
                      key={id}
                      onClick={() => addPuzzle(id)}
                      className="border border-zinc-800 hover:border-red-600/60 hover:-translate-y-[1px] transition-all bg-black/40 rounded-lg p-3 text-left text-sm text-zinc-200 flex flex-col gap-1 cursor-pointer"
                    >
                      <div className="font-bold text-white">{meta.label}</div>
                      <div className="text-[11px] text-zinc-500 leading-snug">{meta.desc}</div>
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-zinc-500 uppercase font-bold">Your puzzles</p>
                  <div className="space-y-2">
                    {puzzles.length === 0 && (
                      <div className="text-sm text-zinc-500 bg-black border border-zinc-800 rounded-lg p-4 text-center">No puzzles yet. Add one to get started.</div>
                    )}
                    {puzzles.map((puzzle, idx) => (
                      <div
                        key={puzzle.id}
                        onClick={() => setSelectedPuzzleId(puzzle.id)}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border transition-colors cursor-pointer ${selectedPuzzleId === puzzle.id ? 'border-red-600 bg-red-600/10' : 'border-zinc-800 bg-black hover:border-zinc-700'}`}
                      >
                        <div>
                          <div className="text-sm font-semibold text-white">{puzzle.title || PUZZLE_TYPES[puzzle.type]?.label}</div>
                          <div className="text-[11px] text-zinc-500">{PUZZLE_TYPES[puzzle.type]?.label || 'Puzzle'} • #{idx + 1}</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button onClick={(e) => { e.stopPropagation(); movePuzzle(puzzle.id, 'up'); }} className="p-1 rounded hover:bg-zinc-800 text-zinc-400 cursor-pointer" title="Move up">▲</button>
                          <button onClick={(e) => { e.stopPropagation(); movePuzzle(puzzle.id, 'down'); }} className="p-1 rounded hover:bg-zinc-800 text-zinc-400 cursor-pointer" title="Move down">▼</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 min-h-[520px]">
                {selectedPuzzleId ? (
                  (() => {
                    const puzzle = puzzles.find(p => p.id === selectedPuzzleId);
                    if (!puzzle) return <p className="text-sm text-zinc-500">Select a puzzle to edit.</p>;

                    const renderFields = () => {
                      if (puzzle.type === 'trivia') {
                        return (
                          <div className="space-y-4">
                            <div>
                              <label className="text-xs text-zinc-500 uppercase font-bold">Question</label>
                              <input value={puzzle.question || ''} onChange={(e) => handlePuzzleChange(puzzle.id, { question: e.target.value })} className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-red-600 focus:outline-none" placeholder="What year was the city founded?" />
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs text-zinc-500 uppercase font-bold">Answers</label>
                              {puzzle.options?.map((opt, i) => (
                                <div key={i} className="flex items-center gap-2">
                                  <input value={opt} onChange={(e) => {
                                    const updated = [...(puzzle.options || [])];
                                    updated[i] = e.target.value;
                                    handlePuzzleChange(puzzle.id, { options: updated });
                                  }} className="flex-1 bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-red-600 focus:outline-none" placeholder={`Option ${i + 1}`} />
                                  <label className="text-[11px] text-zinc-400 flex items-center gap-1">
                                    <input type="radio" name="correct" checked={puzzle.correctIndex === i} onChange={() => handlePuzzleChange(puzzle.id, { correctIndex: i })} /> Correct
                                  </label>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      }

                      if (puzzle.type === 'photo') {
                        return (
                          <div className="space-y-3">
                            <p className="text-sm text-zinc-400">Players will upload a photo. For MVP we accept any upload and mark it complete.</p>
                            <label className="text-xs text-zinc-500 uppercase font-bold">Instructions</label>
                            <textarea value={puzzle.prompt || ''} onChange={(e) => handlePuzzleChange(puzzle.id, { prompt: e.target.value })} className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white h-28 focus:border-red-600 focus:outline-none" placeholder="Snap a photo with the red statue in frame." />
                          </div>
                        );
                      }

                      if (puzzle.type === 'jigsaw' || puzzle.type === 'wordfind') {
                        return (
                          <div className="space-y-3">
                            <p className="text-sm text-zinc-400">Embed your preferred {puzzle.type === 'jigsaw' ? 'jigsaw' : 'word search'} plugin. Provide an iframe URL or shortcode.</p>
                            <label className="text-xs text-zinc-500 uppercase font-bold">Embed URL or shortcode</label>
                            <input value={puzzle.embedUrl || ''} onChange={(e) => handlePuzzleChange(puzzle.id, { embedUrl: e.target.value })} className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-red-600 focus:outline-none" placeholder="https://example.com/embed/jigsaw?id=123" />
                          </div>
                        );
                      }

                      if (puzzle.type === 'upload') {
                        return (
                          <div className="space-y-4">
                            <p className="text-sm text-zinc-400">Upload an image or video to show players. The file is stored in Firebase Storage.</p>
                            <input type="file" accept="image/*,video/*" onChange={(e) => handleMediaUpload(e.target.files?.[0])} className="text-sm text-zinc-400" />
                            {uploadState.status === 'uploading' && (
                              <div className="text-xs text-zinc-500">Uploading... {uploadState.progress}%</div>
                            )}
                            {uploadState.status === 'done' && puzzle.mediaUrl && (
                              <div className="text-xs text-green-500">Upload complete. Attached {puzzle.mediaName || 'file'}.</div>
                            )}
                            {uploadState.status === 'error' && (
                              <div className="text-xs text-red-500">Upload failed: {uploadState.error}</div>
                            )}
                            {puzzle.mediaUrl && (
                              <div className="text-sm text-zinc-400 break-all">Current file: {puzzle.mediaUrl}</div>
                            )}
                          </div>
                        );
                      }

                      return null;
                    };

                    return (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[11px] text-zinc-500 uppercase">Editing</p>
                            <h3 className="text-2xl font-bold text-white">{puzzle.title || 'Untitled Puzzle'}</h3>
                          </div>
                          <div className="bg-zinc-800 text-zinc-300 text-xs px-3 py-1 rounded-full">{PUZZLE_TYPES[puzzle.type]?.label}</div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-xs text-zinc-500 uppercase font-bold">Title</label>
                          <input value={puzzle.title || ''} onChange={(e) => handlePuzzleChange(puzzle.id, { title: e.target.value })} className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-red-600 focus:outline-none" placeholder="Puzzle title" />
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs text-zinc-500 uppercase font-bold">Player Prompt</label>
                          <textarea value={puzzle.prompt || ''} onChange={(e) => handlePuzzleChange(puzzle.id, { prompt: e.target.value })} className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white h-24 focus:border-red-600 focus:outline-none" placeholder="Tell players what to do." />
                        </div>

                        {renderFields()}

                        <div className="text-xs text-zinc-500 border-t border-zinc-800 pt-4">Autosaves to Firestore as you type.</div>
                      </div>
                    );
                  })()
                ) : (
                  <div className="text-sm text-zinc-500 h-full flex items-center justify-center">Select or add a puzzle to start editing.</div>
                )}
              </div>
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
